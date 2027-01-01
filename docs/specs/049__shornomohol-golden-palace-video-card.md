# 049 — Shornomohol (স্বর্ণমহল) Golden Palace Video Invitation Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main

## Goal
Add the **Shornomohol Video (স্বর্ণমহল)** (`shornomohol-video`) animated video invitation card under the `ভিডিও ইনভিটেশন` (`video`) category, starting from the user's cleaned `DAWATLINK` Shornomohol golden Mughal palace cover with a centered `▶` Play button and playing a 6-scene cinematic golden palace video faithful to the screen recording (`2027-01-02_00-35-27.mp4`).

## Acceptance Criteria
1. `shornomohol-video` is registered in `GUEST_TEMPLATES` under `category: 'video'` (25 total templates), `TEMPLATE_ANIMATIONS`, `ANIMATION_COVERS`, `ANIM_STYLE_TO_STUDIO_TPL`, `STUDIO_TEMPLATES`, `AnimatedCardPreviewModal`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
2. Cover art uses the cleaned, watermark-free `DAWATLINK` Shornomohol golden palace cover (`shornomohol-cover.jpg`) with zero third-party branding.
3. `ShornomoholVideoExperience.tsx` starts on the cover with a centered `▶` Play button and plays all 6 scenes:
   - Scene 0: Carved crimson-and-gold palace double doors swinging open in 3D.
   - Scene 1: Illuminated golden Mughal dome palace with *"You are Invited to the wedding of"*.
   - Scene 2: Couple names grand reveal over the glowing golden dome & starry sky.
   - Scene 3: Golden Mughal arched corridor with vertical family blessings scroll (`WITH THE BLESSINGS OF OUR FAMILIES`, Groom's Family, Bride's Family, closing blessing).
   - Scene 4: Golden Mughal arched corridor with *"YOUR BLESSING IS THE GIFT WE HOLD DEAREST"*, Date, Time, Venue, and Google Maps link.
   - Scene 5: DawatLink royal finale with Replay and Google Maps actions.
4. `buildAnimatedCardHtml` supports `shornomohol_video` for offline Android WebView playback with custom host names, parents, date, time, venue, and Google Maps URL.
5. All automated tests, type-check, build, and `node scripts/check-kit.mjs` pass.
