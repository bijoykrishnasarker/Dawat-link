# Spec 033: Separate Normal, Premium & Video Animation Card Options

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 014, 032

## Goal
Separate the 21 digital invitation cards in `TemplatesScreen` into clear, dedicated category tabs/options requested by the user:
- **All** (all 21 cards)
- **Normal Card** (7 free interactive cards)
- **Premium Card** (10 premium interactive cards)
- **Video Animation** (4 cinematic auto-play video cards: `Pronoy`, `Patromohol`, `Patralekha`, `Curzon Hall`)

## Acceptance Criteria
1. **Given** a user opens `TemplatesScreen` in `apps/mobile`, **when** they tap `Normal Card`, `Premium Card`, `Video Animation`, or `All`, **then** the card grid filters immediately to only cards in that category, displaying live item counts and bilingual EN/BN labels while keeping search functional.
2. **Given** `GUEST_TEMPLATES` in `templateCatalog.ts`, **when** inspected by tests, **then** every template has a valid `category` (`'normal' | 'premium' | 'video'`) and all 3 categories are non-empty.

## Plan
1. Add `CardCategory = 'normal' | 'premium' | 'video'` and `category` to every entry in `GUEST_TEMPLATES` (`apps/mobile/src/lib/templateCatalog.ts`).
2. Add a horizontal category option bar (`All`, `Normal Card`, `Premium Card`, `Video Animation`) with counts in `apps/mobile/src/screens/TemplatesScreen.tsx` using existing `Chip` and `tokens.colors.*`.
3. Add regression test in `apps/mobile/tests/animated-templates.test.mjs` and run `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Changing card artwork or individual card animations.

## Security Notes
- Client-side UI filtering only; no network or auth changes.
