import type { EventId } from '../../lib/eventKinds';
import type { CardDesignData, SideDesign, TextBlock, TextKey, TextStyle } from '../design-types';
import { MUGHAL_BAGH } from './mughal-bagh';

const TIRO = 'TiroBangla_400Regular';
const GALADA = 'Galada_400Regular';
const CORMORANT = 'CormorantGaramond_600SemiBold_Italic';
const FIGTREE = 'Figtree_700Bold';

const style = (font: string, size: number, lineHeight: number, color: string): TextStyle => ({
  font,
  size,
  lineHeight,
  color,
});

const text = (key: TextKey, textStyle: TextStyle, maxWidth?: number): TextBlock => ({
  type: 'text',
  key,
  style: textStyle,
  maxWidth,
});

export interface CardPaletteSpec {
  id: string;
  title: string;
  titleBn: string;
  tier: 'Free' | 'Basic';
  events: EventId[];
  frontBg: string;
  frontPrimary: string;
  frontAccent: string;
  frontMuted: string;
  backBg: string;
  backPrimary: string;
  backAccent: string;
  qrFill: string;
  qrRing: string;
  qrCode: string;
  printFinish: string;
  envelope: string;
  extras: string;
}

export const CARD_SPECS: CardPaletteSpec[] = [
  {
    id: 'mughal-bagh',
    title: 'Mughal Bagh',
    titleBn: 'মুঘল বাগ',
    tier: 'Free',
    events: ['nikah', 'reception', 'walima'],
    frontBg: '#F9F3E6',
    frontPrimary: '#7A1420',
    frontAccent: '#9A6A14',
    frontMuted: '#173D32',
    backBg: '#173D32',
    backPrimary: '#F7EBD3',
    backAccent: '#E9C98A',
    qrFill: '#F7EBD3',
    qrRing: '#D9A441',
    qrCode: '#2A0A0E',
    printFinish: 'Full colour front, gold foil vine border on both sides',
    envelope: 'Deep green, gold star lining',
    extras: 'Laser-cut gold gatefold with a leaf clasp',
  },
  {
    id: 'lal-paar',
    title: 'Lal Paar',
    titleBn: 'লাল পাড়',
    tier: 'Free',
    events: ['reception', 'holud', 'biye'],
    frontBg: '#FBF5EA',
    frontPrimary: '#9E1B24',
    frontAccent: '#B88424',
    frontMuted: '#4A1818',
    backBg: '#FBF5EA',
    backPrimary: '#3A1114',
    backAccent: '#9E1B24',
    qrFill: '#FFFFFF',
    qrRing: '#9E1B24',
    qrCode: '#9E1B24',
    printFinish: 'Full colour, gold foil alpona corner and event list on the back',
    envelope: 'Dark red, gold wave lining',
    extras: 'None',
  },
  {
    id: 'rickshaw-art',
    title: 'Rickshaw Art',
    titleBn: 'রিকশা আর্ট',
    tier: 'Free',
    events: ['holud', 'reception', 'birthday'],
    frontBg: '#0E5D66',
    frontPrimary: '#FFE17D',
    frontAccent: '#FF6B9D',
    frontMuted: '#FFF7E6',
    backBg: '#141B24',
    backPrimary: '#FFF6E5',
    backAccent: '#FFD166',
    qrFill: '#FFF8EC',
    qrRing: '#FF477E',
    qrCode: '#B81D4D',
    printFinish: 'Full colour both sides, gold foil greeting and event list',
    envelope: 'Black, flower lining',
    extras: 'None',
  },
  {
    id: 'jamdani-biye',
    title: 'Jamdani Biye',
    titleBn: 'জামদানি বিয়ে',
    tier: 'Free',
    events: ['nikah', 'reception', 'walima'],
    frontBg: '#5A1120',
    frontPrimary: '#F4D58D',
    frontAccent: '#D9A441',
    frontMuted: '#F9EBD0',
    backBg: '#5A1120',
    backPrimary: '#F9EBD0',
    backAccent: '#E7C170',
    qrFill: '#FAF0DD',
    qrRing: '#D9A441',
    qrCode: '#4E0D1B',
    printFinish: 'Gold foil weave borders and lettering on maroon',
    envelope: 'Maroon, no lining',
    extras: 'Gold wax seal with initials',
  },
  {
    id: 'alpona-biye',
    title: 'Alpona Biye',
    titleBn: 'আল্পনা বিয়ে',
    tier: 'Free',
    events: ['reception', 'holud', 'biye'],
    frontBg: '#6C1422',
    frontPrimary: '#FFFFFF',
    frontAccent: '#F0C76E',
    frontMuted: '#FCECD2',
    backBg: '#6C1422',
    backPrimary: '#FFF8EE',
    backAccent: '#F0C76E',
    qrFill: '#FFFDF8',
    qrRing: '#F0C76E',
    qrCode: '#6C1422',
    printFinish: 'White ink alpona on maroon, gold foil greeting',
    envelope: 'Crimson, kolka lining',
    extras: 'None',
  },
  {
    id: 'golap-bouquet',
    title: 'Golap Bouquet',
    titleBn: 'গোলাপ তোড়া',
    tier: 'Free',
    events: ['engagement', 'reception', 'anniversary'],
    frontBg: '#FDF6F5',
    frontPrimary: '#8C1D2E',
    frontAccent: '#B8893A',
    frontMuted: '#3E272B',
    backBg: '#FDF6F5',
    backPrimary: '#3E272B',
    backAccent: '#9A2436',
    qrFill: '#FFFFFF',
    qrRing: '#B8893A',
    qrCode: '#9A2436',
    printFinish: 'Full colour, thin gold foil frame',
    envelope: 'Blush, rose lining',
    extras: 'None',
  },
  {
    id: 'lily-doves',
    title: 'Lily & Doves',
    titleBn: 'লিলি ও পায়রা',
    tier: 'Basic',
    events: ['nikah', 'walima', 'reception'],
    frontBg: '#153A2E',
    frontPrimary: '#F3D488',
    frontAccent: '#E7B95A',
    frontMuted: '#F5EFE2',
    backBg: '#153A2E',
    backPrimary: '#F5EFE2',
    backAccent: '#F3D488',
    qrFill: '#FBF6EB',
    qrRing: '#D9A441',
    qrCode: '#153A2E',
    printFinish: 'Full colour, gold foil sun, stars and lettering, gold card edges',
    envelope: 'Ivory, gold star lining',
    extras: 'Gold wax seal',
  },
  {
    id: 'padma-pond',
    title: 'Padma Pond',
    titleBn: 'পদ্ম পুকুর',
    tier: 'Free',
    events: ['reception', 'aqiqah', 'biye'],
    frontBg: '#DDECE4',
    frontPrimary: '#194A40',
    frontAccent: '#B3526E',
    frontMuted: '#2B4A42',
    backBg: '#5C1424',
    backPrimary: '#F9ECE4',
    backAccent: '#E8C276',
    qrFill: '#FAF2EA',
    qrRing: '#E8C276',
    qrCode: '#5C1424',
    printFinish: 'Full colour, gold foil sun and back frame',
    envelope: 'Teal, lotus lining',
    extras: 'None',
  },
  {
    id: 'royal-elephants',
    title: 'Royal Elephants',
    titleBn: 'রাজকীয় হাতি',
    tier: 'Basic',
    events: ['reception', 'walima', 'nikah'],
    frontBg: '#FAF1E2',
    frontPrimary: '#6F1422',
    frontAccent: '#B88424',
    frontMuted: '#3B231A',
    backBg: '#FAF1E2',
    backPrimary: '#3B231A',
    backAccent: '#7A1826',
    qrFill: '#FFFFFF',
    qrRing: '#B88424',
    qrCode: '#6F1422',
    printFinish: 'Full colour, gold foil arch, medallion and dots',
    envelope: 'None',
    extras: 'Maroon keepsake box, gold inside, flower-lined lid',
  },
  {
    id: 'stained-glass',
    title: 'Stained Glass',
    titleBn: 'রঙিন কাঁচ',
    tier: 'Basic',
    events: ['nikah', 'reception', 'engagement'],
    frontBg: '#FAF6EE',
    frontPrimary: '#114B56',
    frontAccent: '#C58F2B',
    frontMuted: '#26383E',
    backBg: '#114B56',
    backPrimary: '#F7EFE0',
    backAccent: '#F0C66B',
    qrFill: '#FAF6EE',
    qrRing: '#F0C66B',
    qrCode: '#114B56',
    printFinish: 'Full colour both sides, gold foil event list',
    envelope: 'Teal, coloured glass lining',
    extras: 'None',
  },
  {
    id: 'golden-tree',
    title: 'Golden Tree',
    titleBn: 'সোনালি বৃক্ষ',
    tier: 'Basic',
    events: ['nikah', 'walima', 'anniversary'],
    frontBg: '#14382A',
    frontPrimary: '#F3D284',
    frontAccent: '#D9A441',
    frontMuted: '#F5ECDA',
    backBg: '#14382A',
    backPrimary: '#F5ECDA',
    backAccent: '#F3D284',
    qrFill: '#FBF5E8',
    qrRing: '#D9A441',
    qrCode: '#14382A',
    printFinish: 'Gold foil tree, leaves and lettering on deep green, gold card edges',
    envelope: 'Deep green, gold leaf lining',
    extras: 'None',
  },
  {
    id: 'navy-monogram',
    title: 'Navy Monogram',
    titleBn: 'নেভি মনোগ্রাম',
    tier: 'Basic',
    events: ['engagement', 'reception', 'walima'],
    frontBg: '#12223C',
    frontPrimary: '#F3D58D',
    frontAccent: '#D6A349',
    frontMuted: '#EBF0F7',
    backBg: '#12223C',
    backPrimary: '#F0F4FA',
    backAccent: '#F3D58D',
    qrFill: '#FAF7F0',
    qrRing: '#D6A349',
    qrCode: '#12223C',
    printFinish: 'Gold foil monogram, flowers and lettering on navy',
    envelope: 'None',
    extras: 'Printed sleeve, gold cord, wax seal, dried flowers',
  },
  {
    id: 'nakshi-kantha',
    title: 'Nakshi Kantha',
    titleBn: 'নকশি কাঁথা',
    tier: 'Free',
    events: ['holud', 'reception', 'aqiqah'],
    frontBg: '#FAF2E4',
    frontPrimary: '#A42B28',
    frontAccent: '#2A4E6C',
    frontMuted: '#3E2723',
    backBg: '#FAF2E4',
    backPrimary: '#3E2723',
    backAccent: '#A42B28',
    qrFill: '#FFFFFF',
    qrRing: '#A42B28',
    qrCode: '#A42B28',
    printFinish: 'Full colour on ivory',
    envelope: 'Kraft brown, red stitched lining',
    extras: 'None',
  },
  {
    id: 'genda-holud',
    title: 'Genda Holud',
    titleBn: 'গাঁদা হলুদ',
    tier: 'Free',
    events: ['holud'],
    frontBg: '#F9C938',
    frontPrimary: '#6D1119',
    frontAccent: '#C64A0D',
    frontMuted: '#3F1A06',
    backBg: '#6D1119',
    backPrimary: '#FFF5DD',
    backAccent: '#F7C948',
    qrFill: '#FFF8E7',
    qrRing: '#F7C948',
    qrCode: '#6D1119',
    printFinish: 'Full colour front, gold foil lettering on the maroon back',
    envelope: 'Maroon, marigold lining',
    extras: 'None',
  },
  {
    id: 'moyur-holud',
    title: 'Moyur Holud',
    titleBn: 'ময়ূর হলুদ',
    tier: 'Free',
    events: ['holud', 'biye'],
    frontBg: '#F8CE46',
    frontPrimary: '#134A3C',
    frontAccent: '#9A1F28',
    frontMuted: '#2B2B14',
    backBg: '#134A3C',
    backPrimary: '#FFF7DF',
    backAccent: '#F8CE46',
    qrFill: '#FFF9E8',
    qrRing: '#F8CE46',
    qrCode: '#134A3C',
    printFinish: 'Full colour front, gold foil event list on the green back',
    envelope: 'None',
    extras: 'None',
  },
];

