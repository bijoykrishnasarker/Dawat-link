# DawatLink — Mobile App, Guest Web, Design System & Engineering Blueprint

Version: 1.5 (Finalized Frozen Build Specification) | Date: 21 November 2026 | Primary Market: Bangladesh

Working Brand Name: **DawatLink** *(placeholder brand name; no domain, trademark clearance, merchant gateway account, or cloud project has been provisioned or verified yet).*

Design Preview Reference: https://dawatlink-preview.netlify.app/

Purpose: A self-contained, A-to-Z implementation specification engineered so an AI coding agent (such as Antigravity IDE) or engineering team can read it once and build every module accurately without guesswork. This document locks down product rules, competitive differentiation, 3-tier template and AI Custom Studio workflows, WCAG 2.2 AA visual design system, shared card layout schema, host mobile app and guest web specifications, system architecture, PostgreSQL relational schema (16 tables, auth bootstrap trigger, partial & performance indexes, and strict Row-Level Security), exact API contracts and error codes, caching, payment & app-store compliance, operational controls, and acceptance tests.

---

## 1. Executive decisions

Build a **two-surface digital event invitation, AI card studio, and RSVP platform** tailored for Bangladesh:

1. **Host Mobile App (Android & iOS):** Event hosts create invitations in minutes using free default templates, curated luxury Bangladeshi designer templates, or the **Premium AI Custom Studio** (prompt + inspiration image). Hosts configure single or multi-ceremony schedules (*Gaye Holud, Mehendi, Akd/Nikah, Walima, Khatna, Annaprashan, Birthday, Corporate*), generate unguessable guest-group links, track real-time catering headcounts, and share via WhatsApp/Messenger.
2. **Guest Web Viewer (Zero-Install Mobile Web):** Guests tapping a shared link (`dawat.link/i/{slug}`) open an interactive, fast-loading web experience directly in their mobile browser—no app download or account creation required. Includes an animated envelope/wax-seal opening, toggleable instrumental audio, lightweight falling petals/confetti, one-tap **বাংলা / English** switching, Google Maps venue directions, `.ics` calendar download, and a 10-second RSVP form.

| Decision | Locked Technical & Product Requirement |
| --- | --- |
| Monorepo & Tooling | **Required:** `pnpm` workspaces + `Turborepo`, Node.js `22+ LTS`, TypeScript `5.x` (`strict: true`) |
| Host Mobile App | **Required:** React Native (**Expo SDK `58`**, `expo@^58.0.0`, Expo Go compatible) with TypeScript and NativeWind v4 |
| Guest Web Viewer | **Required:** **Next.js `>= 16.4.5` (Active LTS)** or **`>= 15.5.29` (Maintenance LTS)** (App Router) with TypeScript and Tailwind CSS; SSR for dynamic `og:image` previews; proxies `/api/v1/*` to Fastify on same origin via strictly static `API_UPSTREAM_URL` in `next.config.ts` |
| Backend API | **Required:** Fastify `5` (Node.js) with TypeScript, `@fastify/formbody` (for SSLCOMMERZ IPNs), strict CORS allowlist, modular monolith |
| Primary Database & ORM | **Required:** PostgreSQL (via Supabase) with Row-Level Security, Supabase Realtime (on `event_rsvp_stats` only), and **Drizzle ORM** (`postgres.js`) with versioned SQL migrations |
| Background Jobs & Cron | **Required:** PostgreSQL-backed `outbox_jobs` worker (`SELECT ... FOR UPDATE SKIP LOCKED`, versioned `dedupe_key` formats) + hourly worker maintenance loop |
| Authentication | **Required:** Supabase Auth (Google Sign-In + Email/Password; Phone OTP behind feature flag after SMS audit) |
| Application Cache | **Required:** Redis (Upstash HTTPS/REST or managed Redis) strictly for sub-second public invite reads & sliding-window rate-limit counters |
| Media & Asset CDN | **Required:** Cloudflare R2 (custom media domain + private `staging/` and `private/ai/` prefixes) |
| OG Image Renderer | **Required:** Sandboxed, HarfBuzz-backed **Playwright / Chromium** headless renderer with `javaScriptEnabled: false` and strict URL allowlist *(MUST NOT use Vercel Satori)* |
| AI Image Generation | **Required:** Dual-model routing — **FLUX** (text-to-background) + **Gemini Flash Image** (inspiration photo style-transfer) |
| AI Copy Assistant | **Required:** **Gemini Flash-Lite** for bilingual *Shuddho* Bangla & English invitation wording |
| AI Text Rendering Rule | **Mandatory:** AI generates **decorative background/border artwork only**; app renders crisp, editable Bangla/English typography layers on top via shared `CardLayoutSchema` |
| Theme Mode (v1) | **Locked:** Light Mode only for Host App & Marketing Site; Guest Invite canvas adapts per-template via `theme_tokens` |
| Audience & Locale | Bangladesh-first; **বাংলা** and **English** seamless toggle on guest invites; BDT (`৳`) pricing stored in integer `paisa` |
| Commerce Model | **One-time Event Passes** (Free, Standard ৳499, Signature ৳1,499, Standard→Signature Upgrade ৳1,000) + **AI Design Credit** packs; no recurring subscriptions |
| Payments & Store Compliance | **Native iOS/Android App:** Google Play Billing & Apple IAP (via RevenueCat) ONLY—strictly NO outbound links to external web checkout inside native app binaries. **Web Checkout (`dawat.link/checkout`):** SSLCOMMERZ and/or direct bKash Tokenized Checkout |

