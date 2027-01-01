# Spec 037: Single Event Dropdown + 3 Tier Boxes (Basic, Premium, Video Invitation)

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 034, 035

## Goal
Update `TemplatesScreen` to match the user's exact layout sequence:
1. One single full-width **Event Dropdown** (defaults to `সব অনুষ্ঠান` / `All Events`; opens full event list on tap).
2. Directly below it, **3 equal-width selectable boxes**: **Basic** (`বেসিক`), **Premium** (`প্রিমিয়াম`), and **Video Invitation** (`ভিডিও ইনভিটেশন`) with live per-event counts.
3. Selecting any box strictly displays only that tier's cards for the selected event (Basic → Basic cards, Premium → Premium cards, Video Invitation → Video Invitation cards).

## Acceptance Criteria
1. **Given** a user opens `TemplatesScreen`, **when** it renders, **then** a single Event dropdown showing `সব অনুষ্ঠান` / `All Events` appears above 3 tier boxes (`Basic`, `Premium`, `Video Invitation`).
2. **Given** the user selects an event and taps `Basic`, `Premium`, or `Video Invitation`, **when** the grid updates, **then** only cards matching both the selected event and the selected tier box are shown.

## Plan
1. Update `apps/mobile/src/screens/TemplatesScreen.tsx` to render a single Event dropdown + 3-box `tierBoxesRow` (`normal` / `premium` / `video`) using `tokens.colors.*`.
2. Update `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Changing individual card designs or event catalog data.

## Security Notes
- Client-side UI state only.
