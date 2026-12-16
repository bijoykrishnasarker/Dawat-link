import { env } from '../config/env.js';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface OgRenderInput {
  slug: string;
  version: number;
  titleEn: string;
  titleBn: string;
  hostNamesEn: string;
  hostNamesBn: string;
  dateLabel: string;
  backgroundUrl: string | null;
  primaryColor: string;
  textColor: string;
  scrimColor: string;
}

/**
 * Sandboxed HarfBuzz-backed OG HTML builder.
 * In production worker deployments with Playwright Chromium installed, render with
 * javaScriptEnabled: false, viewport 1200x630, and a page.route URL allowlist
 * permitting only NEXT_PUBLIC_MEDIA_CDN_URL and data: URIs.
 * Never uses Satori so Bangla Juktakkhor & Kar ligatures render accurately.
 */
export function buildSandboxedOgHtml(input: OgRenderInput): string {
  const safeBg =
    input.backgroundUrl && input.backgroundUrl.startsWith(env.NEXT_PUBLIC_MEDIA_CDN_URL)
      ? escapeHtml(input.backgroundUrl)
      : '';

  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="utf-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1200px;
      height: 630px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${escapeHtml(input.primaryColor)};
      background-image: ${safeBg ? `url("${safeBg}")` : 'none'};
      background-size: cover;
      background-position: center;
      font-family: "Noto Serif Bengali", "Noto Sans Bengali", Georgia, serif;
      color: ${escapeHtml(input.textColor)};
    }
    .scrim {
      width: 960px;
      padding: 56px 64px;
      border-radius: 24px;
      background: ${escapeHtml(input.scrimColor)};
      text-align: center;
      border: 2px solid #C59B27;
    }
    .title-bn { font-size: 46px; line-height: 1.5; font-weight: 700; margin-bottom: 12px; }
    .hosts { font-size: 36px; line-height: 1.45; font-weight: 600; margin-bottom: 16px; }
    .date { font-size: 26px; line-height: 1.5; opacity: 0.85; }
  </style>
</head>
<body>
  <div class="scrim">
    <div class="title-bn">${escapeHtml(input.titleBn || input.titleEn)}</div>
    <div class="hosts">${escapeHtml(input.hostNamesBn || input.hostNamesEn)}</div>
    <div class="date">${escapeHtml(input.dateLabel)}</div>
  </div>
</body>
</html>`;
}
