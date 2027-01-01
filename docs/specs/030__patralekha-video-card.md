# Spec 030: Patralekha Burgundy Embossed Video Invite Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 025, 029

## Goal
Build a brand-new cinematic **Patralekha Video Invite (`patralekha-video`)** 6-scene auto-play wedding invitation card modeled on the user's screen recording: deep burgundy embossed damask scalloped envelope & ivory-gold wax seal unsealing → Bismillah & "You're cordially invited" with golden rings → "The Wedding of Groom & Bride" → Families & Nikah blessing → "The Event" venue & stylized date/time block with Google Maps → Closing Share & RSVP finale — across `apps/guest-web`, `apps/mobile` (#1 in gallery, 19 total animated templates), offline Android `WebView` (`animatedCardHtml.ts`), and `docs/public-invite/index.html`.

## Acceptance Criteria
1. **Given** a guest or host opens `patralekha-video` in `apps/guest-web` (`/preview?tpl=patralekha-video`) or Android APK (`WebView`), **when** it plays, **then** all 6 burgundy embossed video scenes auto-advance with a timeline scrubber bar, Play/Pause, Replay, dynamic couple/venue/date fields, and zero third-party watermarks.
2. **Given** the host opens `TemplatesScreen` or `PreviewScreen` in `apps/mobile`, **when** the templates list loads, **then** `Patralekha Video Invite` appears at #1 (19 total animated templates) with its burgundy wax-seal cover art.

## Plan
1. Generate 2 bespoke burgundy damask artworks (`patralekha-envelope.jpg`, `patralekha-damask-bg.jpg`) and copy to `apps/guest-web/public/themes/patralekha-video/` and `apps/mobile/assets/themes/patralekha-video/`.
2. Create `apps/guest-web/src/components/PatralekhaVideoExperience.tsx`.
3. Wire `patralekha-video` (`patralekha_video`) at #1 across `studioStore.ts`, `InteractivePhonePreview.tsx`, `templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
4. Update `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Modifying existing 18 animated templates.

## Security Notes
- Dynamic user fields are rendered via React JSX text nodes or `escapeHtml`; no third-party watermarks or external scripts.
