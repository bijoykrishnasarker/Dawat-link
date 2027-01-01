# Spec 040: Move Royal Lotus Biye to Video Invitation Category

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 038

## Goal
Move `Royal Lotus Biye (বিয়ে)` (`royal-lotus-nikkah`) from `normal` (Basic) to `video` (Video Invitation) in `GUEST_TEMPLATES`, resulting in 9 Basic, 7 Premium, and 6 Video Invitation cards.

## Acceptance Criteria
1. **Given** `GUEST_TEMPLATES`, **when** filtered by `category === 'video'`, **then** `royal-lotus-nikkah` is included (6 total Video Invitation cards, 9 Basic, 7 Premium).

## Plan
1. Change `royal-lotus-nikkah` `category` to `'video'` in `apps/mobile/src/lib/templateCatalog.ts`.
2. Update counts in `apps/mobile/tests/animated-templates.test.mjs` and run `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Changing card artwork or animations.

## Security Notes
- Static catalog category change only.
