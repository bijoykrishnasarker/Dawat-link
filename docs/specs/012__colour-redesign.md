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
5. Given a screen or control whose behaviour is not built yet (personalization, guest list, add family, print export, one-QR RSVP, AI generation), when a host or guest uses the product, then they cannot reach it. It is viewable with sample data in a development-only preview.
6. Given anything the app can do today, when the redesign is applied, then it still works, including controls not drawn. Two exceptions are removed: the dark mode toggle, and the one-time pass screen with store purchase buttons, replaced by Plans.
7. Given any screen, when shown in Bangla or English at 360 px width, then no text is cut off or overlaps.
8. Given any text, when its contrast is below 4.5:1 (3:1 for large text), then it is reported to the owner with a proposed fix, and the canvas colour is kept until the owner decides.
9. Given the screen code, when inspected, then colours and type come from the shared design tokens.

The new cards reach guests only once the invitation page spec ships, so both release together.

## Out of Scope
New behaviour: sign-in providers (003), saving to the database (004), plan activation (005), plan limits (006), AI generation (008), and storing or sending anything for personalization, guests, printing or RSVP (needs new specs). The guest invitation page and the admin page.

## Reuse Notes
`packages/design-tokens` (new values), `apps/mobile/src/lib/i18n.ts` (strings), `packages/contracts/src/card-layout.ts` (check before writing the card renderer), `qrcode.react` in guest-web.

## Security Notes
No change to data or access. RSVP pages use sample data only; the phone-number lookup drawn there has no verification and must be settled in its own spec. The Android app shows no buy button or payment instructions.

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
- [ ] Tokens, fonts, ornaments, shared pieces, card renderer
- [ ] Personalize 1 to 3, Choose a card
- [ ] Names and date, Venue, Preview
- [ ] Share, Print and card back, Guests, Add family
- [ ] RSVP pages
- [ ] Welcome, sign in, home, profile, plans, AI studio

## Handoff
- Done: G2 approved; artboards in docs/design/screens/; control list in docs/design/012__controls.md; tests; tokens; shared pieces; Personalize screens (written, not yet run).
- Next: finish package install, type-check, screenshot Personalize, commit, then Choose a card.
- Watch out for: package install fails with EPERM while an Expo dev server is running. Guest replies are not sent by the current guest page (separate fix).

## How It Works
