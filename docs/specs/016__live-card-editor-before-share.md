# Spec 016: Live Card Editor & Real Animated Preview Before Share

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 015

## Goal
1. Make every one of the 12 animated cards show its **exact video-based cover → click → inside animated design** inside the mobile app's live preview (matching `apps/guest-web`'s 12 `*Experience.tsx` components).
2. Right before `ShareSheetScreen`, turn Step 3 (`PreviewScreen`) into a **Live Card Design & Text Editor + Real Interactive Output Preview** so the user can switch among all 12 animated designs, edit all card text fields inline, tap the cover to watch the real inside animation with their edited details, and then publish to `ShareSheetScreen`.

## Acceptance Criteria
1. **Given** a request to `/preview` on `apps/guest-web` with query parameters (`tpl`, `groom`, `bride`, `title`, `header`, `parents`, `date`, `time`, `venue`, `area`, `lang`, `maps`), **when** the page renders, **then** it renders `InteractivePhonePreview` in full-bleed `embedded` mode (no outer iPhone bezel) with the matching animated template out of all 12 templates and the supplied live details, where clicking the cover reveals the real inside animated design.
2. **Given** a user opens `AnimatedCardPreviewModal` in `apps/mobile` for any of the 12 animated templates on web, **when** the modal is visible, **then** it embeds `${WEB_SITE_ORIGIN}/preview?...` with the template's `templateId` and the user's live details so clicking the cover plays the exact video-based inside animation.
3. **Given** a host reaches Step 3 (`PreviewScreen`, right before `ShareSheetScreen`), **when** the screen renders, **then** it displays the live card output at the top (showing the real interactive animated card on web, or `InvitationPreview` on native), a `"বাংলা" / "English"` language switch, and a `"লাইভ অ্যানিমেশন দেখুন ✨" / "Play Live Animation ✨"` button.
4. **Given** the host is on `PreviewScreen`, **when** they tap any of the 12 animated templates in the horizontal design strip, **then** `draft.templateId`, `draft.animStyle`, and `draft.variant` update immediately and the live card output above switches to that design without leaving the screen.
5. **Given** the host is on `PreviewScreen`, **when** they edit any inline field (religious header, bride/groom names or honoree, family line, date, time, venue, area), **then** `draft` updates immediately and both the live card output and the `AnimatedCardPreviewModal` reflect the edited values.
6. **Given** the host has finished editing on `PreviewScreen`, **when** they tap `"Publish Invitation"`, **then** the event is published with all edited values and navigates to `ShareSheetScreen`.

## Reuse Notes
- `apps/guest-web/src/components/InteractivePhonePreview.tsx` — already implements all 12 video-based cover→inside animated experiences (`SacredHandsTempleExperience`, `RoyalCrimsonPalaceExperience`, `CrimsonTulipExperience`, `CrimsonSatinCurtainExperience`, `PaperCutGazeboExperience`, `BanglaIllustratedExperience`, `RoseGoldMughalExperience`, `EverAfterBurgundyExperience`, `PearlArchExperience`, `BotanicalCurtainExperience`, `RoyalLotusExperience`, `AnimatedSkyLayer`).
- `apps/mobile/src/lib/templateCatalog.ts` (`GUEST_TEMPLATES`) and `apps/mobile/src/lib/eventCatalog.ts` (`TEMPLATE_ANIMATIONS`) — canonical list of the 12 animated templates and their `animStyle` mappings.
- `apps/mobile/src/lib/supabase.ts` (`WEB_SITE_ORIGIN`) — resolves `http://localhost:3005` locally and production origin when deployed.
- `apps/mobile/src/shared/Input.tsx`, `Segmented.tsx`, `Button.tsx` — existing UI primitives.

