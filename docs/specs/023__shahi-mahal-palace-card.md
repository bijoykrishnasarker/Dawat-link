# Spec 023: Shahi Mahal Palace Animated Card (with Bride & Groom Photos)

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 019, 022

## Goal
Build a brand-new, ultra-premium, softly animated Mughal Palace wedding invitation template (**Shahi Mahal Palace** — `shahi-mahal-palace`) matching the user's 10 reference screens in exact serial order, plus support for **Bride & Groom photo placement** (`groomPhotoUrl`, `bridePhotoUrl`), integrated across `apps/guest-web`, `apps/mobile` (15th animated template, placed #1 at the top of the gallery), offline Android WebView (`animatedCardHtml.ts`), and public GitHub Pages share viewer (`docs/public-invite/index.html`).

## Acceptance Criteria
1. **Given** a guest or host opens the `shahi-mahal-palace` invitation, **when** it renders, **then** all 8 serial sections appear in exact order with soft scroll/entrance animations:
   - **Section 1 (Hero Cover):** Painterly Mughal sunset palace artwork with crescent moon, couple overlooking reflecting pool, `THE WEDDING OF`, script couple names, frosted translucent dark pill card (`Date`, `Venue`, `Area`), `SCROLL ∨` prompt, and ornate bottom floral border.
   - **Section 2 (Bismillah & Couple Photos Card):** Warm cream parchment (`#FAF3E3`) with double gold hairline border, top circular Mughal floral medallion, Arabic Bismillah (`بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ`), `With the blessings of our families`, ornate circular/arched **Groom & Bride photo frames** (displaying uploaded photos when provided, or elegant monogram portraits by default), script Groom & Bride names, and parent lines.
   - **Section 3 (The Families):** `THE GROOM'S FAMILY` & `THE BRIDE'S FAMILY` with Father & Mother names and role subtitles.
   - **Section 4 (The Celebrations):** Interactive pill tab bar (`Gaye Holud` | `Wedding` | `Reception` with maroon `#8B1E24` active pill), circular floral medallion, curved golden vertical timeline line, uppercase gold date, and painterly sunset Mughal pavilion illustration card.
   - **Section 5 (Where to Find Us):** Double-bordered cream venue cards for `Gaye Holud`, `Wedding`, and `Reception` with maroon Mughal-dome pin icon, date/time, venue title, address, and maroon `Open in Google Maps` pill button.
   - **Section 6 (Will You Join Us? RSVP):** Double-bordered cream card with top floral medallion, `Your name` & `Phone number` inputs, 3 interactive pill options (`Joining` | `Maybe` | `Can't make it`), and submit confirmation.
   - **Section 7 (Midnight Royal Footer):** Deep midnight navy (`#14122B`) with top floral medallion, italic blessing quote, script couple names, `Send on WhatsApp` (green pill) + `Copy link` (outlined pill).
   - **Section 8 (Midnight Fireworks Palace Finale):** Full-width painterly midnight illuminated Mughal palace with glowing dome, full moon, soft animated golden fireworks, and reflecting pool.
2. **Given** a host is customizing `shahi-mahal-palace` in `apps/mobile` (`PreviewScreen` inline editor), **when** they pick/upload a Groom photo and/or Bride photo (via image picker on Android/Web), **then** the uploaded photos appear live inside the ornate Groom & Bride frames of the card preview.
3. **Given** a host opens `TemplatesScreen` or `PreviewScreen` in `apps/mobile`, **when** the animated templates list renders, **then** `Shahi Mahal Palace` appears first (15 total animated templates) with its sunset palace cover artwork and works seamlessly on both Web and Android APK (`WebView`).

## Reuse Notes
- `apps/guest-web/src/components/InteractivePhonePreview.tsx` & `apps/guest-web/src/lib/studioStore.ts` — hosts all animated web experiences.
- `apps/mobile/src/lib/animatedCardHtml.ts` — renders offline-ready interactive HTML5/CSS3/JS inside Android `WebView`.
- `apps/mobile/src/lib/eventDraft.ts` — already defines `groomPhotoUrl: string | null` and `bridePhotoUrl: string | null` on `EventDraft`!
- `apps/mobile/src/screens/PreviewScreen.tsx` — inline live editor where we will add Groom & Bride photo pickers (using HTML file input on Web and `expo-image-picker` if installed, or base64/URI photo picker).

