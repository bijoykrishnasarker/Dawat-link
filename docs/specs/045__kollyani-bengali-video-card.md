# Spec 045: Kollyani (কল্যাণী) Bengali Traditional Video Invitation Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 036, 044

## Goal
Build a brand-new 6-scene Bengali traditional wedding video invitation **Kollyani Video (`kollyani-video`)** under `category: 'video'` (`Video Invitation`), modeled directly on the user's screen recording (`2027-01-01_23-35-21.mp4`) with **DAWATLINK** branding only:
1. `শুভ পরিণয়` — ivory scalloped arch over deep maroon damask with banana leaves & couple names (`কল্যাণী ও অপূর্ব`)
2. `ভালোবাসার অঙ্গীকারে আপনার নিমন্ত্রণ` — animated sacred গাঁটছড়া (crimson saree & cream uttariya knot) above ceremonial golden kalash
3. `পরিচিতি` — `"সাত পাকে বাঁধা পড়ে শুরু হলো পথচলা..."` with side-by-side `কন্যার পরিচয়` & `বরের পরিচয়` arch badges
4. `স্মারকলিপি` — `শুভ বিবাহ`, `সংবর্ধনা`, `বিবাহ লগ্ন`, venue & `Google Maps`
5. `শ্রী শ্রী প্রজাপতয়ে নমঃ` — formal Bengali invitation letter framed by red-and-gold draped wedding curtains
6. Festive **DAWATLINK** closing share screen (`WhatsApp এ শেয়ার করুন`, `লিংক কপি করুন`, `আবার দেখুন`)

## Acceptance Criteria
1. **Given** a guest or host opens `kollyani-video` in `apps/guest-web` (`/preview?tpl=kollyani-video`) or Android APK (`WebView`), **when** it plays, **then** all 6 Bengali scenes auto-advance with Play/Pause, Replay, scrubber bar, and **DAWATLINK** branding (zero third-party logos).
2. **Given** `GUEST_TEMPLATES`, **when** checked, **then** `kollyani-video` appears at #1 under `category: 'video'` (23 total templates, 7 Video Invitation templates).

## Plan
1. Provision `kollyani-cover.jpg` and `kollyani-maroon-bg.jpg` in mobile & guest-web theme folders.
2. Create `apps/guest-web/src/components/KollyaniVideoExperience.tsx`.
3. Wire `kollyani-video` (`kollyani_video`) across `studioStore.ts`, `InteractivePhonePreview.tsx`, `templateCatalog.ts`, `eventCatalog.ts`, `animationCovers.ts`, `animatedPreviewUrl.ts`, `AnimatedCardPreviewModal.tsx`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
4. Add Spec 045 test in `apps/mobile/tests/animated-templates.test.mjs`, and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Modifying existing 22 templates.

## Security Notes
- Dynamic fields are rendered via JSX text nodes or `escapeHtml`; zero third-party watermarks.
