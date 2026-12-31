# Spec 022: Offline-Ready Android WebView Animations & Self-Contained Share Links

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 013, 016, 019, 021

## Goal
Make ALL 14 animated card designs work **100% natively and offline inside the Android APK** (without depending on a Vercel server) AND make shared public invitation links **100% self-contained** (working on any phone browser via GitHub Pages `https://bijoykrishnasarker.github.io/Dawat-link/` with zero backend required).

## Acceptance Criteria
1. **Given** a user opens any of the 14 animated templates in `AnimatedCardPreviewModal` or Step 3 `PreviewScreen` on **Android APK**, **when** the preview renders, **then** it displays a real interactive `react-native-webview` loaded with self-contained HTML/CSS/JS (`buildAnimatedCardHtml`) for that exact template (cover → tap seal/curtain/door → animated inside reveal, couple names, parents, live countdown, ceremonies, venue, interactive RSVP, Bangla/English toggle, Replay) — with zero dependency on external Vercel URLs.
2. **Given** a user opens `PreviewScreen` on **Web**, **when** the preview renders, **then** it continues to show the live interactive animated preview (`iframe` to `/preview` on localhost or self-contained `srcDoc`).
3. **Given** a host publishes an invitation and lands on `ShareSheetScreen`, **when** they copy or share the link (WhatsApp, imo, Messenger, SMS, QR), **then** the URL points to `${WEB_SITE_ORIGIN}/?tpl=<studioId>&groom=<...>&bride=<...>&title=<...>&header=<...>&parents=<...>&date=<...>&time=<...>&venue=<...>&area=<...>&lang=<bn|en>` (with `WEB_SITE_ORIGIN` defaulting to `https://bijoykrishnasarker.github.io/Dawat-link` in `eas.json` for APK builds).
4. **Given** the repository is pushed to `main`, **when** GitHub Pages deploys `.github/workflows/deploy-pages.yml` from `docs/public-invite/index.html`, **then** opening any shared invitation URL on any phone browser renders the exact same 14-card animated invitation with all host details from the URL parameters.

## Reuse Notes
- `apps/mobile/src/lib/animatedPreviewUrl.ts` (`studioTemplateIdFor`, `AnimatedPreviewUrlParams`) — canonical template ID mapping for all 14 animated styles.
- `apps/mobile/src/lib/templateCatalog.ts` (`GUEST_TEMPLATES`) and `apps/mobile/src/lib/eventCatalog.ts` (`TEMPLATE_ANIMATIONS`).
- `apps/mobile/src/screens/ShareSheetScreen.tsx`, `apps/mobile/src/screens/CreateEventWizard.tsx`, `apps/mobile/App.tsx`.

## Plan
### Files to change
1. `apps/mobile/package.json`: Install `react-native-webview` (Expo SDK 53 compatible via `npx expo install react-native-webview`).
2. `apps/mobile/src/lib/animatedCardHtml.ts` (new): Pure TypeScript generator `buildAnimatedCardHtml(params)` that outputs a self-contained, responsive HTML5 interactive invitation for all **14 animated templates** (with each template's authentic theme palette, cover animation — 3D Jamdani Scroll unroll with rollers & tassels, Mughal Jali parting doors with swaying lanterns & garlands, crimson satin parting curtains, scratch-to-reveal palace, olive tulip envelope, 3D paper-cut gazebo, Bangla wax seal & heartbeat, rose gold Mughal tassel, burgundy velvet pocketfold, pearl arch, botanical curtain, royal lotus gatefold, dreamy lavender clouds, sacred hands temple parchment — plus golden confetti, live countdown, 3 ceremonies, interactive RSVP, Bangla/English switch, and Replay). Every dynamic string is HTML-escaped.
3. `apps/mobile/src/components/AnimatedCardPreviewModal.tsx`: On native Android/iOS (`Platform.OS !== 'web'`), render `<WebView originWhitelist={['*']} source={{ html }} javaScriptEnabled domStorageEnabled />` instead of the old single-particle placeholder! Keep `iframe` on web.
4. `apps/mobile/src/screens/PreviewScreen.tsx`: On native Android/iOS, render `<WebView originWhitelist={['*']} source={{ html }} javaScriptEnabled domStorageEnabled nestedScrollEnabled />` inside the responsive `liveFrame` so Step 3 shows the REAL interactive animated card live on Android too!
5. `apps/mobile/src/screens/CreateEventWizard.tsx`, `apps/mobile/App.tsx`, `apps/mobile/src/screens/ShareSheetScreen.tsx`: Carry the published draft's `animStyle`, `dateStr`, `timeStr`, `venueStr`, `landmarkStr`, `parents`, `religiousHeader`, and `cardLang` into `PublishedEventDraft` so `ShareSheetScreen` builds the self-contained shareable URL (`${WEB_SITE_ORIGIN}/?tpl=...&groom=...&bride=...&...`).
6. `apps/mobile/eas.json`: Update `EXPO_PUBLIC_WEB_URL` to `https://bijoykrishnasarker.github.io/Dawat-link`.
7. `docs/public-invite/index.html` (new) + `.github/workflows/deploy-pages.yml` (new): Static self-contained public invitation viewer page (reads `?tpl=&groom=&bride=&...` and renders all 14 animated cards) + GitHub Actions workflow to publish it to GitHub Pages automatically on push to `main`.
8. `apps/mobile/tests/animated-templates.test.mjs`: Add tests verifying `buildAnimatedCardHtml` escapes HTML and covers all 14 templates, `AnimatedCardPreviewModal` & `PreviewScreen` wire `WebView`, `ShareSheetScreen` builds self-contained query URLs, and `docs/public-invite/index.html` exists.

### Data & API changes
- None.

### Migration & Rollback
- Purely additive. Rollback via `git revert`.

### Error Handling & Logging
- Unknown `tpl` falls back to `jamdani-royal-scroll`. All user strings HTML-escaped (`&`, `<`, `>`, `"`, `'`) to prevent XSS.

### Test Plan
- Add failing tests in `apps/mobile/tests/animated-templates.test.mjs`, verify they fail, implement, run `check-kit`, `type-check`, `test`, `build`, then commit, push (after G3), and rebuild the Android APK!

## Tasks
- [x] Add failing tests in `apps/mobile/tests/animated-templates.test.mjs`
- [x] Install `react-native-webview` in `apps/mobile`
- [x] Create `apps/mobile/src/lib/animatedCardHtml.ts` (all 14 real animated card designs, HTML-escaped)
- [x] Wire `WebView` into `AnimatedCardPreviewModal.tsx` and `PreviewScreen.tsx` for Android/iOS
- [x] Wire self-contained share URLs into `CreateEventWizard.tsx`, `App.tsx`, `ShareSheetScreen.tsx`, and `eas.json`
- [x] Create `docs/public-invite/index.html` and `.github/workflows/deploy-pages.yml`
- [x] Verify `check-kit`, `type-check`, `test`, and `build`

## Out of Scope
- Hosting a paid backend server.

## Security Notes
- Strict HTML escaping on all dynamic strings in `buildAnimatedCardHtml` and `docs/public-invite/index.html` (`textContent` / `escapeHtml`). No `eval` or external untrusted scripts.

## Handoff
Implemented and verified locally. Waiting for user G3 before pushing to main (and user will say when to build APK).