## Plan
### Files to change
1. **Generate 4 dedicated painterly artwork assets** (matching the user's exact 10 reference images) via `image-generator` and save to both `apps/guest-web/public/themes/shahi-mahal-palace/` and `apps/mobile/assets/themes/shahi-mahal-palace/`:
   - `hero-sunset-palace.jpg` (also used as card gallery cover!) — Mughal red-sandstone sunset palace, golden dome, crescent moon, reflecting pool, glowing lanterns, marble jali terrace, bride & groom overlooking palace.
   - `pavilion-holud.jpg` — Golden sunset Mughal garden pavilion with marigold garlands and cypress trees.
   - `midnight-fireworks-palace.jpg` — Illuminated midnight Mughal palace with golden dome, full moon, golden fireworks, cypress trees & lit reflecting pool.
   - `floral-medallion.jpg` — Circular Mughal crimson/green/gold floral medallion emblem.
2. `apps/guest-web/src/components/ShahiMahalPalaceExperience.tsx` (new): Full 8-section serial experience matching all 10 reference screens with soft scroll-reveal animations, interactive `Gaye Holud | Wedding | Reception` tabs, ornate Groom & Bride photo frames (`event.couplePhotoUrl` / `groomPhotoUrl` / `bridePhotoUrl`), 3 venue cards with maroon Mughal-dome pins & Google Maps pills, RSVP card (`Joining | Maybe | Can't make it`), Midnight Navy footer (`Send on WhatsApp` + `Copy link`), and Midnight Fireworks Palace finale with soft animated golden sparkles.
3. `apps/guest-web/src/lib/studioStore.ts`, `apps/guest-web/src/components/InteractivePhonePreview.tsx`, `apps/guest-web/src/app/preview/page.tsx`: Register `shahi-mahal-palace` at #1, accept `groomPhoto` / `bridePhoto` params.
4. `apps/mobile/src/lib/animatedCardHtml.ts`: Add dedicated full-featured `buildShahiMahalHtml` renderer inside `buildAnimatedCardHtml` so Android APK (`WebView`) renders the EXACT same 8-section Shahi Mahal Palace experience (including Groom & Bride photos!) 100% offline.
5. `apps/mobile/src/lib/templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`: Register `shahi-mahal-palace` (`shahi_mahal_palace`) at #1 (total 15 animated templates).
6. `apps/mobile/src/screens/PreviewScreen.tsx`: Add clean **Groom Photo & Bride Photo** upload buttons in the `Edit Details` tab (Web file picker + Android gallery picker via `expo-image-picker` or base64 data URI) and pass `groomPhotoUrl` / `bridePhotoUrl` to the live card preview & `AnimatedCardPreviewModal`.
7. `docs/public-invite/index.html`: Add `shahi-mahal-palace` theme support for public GitHub Pages share links.
8. `apps/mobile/tests/animated-templates.test.mjs`: Update template count to 15 and add tests for `ShahiMahalPalaceExperience`, `buildAnimatedCardHtml` with `shahi_mahal_palace` + Groom/Bride photos, and photo picker wiring in `PreviewScreen`.

### Data & API changes
- None (`groomPhotoUrl` and `bridePhotoUrl` already exist on `EventDraft`).

### Migration & Rollback
- Purely additive template. Rollback via `git revert`.

### Error Handling & Logging
- Invalid/empty photo URLs gracefully fall back to ornate gold monogram medallions (`R` / `X`).

### Test Plan
- Add failing tests in `apps/mobile/tests/animated-templates.test.mjs`, verify they fail, implement, then run `check-kit`, `type-check`, `test`, and `build`.

## Tasks
- [x] Add failing tests in `apps/mobile/tests/animated-templates.test.mjs`
- [x] Generate painterly artwork assets (`hero-sunset-palace.jpg`, `pavilion-holud.jpg`, `midnight-fireworks-palace.jpg`, `floral-medallion.jpg`)
- [x] Create `apps/guest-web/src/components/ShahiMahalPalaceExperience.tsx` and wire into `studioStore.ts`, `InteractivePhonePreview.tsx`, `preview/page.tsx`
- [x] Add full offline `shahi-mahal-palace` renderer to `apps/mobile/src/lib/animatedCardHtml.ts` and `docs/public-invite/index.html`
- [x] Register `shahi-mahal-palace` across `apps/mobile` catalogs and add Groom/Bride photo upload controls in `PreviewScreen.tsx`
- [x] Run `check-kit`, `type-check`, `test`, and `build`

## Out of Scope
- Modifying any of the existing 14 animated templates.
- Server-side image storage (photos are embedded/stored client-side in draft state for preview & export).

## Security Notes
- All dynamic text fields are rendered via React JSX text nodes or HTML-escaped via `escapeHtml`.
- Uploaded photo URIs are validated to allow only `data:image/` or `https://` / `file://` image sources.

## Handoff
Implemented and verified locally. Waiting for user G3 before pushing to main (and user will say when to build APK).
