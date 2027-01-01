# Spec 028: Remove Sacred Hands & Temple Parchment Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 014, 027

## Goal
Remove the **Sacred Hands & Temple Parchment** (`sacred-hands-temple` / `sacred_hands_temple`) animated template and its assets from `apps/mobile`, `apps/guest-web`, offline Android `WebView` (`animatedCardHtml.ts`), and `docs/public-invite/index.html`, leaving the remaining 17 animated cards intact.

## Acceptance Criteria
1. **Given** a user opens `TemplatesScreen` or `PreviewScreen` in `apps/mobile` or `/preview` in `apps/guest-web`, **when** the templates list loads, **then** `sacred-hands-temple` no longer appears and the remaining 17 animated templates render and pass all tests.

## Plan
1. Remove `SacredHandsTempleExperience.tsx` and its references in `InteractivePhonePreview.tsx` and `studioStore.ts`.
2. Remove `sacred-hands-temple` / `sacred_hands_temple` from `templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`, `DecorativeCardFrame.tsx`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
3. Remove `sacred-hands-temple` asset folders from `apps/mobile/assets/themes/` and `apps/guest-web/public/`.
4. Update `apps/mobile/tests/animated-templates.test.mjs` to assert 17 templates and absence of `sacred-hands-temple`.

## Out of Scope
- Modifying any of the remaining 17 animated templates.

## Security Notes
- Deletion only; no new user input or external endpoints introduced.
