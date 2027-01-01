# 055 — Mehrab (মেহরাব) Sunset Terracotta Mughal Pavilion Premium Card

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main

## Goal
Add the **Mehrab (মেহরাব)** (`mehrab-premium`) interactive 8-section sunset terracotta Bengal Mughal pavilion wedding invitation card under the **প্রিমিয়াম (`premium`)** category (tier: `Premium`), faithful to the screen recording (`2027-01-02_01-13-46.mp4`) with 100% **DAWATLINK** branding and zero third-party brand references anywhere in the repo.

## Acceptance Criteria
1. `mehrab-premium` is registered in `GUEST_TEMPLATES` under `category: 'premium'` and `tier: 'Premium'` (31 total templates: 9 Basic, 12 Premium, 10 Video Invitation), `TEMPLATE_ANIMATIONS`, `ANIMATION_COVERS`, `ANIM_STYLE_TO_STUDIO_TPL`, `STUDIO_TEMPLATES`, `AnimatedCardPreviewModal`, `animatedCardHtml.ts`, and `docs/public-invite/index.html`.
2. Cover art uses the clean, watermark-free `DAWATLINK` sunset terracotta Mughal pavilion & water reflection artwork (`mehrab-cover.jpg`, `mehrab-hero.jpg`, `mehrab-pavilion.jpg`).
3. `MehrabPremiumExperience.tsx` renders all 8 sections from the screen recording:
   - Sunset terracotta Mughal pavilion & golden reflection hero with `THE WEDDING OF`, couple names, date, venue, and `SCROLL ↓`.
   - `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ` & formal family invitation (`THE GROOM'S FAMILY`, `THE BRIDE'S FAMILY`) framed with terracotta arch trim.
   - `The couple` arch-framed portrait & bio cards.
   - `The celebrations` with interactive 3-day terracotta pill switcher (`Gaye Holud` | `Wedding · MAIN EVENT` | `Reception`) and `See directions` Maps buttons.
   - `Where to find us` venue map section.
   - `Moments` arch-framed photo carousel.
   - Interactive `Will you join us?` RSVP card (`Joining` / `Maybe` / `Can't make it`, guest count, multi-day pills, note, confirmation).
   - Sunset pavilion reflection finale with `Send on WhatsApp`, `Copy link`, and `DAWATLINK` badge.
4. `buildAnimatedCardHtml` supports `mehrab_premium` for offline Android WebView playback with custom host details.
5. Repo-wide brand audit confirms zero third-party website/brand names in `apps/`, `packages/`, and `docs/public-invite/`, and all tests, typecheck, and `node scripts/check-kit.mjs` pass.
