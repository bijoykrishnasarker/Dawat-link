# Spec 046: Full Custom Editing, Working Public Guest RSVP & APK Share Links

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 022, 024, 045

## Goal
Ensure the complete host-to-guest digital invitation flow works end-to-end on both Web and standalone Android APK:
1. **Full Custom Editing (`PreviewScreen.tsx`):** Add custom Google Maps link editing alongside Groom/Bride photos, header, names, family line, date, time, venue, and area.
2. **Working APK Share Link & QR (`ShareSheetScreen.tsx`):** Make the displayed live invitation link tappable (`openUrl(liveUrl)`) and fix the QR button to generate a valid scannable QR code for `liveUrl` instead of the broken `${liveUrl}/qr` path.
3. **Working "Ke Ke Asbe" RSVP (`docs/public-invite/index.html`):** Upgrade the public guest viewer opened by APK share links with full interactive attendance pills (`Joining`, `Maybe`, `Can't make it`), multi-day ceremony selector, phone & headcount inputs, persistent confirmed guest list (`localStorage`), and 1-tap WhatsApp RSVP confirmation to the host.

## Acceptance Criteria
1. **Given** a host edits card details on `PreviewScreen`, **when** they update names, photos, parents, date, time, venue, area, or Google Maps URL, **then** both the live preview and the published `shareUrl` include all custom values.
2. **Given** a host is on `ShareSheetScreen`, **when** they tap the live link or QR code row, **then** the exact `liveUrl` opens and the QR code encodes `liveUrl` without appending `/qr`.
3. **Given** a guest opens a shared invitation link (`docs/public-invite/index.html`), **when** they select Joining/Maybe/Can't make it, ceremony days, headcount, and submit RSVP, **then** their response is persisted, shown in the guest confirmation list, and can be sent to the host on WhatsApp in 1 tap.

## Plan
1. Add Google Maps URL input in `apps/mobile/src/screens/PreviewScreen.tsx`.
2. Make `linkRow` tappable and fix QR URL in `apps/mobile/src/screens/ShareSheetScreen.tsx`.
3. Upgrade RSVP & guest list in `docs/public-invite/index.html`.
4. Add Spec 046 regression test in `apps/mobile/tests/animated-templates.test.mjs` and verify `check-kit`, `type-check`, `test`, and `build`.

## Out of Scope
- Pushing to GitHub (waits for G3) or building a new APK (waits for explicit user request).

## Security Notes
- All query parameters in `docs/public-invite/index.html` are rendered via `textContent` (never `innerHTML`) and map URLs are validated to `https?://`.
