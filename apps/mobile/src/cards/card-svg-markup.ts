import type { CardContent } from './card-content';
import { layoutCard, type CardPlan, type Font, type Measure, type Op } from './card-layout';
import { getCardDesign, getCardSpec } from './designs/catalog';
import { qrMatrix } from './qr-matrix';

export type CardSideKey = 'front' | 'back' | 'digital';

/** Approximate character width factor calibrated for Bengali & Latin display fonts. */
export const nativeMeasure: Measure = (text: string, font: Font) => {
  const chars = [...text];
  const wideCount = chars.filter((ch) => /[\u0980-\u09FF]/.test(ch)).length;
  const latinCount = chars.length - wideCount;
  const width =
    (wideCount * 0.62 + latinCount * 0.52) * font.size +
    Math.max(0, chars.length - 1) * font.letterSpacing;
  return {
    width: Math.max(width, 1),
    ascent: font.size * 0.82,
    descent: font.size * 0.22,
  };
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function qrSvgPath(url: string, x: number, y: number, size: number): string {
  const modules = qrMatrix(url);
  const cell = size / modules.length;
  const parts: string[] = [];
  modules.forEach((row, ry) => {
    row.forEach((isDark, rx) => {
      if (isDark) {
        const px = (x + rx * cell).toFixed(2);
        const py = (y + ry * cell).toFixed(2);
        const s = cell.toFixed(2);
        parts.push(`M${px} ${py}h${s}v${s}h-${s}z`);
      }
    });
  });
  return parts.join('');
}

export function planNativeCard(
  side: CardSideKey,
  content: CardContent,
  designId = 'mughal-bagh',
): { width: number; height: number; plan: CardPlan } {
  const design = getCardDesign(designId);
  const board = design[side];
  return {
    width: board.width,
    height: board.height,
    plan: layoutCard(board, content, nativeMeasure),
  };
}

function opToSvg(op: Op): string {
  if (op.kind === 'text') {
    const safeFamily = escapeHtml(op.font.family);
    const safeText = escapeHtml(op.text);
    const safeColor = escapeHtml(op.color);
    return `<text x="${op.x.toFixed(1)}" y="${op.y.toFixed(1)}" fill="${safeColor}" font-family="'${safeFamily}', 'Noto Sans Bengali', serif" font-size="${op.font.size.toFixed(1)}" letter-spacing="${op.font.letterSpacing.toFixed(2)}">${safeText}</text>`;
  }
  if (op.kind === 'rule') {
    return `<rect x="${op.x.toFixed(1)}" y="${op.y.toFixed(1)}" width="${op.width.toFixed(1)}" height="1" fill="${escapeHtml(op.color)}" />`;
  }
  if (op.kind === 'box') {
    return `<rect x="${op.x.toFixed(1)}" y="${op.y.toFixed(1)}" width="${op.width.toFixed(1)}" height="${op.height.toFixed(1)}" rx="${op.radius.toFixed(1)}" fill="${escapeHtml(op.fill)}" stroke="${escapeHtml(op.ring)}" stroke-width="1.5" />`;
  }
  return `<path d="${qrSvgPath(op.url, op.x, op.y, op.size)}" fill="${escapeHtml(op.color)}" />`;
}

export function buildCardSvgElement(
  side: CardSideKey,
  content: CardContent,
  designId: string,
  artDataUri?: string | null,
): string {
  const { width, height, plan } = planNativeCard(side, content, designId);
  const spec = getCardSpec(designId);
  const bg = side === 'back' ? spec.backBg : spec.frontBg;
  const accent = side === 'back' ? spec.backAccent : spec.frontAccent;
  const margin = 16;

  const backdrop = artDataUri
    ? `<image href="${escapeHtml(artDataUri)}" x="0" y="0" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice" />`
    : `<rect x="0" y="0" width="${width}" height="${height}" fill="${escapeHtml(bg)}" />
       <rect x="${margin}" y="${margin}" width="${width - margin * 2}" height="${height - margin * 2}" rx="12" fill="none" stroke="${escapeHtml(accent)}" stroke-width="2" stroke-opacity="0.7" />
       <rect x="${margin + 7}" y="${margin + 7}" width="${width - (margin + 7) * 2}" height="${height - (margin + 7) * 2}" rx="8" fill="none" stroke="${escapeHtml(accent)}" stroke-width="1" stroke-opacity="0.45" />`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" height="100%">
    ${backdrop}
    ${plan.ops.map(opToSvg).join('\n    ')}
  </svg>`;
}

export function buildPrintPdfHtml(
  content: CardContent,
  designId: string,
  arts?: { frontArtUri?: string | null; backArtUri?: string | null },
): string {
  const frontSvg = buildCardSvgElement('front', content, designId, arts?.frontArtUri);
  const backSvg = buildCardSvgElement('back', content, designId, arts?.backArtUri);
  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      @page { size: 5in 7in; margin: 0; }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: 5in; margin: 0; padding: 0; background: #ffffff; }
      .page { width: 5in; height: 7in; page-break-after: always; overflow: hidden; display: flex; align-items: stretch; justify-content: stretch; }
      .page:last-child { page-break-after: auto; }
    </style>
  </head>
  <body>
    <div class="page">${frontSvg}</div>
    <div class="page">${backSvg}</div>
  </body>
</html>`;
}
