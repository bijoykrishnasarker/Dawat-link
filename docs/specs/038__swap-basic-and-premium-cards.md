# Spec 038: Swap Basic and Premium Card Tiers

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 033, 037

## Goal
Swap the **Basic (`normal`)** and **Premium (`premium`)** card assignments in `GUEST_TEMPLATES`:
- Move the 10 previously Premium cards (`royal-crimson-palace`, `crimson-tulip-olive`, `crimson-satin-curtain`, `paper-cut-gazebo`, `rose-gold-mughal`, `ever-after-burgundy`, `pearl-arch-linen`, `botanical-curtain-olive`, `royal-lotus-nikkah`, `lavender-cloud`) into **Basic** (`tier: 'Free'`, `category: 'normal'`).
- Move the 7 previously Free/Basic cards (`engineer-blueprint`, `nakshi-kantha-quilt`, `potchitro-scroll`, `shahi-mahal-palace`, `jamdani-royal-scroll`, `mughal-jali-archway`, `bangla-illustrated`) into **Premium** (`tier: 'Premium'`, `category: 'premium'`).
- Keep all 5 **Video Invitation** cards (`mehfil-royal-video`, `pronoy-video`, `patromohol-video`, `patralekha-video`, `curzon-hall-video`) in `category: 'video'`.

## Acceptance Criteria
1. **Given** the user opens `TemplatesScreen` and taps the `Basic` box, **when** cards render, **then** the 10 previously Premium cards appear under Basic (`Free`).
2. **Given** the user taps the `Premium` box, **when** cards render, **then** the 7 previously Free cards (`Blueprint Bridge`, `Nakshi Kantha Quilt`, `Potchitro Folk Scroll`, `Shahi Mahal Palace`, `Jamdani Royal Scroll`, `Mughal Jali Archway`, `Bangla Illustrated`) appear under Premium.

## Plan
1. Update `tier` and `category` in `apps/mobile/src/lib/templateCatalog.ts`.
2. Add assertion in `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Changing Video Invitation cards or card animations.

## Security Notes
- Static catalog metadata change only.
