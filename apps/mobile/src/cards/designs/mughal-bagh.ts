import type { CardDesignData, TextKey, TextStyle, TextBlock } from '../design-types';

// Values from the canvas boards Main, MughalBaghBack and MughalBaghDigital.
const TIRO = 'TiroBangla_400Regular';
const GALADA = 'Galada_400Regular';
const CORMORANT = 'CormorantGaramond_600SemiBold_Italic';
const FIGTREE = 'Figtree_700Bold';

const GREEN = '#173D32';
const MAROON = '#7A1420';
const BROWN = '#3A1205';
const OCHRE = '#9A6A14';
const GOLD = '#E9C98A';
const CREAM = '#F7EBD3';
const INK = '#2A0A0E';

const style = (font: string, size: number, lineHeight: number, color: string): TextStyle => ({ font, size, lineHeight, color });
const text = (key: TextKey, textStyle: TextStyle, maxWidth?: number): TextBlock => ({ type: 'text', key, style: textStyle, maxWidth });
const names = (size: number, joinerSize: number) => ({
  type: 'stack' as const,
  blocks: [
    text('bride', style(GALADA, size, 1.22, MAROON)),
    text('joiner', style(GALADA, joinerSize, 1.05, OCHRE)),
    text('groom', style(GALADA, size, 1.22, MAROON)),
  ],
});

export const MUGHAL_BAGH: CardDesignData = {
  id: 'mughal-bagh',
  title: 'Mughal Bagh',
  front: {
    width: 500, height: 700, scale: 3, justify: 'start', gap: 7,
    area: { left: 96, right: 96, top: 146, bottom: 140 },
    blocks: [
      text('invocation', style(TIRO, 16, 1.45, GREEN)),
      text('greeting', style(GALADA, 40, 1.28, GREEN)),
      names(56, 26),
      text('dateTime', style(TIRO, 19, 1.45, BROWN)),
      text('venue', style(TIRO, 16, 1.45, GREEN), 240),
    ],
  },
  back: {
    width: 500, height: 700, scale: 3, justify: 'center', gap: 11,
    area: { left: 50, right: 50, top: 92, bottom: 48 },
    blocks: [
      { type: 'stack', blocks: [text('replyHeading', style(GALADA, 32, 1.28, GOLD)), text('replyEnglish', style(CORMORANT, 20, 1.2, GOLD))] },
      {
        type: 'qr', paddingTop: 22, paddingSide: 22, paddingBottom: 10, gap: 8, size: 136, radius: 6, maxWidth: 300,
        fill: CREAM, ring: '#D9A441', code: INK,
        linkStyle: { ...style(FIGTREE, 17, 1.4, INK), letterSpacing: 0.03 },
      },
      text('scanHelp', style(TIRO, 15, 1.45, CREAM)),
      { type: 'events', width: 322, padding: 8, rowGap: 1, rule: '#D9A441', style: style(TIRO, 17, 1.5, CREAM), whenColor: GOLD },
      text('venueOneLine', style(TIRO, 15, 1.45, CREAM), 360),
    ],
  },
  digital: {
    width: 540, height: 960, scale: 2, justify: 'start', gap: 8,
    area: { left: 90, right: 90, top: 172, bottom: 150 },
    blocks: [
      text('invocation', style(TIRO, 18, 1.45, GREEN)),
      text('greeting', style(GALADA, 50, 1.28, GREEN)),
      names(62, 29),
      { type: 'events', width: 340, padding: 9, rowGap: 2, rule: '#B98A2E', style: style(TIRO, 18, 1.5, BROWN), whenColor: MAROON },
      text('venue', style(TIRO, 17, 1.45, GREEN), 300),
      text('replyBy', style(TIRO, 16, 1.4, BROWN), 220),
      text('link', { ...style(FIGTREE, 21, 1.4, MAROON), letterSpacing: 0.03 }, 195),
    ],
  },
};
