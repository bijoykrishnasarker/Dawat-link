# 056 — Own Fastify API Authentication (Gmail 6-Digit SMTP OTP + 1-Click Native Google Sign-In)

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main

## Goal
Replace the demo/local fallback and Supabase Auth dependency in host login with a **100% self-hosted authentication system** inside `apps/api` (Fastify + PostgreSQL/Drizzle + SMTP Nodemailer + Google `idToken` verification) and `apps/mobile` (`@react-native-google-signin/google-signin` + 6-digit Gmail OTP verification screen), ready for live deployment on Render/Neon and EAS Android APK builds.

## Acceptance Criteria
1. **Given** a new user submits Full Name, Email, and Password (>= 6 chars) to `POST /api/v1/auth/signup`, **When** the email is not yet registered, **Then** the API hashes the password with Node `crypto.scrypt` + per-user random salt, stores the user with `emailVerified = false`, generates a 6-digit numeric OTP (hashed in DB, 10-minute expiry), sends it via configured SMTP (`nodemailer` — Gmail App Password, Brevo, or Resend), and returns `{ requiresVerification: true, email }` without issuing a session token.
2. **Given** an unverified user enters the 6-digit OTP on the mobile verification screen (`POST /api/v1/auth/verify-email`), **When** the code matches and is not expired (max 5 attempts), **Then** the API marks `emailVerified = true`, invalidates the OTP, and returns a signed HS256 JWT (`token`) plus `{ id, email, fullName }`, which signs the user directly into the Home screen and persists the session.
3. **Given** an unverified user tries to log in via `POST /api/v1/auth/login`, **When** credentials are valid but `emailVerified` is `false`, **Then** the API rejects login with `403` and `{ code: 'EMAIL_NOT_VERIFIED' }`, and the mobile app navigates them to the 6-digit OTP verification screen with a working **Resend Code** (`POST /api/v1/auth/resend-otp`, 60-second cooldown).
4. **Given** a verified user logs in via `POST /api/v1/auth/login`, **When** email and password match, **Then** the API returns a signed JWT and `{ id, email, fullName }`, and wrong passwords return `401` with a clear localized error (zero local/offline fake login fallback).
5. **Given** a user requests password reset (`POST /api/v1/auth/forgot-password` -> `POST /api/v1/auth/reset-password`), **When** they verify the 6-digit reset OTP sent to their email and enter a new password, **Then** the API updates the password hash and invalidates the OTP.
6. **Given** a user taps **Continue with Google** on Android APK (or Web), **When** `@react-native-google-signin/google-signin` returns a Google `idToken` and posts it to `POST /api/v1/auth/google`, **Then** the API verifies the `idToken` signature and audience (`GOOGLE_WEB_CLIENT_ID`) using `google-auth-library`, upserts the user with `emailVerified = true` and `googleSub`, and returns a signed JWT + `{ id, email, fullName }` so the user lands directly on Home in 1 click.
7. **Given** a signed-in user reloads or reopens the app, **When** a valid JWT is stored, **Then** `GET /api/v1/auth/me` validates the token and restores their session; tapping Sign Out clears the stored token and returns to the Welcome/Login screen.
8. **Given** Facebook OAuth is not configured, **When** viewing Welcome / SignInForm, **Then** the unconfigured Facebook button is cleanly hidden so clients never see a broken button, leaving only **Continue with Google** and **Email & Password**.
9. **Given** `apps/api` is deployed with `DATABASE_URL`, `JWT_SECRET`, `SMTP_*`, and `GOOGLE_WEB_CLIENT_ID`, **When** running all unit/integration tests, `pnpm typecheck`, and `node scripts/check-kit.mjs`, **Then** all checks pass with zero secrets committed to git.

## Out of Scope
- Facebook OAuth (requires separate Meta Business Verification).
- Paid SMS/phone OTP.
- Migrating existing Supabase RLS tables (only host auth + JWT middleware are in scope here).

## Security Notes
- Passwords hashed with `crypto.scrypt` + 16-byte random salt, verified with `crypto.timingSafeEqual`.
- 6-digit OTPs generated with `crypto.randomInt(100000, 1000000)`, stored as SHA-256 hashes, expire in 10 minutes, max 5 failed attempts, 60-second resend cooldown.
- JWTs signed with HS256 using `JWT_SECRET` (min 32 chars in production), 30-day expiry.
- Google `idToken` verified server-side via `OAuth2Client.verifyIdToken` with strict `audience` check and `email_verified === true`.
- Generic error messages on login/forgot-password to avoid account enumeration where appropriate; zero hardcoded secrets or credentials in git.

## Reuse Notes
- `apps/api/src/db/schema.ts` — extend existing `users` table with auth columns (`passwordHash`, `googleSub`, `emailVerified`) and add `emailOtps` table so `events.hostId` foreign keys keep working unchanged.
- `apps/api/src/plugins/errorHandler.ts` — reuse `ApiError` for consistent `{ error: { code, message } }` JSON responses.
- `apps/api/src/plugins/auth.ts` — extend `requireAuth` to verify our HS256 JWT first (zero Supabase needed).
- `apps/mobile/src/screens/auth/SignInForm.tsx`, `Welcome.tsx`, `WelcomeSignInScreen.tsx` — reuse existing design-token UI components (`Screen`, `Input`, `Button`, `AppText`, `TopBar`).
- `apps/mobile/src/lib/device-storage.ts` — reuse `readStoredJson` / `writeStoredJson` for persisting `{ token, user }` safely on Android & Web.

## Plan

