# Spec 034: Unified Event & Card Type Dropdowns on TemplatesScreen

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 033

## Goal
Replace the horizontal scrolling event chips (`সব অনুষ্ঠান`, `গায়ে হলুদ`, `আকদ / নিকাহ`, ...) and separate card-type chips on `TemplatesScreen` with a single compact, side-by-side **two-dropdown bar**:
1. **Event Dropdown** (`সব অনুষ্ঠান ▾` / `All Events ▾`)
2. **Card Type Dropdown** (`সব কার্ড (21) ▾` / `Normal Card` / `Premium Card` / `Video Animation`)

## Acceptance Criteria
1. **Given** a user opens `TemplatesScreen`, **when** the filter bar renders, **then** both the Event dropdown and Card Type dropdown appear side-by-side in one compact row (no horizontal chip row).
2. **Given** the user taps either dropdown, **when** they pick an option in the dropdown sheet, **then** the selection updates immediately and closes the sheet cleanly on both Web and Android.

## Plan
1. Replace both `ScrollView` chip rows in `apps/mobile/src/screens/TemplatesScreen.tsx` with a single `dropdownRow` containing two `Pressable` dropdown triggers and a token-styled `Modal` option sheet.
2. Add Spec 034 test in `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Changing template data or preview modal behavior.

## Security Notes
- Client-side UI state only.
