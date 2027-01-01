# Spec 029: Engineer Blueprint Bridge Animated Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 023, 027

## Goal
Build a brand-new architectural **Blueprint (`engineer-blueprint`)** wedding invitation card modeled on the user's screen recording ("two families, one bridge"): golden sunset bridge hero → cyanotype blueprint grid Bismillah & blessings (`SCALE 1:1 · REV. FINAL`) → Groom's & Bride's families → The Couple (architectural Groom & Bride photo frames with bios) → The Celebrations (`Gaye Holud | Wedding | Reception` with white-on-blue wireframe schematic drawings & `See the route`) → Where to Find Us (`Open in Google Maps` cards) → Will You Join Us? (multi-day golden pill RSVP form) → Celebration Bridge Finale (`Send on WhatsApp` + `Copy link` + sunset bridge painting) across `apps/guest-web`, `apps/mobile` (#1 in gallery, 18 total animated templates), offline Android `WebView` (`animatedCardHtml.ts`), and `docs/public-invite/index.html`.

## Acceptance Criteria
1. **Given** a guest or host opens `engineer-blueprint` in `apps/guest-web` (`/preview?tpl=engineer-blueprint`) or Android APK (`WebView`), **when** they view and scroll the card, **then** all serial sections render with cyanotype blueprint grid styling, golden gear accents, Groom/Bride photo support, 3 celebration tabs, Google Maps links, multi-day RSVP, and sunset bridge hero/finale.
2. **Given** the host opens `TemplatesScreen` or `PreviewScreen` in `apps/mobile`, **when** the templates list loads, **then** `Blueprint Bridge` appears at #1 (18 total animated templates) with its bridge cover art.

## Plan
1. Generate 2 bespoke sunset suspension bridge illustrations (`blueprint-hero.jpg`, `blueprint-finale.jpg`) and copy them to `apps/guest-web/public/themes/engineer-blueprint/` and `apps/mobile/assets/themes/engineer-blueprint/`.
2. Create `apps/guest-web/src/components/EngineerBlueprintExperience.tsx`.
3. Wire `engineer-blueprint` (`engineer_blueprint`) at #1 across `studioStore.ts`, `InteractivePhonePreview.tsx`, `templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
4. Add regression tests in `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Modifying existing 17 animated templates.

## Security Notes
- Dynamic user fields are rendered via React JSX text nodes or `escapeHtml`; no third-party watermarks or external scripts.
