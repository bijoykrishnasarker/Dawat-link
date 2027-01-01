# 050 — Shubhodristi (শুভদৃষ্টি) Hindu Wedding Video Invitation Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main

## Goal
Add the **Shubhodristi Video (শুভদৃষ্টি)** (`shubhodristi-video`) animated Hindu wedding video invitation card under the `ভিডিও ইনভিটেশন` (`video`) category, starting from the user's cleaned `DAWATLINK` Shubhodristi cover with a centered `▶` Play button and playing a 4-scene cinematic Hindu wedding video faithful to the screen recording (`2027-01-02_00-38-24.mp4`).

## Acceptance Criteria
1. `shubhodristi-video` is registered in `GUEST_TEMPLATES` under `category: 'video'` (26 total templates: 9 Basic, 7 Premium, 10 Video Invitation), `TEMPLATE_ANIMATIONS`, `ANIMATION_COVERS`, `ANIM_STYLE_TO_STUDIO_TPL`, `STUDIO_TEMPLATES`, `AnimatedCardPreviewModal`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
2. Cover art uses the cleaned, watermark-free `DAWATLINK` Shubhodristi cover (`shubhodristi-cover.jpg`) with zero third-party branding.
3. `ShubhodristiVideoExperience.tsx` starts on the cover with a centered `▶` Play button and plays all 4 scenes matching the screen recording:
   - Scene 0: *"শ্রী শ্রী প্রজাপতয়ে নমঃ"* + sacred crimson & gold Gathchhora knot + glowing brass diya over the scalloped temple courtyard (`shubhodristi-courtyard-bg.jpg`).
   - Scene 1: Blooming peacock feather crest + *"With the blessings of our families / you're invited to the wedding ceremony of"* + Groom & Groom's Parents + Bride & Bride's Parents + glowing brass diya.
   - Scene 2: Blooming peacock crest + Couple names + horizontal calendar bar (Date, Time) + Venue + Google Maps link over `shubhodristi-couple-bg.jpg` (bride & groom holding hands by the sacred Havan fire).
   - Scene 3: Blooming peacock crest + Couple names + *"Your presence will make our day extra special"* over `shubhodristi-couple-bg.jpg` + Replay & Google Maps buttons + `DAWATLINK` footer.
4. `buildAnimatedCardHtml` supports `shubhodristi_video` for offline Android WebView playback with custom host names, parents, date, time, venue, and Google Maps URL.
5. All automated tests, typecheck, and `node scripts/check-kit.mjs` pass.
