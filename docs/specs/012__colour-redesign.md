# 012__colour-redesign

Rebuild DawatLink's screens from the design canvas as shared components: maroon header with jali, alpona and arch. Mode: Full.

## Goal
Every screen matches the canvas, built from one set of shared pieces.
Source of truth: https://claude.ai/artifact/FHNEWeU8w9qWDvBXopXw9M (version 1798022097-219d). `docs/design/app-mockups.mjs` is the older design and no longer applies.

## Acceptance Criteria
1. Given the canvas, when the shared pieces are built (colour and type tokens, Button, Input, Chip, Pill, ListRow, TabBar, TopBar, maroon header, invitation card renderer), then each matches its drawing in layout, spacing and colour, and every screen uses them.
2. Given the host app at 390 x 844, when Personalize 1 to 3, Choose a card, Names and date, Venue, Preview, Share, Print (with card back), Guests and Add family are shown, then each matches its artboard. Welcome, sign in, home, profile, plans and AI studio follow, in that order.
3. Given the public web app (`apps/guest-web`), when the three RSVP pages are shown, then each matches its artboard. They are not part of the host app.
4. Given any ornament, when it is rendered, then it uses the SVG from the canvas unchanged. No style is added that the canvas does not have.
5. Given a screen or control whose behaviour is not built yet (personalization, guest list, add family, print export, one-QR RSVP, AI generation), when a host or guest uses the product, then they cannot reach it. It is viewable with sample data in a development-only preview. Exception (owner's decision, 2026-12-23): the Cards tab shows the "For Bangladesh · Muslim · 3 events · Edit" line with sample values and the AI banner; they open Personalize and the AI studio, which save and generate nothing. Remove or build these before release.
6. Given a host screen, when compared with its artboard, then it has no control the artboard does not draw, even where the app had one before (owner's decision, 2026-12-23). The one exception is the share rows of criterion 10. Sheets and panels opened by tapping a drawn control may remain.
7. Given any screen, when shown in Bangla or English at 360 px width, then no text is cut off or overlaps.
8. Given any text, when its contrast is below 4.5:1 (3:1 for large text), then it is reported to the owner with a proposed fix, and the canvas colour is kept until the owner decides.
9. Given the screen code, when inspected, then colours and type come from the shared design tokens.
10. Given a published invitation, when the host opens Share, then there are rows for WhatsApp, imo, Messenger, SMS and "More apps". WhatsApp and SMS open that app with the message filled in. imo, Messenger and "More apps" open the phone's share list, where the host picks the app; where a browser has no share list, the message and link are copied and the screen says so.

**Change approved 2026-12-23.** These override criteria 2, 5 and 6 where they differ.
11. Given any host, when Cards or the "Change card" picker is shown, then every design is available. There is no country or tradition line, and Personalize is removed from the app.
12. Given the Cards screen, when the host opens the event drop-down (in place of the filter chips), then it lists All events, Gaye Holud, Akd / Nikah, Biye reception, Walima, Engagement, Aqiqah, Birthday, Milad mahfil, Anniversary, Ashirbad, Biye, Bou Bhat, Annaprashan, Upanayan and Griha Pravesh, and choosing one shows only its designs.
13. Given a chosen event and card, when the invitation is created, then it has that event type (under "All events", the card's own) and asks for the matching names.
14. Given each listed event, when chosen, then at least one design shows. New designs, for events the four cards do not cover, use the existing colours, fonts and ornaments, and the owner reviews them.

**Approved 2026-12-24: several events in one invitation.**
15. Given the event drop-down, when the host ticks several events (such as Gaye Holud, Biye and Bou Bhat), then they stay ticked and Cards shows every design that fits any of them. One card covers the whole invitation.
16. Given several events, when the host fills in the invitation, then the names are typed once and each event has its own date, time, venue and area. "Same venue for all" copies one venue to every event.
17. Given several events, when the card is previewed, then it lists each event with its date and venue.

The new cards reach guests only once the invitation page spec ships, so both release together.

## Out of Scope
New behaviour: sign-in providers (003), saving to the database (004), plan activation (005), plan limits (006), AI generation (008), and storing or sending anything for personalization, guests, printing or RSVP (needs new specs). The guest invitation page and the admin page.

## Reuse Notes
`packages/design-tokens` (new values), `apps/mobile/src/lib/i18n.ts` (strings), `packages/contracts/src/card-layout.ts` (check before writing the card renderer), `qrcode.react` in guest-web.

## Security Notes
No change to data or access. RSVP pages use sample data only; the phone-number lookup drawn there has no verification and must be settled in its own spec. The Android app shows no buy button or payment instructions.

Review result (stage 06). Open until the owner accepts:
1. Sign-in (existing code, moved unchanged to `src/lib/hostAuth.ts`): passwords are kept in plain text in browser storage, and a failed sign-in still signs the person in. Fix belongs to spec 003; do not release to real users before it.
2. Dependencies: `react-native-svg` (new) brings `css-select` parsers with denial-of-service advisories. Only our own built-in SVG strings are parsed, so no outside input reaches them. The other audit findings were there before this change.

## Plan
UI first. Behaviour for new screens comes in later specs.

**Files**
- `docs/design/screens/`: copy of the 21 artboards, so the repo holds the source.
- `packages/design-tokens/src/tokens.ts`: canvas colours and type. `tokens.css` stays, because the guest invitation page uses it.
- `apps/mobile/src/shared/`: the shared pieces, the card renderer, and ornaments generated unchanged from the artboards.
- `apps/mobile/src/screens/`: one file per screen. `CreateEventWizard.tsx` is split into Names and date, Venue and Preview. `App.tsx` uses TabBar and gets a development-only preview switch.
- `apps/guest-web/src/app/rsvp/`: three pages with their own scoped styles. They return "not found" in production.

**Order:** tokens and shared pieces; then the screens in criterion 2's order; then RSVP pages. One local commit per step on `feat/012-colour-redesign`.

**Packages** (approved): `react-native-svg`, `expo-font`, four `@expo-google-fonts` packages, in versions that work with the installed React Native 0.79, not the ones Expo 58 suggests.

**Data and API:** no changes. **Migration:** none. **Rollback:** revert the branch.
**Errors:** screens render only after fonts load; if loading fails, use system fonts. **Logging:** that font failure only.

**Tests** (`node --test`, no new test package)
- No colour or font literals in screen code.
- Ornament SVGs are identical to those in the artboards.
- Contrast of each text and background token pair; failures are reported (criterion 8).
- Screenshots of the web build at 390 x 844 and 360 wide, compared with the artboards, in Bangla and English.
- Type-check and build. A list of today's controls, checked again after the rebuild.
- Android is not testable on this machine (no emulator); the owner checks on a phone.

**Risks:** Expo 58 and React Native 0.79 do not match; upgrading is a separate decision. The canvas draws 3 setup steps and the app has 4, so undrawn controls are kept using the shared pieces.

## Tasks
- [x] List today's controls; copy artboards; write tests
- [x] Tokens, fonts, ornaments, shared pieces, card renderer
- [x] Personalize 1 to 3, Choose a card
- [x] Names and date, Venue, Preview
- [x] Share, Print and card back, Guests, Add family
- [x] RSVP pages
- [x] Welcome, sign in, home, profile, plans, AI studio

## Handoff
- 2026-12-23: every screen now matches its artboard (criterion 6); the preview is clickable (`?preview=welcome`). Removed from the app: event types, parents' names and photos, Maps link, music, link-name editing, card animation, upload own card, animated templates, catering totals, wish moderation, language switch outside Home and Profile.
- Done: all screens and the three RSVP pages built and committed; verify passed (design tests, type-check, build; web screenshots in English and Bangla).
- Next: the owner accepts or rejects the open security risks below, then 07-finish (G3).
- Not tested: Android (no emulator on the build machine). The owner checks on a phone.

## How It Works
- Starts in `apps/mobile/App.tsx`, which picks the screen and draws the tab bar. Screens are in `src/screens/`, shared pieces in `src/shared/`, logic in `src/lib/`.
- Create flow: `CreateEventWizard.tsx` holds one `EventDraft` and switches between Details, Design, Venue and Preview.
- Colours and fonts come only from `packages/design-tokens`. Ornaments are generated: add the artboard hash to `scripts/ornaments.json`, run `node scripts/generate-ornaments.mjs`, never edit `ornaments.ts`.
- Unbuilt behaviour is switched off by not passing its prop (for example `onPrint`, `onFacebook`, `contact`). The preview passes them: `?preview=print&locale=bn` on a development web build.
- Guest RSVP pages: `apps/guest-web/src/app/rsvp/`, sample data, "not found" in production.
- What usually breaks: an ornament drawn at the wrong size (sizes are passed in, not read from the SVG); react-native-web differences from Android (switch colour, ARIA attributes).