### Files to Change
- **Backend (`apps/api`):**
  - `apps/api/package.json` — add `nodemailer`, `@types/nodemailer`, `google-auth-library`.
  - `apps/api/src/config/env.ts` — add `JWT_SECRET`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `GOOGLE_WEB_CLIENT_ID`, `GOOGLE_ANDROID_CLIENT_ID`.
  - `apps/api/src/db/schema.ts` — add `passwordHash`, `googleSub`, `emailVerified` to `users`; add `emailOtps` table.
  - `apps/api/src/services/authCrypto.ts` — `hashPassword`, `verifyPassword` (`scrypt` + `timingSafeEqual`), `signJwt`, `verifyJwt` (HS256), `generateOtp`, `hashOtp`.
  - `apps/api/src/services/mailService.ts` — `sendOtpEmail` via `nodemailer` SMTP (Gmail App Password / Brevo / Resend), with dev-safe structured fallback when SMTP is not configured locally.
  - `apps/api/src/services/authStore.ts` — Postgres-backed store (with clean in-memory adapter for unit tests & DB-less local smoke testing) for `host_users` and `email_otps`.
  - `apps/api/src/services/authService.ts` — business rules for signup, verifyEmail, resendOtp, login, forgotPassword, resetPassword, verifyGoogleIdToken.
  - `apps/api/src/plugins/auth.ts` — verify HS256 JWT via `verifyJwt`.
  - `apps/api/src/routes/auth.ts` — register `/auth/signup`, `/auth/verify-email`, `/auth/resend-otp`, `/auth/login`, `/auth/forgot-password`, `/auth/reset-password`, `/auth/google`, `/auth/me`.
  - `apps/api/src/server.ts` — mount `authRoutes` under `/api/v1`.
  - `apps/api/tests/auth.test.mjs` — automated tests covering all 9 acceptance criteria.
- **Mobile (`apps/mobile`):**
  - `apps/mobile/package.json` & `apps/mobile/app.json` — add `@react-native-google-signin/google-signin` dependency & Expo plugin.
  - `apps/mobile/src/lib/hostAuth.ts` — replace Supabase/local fake login with real `fetch` calls to `API_BASE_URL/api/v1/auth/*`, JWT storage, `getStoredAuthToken`, `clearAuthSession`, `restoreAuthSession`, and Native 1-click Google Sign-In.
  - `apps/mobile/src/screens/auth/OtpVerifyForm.tsx` — clean 6-digit OTP verification & password-reset screen using `tokens.colors.*` only.
  - `apps/mobile/src/screens/WelcomeSignInScreen.tsx` — wire OTP verification & forgot-password flows and remove unconfigured Facebook button.
  - `apps/mobile/App.tsx` — restore session on launch via `restoreAuthSession` and clear token on Sign Out.
  - `apps/mobile/tests/auth-flow.test.mjs` — automated tests verifying real API calls, zero fake local fallback, OTP screen, and hidden Facebook button.

### Data and API Changes
- `users`: add nullable `password_hash text`, `google_sub text unique`, `email_verified boolean not null default false`, unique index on `lower(email)`.
- `email_otps`: `id uuid pk`, `email text not null`, `purpose varchar(24) not null` (`'verify_email' | 'reset_password'`), `code_hash text not null`, `attempts int not null default 0`, `expires_at timestamptz not null`, `created_at timestamptz not null default now()`.
- API endpoints under `/api/v1/auth/*` returning JSON `{ token, user: { id, email, fullName, emailVerified } }` or `{ requiresVerification: true, email }`.

### Migration and Rollback
- Migration: `pnpm --filter @dawatlink/api db:push` adds nullable columns to `users` and creates `email_otps` (additive, zero data loss).
- Rollback: revert git commit; extra nullable columns and `email_otps` table can remain safely or be dropped without affecting existing events/RSVPs.

### Error Handling & Logging
- Consistent `ApiError` codes: `400 VALIDATION_ERROR`, `401 INVALID_CREDENTIALS`, `403 EMAIL_NOT_VERIFIED`, `409 EMAIL_EXISTS`, `429 OTP_COOLDOWN` / `OTP_MAX_ATTEMPTS`.
- Log auth events (`auth.signup`, `auth.verify_email`, `auth.login`, `auth.google`, `auth.mail_failed`) with email domain/userId only — NEVER log passwords, OTP codes, JWTs, or SMTP credentials.

### Test Plan
- `apps/api/tests/auth.test.mjs`: signup -> unverified login rejected (403) -> wrong OTP rejected -> valid OTP returns JWT -> verified login succeeds -> wrong password returns 401 -> resend cooldown enforced (429) -> forgot/reset password flow -> Google ID token verification -> `/auth/me` token validation.
- `apps/mobile/tests/auth-flow.test.mjs` + `apps/mobile/tests/design.test.mjs`: verify real API wiring, zero `localCreatedAccounts`, OTP screen tokens compliance, Facebook button hidden.
- `pnpm typecheck` and `node scripts/check-kit.mjs`.

## Tasks
- [x] Write failing API & mobile auth tests (Stage 03)
- [x] Implement `authCrypto`, `mailService`, `authStore`, `authService`, `authRoutes`, and JWT `requireAuth` in `apps/api` (Stage 04)
- [x] Implement real API `hostAuth.ts`, `OtpVerifyForm.tsx`, Native 1-Click Google Sign-In, and session restore in `apps/mobile` (Stage 04)
- [x] Run full verification suite (`node --test`, `pnpm typecheck`, `node scripts/check-kit.mjs`) & security audit (Stages 05–06)
- [x] Update state row, commit locally, and guide user through live SMTP + Google Cloud + Render setup (Stage 07)

