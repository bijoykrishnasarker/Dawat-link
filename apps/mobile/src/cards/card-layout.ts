import type { Block, SideDesign, TextBlock, TextStyle } from './design-types';
import type { CardContent } from './card-content';

export interface Font {
  family: string;
  size: number;
  letterSpacing: number;
}

export type Measure = (text: string, font: Font) => { width: number; ascent: number; descent: number };

export type Op =
  | { kind: 'text'; text: string; x: number; y: number; font: Font; color: string }
  | { kind: 'rule'; x: number; y: number; width: number; color: string }
  | { kind: 'box'; x: number; y: number; width: number; height: number; radius: number; fill: string; ring: string }
  | { kind: 'qr'; x: number; y: number; size: number; color: string; url: string };

export interface Row {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export interface CardPlan {
  ops: Op[];
  /** The extent of each top-level block, in board pixels. */
  rows: Row[];
  /** True when something had to shrink below half size. */
  isTooLong: boolean;
}

interface Piece {
  width: number;
  height: number;
  smallest: number;
  draw: (top: number) => Op[];
}

interface Frame {
  content: CardContent;
  measure: Measure;
  center: number;
  maxWidth: number;
  /** Shrinks everything when the blocks are too tall together. */
  factor: number;
}

const SMALLEST_READABLE = 0.5;
const SHRINK_STEP = 0.97;

const font = (style: TextStyle, scale: number): Font => ({
  family: style.font,
  size: style.size * scale,
  letterSpacing: (style.letterSpacing ?? 0) * style.size * scale,
});

/** One line, shrunk until it fits `maxWidth`, placed by its left edge. */
function fitLine(text: string, style: TextStyle, frame: Frame, maxWidth: number) {
  const natural = frame.measure(text, font(style, frame.factor));
  const scale = frame.factor * Math.min(1, maxWidth / natural.width);
  const used = font(style, scale);
  const metrics = frame.measure(text, used);
  const height = used.size * style.lineHeight;
  const draw = (left: number, top: number, color = style.color): Op => ({
    kind: 'text', text, x: left, color, font: used,
    y: top + (height - metrics.ascent - metrics.descent) / 2 + metrics.ascent,
  });
  return { width: metrics.width, height, scale, draw };
}

function textPiece(blocks: TextBlock[], frame: Frame): Piece {
  const lines = blocks.flatMap((block) => frame.content.text[block.key].map((text) => fitLine(text, block.style, frame, Math.min(frame.maxWidth, block.maxWidth ?? frame.maxWidth))));
  return {
    width: Math.max(0, ...lines.map((line) => line.width)),
    height: lines.reduce((sum, line) => sum + line.height, 0),
    smallest: Math.min(1, ...lines.map((line) => line.scale)),
    draw: (top) => {
      let y = top;
      return lines.map((line) => {
        const op = line.draw(frame.center - line.width / 2, y);
        y += line.height;
        return op;
      });
    },
  };
}

function eventsPiece(block: Extract<Block, { type: 'events' }>, frame: Frame): Piece {
  const width = Math.min(block.width, frame.maxWidth);
  const space = 12 * frame.factor;
  const rows = frame.content.events.map((item) => {
    const sizeOf = (text: string) => frame.measure(text, font(block.style, frame.factor)).width;
    const share = Math.min(1, (width - space) / (sizeOf(item.name) + sizeOf(item.when)));
    const name = fitLine(item.name, block.style, { ...frame, factor: frame.factor * share }, width);
    const when = fitLine(item.when, block.style, { ...frame, factor: frame.factor * share }, width);
    return { name, when };
  });
  const padding = block.padding * frame.factor;
  const gap = block.rowGap * frame.factor;
  const inner = rows.reduce((sum, row) => sum + row.name.height, 0) + gap * Math.max(0, rows.length - 1);
  const height = rows.length ? inner + 2 * padding + 2 : 0;
  const left = frame.center - width / 2;
  return {
    width,
    height,
    smallest: Math.min(1, ...rows.map((row) => row.name.scale)),
    draw: (top) => {
      if (!rows.length) return [];
      const ops: Op[] = [{ kind: 'rule', x: left, y: top, width, color: block.rule }];
      let y = top + 1 + padding;
      for (const row of rows) {
        ops.push(row.name.draw(left, y), row.when.draw(left + width - row.when.width, y, block.whenColor));
        y += row.name.height + gap;
      }
      ops.push({ kind: 'rule', x: left, y: top + height - 1, width, color: block.rule });
      return ops;
    },
  };
}

function qrPiece(block: Extract<Block, { type: 'qr' }>, frame: Frame): Piece {
  const link = frame.content.link;
  if (!link) return { width: 0, height: 0, smallest: 1, draw: () => [] };
  const k = frame.factor;
  const size = block.size * k;
  const side = block.paddingSide * k;
  const label = fitLine(link.label, block.linkStyle, frame, Math.min(frame.maxWidth, block.maxWidth) - 2 * side);
  const width = Math.max(size, label.width) + 2 * side;
  const height = (block.paddingTop + block.gap + block.paddingBottom) * k + size + label.height;
  return {
    width,
    height,
    smallest: label.scale,
    draw: (top) => {
      const codeTop = top + block.paddingTop * k;
      return [
        { kind: 'box', x: frame.center - width / 2, y: top, width, height, radius: block.radius, fill: block.fill, ring: block.ring },
        { kind: 'qr', x: frame.center - size / 2, y: codeTop, size, color: block.code, url: link.url },
        label.draw(frame.center - label.width / 2, codeTop + size + block.gap * k),
      ];
    },
  };
}

function piece(block: Block, frame: Frame): Piece {
  if (block.type === 'events') return eventsPiece(block, frame);
  if (block.type === 'qr') return qrPiece(block, frame);
  return textPiece(block.type === 'stack' ? block.blocks : [block], frame);
}

export function layoutCard(side: SideDesign, content: CardContent, measure: Measure): CardPlan {
  const { area } = side;
  const maxWidth = side.width - area.left - area.right;
  const space = side.height - area.top - area.bottom;
  const center = area.left + maxWidth / 2;

  let factor = 1;
  let pieces: Piece[];
  let total: number;
  for (;;) {
    const frame: Frame = { content, measure, center, maxWidth, factor };
    pieces = side.blocks.map((block) => piece(block, frame)).filter((item) => item.height > 0);
    total = pieces.reduce((sum, item) => sum + item.height, 0) + side.gap * factor * Math.max(0, pieces.length - 1);
    if (total <= space) break;
    factor *= SHRINK_STEP;
  }

  let top = area.top + (side.justify === 'center' ? (space - total) / 2 : 0);
  const ops: Op[] = [];
  const rows: Row[] = [];
  for (const item of pieces) {
    ops.push(...item.draw(top));
    rows.push({ top, bottom: top + item.height, left: center - item.width / 2, right: center + item.width / 2 });
    top += item.height + side.gap * factor;
  }
  return { ops, rows, isTooLong: pieces.some((item) => item.smallest < SMALLEST_READABLE) };
}
