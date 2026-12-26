# 013: Standalone Production Android APK — Native Cards, PDF/PNG Export, Persistence & Full Compatibility

Extends: 007
Mode: Full
Owner: bijoykrishnasarker
Stage: 07-finish

## Goal
Make the existing Expo React Native mobile app (`apps/mobile`) 100% compatible with standalone production Android APKs (no Expo Go, no Metro, no localhost) while preserving every existing screen, card design, layout, color token, and the public guest-web deployment. Deliver a verified, installable Android APK saved at `artifacts/android/digital-invitation.apk`.

## Acceptance Criteria

1. **Given** a user opens the standalone Android APK without an active session, **When** the app launches, **Then** it opens on the existing `WelcomeSignInScreen` with working Bangla/English toggle, email/password registration & login, and keyboard-safe form input (`KeyboardAvoidingView` + Android `softwareKeyboardLayoutMode: "resize"`).
2. **Given** a signed-in user logs in, creates events, switches language, or edits card details on Android, **When** the user force-closes and restarts the Android app, **Then** their auth session, locale, published events, cached 15-card catalog, and card details are restored from native persistent storage (`@react-native-async-storage/async-storage`) without resetting to login.
3. **Given** a signed-in user navigates to any stack screen (`card_editor`, `card_design`, `create_wizard`, `dashboard`, `share_sheet`, `print`, `add_family`, `personalize`, `ai`) on Android, **When** they press the Android hardware back button, **Then** the app navigates back cleanly to the previous screen instead of exiting unexpectedly.
4. **Given** a user opens the Templates gallery (`TemplatesScreen`), `CardDesignScreen`, or `CardEditorScreen` on Android (online or offline), **When** any of the 15 card designs renders, **Then** all 15 card designs bundle their artwork locally inside `apps/mobile/assets/cards/` (with remote API catalog sync still supported) and render all 3 card sides (Front, Back, Digital) natively using `react-native-svg` + bundled artwork + `planCard` text layout + chosen tradition wording + scannable QR code (`qrMatrix`), responsive across all Android screen sizes — never showing blank tiles or `"not built for Android"`.
5. **Given** a user edits bride/groom names, venue, ceremony dates/times, or tradition on Android, **When** they type or switch tradition, **Then** all 3 native card previews update live and shrink overflowing text cleanly without overlapping.
6. **Given** a user taps "Download Digital Card (PNG)" (`saveDigitalCard`) on Android, **When** the action runs, **Then** `canDownload` is `true`, a high-resolution digital card artifact is generated natively on the device, and Android's native Share/Save sheet opens via `expo-sharing`.
7. **Given** a user taps "Download Print Card (PDF)" (`savePrintCards`) on `CardEditorScreen` (or Download PDF on `PrintScreen`) on Android, **When** the action runs, **Then** a 2-page 5x7 inch printable PDF (Page 1: Front, Page 2: Back with QR code) is generated locally on Android via `expo-print` (with all user strings strictly HTML-escaped) and opened in Android's native Share/Save sheet via `expo-sharing`.
8. **Given** a user creates/publishes an event in the Android APK, **When** they copy or share the public invitation URL, **Then** `copyTextSafe` copies the live public HTTPS URL (never localhost/private IP) to Android clipboard via `expo-clipboard`, and WhatsApp / SMS / imo / Messenger / More open native Android apps/share sheets with the live public URL accessible on any browser without login.
9. **Given** production Android configuration in `apps/mobile/app.json` and `apps/mobile/eas.json`, **When** `npx expo-doctor` and `eas build --platform android --profile preview` run, **Then** `app.json` has valid app name (`DawatLink`), unique package (`link.dawat.app`), icon/adaptiveIcon/splash, `versionCode`, no unnecessary permissions, `eas.json` has separate `preview` (APK) and `production` (AAB) profiles using live HTTPS URLs (no localhost), `expo-doctor` passes 100%, and the EAS cloud build completes cleanly.
10. **Given** the EAS cloud build finishes successfully, **When** the generated APK is downloaded, **Then** it is saved at `artifacts/android/digital-invitation.apk`, verified as a valid non-empty APK archive (ZIP/PK header), and all existing unit/type-check/build/kit tests continue to pass alongside new Android compatibility tests.

## Out of Scope
- Redesigning existing UI screens, colors, typography, or replacing React Native with a WebView.
- Breaking or removing `apps/guest-web` public invitation routes (`/i/[slug]`, `/e/[eventId]`, `/api/v1/...`).
- Publishing to Google Play Store or building iOS native binaries.

