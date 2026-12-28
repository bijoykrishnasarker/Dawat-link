# Spec 018: Bilingual EN/BN Switch Inside Card Preview

- **Mode:** Bugfix
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 01-requirements

## Symptom
When tapping `EN` on the `EN | বাংলা` toggle inside the animated card preview (`/preview`), static headings change to English, but the couple names, event title, family line, and other dynamic fields remain in Bangla.

## Expected
Tapping `EN` or `বাংলা` on the card preview toggle switches **every single text element** inside the card (couple names, event title, family line, date/time, and all labels) cleanly to English or Bangla.

## Cause
1. `PreviewScreen` / `buildAnimatedPreviewUrl` only passes a single language's `groom`, `bride`, `title`, and `parents` to `/preview`.
2. `InteractivePhonePreview` updates its local `locale` state without notifying `/preview` to swap the event's bilingual fields, and does not sync `initialLocale` prop changes.

## Handoff
Waiting for user G1 approval on this short Bugfix spec.
