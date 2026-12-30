# Spec 019: Jamdani Royal Scroll & Mughal Jali Archway Animated Templates

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 014, 016

## Goal
Add two new interactive 3D animated wedding invitation templates across `apps/guest-web` and `apps/mobile` (expanding the animated gallery from 12 to 14 templates):
1. **Jamdani Royal Scroll (`jamdani-royal-scroll`)**: Deep royal maroon velvet + gold Jamdani weave, rotating mandalas, ambient gold dust & rose petals, 3D unrolling parchment between metallic gold rollers & swaying tassels, pulsing gold wax seal (`শুভ বিবাহ`), golden confetti burst, Bismillah, couple names & parents, countdown timer, ceremony timeline, interactive RSVP, Replay Scroll, and Bangla/English toggle.
2. **Mughal Jali Archway (`mughal-jali-archway`)**: Deep royal emerald + copper/champagne gold Mughal Jali lattice archway doors that swing open on tap, hanging marigold/jasmine garlands & swaying glowing lanterns (Fanush), rotating golden mandala, ambient rose/marigold petals & shimmer dust, copper seal, champagne confetti burst, full inside invitation (Bismillah, couple names & parents, countdown, ceremony timeline, interactive RSVP), Replay Gate, and Bangla/English toggle.

## Acceptance Criteria
1. **Given** a request to `/preview?tpl=jamdani-royal-scroll` or `/e/[slug]` with `jamdani-royal-scroll`, **when** the page loads, **then** it renders the closed 3D Jamdani Royal Scroll (maroon velvet, gold rollers, tassels, wax seal); tapping the seal triggers confetti and unrolls the scroll with the host's live details, countdown, ceremonies, RSVP, and working Bangla/English + Replay controls.
2. **Given** a request to `/preview?tpl=mughal-jali-archway` or `/e/[slug]` with `mughal-jali-archway`, **when** the page loads, **then** it renders the closed emerald Mughal Jali Archway doors with swaying lanterns, garlands, and copper seal; tapping the seal triggers champagne confetti and swings the Jali doors open to reveal the host's live details, countdown, ceremonies, RSVP, and working Bangla/English + Replay Gate controls.
3. **Given** a host opens the Cards gallery (`TemplatesScreen`) or Step 3 live design switcher (`PreviewScreen`) in `apps/mobile`, **when** the templates list renders, **then** all 14 animated templates (the existing 12 + `Jamdani Royal Scroll` + `Mughal Jali Archway`) appear with cover artwork, open their real interactive animated preview when tapped, and can be selected, live-edited, and published to `ShareSheetScreen`.

## Reuse Notes
- `apps/guest-web/src/components/InteractivePhonePreview.tsx` — mounts each animated experience by `template.id` and passes `event`, `locale`, `onOpenedChange`, `resetTrigger`.
- `apps/guest-web/src/lib/studioStore.ts` (`STUDIO_TEMPLATES`) — canonical template metadata registry for `guest-web`.
- `apps/mobile/src/lib/templateCatalog.ts` (`GUEST_TEMPLATES`), `apps/mobile/src/lib/eventCatalog.ts` (`TEMPLATE_ANIMATIONS`), `apps/mobile/src/lib/animationCovers.ts` (`ANIMATION_COVERS`), `apps/mobile/src/lib/animatedPreviewUrl.ts` (`ANIM_STYLE_TO_STUDIO_TPL`), `apps/mobile/src/components/AnimatedCardPreviewModal.tsx` (`ANIMATION_STYLES`).

## Plan
### Files to change
1. Cover art assets (generated via `image-generator` or high-craft SVG/PNG saved to both `apps/guest-web/public/themes/` and `apps/mobile/assets/themes/`):
   - `jamdani-royal-scroll/cover.png`
   - `mughal-jali-archway/cover.png`
2. `apps/guest-web/src/components/JamdaniRoyalScrollExperience.tsx` (new): Full interactive 3D Jamdani Royal Scroll React component (maroon velvet + Jamdani weave + rotating mandalas + ambient gold dust/petals canvas + metallic gold rollers & swaying tassels + pulsing gold wax seal + golden confetti + smooth unroll + Bismillah, couple names, parents, live countdown, 3 ceremonies, interactive RSVP, Bangla/English toggle, Replay Scroll).
3. `apps/guest-web/src/components/MughalJaliArchwayExperience.tsx` (new): Full interactive 3D Mughal Jali Archway React component (deep emerald + rotating golden mandala + ambient petals/dust canvas + swaying lanterns & marigold/jasmine garlands + 3D parting copper-gold Jali lattice archway doors + pulsing copper seal + champagne confetti + Bismillah, couple names, parents, live countdown, 3 ceremonies, interactive RSVP, Bangla/English toggle, Replay Gate).
4. `apps/guest-web/src/lib/studioStore.ts`: Add `jamdani-royal-scroll` and `mughal-jali-archway` to `STUDIO_TEMPLATES` (at the top so the user sees them immediately!).
5. `apps/guest-web/src/components/InteractivePhonePreview.tsx`: Route `jamdani-royal-scroll` -> `JamdaniRoyalScrollExperience` and `mughal-jali-archway` -> `MughalJaliArchwayExperience`.
6. `apps/mobile/src/components/AnimatedCardPreviewModal.tsx`: Add `'jamdani_royal_scroll'` and `'mughal_jali_archway'` to `AnimationStyleKey`, `ANIMATION_STYLES`, and cover image mapping.
7. `apps/mobile/src/lib/templateCatalog.ts`, `apps/mobile/src/lib/eventCatalog.ts`, `apps/mobile/src/lib/animationCovers.ts`, `apps/mobile/src/lib/animatedPreviewUrl.ts`: Register both templates in `GUEST_TEMPLATES`, `TEMPLATE_ANIMATIONS`, `ANIMATION_COVERS`, and `ANIM_STYLE_TO_STUDIO_TPL`.
8. `apps/mobile/tests/animated-templates.test.mjs`: Update count to 14 and add tests verifying both new experiences, catalog registrations, and preview URLs.

### Data & API changes
- None.

### Migration & Rollback
- Purely additive templates. Rollback via `git revert`.

### Error Handling & Logging
- Missing event fields fall back to clean sample values (`Adnan & Maisha` / host input). No PII logged.

### Test Plan
- Update & add failing tests in `apps/mobile/tests/animated-templates.test.mjs`, verify they fail, implement, then run `check-kit`, `type-check`, `test`, and `build`.

## Tasks
- [x] Add failing tests for `jamdani-royal-scroll` and `mughal-jali-archway` in `apps/mobile/tests/animated-templates.test.mjs`
- [x] Generate cover images for `jamdani-royal-scroll` and `mughal-jali-archway` and save to `apps/guest-web/public/themes/` and `apps/mobile/assets/themes/`
- [x] Create `apps/guest-web/src/components/JamdaniRoyalScrollExperience.tsx`
- [x] Create `apps/guest-web/src/components/MughalJaliArchwayExperience.tsx`
- [x] Register both templates in `studioStore.ts` and `InteractivePhonePreview.tsx`
- [x] Register both templates in `apps/mobile` (`templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`)
- [x] Run `check-kit`, `type-check`, `test`, and `build`

## Out of Scope
- Modifying any of the existing 12 animated templates.
- Adding new backend API endpoints or database migrations.

## Security Notes
- All dynamic host fields (`groomName`, `brideName`, `venueName`, `religiousHeader`, etc.) are rendered via React JSX text nodes only (no `dangerouslySetInnerHTML`, no external CDN scripts).

## Handoff
Implemented and verified. Live on localhost; waiting for G3 before pushing to remote.