## Security & Dependency Notes
- Proposed new Expo SDK 53 dependencies (all MIT-licensed, officially supported by Expo):
  - `expo-print` — native Android 2-page 5x7 PDF generation.
  - `expo-sharing` — native Android file Save/Share sheet for PDF & digital card files.
  - `expo-clipboard` — native Android clipboard copy for public invitation URLs.
  - `@react-native-async-storage/async-storage` — native Android key-value persistence for auth session, events, card details, and catalog cache across app restarts (also wired into Supabase auth client on native).
  - `react-native-view-shot` — native Android view-to-PNG capture (`1080x1920` high-res PNG export for `saveDigitalCard`, MIT-licensed, actively maintained, standard Expo-compatible native snapshot module).
  - Option without adding them: Android cannot natively generate PDFs, capture PNGs from React Native views, invoke OS file sharing, write to system clipboard, or persist state across app restarts without these packages.
- HTML generated for `expo-print` strictly escapes all user-entered strings (`&`, `<`, `>`, `"`, `'`) to prevent HTML/script injection.
- No secrets or private keys are hardcoded; only public `EXPO_PUBLIC_*` production URLs and Supabase anon key are used.
- `artifacts/android/*.apk` is ignored in `.gitignore` so large binary artifacts are not committed to Git.

## Reuse Notes
- Reuse `layoutCard` (`apps/mobile/src/cards/card-layout.ts`) — the single layout engine (ADR-010) — with a deterministic font-metrics estimator on native Android so Front, Back, and Digital boards share identical text placement, shrinking, and overflow detection (`isTooLong`).
- Reuse `qrMatrix` (`apps/mobile/src/cards/qr-matrix.ts`) for scannable SVG QR codes on both native `CardPreview` and `expo-print` HTML/SVG PDF pages.
- Reuse `getCardDesign` / `getCardSpec` / `CARD_SPECS` (`apps/mobile/src/cards/designs/catalog.ts`) and the 17 artwork files already present in `apps/mobile/assets/cards/`.
- Reuse `tokens` (`@dawatlink/design-tokens`) and all existing screens/components without changing approved UI design, colors, or typography.

## Plan

### Files to Create
- `apps/mobile/src/lib/device-storage.ts` — small cross-platform async/sync storage wrapper backed by `window.localStorage` on web and `@react-native-async-storage/async-storage` on Android/iOS.
- `apps/mobile/src/cards/card-svg-markup.ts` — pure TypeScript builder turning `(side, content, designId, artDataUri?)` + `layoutCard` + `qrMatrix` into standalone HTML/SVG print markup (with strict HTML escaping) for `expo-print` 2-page 5×7 PDFs and single-page digital card exports.
- `apps/mobile/src/cards/native-card-svg.tsx` — React Native `react-native-svg` renderer drawing the bundled artwork `Image` + palette backdrop + `layoutCard` ops (`text`, `rule`, `box`, `qr`) natively on Android with responsive scaling.
- `apps/mobile/assets/icon.png` & `apps/mobile/assets/adaptive-icon.png` & `apps/mobile/assets/splash-icon.png` — branded DawatLink app icons/splash assets for `app.json`.
- `apps/mobile/tests/android-cards.test.mjs` — Node unit tests (written in Stage 03 before implementation) covering native card markup generation, HTML escaping, 2-page 5×7 PDF HTML structure, offline bundled artwork lookup for all 15 designs, and cross-platform storage behavior.

### Files to Change
- `apps/mobile/package.json` & `pnpm-lock.yaml` — install `expo-print`, `expo-sharing`, `expo-clipboard`, `@react-native-async-storage/async-storage`, `react-native-view-shot` via `npx expo install` (SDK 53 compatible versions).
- `apps/mobile/src/cards/card-assets.ts` — export `getLocalCardArt(designId, side)` using static `require(...)` for all 17 bundled images in `apps/mobile/assets/cards/` so Android renders all 15 cards offline-first and instantly.
- `apps/mobile/src/cards/CardPreview.tsx` — replace Android stub with `NativeCardSvg` wrapped in responsive aspect-ratio container + `tooLongText` indicator (and optional `ViewShot` ref support).
- `apps/mobile/src/cards/save-cards.ts` — enable `canDownload = true` on Android; implement `saveDigitalCard` (captures high-res PNG via `react-native-view-shot` or SVG-to-image fallback, falls back gracefully, opens `Sharing.shareAsync`) and `savePrintCards` (builds 2-page 5×7 HTML with embedded base64 artwork via `expo-file-system` + `card-svg-markup.ts`, prints PDF via `Print.printToFileAsync`, opens Android Save/Share sheet via `Sharing.shareAsync`).
- `apps/mobile/src/screens/CardDesignScreen.tsx` & `apps/mobile/src/screens/TemplatesScreen.tsx` — render `CardPreview` / bundled local artwork on Android as well as web (removing `Platform.OS === 'web'` gates that hid cards on Android).
- `apps/mobile/src/screens/CardEditorScreen.tsx` — pass a capture ref or hidden/live `ViewShot` for crisp 1080×1920 PNG export on Android and show loading/busy state while generating PNG/PDF so taps don't double-fire.
- `apps/mobile/src/lib/shareInvite.ts` — use `expo-clipboard` (`Clipboard.setStringAsync`) inside `copyTextSafe` on Android with `Share.share` fallback.
- `apps/mobile/src/lib/supabase.ts` — wire `AsyncStorage` into Supabase `auth.storage` on native Android so auth sessions persist across app restarts, and guard production URLs cleanly.
- `apps/mobile/src/lib/hostAuth.ts`, `apps/mobile/src/cards/useCardCatalog.ts`, `apps/mobile/src/screens/cards/useCardDetails.ts`, `apps/mobile/App.tsx` — hydrate and persist auth user, locale, published events, card details, and catalog via `device-storage.ts` on Android; add Android hardware `BackHandler` in `App.tsx`; wire `PrintScreen` download button to `savePrintCards`.
- `apps/mobile/src/shared/Screen.tsx` — wrap scrollable form content with `KeyboardAvoidingView` (`behavior={Platform.OS === 'ios' ? 'padding' : 'height'}`) for responsive keyboard handling on Android.
- `apps/mobile/app.json` & `apps/mobile/eas.json` — set app `icon`, `adaptiveIcon.foregroundImage`, `splash.image`, `android.versionCode: 2`, `android.softwareKeyboardLayoutMode: "resize"`, minimal permissions, and clean `preview` (APK) / `production` (AAB) profiles.
- `.agents/rules.project.md` — add `apps/mobile/tests/android-cards.test.mjs` to the `test:` command.
- `.gitignore` — ignore `artifacts/android/*.apk`.

