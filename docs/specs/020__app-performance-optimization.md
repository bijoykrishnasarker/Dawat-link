# Spec 020: App Speed & Instant Live Preview Optimization

- **Mode:** Full
- **Owner:** bijoykrishnasarker
- **Branch:** main
- **Stage:** 01-requirements
- **Extends:** 016, 019

## Goal
Make the mobile app and live card preview feel noticeably faster and smoother on both mobile devices and web by eliminating the 4 main performance bottlenecks:
1. Lazy-load the 14 `*Experience.tsx` components in `InteractivePhonePreview.tsx` via `next/dynamic` so only the active card template is downloaded and parsed.
2. Update the live `/preview` iframe in `PreviewScreen.tsx` instantaneously via `postMessage` (without destroying/reloading the `<iframe>` on every text edit or template switch).
3. Remove expensive per-frame `ctx.shadowBlur` calls in `JamdaniRoyalScrollExperience.tsx` and `MughalJaliArchwayExperience.tsx` so 60fps animations stay silky-smooth on mobile.
4. Compress oversized cover images (`> 250 KB`) in `apps/mobile/assets/themes/` and `apps/guest-web/public/themes/` (e.g. `jamdani-royal-scroll/cover.jpg`, `mughal-jali-archway/cover.jpg`, `pearl-arch/`, `dreamy-lavender/`) so the Cards gallery loads much faster.

## Acceptance Criteria
1. **Given** a user opens `/preview?tpl=...` in `apps/guest-web`, **when** `InteractivePhonePreview` renders, **then** each of the 14 animated experience components is dynamically loaded via `next/dynamic` so unused templates are not eagerly bundled into the initial chunk.
2. **Given** a host is editing text or switching templates on `PreviewScreen` on web, **when** `draft` changes, **then** `PreviewScreen` sends a `postMessage` update to the existing `<iframe>` (without remounting via `key={debouncedUrl}`), and `/preview/page.tsx` applies the update live with zero page reload.
3. **Given** `JamdaniRoyalScrollExperience` or `MughalJaliArchwayExperience` is running its ambient particle loop, **when** frames draw on the canvas, **then** no per-particle `shadowBlur` is used, keeping rendering lightweight.
4. **Given** a host opens the Cards gallery (`TemplatesScreen`), **when** the 14 cover images load, **then** the newly compressed cover assets are significantly smaller (target `< 250 KB` per cover) while preserving crisp visual quality.

## Out of Scope
- Changing visual designs or removing any of the 14 templates.
- Backend API or database changes.

## Security Notes
- `postMessage` listener in `/preview/page.tsx` validates message shape (`type === 'DAWATLINK_PREVIEW_UPDATE'`) and treats all fields strictly as plain text strings rendered via React JSX (no `dangerouslySetInnerHTML`, no URL scheme execution).

## Handoff
Waiting for user G1 approval on acceptance criteria 1–4.