---

## 2. Architecture, Data Model (16 Tables) & API Summary

### Monorepo Structure
- `apps/api`: Fastify 5 backend API, Drizzle ORM schema, outbox worker (`SKIP LOCKED`), hourly maintenance cron, `.ics` generator, sandboxed Playwright OG renderer, SSLCOMMERZ / bKash / RevenueCat webhooks.
- `apps/guest-web`: Next.js App Router Guest Viewer (`/i/[slug]`, `/i/[slug]/qr`), Web Checkout (`/checkout`), Admin (`/admin`), Marketing Landing (`/`), Sample Invites (`/sample/[category]`), and static `/api/v1/*` proxy.
- `apps/mobile`: Expo SDK 58 React Native Host Mobile App (Expo Go compatible) with TypeScript, NativeWind v4, bilingual creator, live catering dashboard (`event_rsvp_stats` Realtime), AI Custom Studio, offline draft sync, and RevenueCat IAP.
- `packages/design-tokens`: `tokens.ts` (WCAG 2.2 AA Light Mode tokens & RN shadows) + generated `tokens.css`.
- `packages/contracts`: Shared Zod schemas, `CardLayoutSchema`, `ErrorCode` enum, canonical Bangla/English `i18n` dictionary, reserved slug blocklist, Google Maps URL validator, and API DTOs.
- `supabase/migrations/`: Versioned SQL migrations for all 16 tables, `handle_new_user()` auth bootstrap trigger, partial & performance indexes, and strict Row-Level Security (RLS) policies.
- `supabase/seed.sql`: Starter Bangladeshi templates (5 WCAG-verified palette presets), royalty-free music track placeholders, and `system_config` feature flags.

### 16 PostgreSQL Tables
1. `users`
2. `templates`
3. `music_tracks`
4. `events`
5. `event_group_tokens`
6. `sub_events`
7. `rsvps` (nullable `guest_phone_e164` for `host_manual`, partial unique index `uq_rsvps_event_phone`)
8. `rsvp_sub_event_responses`
9. `event_rsvp_stats` (PII-free Realtime summary table)
10. `ai_generations` (retains private `clean_image_key` for instant watermark unlock)
11. `credit_ledger`
12. `payments`
13. `outbox_jobs` (versioned `dedupe_key` formats)
14. `system_config`
15. `device_push_tokens`
16. `admin_audit_logs`

### Security & Product Rules
- Direct Supabase client reads on `rsvps` and `rsvp_sub_event_responses` are blocked by RLS (`DENY ALL` for `anon` and `authenticated`).
- Free-tier events cap at 1 sub-event and redact RSVP PII past 75 attending heads server-side in `GET /api/v1/events/{id}/rsvps`.
- Guest RSVP updates require matching `editToken` against `rsvps.edit_token_hash`; private sub-events require a valid opaque `groupToken`.
- Standard Pass caps at 4 sub-events (৳499, 6 AI credits); Signature Pass caps at 6 sub-events (৳1,499, 18 AI credits, opaque group links, `?to=` greetings).
- Playwright OG renderer runs with `javaScriptEnabled: false` and strict URL allowlist (no Satori).
- No external web checkout links inside native iOS/Android app binaries.
