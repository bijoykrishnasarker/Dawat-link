# 007__card-templates

The 15 card designs from the invitation canvas: gallery, editor and downloads. Mode: Full.

## Goal
A host picks any of 15 designs, chooses a tradition for the wording, enters their details and downloads the cards.
Source of truth: https://claude.ai/artifact/1wkAQyhUba7koot4CQ1K4S (version 1798042741-275b). Start with `project/canvas.json`.

## Acceptance Criteria
1. Given the canvas, when the catalogue is built, then the 45 backgrounds (15 designs x print front, print back, digital) are in the project, byte for byte as on the canvas.
2. Given a design, when it is stored, then it is data: backgrounds plus each text block's position, font, size, colour and spacing. Wording for Muslim, Hindu, Christian, Buddhist and Universal is stored apart from the design.
3. Given any host, when the gallery is opened, then all 15 designs can be chosen, whatever the plan. Choosing a tradition changes only the wording.
4. Given a design's page, when it is opened, then its two "Printed preview" photos are shown.
5. Given the editor, when the host changes names, date, events or venue, then print front, print back and digital card update without saving or reloading.
6. Given the canvas sample text, when each side of each design is rendered in each tradition, then it matches its board: same position, font, size, colour and line breaks. No artwork is redrawn or simplified.
7. Given a long name, date, event or venue, when it is rendered, then it shrinks to fit its area and never overlaps the artwork or another block.
8. Given a published wedding, when its cards are rendered, then the QR and link text are the host's own RSVP link, the same on every card of that wedding. The sample QR and `dawat.link/nf` never appear on a host's card.
9. Given a wedding with no RSVP link yet, when the host tries to download, then the download is blocked and the screen says to publish first.
10. Given a complete card, when the host downloads the digital card, then it is a 1080 x 1920 PNG that matches the preview.
11. Given a complete card, when the host downloads the print cards, then it is a PDF with two 5 x 7 in pages (front, back) at 300 dpi (1500 x 2100 px) that matches the preview.
12. Given Android and the web app, when criteria 3 to 11 are used, then they work on both.

## Delivery Order
Mughal Bagh first, criteria 1 to 11 for that design only. The owner reviews it before the other 14 are built.

## Out of Scope
- Admin adding designs without a release, and growing to 30 designs (the earlier goal of this spec; needs a new number).
- Animated designs, AI designs (spec 008), printer bleed and crop marks.
- Making publishing and RSVP reliable (spec 004).

## Reuse Notes
Confirmed: `apps/mobile/src/shared/CardArt.tsx`, `screens/TemplatesScreen.tsx`, `screens/PrintScreen.tsx`, `lib/templateCatalog.ts`, `lib/publishEvent.ts`, `packages/contracts`.
Host screens are in the Expo app (ADR-009).

## Security Notes
- Canvas files are third-party input: copy images and values only, never run canvas scripts.
- Names, venue and link are personal data: keep them out of logs.
- Canvas fonts come from Google Fonts; they are to be bundled, not loaded at run time.

## Plan
**One painter for preview and download.** A small TypeScript painter draws a card from its data onto a browser canvas, at any size. Web uses the canvas directly; Android runs the same painter in a hidden-chrome WebView. So a download is the preview at full size, and names shrink by measuring the real text. Proposed as ADR-010.
Rejected: React Native views with screen capture (Bangla and line breaks drift from the canvas, two layouts to keep), and server-side rendering (running cost, sends names to the server).

**Files** (under `apps/mobile/src/cards/`)
- `designs/mughal-bagh.ts`: per side, the text area and blocks. `wording/<tradition>.ts`: invocation, greeting, event names, invite and reply lines.
- `card-content.ts` (details to text, Bangla dates), `card-layout.ts` (positions, shrink to fit), `card-painter.ts`, `CardPreview` (web and Android variants), `card-pdf.ts` (two JPEG pages, written by hand), `save-file` (web and Android variants).
- `assets/cards/mughal-bagh/`: 3 backgrounds, 2 printed photos, unchanged.
- Screens: `CardDesignScreen` (photos, tradition), `CardEditorScreen` (form, three live cards, downloads). Change: `TemplatesScreen` gets a Mughal Bagh tile first; `App.tsx` routes to the new screens.
- Bundle the Galada font; Tiro Bangla, Cormorant Garamond and Figtree are already there.

**Data and API:** no server or database change. Editor details are kept on the device (web). The QR holds `<site>/e/<slug>` of the published wedding.
**Packages (need approval):** `react-native-webview` (Android preview), `qrcode-generator` (QR), `expo-file-system` and `expo-sharing` (save on Android), `@expo-google-fonts/galada` (font, OFL). Others MIT, all maintained or stable. Without them: web only, or no QR.
**Migration and rollback:** none; revert the branch.
**Errors:** a font or background that fails to load shows a retry message and blocks download; a failed save says so. Text still too long at the smallest size is flagged on the field.
**Logs:** design, side and error only. Never names, venue or link.
**Size:** Mughal Bagh adds about 3 MB; all 15 about 35 MB to the app.
**After review:** the other 14 designs replace the 13 drawn cards in the Cards tab.

**Tests** (`node --test`, new `tests/cards.test.mjs`): asset hashes match the canvas; block styles match the boards; a tradition changes wording only; long text shrinks and blocks never overlap; no sample link on a host card; download blocked without a link; PDF has two 5 x 7 in pages of 1500 x 2100 px.
**Checked by eye:** each side in each tradition beside its board, in a browser. Android needs a phone or emulator.

## Tasks
- [x] Failing tests
- [x] Mughal Bagh assets, design data and five wordings
- [x] Layout and painter; compare with the boards
- [x] Design page and editor with live preview
- [x] QR and link
- [x] PNG and PDF download, web
- [ ] Android: preview, download (needs expo-asset approval)
- [ ] Owner review

## Handoff
- Done: Mughal Bagh on web; tests and mobile type-check pass.
- Next: owner review, then Android (04), then 05.
- Watch out for: Expo 58 is installed with React Native 0.79; install Android packages at versions matching 0.79. QR not yet scanned with a phone.
