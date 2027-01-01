# 054 — Alta (আলতা) White Marble & Crimson Footprints Premium Invitation Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main

## Goal
Add the **Alta (আলতা)** (`alta-premium`) interactive 8-section minimalist white-marble, Alpana mandala & crimson Alta footprints Bengali Hindu wedding invitation card under the **প্রিমিয়াম (`premium`)** category (tier: `Premium`), faithful to the screen recording (`2027-01-02_01-12-21.mp4`) with 100% **DAWATLINK** branding.

## Acceptance Criteria
1. `alta-premium` is registered in `GUEST_TEMPLATES` under `category: 'premium'` and `tier: 'Premium'` (30 total templates: 9 Basic, 11 Premium, 10 Video Invitation), `TEMPLATE_ANIMATIONS`, `ANIMATION_COVERS`, `ANIM_STYLE_TO_STUDIO_TPL`, `STUDIO_TEMPLATES`, `AnimatedCardPreviewModal`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
2. Cover art uses the clean, watermark-free `DAWATLINK` white-marble Alta thali & crimson footprints artwork (`alta-cover.jpg`, `alta-marble.jpg`, `alta-flatlay.jpg`).
3. `AltaPremiumExperience.tsx` renders all 8 sections from the screen recording:
   - White marble floor hero with crimson Benarasi edge, brass Alta bowl, Alpana mandala, crimson footprints, couple names, date, venue, and `SCROLL ↓`.
   - `শুভ বিবাহ` formal Hindu wedding invitation (`THE GROOM'S FAMILY` & `THE BRIDE'S FAMILY`).
   - `The couple` minimalist editorial portrait & bio cards.
   - `The celebrations` with interactive 4-day crimson pill switcher (`Ashirbad` | `Gaye Holud` | `Biye` | `Bou Bhat`) and `See directions` Maps buttons.
   - `Where to find us` minimalist venue card with `Open in Google Maps`.
   - `Moments` editorial photo gallery carousel.
   - Interactive `Will you join us?` 4-event RSVP card (`Joining` / `Maybe` / `Can't make it`, guest count, 4 event pills, note, confirmation).
   - Alta flatlay finale with `Send on WhatsApp`, `Copy link`, and `DAWATLINK` badge.
4. `buildAnimatedCardHtml` supports `alta_premium` for offline Android WebView playback with custom host details.
5. All automated tests, typecheck, and `node scripts/check-kit.mjs` pass.
