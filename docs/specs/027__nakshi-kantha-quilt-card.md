# Spec 027: Nakshi Kantha Hand-Stitched Quilt Animated Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 023, 026

## Goal
Build a brand-new traditional Bengali **Nakshi Kantha Hand-Stitched Quilt** wedding invitation card (`nakshi-kantha-quilt`) matching the user's screen recording in exact serial order, with subtle running-stitch textures, embroidered Groom & Bride photo frames (`groomPhotoUrl`, `bridePhotoUrl`), 3 interactive celebration tabs (`Gaye Holud`, `Wedding`, `Reception`), Google Maps venue cards, multi-day RSVP form (`Which days will you come?`), and midnight starry embroidered river boat finale — across `apps/guest-web`, `apps/mobile` (#1 in gallery, 18th animated template), offline Android `WebView` (`animatedCardHtml.ts`), and public GitHub Pages viewer (`docs/public-invite/index.html`).

## Acceptance Criteria
1. **Given** a guest or host opens `nakshi-kantha-quilt` in `apps/guest-web` (`/preview?tpl=nakshi-kantha-quilt`) or Android APK (`WebView`), **when** they view and scroll the card, **then** all 8 serial sections appear in exact order with soft animations: Nakshi Kantha embroidered cover → Bismillah & Blessings → Groom's & Bride's Families → The Couple (stitched Groom & Bride photo frames) → The Celebrations (`Gaye Holud | Wedding | Reception` + `See the route`) → Where to Find Us (`Open in Google Maps`) → Will You Join Us? (RSVP with multi-day attendance pills) → Midnight Embroidered River Boat Finale (`Send on WhatsApp` + `Copy link`).
2. **Given** the host opens `TemplatesScreen` or `PreviewScreen` in `apps/mobile`, **when** the templates list renders, **then** `Nakshi Kantha Quilt` appears at #1 (18 total animated templates) with its embroidered cover art and works on both Web and Android APK.

## Plan
1. Generate 3 bespoke Nakshi Kantha embroidered illustrations (`nakshi-cover.jpg`, `nakshi-ceremony.jpg`, `nakshi-night-boat.jpg`) and copy to `apps/guest-web/public/themes/nakshi-kantha-quilt/` and `apps/mobile/assets/themes/nakshi-kantha-quilt/`.
2. Create `apps/guest-web/src/components/NakshiKanthaExperience.tsx` implementing all 8 serial sections.
3. Register `nakshi-kantha-quilt` at #1 across `studioStore.ts`, `InteractivePhonePreview.tsx`, `templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
4. Add regression tests in `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Modifying existing 17 animated templates.

## Security Notes
- All dynamic fields are rendered via React JSX text nodes or `escapeHtml`; uploaded photo URIs are validated.
