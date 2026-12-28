# 015: Live Animated Card Preview with User Details in PreviewScreen

Extends: 014
Mode: Full
Owner: bijoykrishnasarker
Stage: 07-finish

## Goal
Allow hosts on Step 3 (`PreviewScreen`) of `CreateEventWizard` to launch `AnimatedCardPreviewModal` with their chosen animated template (`draft.animStyle`) and their actual entered names, event title, date, time, venue, and map URL before publishing.

## Acceptance Criteria
1. **Given** a host reaches `PreviewScreen` after entering event details, **When** the screen renders, **Then** a "Play Live Animation / লাইভ অ্যানিমেশন দেখুন" button appears below the card preview without altering the existing layout or Publish/Edit buttons.
2. **Given** the host taps "Play Live Animation / লাইভ অ্যানিমেশন দেখুন", **When** `AnimatedCardPreviewModal` opens, **Then** it renders using `draft.animStyle` and displays the host's entered bride/groom names, event title, date, time, venue, and Google Maps link in the selected card language (`bn`/`en`).
3. **Given** all existing checks (`check-kit`, `type-check`, `test`, `build`), **When** run, **Then** all tests pass alongside a new test verifying `PreviewScreen` wires `AnimatedCardPreviewModal` with `draft` fields.

## Out of Scope
- Changing the 12 animation designs or existing `PreviewScreen` Publish/Edit flows.

## Security & Dependency Notes
- No new dependencies, API routes, or secrets.

## Reuse Notes
- Reuse `AnimatedCardPreviewModal` (`apps/mobile/src/components/AnimatedCardPreviewModal.tsx`).
- Reuse `eventNames` (`apps/mobile/src/lib/publishEvent.ts`) and `cardNames` (`apps/mobile/src/screens/create/CardThumb.tsx`).

## Plan
- **Files to change:**
  - `apps/mobile/src/screens/PreviewScreen.tsx` — add `isAnimOpen` state, a "লাইভ অ্যানিমেশন দেখুন ✨ / Play Live Animation ✨" `Button` (`variant="outline"`) below `InvitationPreview`, and render `AnimatedCardPreviewModal` populated with `draft.animStyle` and the host's live entered names, event title, date, time, venue, and map URL.
  - `apps/mobile/tests/animated-templates.test.mjs` — add Stage 03 unit test verifying `PreviewScreen.tsx` wires `AnimatedCardPreviewModal` with `draft.animStyle`.
- **Data/API/Migration:** None.
- **Error Handling & Logging:** Graceful fallback to sample display strings if a field is empty.

## Tasks
- [x] Add failing test in `apps/mobile/tests/animated-templates.test.mjs` (Stage 03).
- [x] Wire `AnimatedCardPreviewModal` + button in `apps/mobile/src/screens/PreviewScreen.tsx` (Stage 04).
- [x] Run `check-kit`, `type-check`, `test`, `build`, commit & push (Stages 05–07).

## Handoff
Released. `PreviewScreen` now launches `AnimatedCardPreviewModal` with the host's live entered details and selected `draft.animStyle`.
