# Spec 041: Rebuild Mehfil Royal Video 1:1 Faithful to Screen Recording

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 036

## Goal
Replace the previous slide-based `MehfilRoyalVideoExperience` and its Android `WebView` HTML with a 1:1 visual and interactive recreation of the uploaded Mehfil screen recording (with **DAWATLINK** branding):
1. Interactive floral ivory V-flap letter envelope with blush/burgundy rose clusters & oval gold-trimmed pearl wax seal (`It opens like a real letter`) that smoothly opens upward.
2. Grand golden Mughal palace staircase entrance with illustrated bride & groom, scalloped crimson-gold arch, circular monogram crest, and royal couple names.
3. Continuous Mughal gold-bordered vertical scroll:
   - Bismillah & Surah Ar-Rum 30:21
   - `THE WEDDING` + floral numerals + `SAVE THE DATE` + 4 arched live countdown cards
   - Rose-garland `WITH LOVE` blessing arch
   - `OUR STORY`: `THE FIRST HELLO` & `THE QUESTION` cards
   - `THE CELEBRATIONS`: `THE WEDDING` & `RECEPTION` cards with `DIRECTIONS` (Google Maps)
   - `WHAT TO WEAR`: `FOR HIM` & `FOR HER` attire guide + 5 color swatches
   - Signature deep crimson-gold `WILL YOU JOIN US?` RSVP card (`Joyfully Accepts` / `Regretfully Declines`, `Bride's Family` / `Groom's Family`, Name, Wish, `CONFIRM ATTENDANCE`)
   - Rose-garland golden lantern arch finale with WhatsApp/Copy Link & **DAWATLINK** branding

## Acceptance Criteria
1. **Given** a user opens `mehfil-royal-video` in `apps/guest-web` or Android `WebView`, **when** they tap the oval pearl wax seal on the floral V-flap envelope, **then** the flap animates open into the golden palace grand entrance and continuous Mughal gold-bordered scroll with all 8 matching sections and live RSVP.

## Plan
1. Replace `apps/guest-web/src/components/MehfilRoyalVideoExperience.tsx` with the 1:1 interactive letter → palace entrance → Mughal gold scroll implementation.
2. Replace `buildMehfilRoyalVideoHtml` in `apps/mobile/src/lib/animatedCardHtml.ts` to mirror the same 1:1 experience offline in Android `WebView`.
3. Update `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Modifying other templates.

## Security Notes
- Dynamic fields use React JSX text nodes or `escapeHtml`; zero third-party logos.
