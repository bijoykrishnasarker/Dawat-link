# Spec 017: Preserve Current Page on Reload

- **Mode:** Bugfix
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish

## Symptom
When a signed-in user reloads the browser (F5 / refresh) while on any page (e.g. Cards, Preview, Details, Venue, Share, Guests), the app resets `authUser` to `null` and kicks them back to the Welcome / Sign-In screen.

## Expected
- First-time visitors (not signed in) still see the Welcome / Sign-In screen first, and after signing in land on Home.
- Once signed in, reloading the page stays on the exact same tab, stack screen, wizard step, and selected animated template (`selectedTemplateId`, `selectedAnimStyle`).
- Explicitly signing out from Profile clears `authUser` and returns to Welcome / Sign-In.

## Cause
`apps/mobile/App.tsx` saves `authUser`, `activeTab`, `stackScreen`, and `wizardStartStep` to `SESSION_STORAGE_KEY`, but hardcodes their initial `useState` values (`null`, `'home'`, `'tabs'`, `'details'`) instead of hydrating from `saved`, and does not persist `selectedTemplateId` / `selectedAnimStyle`.

## Handoff
Fixed and verified. Waiting for G3 before pushing to remote.
