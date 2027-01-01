# Spec 031: Patromohol Champagne Gold Video Invite Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 025, 030

## Goal
Build a brand-new cinematic **Patromohol Video Invite (`patromohol-video`)** 6-scene auto-play wedding invitation card modeled on the user's screen recording, branded exclusively with **DawatLink** (zero third-party watermarks): champagne-gold floral embossed envelope & gold wax seal → Quran 78:8 inner card (*"And We Created You In Pairs"*) → parting champagne silk curtains + crystal chandelier + velvet ring box revealing *"You are invited to the reception of"* Groom & Bride → Families & wedding blessing → *"Your blessing is the gift we hold dearest"* date, time, venue & Google Maps → DawatLink closing share screen (`Send on WhatsApp` + `Copy link`).

## Acceptance Criteria
1. **Given** a guest or host opens `patromohol-video` in `apps/guest-web` (`/preview?tpl=patromohol-video`) or Android APK (`WebView`), **when** it plays, **then** all 6 champagne-gold scenes auto-advance with Play/Pause, Replay, scrubber bar, chandelier + curtains + ring box visuals, and **DawatLink** branding (zero `Biyer Pata` references anywhere in the repo).
2. **Given** the host opens `TemplatesScreen` or `PreviewScreen` in `apps/mobile`, **when** the templates list loads, **then** `Patromohol Video Invite` appears at #1 (20 total animated templates).

## Plan
1. Provision champagne floral envelope & linen assets in `apps/guest-web/public/themes/patromohol-video/` and `apps/mobile/assets/themes/patromohol-video/`.
2. Create `apps/guest-web/src/components/PatromoholVideoExperience.tsx`.
3. Wire `patromohol-video` (`patromohol_video`) at #1 across `studioStore.ts`, `InteractivePhonePreview.tsx`, `templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
4. Add Spec 031 test + zero-third-party-watermark check in `apps/mobile/tests/animated-templates.test.mjs`, and run `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Modifying existing 19 animated templates.

## Security Notes
- Dynamic user fields are rendered via React JSX text nodes or `escapeHtml`; zero third-party logos or external scripts.