function buildDesignFromSpec(spec: CardPaletteSpec): CardDesignData {
  if (spec.id === 'mughal-bagh') return MUGHAL_BAGH;

  const makeNames = (size: number, joinerSize: number) => ({
    type: 'stack' as const,
    blocks: [
      text('bride', style(GALADA, size, 1.22, spec.frontPrimary)),
      text('joiner', style(GALADA, joinerSize, 1.05, spec.frontAccent)),
      text('groom', style(GALADA, size, 1.22, spec.frontPrimary)),
    ],
  });

  const front: SideDesign = {
    width: 500,
    height: 700,
    scale: 3,
    justify: 'center',
    gap: 8,
    area:
      spec.id === 'royal-elephants'
        ? { left: 86, right: 86, top: 108, bottom: 192 }
        : { left: 86, right: 86, top: 132, bottom: 134 },
    blocks: [
      text('invocation', style(TIRO, 16, 1.45, spec.frontMuted)),
      text('greeting', style(GALADA, 38, 1.28, spec.frontPrimary)),
      makeNames(54, 24),
      text('dateTime', style(TIRO, 19, 1.45, spec.frontMuted)),
      text('venue', style(TIRO, 16, 1.45, spec.frontMuted), 260),
    ],
  };

  const back: SideDesign = {
    width: 500,
    height: 700,
    scale: 3,
    justify: 'center',
    gap: 11,
    area: { left: 54, right: 54, top: 88, bottom: 52 },
    blocks: [
      {
        type: 'stack',
        blocks: [
          text('replyHeading', style(GALADA, 32, 1.28, spec.backAccent)),
          text('replyEnglish', style(CORMORANT, 20, 1.2, spec.backAccent)),
        ],
      },
      {
        type: 'qr',
        paddingTop: 20,
        paddingSide: 20,
        paddingBottom: 10,
        gap: 8,
        size: 134,
        radius: 6,
        maxWidth: 300,
        fill: spec.qrFill,
        ring: spec.qrRing,
        code: spec.qrCode,
        linkStyle: { ...style(FIGTREE, 17, 1.4, spec.qrCode), letterSpacing: 0.03 },
      },
      text('scanHelp', style(TIRO, 15, 1.45, spec.backPrimary)),
      {
        type: 'events',
        width: 320,
        padding: 8,
        rowGap: 1,
        rule: spec.backAccent,
        style: style(TIRO, 17, 1.5, spec.backPrimary),
        whenColor: spec.backAccent,
      },
      text('venueOneLine', style(TIRO, 15, 1.45, spec.backPrimary), 350),
    ],
  };

  const digital: SideDesign = {
    width: 540,
    height: 960,
    scale: 2,
    justify: 'center',
    gap: 9,
    area: { left: 82, right: 82, top: 156, bottom: 146 },
    blocks: [
      text('invocation', style(TIRO, 18, 1.45, spec.frontMuted)),
      text('greeting', style(GALADA, 46, 1.28, spec.frontPrimary)),
      makeNames(58, 27),
      {
        type: 'events',
        width: 304,
        padding: 9,
        rowGap: 2,
        rule: spec.frontAccent,
        style: style(TIRO, 18, 1.5, spec.frontMuted),
        whenColor: spec.frontPrimary,
      },
      text('venue', style(TIRO, 17, 1.45, spec.frontMuted), 300),
      text('replyBy', style(TIRO, 16, 1.4, spec.frontAccent), 230),
      text('link', { ...style(FIGTREE, 20, 1.4, spec.frontPrimary), letterSpacing: 0.03 }, 205),
    ],
  };

  return { id: spec.id, title: spec.title, front, back, digital };
}

export const ALL_CARD_DESIGNS: Record<string, CardDesignData> = Object.fromEntries(
  CARD_SPECS.map((spec) => [spec.id, buildDesignFromSpec(spec)])
);

export function getCardDesign(id?: string): CardDesignData {
  return (id && ALL_CARD_DESIGNS[id]) || MUGHAL_BAGH;
}

export function getCardSpec(id?: string): CardPaletteSpec {
  return CARD_SPECS.find((s) => s.id === id) ?? CARD_SPECS[0]!;
}