## Plan
### Files to change
1. `apps/guest-web/src/components/InteractivePhonePreview.tsx`: Add optional `embedded?: boolean` prop so when `embedded` is true, it renders full-bleed (`h-screen w-full`) without the outer iPhone bezel/status bar.
2. `apps/guest-web/src/app/preview/page.tsx` (new): Lightweight client page (wrapped in `<Suspense>`) that reads query params (`tpl`, `groom`, `bride`, `title`, `header`, `parents`, `date`, `time`, `venue`, `area`, `lang`, `maps`) and renders `<InteractivePhonePreview standalone embedded isHostPreview ... />`.
3. `apps/mobile/src/lib/animatedPreviewUrl.ts` (new): Pure helper `buildAnimatedPreviewUrl(origin, params)` that maps `animStyle` -> `templateId` and constructs a safe encoded URL to `/preview?...`.
4. `apps/mobile/src/components/AnimatedCardPreviewModal.tsx`: Accept optional `headerText` and `parentsText` props; on `Platform.OS === 'web'`, render an `<iframe>` to `buildAnimatedPreviewUrl(WEB_SITE_ORIGIN, ...)` inside the phone frame so all 12 templates play their exact video-based cover→inside animations; keep native animated fallback intact for Android/iOS.
5. `apps/mobile/src/screens/PreviewScreen.tsx`:
   - Render live interactive card preview at the top (debounced embedded `<iframe>` on web + `InvitationPreview` on native) alongside `বাংলা / English` toggle and `"লাইভ অ্যানিমেশন দেখুন ✨"` button.
   - Add horizontal 12-template design switcher strip (`GUEST_TEMPLATES`) that updates `draft.templateId`, `draft.animStyle`, `draft.variant`, and clears `draft.design`.
   - Add compact inline live editor fields (religious header, bride/groom names or honoree, family line, date, time, venue, area) that update `draft` in real time.
6. `apps/mobile/tests/animated-templates.test.mjs`: Add unit/regression tests for `buildAnimatedPreviewUrl`, `InteractivePhonePreview` `embedded` mode, `apps/guest-web/src/app/preview/page.tsx`, `AnimatedCardPreviewModal` web iframe wiring, and `PreviewScreen` inline editor + 12-template switcher.

### Data & API changes
- None. Uses URL query parameters only; no new API routes or DB tables.

### Migration & Rollback
- Purely additive UI/route changes. Rollback via `git revert`.

### Error Handling & Logging
- Missing or unknown `tpl` query param in `/preview` falls back to `getTemplateById('royal-lotus-nikkah')`.
- Missing text params fall back to clean defaults. No secrets or PII logged.

### Test Plan
- Add failing tests in `apps/mobile/tests/animated-templates.test.mjs` covering all 6 acceptance criteria, verify they fail, implement, then run `check-kit`, `type-check`, `test`, and `build`.

## Tasks
- [x] Add failing tests in `apps/mobile/tests/animated-templates.test.mjs`
- [x] Add `embedded` mode to `apps/guest-web/src/components/InteractivePhonePreview.tsx`
- [x] Create `apps/guest-web/src/app/preview/page.tsx`
- [x] Create `apps/mobile/src/lib/animatedPreviewUrl.ts`
- [x] Wire real web iframe preview into `apps/mobile/src/components/AnimatedCardPreviewModal.tsx`
- [x] Upgrade `apps/mobile/src/screens/PreviewScreen.tsx` with live interactive output, 12-design switcher, and inline text editor
- [x] Verify `check-kit`, `type-check`, `test`, and `build`

## Out of Scope
- Rewriting all 12 complex CSS/SVG web animations into React Native native canvas.
- Modifying `ShareSheetScreen`.

## Security Notes
- Query parameters in `/preview` are rendered via React JSX text nodes only (never `dangerouslySetInnerHTML`).
- `maps` URL is sanitized in `InteractivePhonePreview` (only `http://` or `https://` allowed for direct link, otherwise encoded as Google Maps search query).

## Handoff
Implemented and verified. Waiting for G3 before pushing to remote.
