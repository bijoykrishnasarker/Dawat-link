# 053 — Shilmohor (সিলমোহর) Wax-Seal Vintage Letter Premium Invitation Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main

## Goal
Add the **Shilmohor (সিলমোহর)** (`shilmohor-premium`) interactive 8-section vertical-scroll vintage wax-seal letter & mahogany wood desk wedding invitation card under the **প্রিমিয়াম (`premium`)** category (tier: `Premium`), faithful to the screen recording (`2027-01-02_01-01-41.mp4`) with 100% **DAWATLINK** branding.

## Acceptance Criteria
1. `shilmohor-premium` is registered in `GUEST_TEMPLATES` under `category: 'premium'` and `tier: 'Premium'` (29 total templates: 9 Basic, 10 Premium, 10 Video Invitation), `TEMPLATE_ANIMATIONS`, `ANIMATION_COVERS`, `ANIM_STYLE_TO_STUDIO_TPL`, `STUDIO_TEMPLATES`, `AnimatedCardPreviewModal`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
2. Cover art uses the clean, watermark-free `DAWATLINK` vintage parchment letter with pressed flowers & crimson wax seal (`shilmohor-cover.jpg`, `shilmohor-letter.jpg`, `shilmohor-envelope.jpg`).
3. `ShilmohorPremiumExperience.tsx` renders all 8 sections from the screen recording:
   - Handwritten vintage parchment letter hero (`Dear Guest,`, couple names, date, venue, pressed flowers, crimson wax seal, `SCROLL ↓`).
   - Dark mahogany wood desk with wax-sealed ivory letter (`بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ`, `THE GROOM'S FAMILY`, `THE BRIDE'S FAMILY`).
   - `The couple` vintage Polaroid portrait cards on mahogany wood.
   - `The celebrations` with interactive 3-day crimson pill tabs (`Gaye Holud` | `Wedding · MAIN EVENT` | `Reception`) and `See directions` Maps buttons.
   - `Where to find us` parchment venue card with `Open in Google Maps`.
   - `Moments` Polaroid photo carousel.
   - Wax-sealed `Will you join us?` interactive RSVP letter (`Joining` / `Maybe` / `Can't make it`, headcount, multi-day pills, note, confirmation).
   - Candlelit wax-sealed envelope on mahogany wood desk finale with `Share via WhatsApp`, `Copy link`, and `DAWATLINK` badge.
4. `buildAnimatedCardHtml` supports `shilmohor_premium` for offline Android WebView playback with custom host details.
5. All automated tests, typecheck, and `node scripts/check-kit.mjs` pass.
