# 051 — Mayurpankhi (ময়ূরপঙ্খী) Moonlit River Boat Premium Invitation Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main

## Goal
Add the **Mayurpankhi (ময়ূরপঙ্খী)** (`mayurpankhi-premium`) interactive vertical-scroll invitation card under the **প্রিমিয়াম (`premium`)** category (tier: `Premium`), faithful to the screen recording (`2027-01-02_00-42-18.mp4`) with 100% **DAWATLINK** branding.

## Acceptance Criteria
1. `mayurpankhi-premium` is registered in `GUEST_TEMPLATES` under `category: 'premium'` and `tier: 'Premium'` (27 total templates: 9 Basic, 8 Premium, 10 Video Invitation), `TEMPLATE_ANIMATIONS`, `ANIMATION_COVERS`, `ANIM_STYLE_TO_STUDIO_TPL`, `STUDIO_TEMPLATES`, `AnimatedCardPreviewModal`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
2. Cover art uses the clean, watermark-free `DAWATLINK` moonlit Mayurpankhi river boat artwork (`mayurpankhi-cover.jpg` & `mayurpankhi-boat.jpg`).
3. `MayurpankhiPremiumExperience.tsx` renders all 8 sections from the screen recording:
   - Moonlit Mayurpankhi boat hero with `THE WEDDING OF`, couple names, date, venue, and `SCROLL ↓`.
   - Bismillah & formal family invitation (`THE GROOM'S FAMILY` & `THE BRIDE'S FAMILY`).
   - `The couple` portrait & bio cards (with custom photo support).
   - `The celebrations` with interactive `Gaye Holud` / `Wedding` (`MAIN EVENT`) / `Reception` emerald tabs and `See directions` Maps buttons.
   - `Where to find us` venue map section.
   - `Moments` photo gallery carousel.
   - Interactive `Will you join us?` RSVP card (`Joining` / `Maybe` / `Can't make it`, headcount, multi-day pills, note, confirmation).
   - Moonlit river boat finale with `Share via WhatsApp`, `Copy link`, and `DAWATLINK` badge.
4. `buildAnimatedCardHtml` supports `mayurpankhi_premium` for offline Android WebView playback with custom host details.
5. All automated tests, typecheck, and `node scripts/check-kit.mjs` pass.
