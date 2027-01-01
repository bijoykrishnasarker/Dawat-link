# Spec 039: Conditional Tier Boxes After Event Selection & Clean Header Spacing

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 037, 038

## Goal
1. Move the Event dropdown cleanly below the maroon header arch (`marginTop: 42`) and refine the dropdown and 3-box styling (`borderRadius: 12`, crisp compact height).
2. Show the 3 tier boxes (**Basic**, **Premium**, **Video Invitation**) **only after the user selects a specific event** (`filter.length > 0`) from the dropdown; when `All Events` (`সব অনুষ্ঠান`) is active, hide the 3 boxes and display all cards cleanly.

## Acceptance Criteria
1. **Given** `TemplatesScreen` opens with `All Events` (`filter.length === 0`), **when** rendered, **then** the single Event dropdown sits below the maroon header arch without overlapping it, the 3 tier boxes are hidden, and all cards are shown.
2. **Given** the user selects a specific event (e.g. `Biye`), **when** the state updates (`filter.length > 0`), **then** the 3 sleek tier boxes (`Basic`, `Premium`, `Video Invitation`) appear directly below the dropdown and filter the selected event's cards by tier.

## Plan
1. Update `apps/mobile/src/screens/TemplatesScreen.tsx` (`hasEventSelected = filter.length > 0`, conditional `tierBoxesRow`, `dropdownRow` `marginTop: 42`, refined `borderRadius: 12` styling).
2. Update `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Changing template data or card animations.

## Security Notes
- Client-side UI layout and filter state only.
