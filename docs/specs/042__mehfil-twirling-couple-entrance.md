# Spec 042: Mehfil 3D Letter Flap & Bride-and-Groom Twirling Grand Entrance

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 041

## Goal
Upgrade `MehfilRoyalVideoExperience` and its Android `WebView` HTML so the opening animation matches the user's screen recording (`jamai bou hate dhore ghure`):
1. Real floral envelope artwork (`mehfil-envelope.jpg`) with an animated **3D V-flap opening (`rotateX`)** when tapped.
2. **Animated Grand Entrance** on the glowing palace arch (`mehfil-palace.jpg`): the groom and bride walk forward holding hands, the groom raises his hand and **twirls the bride smoothly** with flowing lehenga flare + golden sparkles & floating rose petals, followed by the timed royal fade-in of the couple's monogram and names above them.
3. Clean Mughal gold-bordered scroll sections below (replacing cartoon SVG roses/attire with refined luxury visuals) and `DAWATLINK` branding.

## Acceptance Criteria
1. **Given** a user opens `mehfil-royal-video` and taps the oval pearl wax seal, **when** the letter opens, **then** the 3D V-flap flips open, the groom and bride animate walking in holding hands and twirling (`brideTwirl`), and the royal monogram + names fade in above them inside the palace arch.

## Plan
1. Update `apps/guest-web/src/components/MehfilRoyalVideoExperience.tsx` with CSS keyframes for 3D flap flip, couple walk-in, bride twirl + lehenga flare, floating golden sparkles, and timed name reveal.
2. Mirror the 3D flap + twirling couple animation in `buildMehfilRoyalVideoHtml` inside `apps/mobile/src/lib/animatedCardHtml.ts`.
3. Update `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Modifying other templates.

## Security Notes
- Pure CSS/JSX animations and escaped text; no external scripts.
