# Spec 043: Mehfil Real-Time WebGL PBR Grand Entrance Stage

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 042

## Goal
Upgrade the Mehfil Grand Entrance inside `MehfilRoyalVideoExperience.tsx` with a real-time 60 FPS WebGL GLSL PBR + Canvas compositor stage (`MehfilPbrStage.tsx`) implementing:
- Procedural fBM noise (marble veins, gold relief, atmospheric haze)
- Normal maps (finite-difference surface normal perturbation)
- Roughness maps (GGX specular lobes across polished marble vs carved arch)
- HDRI golden-hour sunset sky dome & environment reflections
- Soft contact shadows on the palace steps
- Planar reflection on the polished marble floor (mirroring arch, lights & twirling couple)
- Subsurface scattering (warm backlit glow through the bride's crimson-gold veil & rose petals)
- Volumetric light god-rays streaming through the Mughal arch
- 3D bokeh/petal particles & multi-sample motion blur on the twirling bride & groom

## Acceptance Criteria
1. **Given** a user opens `mehfil-royal-video` and unseals the letter, **when** the Grand Entrance loads, **then** `MehfilPbrStage` renders the real-time WebGL PBR palace arch with volumetric light, planar reflections, soft shadows, SSS-lit twirling couple with motion blur, and floating particles at 60 FPS (with graceful fallback if WebGL is disabled).

## Plan
1. Create `apps/guest-web/src/components/MehfilPbrStage.tsx`.
2. Replace `TwirlingCoupleStage` with `MehfilPbrStage` in `apps/guest-web/src/components/MehfilRoyalVideoExperience.tsx`.
3. Add Spec 043 test in `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Adding external 3D npm dependencies (pure WebGL + Canvas2D keeps bundle fast and zero-dependency).

## Security Notes
- Pure client-side WebGL/Canvas rendering; no user input injected into GLSL.
