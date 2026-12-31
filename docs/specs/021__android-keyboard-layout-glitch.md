# Spec 021: Fix Android Half-Screen Layout Glitch in Screen

- **Mode:** Bugfix
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish

## Symptom
On Android (observed in user screen recording on Step 2 `VenueScreen`), after dismissing the keyboard from Step 1 or tapping fields, the screen height gets stuck at ~50%, hiding `Venue`, `Area`, and `Map button for guests` and floating the `Next: preview` footer button in the middle of the screen with a large empty white gap below it, flickering between half-height and full-height.

## Expected
On Android, every screen (`DetailsScreen`, `VenueScreen`, `PreviewScreen`, etc.) keeps its full screen height with the footer button anchored cleanly at the bottom, and resizes smoothly without double-shrinking or getting stuck when the keyboard opens or closes.

## Cause
`apps/mobile/app.json` already configures `"softwareKeyboardLayoutMode": "resize"` (native Android `adjustResize`), while `apps/mobile/src/shared/Screen.tsx` also wraps the screen in `<KeyboardAvoidingView behavior="height">`. On Android, combining `softwareKeyboardLayoutMode: "resize"` with `KeyboardAvoidingView behavior="height"` causes React Native to double-subtract keyboard height and retain a stale shrunk height after the keyboard closes.

## Fix
In `apps/mobile/src/shared/Screen.tsx`, only wrap with `KeyboardAvoidingView` (`behavior="padding"`) on `Platform.OS === 'ios'`, and render `<View style={styles.screen}>{inner}</View>` on Android and Web so Android relies solely on native `softwareKeyboardLayoutMode: "resize"`.

## Handoff
Fixed and verified. Waiting for G3 before pushing to remote (and optional APK rebuild).
