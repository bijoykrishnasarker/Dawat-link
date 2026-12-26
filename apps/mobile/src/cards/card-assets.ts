import type { ImageSourcePropType } from 'react-native';

export type CardSide = 'front' | 'back' | 'digital';

const BUNDLED_FRONT_ART: Record<string, ImageSourcePropType> = {
  'mughal-bagh': require('../../assets/cards/mughal-bagh/front.jpg'),
  'lal-paar': require('../../assets/cards/lal-paar/front.jpg'),
  'rickshaw-art': require('../../assets/cards/rickshaw-art/front.jpg'),
  'jamdani-biye': require('../../assets/cards/jamdani-biye/front.jpg'),
  'alpona-biye': require('../../assets/cards/alpona-biye/front.jpg'),
  'golap-bouquet': require('../../assets/cards/golap-bouquet/front.jpg'),
  'lily-doves': require('../../assets/cards/lily-doves/front.jpg'),
  'padma-pond': require('../../assets/cards/padma-pond/front.jpg'),
  'royal-elephants': require('../../assets/cards/royal-elephants/front.jpg'),
  'stained-glass': require('../../assets/cards/stained-glass/front.jpg'),
  'golden-tree': require('../../assets/cards/golden-tree/front.jpg'),
  'navy-monogram': require('../../assets/cards/navy-monogram/front.jpg'),
  'moyur-holud': require('../../assets/cards/moyur-holud/front.jpg'),
};

const MUGHAL_BACK = require('../../assets/cards/mughal-bagh/back.jpg');
const MUGHAL_DIGITAL = require('../../assets/cards/mughal-bagh/digital.jpg');
const MUGHAL_PRINTED_SET = require('../../assets/cards/mughal-bagh/printed-set.jpg');
const MUGHAL_PRINTED_DETAIL = require('../../assets/cards/mughal-bagh/printed-detail.jpg');

export const MUGHAL_BAGH_ART = {
  front: BUNDLED_FRONT_ART['mughal-bagh']!,
  back: MUGHAL_BACK,
  digital: MUGHAL_DIGITAL,
  printedSet: MUGHAL_PRINTED_SET,
  printedDetail: MUGHAL_PRINTED_DETAIL,
};

export const DYNAMIC_FRONT_ART_IDS = new Set([
  'mughal-bagh',
  'lal-paar',
  'rickshaw-art',
  'jamdani-biye',
  'alpona-biye',
  'golap-bouquet',
  'lily-doves',
  'padma-pond',
  'royal-elephants',
  'stained-glass',
  'golden-tree',
  'navy-monogram',
  'moyur-holud',
]);

export function getLocalCardArt(designId: string, side: CardSide): ImageSourcePropType | null {
  if (designId === 'mughal-bagh') {
    if (side === 'back') return MUGHAL_BACK;
    if (side === 'digital') return MUGHAL_DIGITAL;
    return MUGHAL_BAGH_ART.front;
  }
  if (side === 'front' && BUNDLED_FRONT_ART[designId]) {
    return BUNDLED_FRONT_ART[designId]!;
  }
  return null;
}
