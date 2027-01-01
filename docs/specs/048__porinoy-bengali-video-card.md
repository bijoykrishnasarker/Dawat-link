# Spec 048: Porinoy (পরিণয়) Bengali Peeking-Bride Video Invitation Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 045, 047

## Goal
Build a brand-new 8-scene Bengali wedding video invitation **Porinoy Video (পরিণয়)** (`porinoy-video`) under `category: 'video'` (`Video Invitation`), starting from the user's exact peeking-bride wooden-door cover (cleaned of third-party watermarks and branded with **DAWATLINK**) with a centered Play (`▶`) button:
1. `শুভ বিবাহ` — ivory scalloped crimson arch with dhak, shankha & diya
2. `আমাদের মেয়ের বিয়ে` — wooden door reveal & festive family celebration
3. `বিবাহ গীতা` — animated red alta footprints & couple portrait (supports uploaded photos)
4. `পরিচিতি (বধূমাতার পরিবার)` — bride's family details & photo
5. `পরিচিতি (বরপক্ষের পরিবার)` — groom's family details & photo
6. `স্মারকলিপি` — Gaye Holud, Shubho Bibaho, Bibaho Logno, Venue & `Google Maps`
7. `শ্রী শ্রী প্রজাপতয়ে নমঃ` — sacred wedding mantra & formal Bengali invitation letter
8. `DAWATLINK` closing share screen (`WhatsApp এ শেয়ার`, `লিংক কপি করুন`, `আবার দেখুন`)

## Acceptance Criteria
1. **Given** a guest or host opens `porinoy-video` in `TemplatesScreen` or `/preview?tpl=porinoy-video`, **when** it loads, **then** the exact peeking-bride wooden-door cover (`DAWATLINK`) with a centered Play (`▶`) button appears first, and tapping Play launches the 8-scene Bengali video.
2. **Given** `GUEST_TEMPLATES`, **when** checked, **then** `porinoy-video` appears at #1 under `category: 'video'` (24 total templates, 8 Video Invitation templates).

## Plan
1. Save watermark-cleaned `porinoy-cover.jpg` to both `apps/guest-web/public/themes/porinoy-video/` and `apps/mobile/assets/themes/porinoy-video/`.
2. Create `apps/guest-web/src/components/PorinoyVideoExperience.tsx`.
3. Wire `porinoy-video` (`porinoy_video`) across `studioStore.ts`, `InteractivePhonePreview.tsx`, `templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
4. Add Spec 048 test in `apps/mobile/tests/animated-templates.test.mjs`, verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Modifying existing 23 templates.

## Security Notes
- Dynamic fields are rendered via React JSX text nodes or `escapeHtml`; zero third-party logos.
