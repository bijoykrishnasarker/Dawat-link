# Spec 024: Fix QR Code URL & Tappable Live Link on ShareSheet

- **Mode:** Bugfix
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 01-requirements

## Symptom
When `ShareSheetScreen` uses a self-contained query URL (`?tpl=...&groom=...`), tapping "Show QR code" opens `${liveUrl}/qr` which appends `/qr` inside the query string and breaks the URL, and the displayed link pill cannot be tapped to open the live invitation directly.

## Expected
- Tapping "Show QR code" generates a valid QR code image URL for `liveUrl` even when `liveUrl` contains query parameters.
- Tapping the displayed link on `ShareSheetScreen` opens `liveUrl` directly so the host can verify their live invitation immediately.

## Cause
`apps/mobile/src/screens/ShareSheetScreen.tsx` unconditionally appends `/qr` to `liveUrl` and renders the link text without an `onPress` handler.

## Handoff
Waiting for user G1 approval on this short Bugfix spec.
