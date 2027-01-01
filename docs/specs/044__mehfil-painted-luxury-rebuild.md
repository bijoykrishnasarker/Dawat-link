# Spec 044: Mehfil Painted Luxury Video Card (Remove Procedural WebGL Stage)

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 041, 043

## Goal
Remove `MehfilPbrStage.tsx` (procedural WebGL/Canvas shapes) and replace it in `MehfilRoyalVideoExperience.tsx` with full-bleed, high-resolution painted Mughal palace, floral envelope, floral arch, and Bengali wedding couple artworks already in `apps/guest-web/public/themes/`, paired with smooth 3D letter-flap opening, cinematic Ken Burns palace zoom, and the continuous Mughal gold-bordered scroll + royal crimson RSVP card.

## Acceptance Criteria
1. **Given** a user opens `mehfil-royal-video`, **when** they tap the oval pearl seal, **then** the 3D V-flap opens smoothly into the real painted golden palace pavilion + painted couple grand entrance and full Mughal scroll with zero procedural WebGL or cartoon SVG figures.

## Plan
1. Delete `apps/guest-web/src/components/MehfilPbrStage.tsx`.
2. Rewrite `apps/guest-web/src/components/MehfilRoyalVideoExperience.tsx` using real painted artworks (`/themes/mehfil-royal-video/mehfil-envelope.jpg`, `/themes/shahi-mahal-palace/pavilion-holud.jpg`, `/themes/curzon-hall-video/curzon-parchment-couple.jpg`, `/themes/pearl-arch/hero-arch.jpg`, `/themes/bangla-illustrated/scene-2-hero.png`, `/themes/bangla-illustrated/scene-8-reception.png`).
3. Update `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Modifying other templates.

## Security Notes
- Static local assets and escaped JSX text only.
