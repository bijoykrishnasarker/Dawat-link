# Spec 026: Potchitro Bengali Folk-Art Scroll Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 023, 025

## Goal
Build a brand-new, authentic Bengali **Potchitro (Patachitra) Folk-Art Scroll** wedding invitation card (`potchitro-scroll`) matching the user's screen recording in exact serial order, with soft scroll-reveal animations, ornate Groom & Bride photo frames (`groomPhotoUrl`, `bridePhotoUrl`), 4 Bengali Hindu/traditional wedding celebrations (`Ashirbad`, `Gaye Holud`, `Biye`, `Bou Bhat`), Google Maps route buttons, interactive RSVP, and deep indigo Potchitro wedding boat finale — across `apps/guest-web`, `apps/mobile` (#1 in gallery, 17th animated template), offline Android `WebView` (`animatedCardHtml.ts`), and public GitHub Pages viewer (`docs/public-invite/index.html`).

## Acceptance Criteria
1. **Given** a guest or host opens `potchitro-scroll` in `apps/guest-web` (`/preview?tpl=potchitro-scroll`) or Android APK (`WebView` via `buildAnimatedCardHtml`), **when** they scroll through the card, **then** all 8 serial sections appear in exact order with soft animations:
   - **Section 1 (Indigo Patua Scroll Hero):** Deep indigo wall (`#1D2C59`) with wooden terracotta-gold rollers and hand-painted Potchitro Shubhodrishti scroll panel displaying couple names, date, venue, and area.
   - **Section 2 (Shubho Bibaho Card):** Warm cream parchment (`#FAF0D7`) with double crimson folk border, `শুভ বিবাহ / SHUBHO BIBAHO`, couple names, and parent lines.
   - **Section 3 (Families):** `THE GROOM'S FAMILY` & `THE BRIDE'S FAMILY` (Father & Mother).
   - **Section 4 (The Couple):** Ornate crimson-gold Potchitro photo frames for Groom & Bride (displaying uploaded `groomPhotoUrl` / `bridePhotoUrl` when provided, or monogram portraits) with bio captions and folk peacock divider.
   - **Section 5 (The Celebrations):** Interactive pill tabs (`Ashirbad` | `Gaye Holud` | `Biye` with `MAIN EVENT` badge | `Bou Bhat`) + Potchitro ceremony illustration + time, venue, and crimson `See the route` button.
   - **Section 6 (Where to Find Us):** Double-bordered venue cards with `Open in Google Maps` pill buttons.
   - **Section 7 (Will You Join Us? RSVP):** Double-bordered cream RSVP card with `Your name`, `Phone number`, `Joining | Maybe | Can't make it`, guest count, note, and `Send reply`.
   - **Section 8 (Indigo Footer & Wedding Boat Finale):** Deep indigo (`#1D2C59`), `THE CELEBRATION IS HERE`, script couple names, `Send on WhatsApp` + `Copy link`, and framed hand-painted Potchitro wedding boat (`Nouka`) on lotus waters.
2. **Given** the host opens `TemplatesScreen` or `PreviewScreen` in `apps/mobile`, **when** the templates list renders, **then** `Potchitro Folk Scroll` appears at #1 (17 total animated templates) with its Patua scroll cover art and works on both Web and Android APK.

## Plan
1. Generate 3 bespoke Bengali Patachitra folk-art illustrations (`potchitro-hero-scroll.jpg`, `potchitro-ceremony.jpg`, `potchitro-boat-finale.jpg`) and copy to `apps/guest-web/public/themes/potchitro-scroll/` and `apps/mobile/assets/themes/potchitro-scroll/`.
2. Create `apps/guest-web/src/components/PotchitroScrollExperience.tsx` implementing all 8 serial sections with soft scroll-reveal animations, couple photo frames (`groomPhotoUrl`, `bridePhotoUrl`), 4 celebration tabs (`Ashirbad`, `Gaye Holud`, `Biye`, `Bou Bhat`), Google Maps venue cards, interactive RSVP, and indigo wedding boat finale.
3. Register `potchitro-scroll` at #1 in `studioStore.ts`, `InteractivePhonePreview.tsx`, `templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`, `animatedCardHtml.ts`, and `docs/public-invite/index.html` (17 total animated templates).
4. Add regression tests in `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Modifying any of the existing 16 animated templates.
- Adding third-party brand logos/watermarks.

## Security Notes
- All dynamic fields are rendered via React JSX text nodes or `escapeHtml`; uploaded photo URIs are validated to `data:image/` / `https://` / `file://` only.

## Handoff
Implemented and verified locally. Live on localhost; waiting for G3 before pushing to main.
