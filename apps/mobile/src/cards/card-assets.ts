import { API_BASE_URL } from '../lib/supabase';

/** Dynamic backend URLs so card artwork is loaded from @dawatlink/api instead of bloating the bundle. */
const assetUri = (designId: string, file: string) => ({
  uri: `${API_BASE_URL}/api/v1/public/card-assets/${designId}/${file}`,
});

export const MUGHAL_BAGH_ART = {
  front: assetUri('mughal-bagh', 'front.jpg'),
  back: assetUri('mughal-bagh', 'back.jpg'),
  digital: assetUri('mughal-bagh', 'digital.jpg'),
  printedSet: assetUri('mughal-bagh', 'printed-set.jpg'),
  printedDetail: assetUri('mughal-bagh', 'printed-detail.jpg'),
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

export type CardSide = 'front' | 'back' | 'digital';
