import type { SideDesign } from './design-types';
import type { CardPlan, Font, Measure, Op } from './card-layout';

/** Dark modules of the QR for a link, row by row. */
export type QrMatrix = (url: string) => boolean[][];

const FALLBACK_FONTS = 'TiroBangla_400Regular, serif';

export function outputSize(side: SideDesign) {
  return { width: side.width * side.scale, height: side.height * side.scale, scale: side.scale };
}

function applyFont(context: CanvasRenderingContext2D, font: Font) {
  context.font = `${font.size}px ${font.family}, ${FALLBACK_FONTS}`;
  (context as unknown as { letterSpacing: string }).letterSpacing = `${font.letterSpacing}px`;
}

export function canvasMeasure(context: CanvasRenderingContext2D): Measure {
  return (text, font) => {
    applyFont(context, font);
    const metrics = context.measureText(text);
    return { width: metrics.width, ascent: metrics.fontBoundingBoxAscent, descent: metrics.fontBoundingBoxDescent };
  };
}

function paintQr(context: CanvasRenderingContext2D, op: Extract<Op, { kind: 'qr' }>, modules: boolean[][]) {
  const cell = op.size / modules.length;
  context.fillStyle = op.color;
  context.beginPath();
  modules.forEach((row, y) => row.forEach((isDark, x) => {
    if (isDark) context.rect(op.x + x * cell, op.y + y * cell, cell, cell);
  }));
  context.fill();
}

function paintOp(context: CanvasRenderingContext2D, op: Op, qrMatrix: QrMatrix) {
  if (op.kind === 'text') {
    applyFont(context, op.font);
    context.fillStyle = op.color;
    context.fillText(op.text, op.x, op.y);
  } else if (op.kind === 'rule') {
    context.fillStyle = op.color;
    context.fillRect(op.x, op.y, op.width, 1);
  } else if (op.kind === 'box') {
    context.beginPath();
    context.roundRect(op.x - 0.75, op.y - 0.75, op.width + 1.5, op.height + 1.5, op.radius + 0.75);
    context.fillStyle = op.fill;
    context.fill();
    context.lineWidth = 1.5;
    context.strokeStyle = op.ring;
    context.stroke();
  } else {
    paintQr(context, op, qrMatrix(op.url));
  }
}

/** Draws the artwork, then the text plan, at `scale` canvas pixels per board pixel. */
export function paintCard(context: CanvasRenderingContext2D, side: SideDesign, art: CanvasImageSource, plan: CardPlan, qrMatrix: QrMatrix, scale: number) {
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.drawImage(art, 0, 0, side.width, side.height);
  context.textBaseline = 'alphabetic';
  context.textAlign = 'left';
  for (const op of plan.ops) paintOp(context, op, qrMatrix);
}
