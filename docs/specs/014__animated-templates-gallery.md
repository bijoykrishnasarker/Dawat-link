# 014: Restore 12 Animated Video-Style Templates in Mobile Gallery

Extends: 013
Mode: Full
Owner: bijoykrishnasarker
Stage: 07-finish

## Goal
Display the 12 animated video-style wedding templates (`GUEST_TEMPLATES` from commit `eac41d2`) in `TemplatesScreen` inside the mobile app (`apps/mobile`), while keeping the existing static `remoteCards` and `PRINTED_CARDS` blocks commented out (not deleted) so they can be restored anytime.

## Acceptance Criteria
1. **Given** a user opens the Templates tab (`TemplatesScreen`) on web or Android, **When** the grid renders, **Then** all 12 `GUEST_TEMPLATES` (`Sacred Hands & Temple Parchment`, `Royal Crimson Palace & Scratch Reveal`, `Crimson Tulip & Olive Envelope`, `Crimson Satin Curtain & Ivory Arch`, `Paper-Cut Gazebo & Slate Bows`, `Bangla Illustrated & Wax Seal`, `Rose Gold Mughal Tassel`, `Ever After Burgundy & Gold`, `Pearl Arch & Floral Linen`, `Botanical Curtain & Olive Seal`, `Royal Lotus Biye (বিয়ে)`, `Lavender Cloud & Wax Seal`) render with their cover artwork (`ANIMATION_COVERS`), tier pill, and search filtering.
2. **Given** the existing `remoteCards` and `printed` (`PRINTED_CARDS`) rendering blocks in `TemplatesScreen.tsx`, **When** inspected in source, **Then** they are preserved as commented-out JSX/code (not deleted).
3. **Given** a user taps any of the 12 animated templates in `TemplatesScreen`, **When** selected, **Then** `AnimatedCardPreviewModal` opens with that template's exact `AnimationStyleKey` (`TEMPLATE_ANIMATIONS`) and includes a "Use This Design" action to start `CreateEventWizard` with that template's `variant` and `templateId`.
4. **Given** all existing automated checks (`check-kit`, `type-check`, `test`, `build`), **When** run, **Then** all 32+ tests pass without regression.

## Out of Scope
- Deleting `remoteCards`, `PRINTED_CARDS`, or `apps/mobile/assets/cards/`.
- Redesigning `AnimatedCardPreviewModal` or `guest-web` routes.

## Security & Dependency Notes
- No new dependencies, API routes, or secrets.

## Reuse Notes
- Reuse `GUEST_TEMPLATES` from `apps/mobile/src/lib/templateCatalog.ts`.
- Reuse `ANIMATION_COVERS` & `FALLBACK_COVER` from `apps/mobile/src/lib/animationCovers.ts`.
- Reuse `TEMPLATE_ANIMATIONS` from `apps/mobile/src/lib/eventCatalog.ts`.
- Reuse `AnimatedCardPreviewModal` from `apps/mobile/src/components/AnimatedCardPreviewModal.tsx` and `CardTile` from `apps/mobile/src/screens/CardTile.tsx`.

## Plan

### Files to Change
- `apps/mobile/src/components/AnimatedCardPreviewModal.tsx` — add optional `onUseTemplate?: () => void` and `useLabel?: string` props so users can start creating an invitation directly from the animated preview modal.
- `apps/mobile/src/screens/TemplatesScreen.tsx` — comment out (do not delete) the `remoteCards` and `printed` grid blocks; render all 12 `GUEST_TEMPLATES` using `ANIMATION_COVERS[TEMPLATE_ANIMATIONS[tpl.id]]` inside `CardTile`, and open `AnimatedCardPreviewModal` when tapped (passing `onUseTemplate` to launch `CreateEventWizard`).
- `apps/mobile/src/screens/CreateEventWizard.tsx` & `apps/mobile/App.tsx` — accept optional `initialTemplateId` / `onSelectGuestTemplate` so picking any of the 12 animated templates sets `draft.templateId` and `draft.animStyle` cleanly alongside `variant`.
- `apps/mobile/tests/animated-templates.test.mjs` & `.agents/rules.project.md` — add Stage 03 unit tests verifying all 12 `GUEST_TEMPLATES` have valid `TEMPLATE_ANIMATIONS` + `ANIMATION_COVERS` mappings, `TemplatesScreen.tsx` renders `GUEST_TEMPLATES` while keeping `remoteCards`/`printed` commented out, and `AnimatedCardPreviewModal` supports `onUseTemplate`.

### Data & API Changes
- None.

### Migration & Rollback
- Zero DB/API changes. Commented-out `remoteCards` and `printed` JSX blocks remain intact in `TemplatesScreen.tsx` for instant rollback.

### Error Handling & Logging
- Fall back to `FALLBACK_COVER` if any cover lookup is missing; no silent catches.

### Test Plan
- Stage 03 failing tests in `apps/mobile/tests/animated-templates.test.mjs`.
- Run `node scripts/check-kit.mjs`, `node scripts/run-command.mjs type-check`, `node scripts/run-command.mjs test`, and `node scripts/run-command.mjs build`.

## Tasks
- [x] Write failing tests in `apps/mobile/tests/animated-templates.test.mjs` and register in `.agents/rules.project.md` (Stage 03).
- [x] Add `onUseTemplate` action to `AnimatedCardPreviewModal.tsx`.
- [x] Comment out `remoteCards` & `printed` in `TemplatesScreen.tsx` and render the 12 `GUEST_TEMPLATES` + modal trigger.
- [x] Wire `initialTemplateId` / `onSelectGuestTemplate` through `App.tsx` and `CreateEventWizard.tsx`.
- [x] Verify `check-kit`, `type-check`, `test`, `build`, commit & push.

## Handoff
Released. 12 animated templates (`GUEST_TEMPLATES`) are live in `TemplatesScreen` with `AnimatedCardPreviewModal` and `CreateEventWizard` wiring; previous `remoteCards` and `printed` blocks are preserved commented out.
