# Spec 035: Event-Based Card Filtering with Basic, Premium & Video Invitation Tiers

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 033, 034

## Goal
Make the Event dropdown on `TemplatesScreen` dynamically filter cards based on the selected event (e.g. `Biye`, `Gaye Holud`, `Akd / Nikah`, `Walima`, `Birthday`, `Engagement`, etc.), and then let the user narrow those event cards by tier in the second dropdown: **Basic**, **Premium**, or **Video Invitation** (with live per-event counts).

## Acceptance Criteria
1. **Given** a user selects an event (e.g. `Biye` or `Gaye Holud`) in the Event dropdown on `TemplatesScreen`, **when** the grid updates, **then** only cards tagged for that event appear, and the second dropdown's counts (`All`, `Basic`, `Premium`, `Video Invitation`) update dynamically for that event.
2. **Given** `GUEST_TEMPLATES` in `templateCatalog.ts`, **when** checked against every `EventId` in `EVENTS`, **then** every template has a non-empty `events: EventId[]` list and every event has matching cards.

## Plan
1. Add `events: EventId[]` to `GuestTemplate` and tag all 21 templates in `apps/mobile/src/lib/templateCatalog.ts`.
2. Update `apps/mobile/src/screens/TemplatesScreen.tsx` to filter by `filter` (selected event) first, compute live `Basic`, `Premium`, and `Video Invitation` counts on the event-filtered set, and filter the grid by both dropdowns + search query.
3. Update `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Changing individual card designs or animations.

## Security Notes
- Client-side filtering only.