### Data & API Changes
- None. All existing API routes in `apps/api` and public guest-web routes (`/i/[slug]`, `/e/[eventId]`) remain 100% unchanged.

### Migration & Rollback
- No database migrations. Every change is isolated to `apps/mobile` and reversible with a single `git revert`.

### Error Handling & Logging
- Never swallow export or storage errors silently: surface clear Bangla/English notices (`saveFailed`) in UI and log `console.warn` with `(designId, side, error.message)` without personal data or tokens.
- If remote API artwork is unreachable on Android, seamlessly render from bundled `apps/mobile/assets/cards/` assets.
- If `Sharing.isAvailableAsync()` is false on an unusual Android device, show the saved file path or fallback message instead of crashing.

### Test Plan
- New test file `apps/mobile/tests/android-cards.test.mjs` verifying:
  1. All 15 card specs have valid local bundled artwork or palette fallback.
  2. `card-svg-markup.ts` builds valid SVG/HTML for Front, Back, and Digital with all 5 traditions, QR code path, and strict HTML escaping of `<script>` / `&` / `"`.
  3. 2-page 5×7 print PDF HTML contains `@page { size: 5in 7in; margin: 0; }` and exactly 2 page containers (Front + Back).
  4. Native `save-cards.ts` exports `canDownload === true`.
  5. `device-storage.ts` persists and reads values cleanly via injected storage backend.
- Full regression suite: `node scripts/check-kit.mjs`, `node scripts/run-command.mjs type-check`, `node scripts/run-command.mjs test`, `node scripts/run-command.mjs build`, `npx expo-doctor` (18/18), and `eas build --platform android --profile preview` -> download & verify valid APK at `artifacts/android/digital-invitation.apk`.

## Tasks
- [x] Write failing unit tests in `apps/mobile/tests/android-cards.test.mjs` and register in `.agents/rules.project.md` (Stage 03).
- [x] Install Expo SDK 53 native packages (`expo-print`, `expo-sharing`, `expo-clipboard`, `@react-native-async-storage/async-storage`, `react-native-view-shot`) and verify `npx expo-doctor`.
- [x] Implement `device-storage.ts`, wire Android persistence in `App.tsx`, `supabase.ts`, `hostAuth.ts`, `useCardDetails.ts`, `useCardCatalog.ts`, and add Android `BackHandler` + `KeyboardAvoidingView`.
- [x] Implement bundled offline-first artwork (`card-assets.ts`), native `NativeCardSvg` + `CardPreview.tsx`, `card-svg-markup.ts`, Android `save-cards.ts` (PNG & 2-page 5×7 PDF), and Android clipboard copy (`shareInvite.ts`).
- [x] Enable native card previews on `TemplatesScreen.tsx` and `CardDesignScreen.tsx`, wire `PrintScreen` PDF export, and configure `app.json` icon/splash/versionCode + `eas.json` + `.gitignore`.
- [x] Run full verification (`check-kit`, `type-check`, `test`, `build`, `expo-doctor`), security diff audit (Stage 06), build standalone APK via EAS (`preview`), download to `artifacts/android/digital-invitation.apk`, and verify valid APK archive.

## Handoff
Released. EAS build `6bff6a23-c533-461d-b30d-c57bc4151b4c` finished cleanly; valid signed APK (`90,585,321` bytes) verified and saved at `artifacts/android/digital-invitation.apk`.
