# Spec 032: Pronoy Crimson & Ivory Botanical Video Invite Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 030, 031

## Goal
Build a brand-new cinematic **Pronoy Video Invite (`pronoy-video`)** 7-scene auto-play wedding invitation card modeled on the user's screen recording, branded exclusively with **DawatLink** (zero third-party watermarks):
1. Deep crimson velvet `Save the Date` with botanical line-art corners
2. Crimson `Bismillah` & intertwined couple monogram crest
3. Warm ivory-gold botanical Surah Ar-Rum 30:21 verse card
4. `Groom Family` botanical card with Groom photo frame
5. `Bride Family` botanical card with Bride photo frame
6. Formal wedding invitation with Groom & Bride names, date, time, venue & `Open in Google Maps`
7. **DawatLink** closing share screen (`Send on WhatsApp`, `Copy link`, `Replay Video`)

## Acceptance Criteria
1. **Given** a guest or host opens `pronoy-video` in `apps/guest-web` (`/preview?tpl=pronoy-video`) or Android APK (`WebView`), **when** it plays, **then** all 7 scenes auto-advance with Play/Pause, Replay, scrubber bar, Groom/Bride photo support, and **DawatLink** branding only.
2. **Given** the host opens `TemplatesScreen` or `PreviewScreen` in `apps/mobile`, **when** the templates list loads, **then** `Pronoy Video Invite` appears at #1 (21 total animated templates).

## Plan
1. Provision `pronoy-cover.png` in `apps/guest-web/public/themes/pronoy-video/` and `apps/mobile/assets/themes/pronoy-video/`.
2. Create `apps/guest-web/src/components/PronoyVideoExperience.tsx`.
3. Wire `pronoy-video` (`pronoy_video`) at #1 across `studioStore.ts`, `InteractivePhonePreview.tsx`, `templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
4. Add Spec 032 test in `apps/mobile/tests/animated-templates.test.mjs`, and run `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Modifying existing 20 animated templates.

## Security Notes
- Dynamic user fields are rendered via React JSX text nodes or `escapeHtml`; zero third-party logos or external scripts.
