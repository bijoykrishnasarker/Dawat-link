# Spec 047: Exact Kollyani Cover Artwork & Play-to-Start Video Flow

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 07-finish
- **Extends:** 045

## Goal
Use the user's exact Kollyani Bengali bridal arch cover artwork (cleaned of third-party watermarks and branded with **DAWATLINK**) as both the card gallery thumbnail (`kollyani-cover.jpg`) and the opening video cover screen in `KollyaniVideoExperience.tsx` with a centered Play (`▶`) button that launches the 6-scene Kollyani wedding video.

## Acceptance Criteria
1. **Given** a user opens `kollyani-video` in `TemplatesScreen` or `/preview?tpl=kollyani-video`, **when** it loads, **then** the exact Kollyani bridal arch cover (`DAWATLINK`) with a centered Play (`▶`) button displays first, and tapping Play launches the 6-scene Bengali wedding video.

## Plan
1. Replace `kollyani-cover.jpg` in both `apps/guest-web/public/themes/kollyani-video/` and `apps/mobile/assets/themes/kollyani-video/` with the watermark-cleaned `DAWATLINK` cover artwork.
2. Add the `!started` cover gate with centered `▶` button to `apps/guest-web/src/components/KollyaniVideoExperience.tsx`.
3. Run `check-kit`, `type-check`, `test`, `build`, and commit locally.

## Out of Scope
- Modifying other templates.

## Security Notes
- Local static image asset only.
