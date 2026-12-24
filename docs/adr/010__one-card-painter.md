# ADR-010: One canvas painter for cards

- **Date:** 2026-12-24
- **Status:** Accepted
- **Summary:** Card preview and download are drawn by the same TypeScript painter on a browser canvas.

## Context
Cards must match the design canvas, shape Bangla correctly and download at print size.

## Options Considered
Canvas painter; React Native views with screen capture; server-side rendering.

## Decision
Canvas painter, fed by design data. Web uses it directly; Android will run it in a WebView.

## Consequences
Downloads equal the preview. Layout is our code, not CSS, so a new kind of block needs painter support.
