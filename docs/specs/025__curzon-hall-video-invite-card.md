# Spec 025: Curzon Hall Cinematic Video-Style Animated Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 019, 022, 023

## Goal
Build a cinematic, auto-playing 6-scene **Curzon Hall Wedding Video Invitation** (`curzon-hall-video`) modeled directly on the user's screen recording:
1. **Cover (Play / Tap Seal):** Painterly red-brick Dhaka Curzon Hall with palm trees, sunset sun, crimson satin ribbon & wax seal + center Play button.
2. **Scene 1 (Gatefold Parting):** Crimson ribbon unties and Curzon Hall double doors part smoothly outward.
3. **Scene 2 (Courtyard & Vintage Floral Car):** Sunlit Curzon Hall courtyard reveals `"You are invited to the wedding of"` while a floral-decorated `"Just Married"` vintage car glides smoothly into the foreground.
4. **Scene 3 (Diagonal Page-Peel Transition):** Storybook corner peel transitions into warm antique parchment framed by lush floral vines with a painterly Bengali couple in the bottom-right corner.
5. **Scene 4 (Doves & Couple Names):** Two delicate doves flutter at the top while the host's Groom & Bride names fade in with script typography.
6. **Scene 5 (Families & Blessing):** Cross-fades to `WITH THE BLESSINGS OF OUR FAMILIES`, Groom's Family, Bride's Family, and wedding blessing quote.
7. **Scene 6 (Rings + Date, Time & Venue):** Interlocking gold rings appear at top with `"YOUR BLESSING IS THE GIFT WE HOLD DEAREST"`, dynamic Date, Time, Venue, and Area — complete with a bottom **video timeline progress bar**, Play/Pause, and Replay controls.

## Acceptance Criteria
1. **Given** a guest or host opens `curzon-hall-video` in `apps/guest-web` (`/preview?tpl=curzon-hall-video`) or in the Android APK (`WebView` via `buildAnimatedCardHtml`), **when** they tap the center Play/Seal button on the Curzon Hall crimson-ribbon cover, **then** all 6 cinematic scenes auto-play smoothly in sequence with the bottom progress bar advancing from `0%` to `100%` and Play/Pause + Replay controls working.
2. **Given** the host edits couple names, family names, date, time, or venue in `PreviewScreen`, **when** `curzon-hall-video` plays, **then** every scene displays the host's live dynamic values (HTML-escaped).
3. **Given** the host opens `TemplatesScreen` or `PreviewScreen` in `apps/mobile`, **when** the templates list renders, **then** `Curzon Hall Video Invite` appears at #1 (16 total animated templates) with its Curzon Hall cover art and works on both Web and Android APK.

## Reuse Notes
- `apps/guest-web/src/components/InteractivePhonePreview.tsx` & `apps/guest-web/src/lib/studioStore.ts` — hosts all animated web experiences.
- `apps/mobile/src/lib/animatedCardHtml.ts` — renders offline-ready interactive HTML5/CSS3/JS inside Android `WebView`.
- `apps/mobile/src/lib/templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`.

## Plan
### Files to change
1. **Generate 3 bespoke painterly artworks** matching the Curzon Hall video frames (NO third-party watermarks or text!) via `image-generator` and copy to both `apps/guest-web/public/themes/curzon-hall-video/` and `apps/mobile/assets/themes/curzon-hall-video/`:
   - `curzon-cover.jpg`: Iconic red-brick Dhaka Curzon Hall with Mughal domes, palm trees, golden sunset sun, and warm heritage light.
   - `curzon-courtyard-car.jpg`: Sunlit red-brick Curzon Hall courtyard framed by lush arched greenery, with a vintage pastel wedding car decorated with pink & blue flower bouquets in the foreground.
   - `curzon-parchment-couple.jpg`: Warm antique golden-cream parchment framed by lush watercolor floral vines along the left & top edges, with an elegant painterly Bengali bride (crimson saree) & groom (cream sherwani) standing in the bottom-right corner and open center space for typography.
2. `apps/guest-web/src/components/CurzonHallVideoExperience.tsx` (new): Full auto-playing 30-second 6-scene cinematic invitation story with:
   - Crimson satin ribbon + wax seal + Play button on Curzon Hall cover.
   - Parting gatefold doors → Courtyard & vintage floral car (`"You are invited to the wedding of"`) → Diagonal page-peel transition → Fluttering doves + host's Groom & Bride names → Families & blessing → Interlocking gold rings + Date, Time & Venue.
   - Bottom video-style timeline progress scrubber bar (`0% → 100%`), Play/Pause toggle, and Replay button.
3. `apps/guest-web/src/lib/studioStore.ts` & `InteractivePhonePreview.tsx`: Register `curzon-hall-video` at #1.
4. `apps/mobile/src/lib/animatedCardHtml.ts` & `docs/public-invite/index.html`: Add dedicated offline-ready `buildCurzonHallHtml` 6-scene auto-playing video-style experience for Android `WebView` and public GitHub Pages share links.
5. `apps/mobile/src/lib/templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`: Register `curzon-hall-video` (`curzon_hall_video`) at #1 (16 total animated templates).
6. `apps/mobile/tests/animated-templates.test.mjs`: Update count to 16 and add regression test for `CurzonHallVideoExperience` and `buildAnimatedCardHtml` (`curzon_hall_video`).

### Data & API changes
- None.

### Migration & Rollback
- Purely additive template. Rollback via `git revert`.

### Error Handling & Logging
- Missing host names/dates/venues fall back to clean defaults (`Aymain Saif & Manjarin Nahid`, `15 December 2026`, `Senakunja`). All dynamic text HTML-escaped.

### Test Plan
- Add failing tests in `apps/mobile/tests/animated-templates.test.mjs`, verify they fail, implement, then run `check-kit`, `type-check`, `test`, and `build`.

## Tasks
- [x] Add failing tests for `curzon-hall-video` in `apps/mobile/tests/animated-templates.test.mjs`
- [x] Generate 3 Curzon Hall painterly artworks (`curzon-cover.jpg`, `curzon-courtyard-car.jpg`, `curzon-parchment-couple.jpg`)
- [x] Create `apps/guest-web/src/components/CurzonHallVideoExperience.tsx` and wire into `studioStore.ts` and `InteractivePhonePreview.tsx`
- [x] Add offline `buildCurzonHallHtml` to `apps/mobile/src/lib/animatedCardHtml.ts` and `docs/public-invite/index.html`
- [x] Register `curzon-hall-video` across `apps/mobile` catalogs and `AnimatedCardPreviewModal.tsx`
- [x] Run `check-kit`, `type-check`, `test`, and `build`

## Out of Scope
- Embedding copyrighted third-party MP3 songs (uses optional royalty-free Web Audio ceremonial chime/melody toggle or mute-safe playback).
- Modifying the existing 15 animated templates.

## Security Notes
- All dynamic text is rendered via React JSX text nodes or `escapeHtml`. No external untrusted scripts.

## Handoff
Implemented and verified locally. Live on localhost; waiting for G3 before pushing to main.
