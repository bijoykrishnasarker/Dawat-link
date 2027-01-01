# Spec 036: Mehfil Royal Video Invitation Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 032, 035

## Goal
Build a brand-new 7-scene **Mehfil Royal Video (`mehfil-royal-video`)** cinematic video invitation card under `category: 'video'` (`Video Invitation`), branded exclusively with **DawatLink**:
1. Ivory floral envelope & oval pearl wax seal (*"It opens like a real letter"*)
2. Grand golden Mughal archway entrance & royal couple names (*"Your names, in royal style"*)
3. Bismillah & live ticking countdown (*"A live countdown to the big day"*)
4. Families & Our Story (with couple photo support)
5. The Celebrations (`Gaye Holud`, `Wedding`, `Walima Reception` + Google Maps)
6. Dress Code (`What to Wear` palette) & Gift Note (`A Gift If You Wish`)
7. Signature Royal Crimson RSVP Card (`Will You Join Us?`) & **DAWATLINK** Share Finale

## Acceptance Criteria
1. **Given** a guest or host opens `mehfil-royal-video` in `apps/guest-web` (`/preview?tpl=mehfil-royal-video`) or Android APK (`WebView`), **when** it plays, **then** all 7 scenes auto-advance with live countdown, interactive RSVP, Play/Pause, Replay, scrubber bar, and **DAWATLINK** branding only.
2. **Given** the host opens `TemplatesScreen` and selects `Video Invitation`, **when** the grid renders, **then** `Mehfil Royal Video` appears at #1 (22 total templates, 5 Video Invitation templates).

## Plan
1. Provision `mehfil-envelope.jpg` and `mehfil-palace.jpg` in `apps/guest-web/public/themes/mehfil-royal-video/` and `apps/mobile/assets/themes/mehfil-royal-video/`.
2. Create `apps/guest-web/src/components/MehfilRoyalVideoExperience.tsx`.
3. Wire `mehfil-royal-video` (`mehfil_royal_video`) at #1 across `studioStore.ts`, `InteractivePhonePreview.tsx`, `templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
4. Add Spec 036 test in `apps/mobile/tests/animated-templates.test.mjs`, and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Modifying existing 21 templates.

## Security Notes
- Dynamic user fields are rendered via React JSX text nodes or `escapeHtml`; zero third-party logos.
