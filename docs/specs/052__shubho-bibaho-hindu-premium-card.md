# 052 — Shubho Bibaho (শুভ বিবাহ) Bengali Hindu Premium Invitation Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main

## Goal
Add the **Shubho Bibaho (শুভ বিবাহ)** (`shubho-bibaho-premium`) interactive 8-section vertical-scroll Bengali Hindu wedding invitation card under the **প্রিমিয়াম (`premium`)** category (tier: `Premium`), faithful to the screen recording (`2027-01-02_01-00-11.mp4`) with 100% **DAWATLINK** branding.

## Acceptance Criteria
1. `shubho-bibaho-premium` is registered in `GUEST_TEMPLATES` under `category: 'premium'` and `tier: 'Premium'` (28 total templates: 9 Basic, 9 Premium, 10 Video Invitation), `TEMPLATE_ANIMATIONS`, `ANIMATION_COVERS`, `ANIM_STYLE_TO_STUDIO_TPL`, `STUDIO_TEMPLATES`, `AnimatedCardPreviewModal`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
2. Cover art uses the clean, watermark-free `DAWATLINK` Bengali Topor-Mukut, Mongol Ghat & Diya artwork (`shubho-bibaho-cover.jpg`, `shubho-bibaho-mandap.jpg`, `shubho-bibaho-ghat.jpg`).
3. `ShubhoBibahoPremiumExperience.tsx` renders all 8 sections from the screen recording:
   - Crimson drapery, Topor-Mukut & glowing diyas hero with `THE WEDDING OF`, couple names, date, venue, and `SCROLL ↓`.
   - `শুভ বিবাহ` formal Hindu wedding invitation (`THE GROOM'S FAMILY` & `THE BRIDE'S FAMILY`).
   - `The couple` portrait & bio cards (with custom photo support).
   - `The celebrations` with interactive 4-day crimson pill switcher (`Ashirbad` | `Gaye Holud` | `Biye` | `Boubhat`) and `See directions` Maps buttons.
   - `Where to find us` venue map section.
   - `Moments` photo gallery carousel.
   - Interactive `Will you join us?` RSVP card (`Joining` / `Maybe` / `Can't make it`, 4-event pills, guest count, note, confirmation).
   - Moonlit temple ghat river finale with `Share via WhatsApp`, `Copy link`, and `DAWATLINK` badge.
4. `buildAnimatedCardHtml` supports `shubho_bibaho_premium` for offline Android WebView playback with custom host details.
5. All automated tests, typecheck, and `node scripts/check-kit.mjs` pass.
