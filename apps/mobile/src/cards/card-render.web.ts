import { API_BASE_URL } from '../lib/supabase';
import { DYNAMIC_FRONT_ART_IDS, type CardSide } from './card-assets';
import { renderDesignBackdrop } from './card-backdrop.web';
import type { CardContent } from './card-content';
import { layoutCard } from './card-layout';
import { canvasMeasure, outputSize, paintCard } from './card-painter';
import { getCardDesign } from './designs/catalog';
import { qrMatrix } from './qr-matrix';

const FACES = ['Galada_400Regular', 'TiroBangla_400Regular', 'CormorantGaramond_600SemiBold_Italic', 'Figtree_700Bold'];
const images = new Map<string, Promise<HTMLImageElement>>();

function loadImage(key: string, url: string): Promise<HTMLImageElement> {
  const cached = images.get(key);
  if (cached) return cached;
  const loading = new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => {
      images.delete(key);
      reject(new Error(`Card artwork did not load: ${key}. Check the connection and try again.`));
    };
    image.src = url;
  });
  images.set(key, loading);
  return loading;
}

async function loadFonts() {
  const loaded = await Promise.all(FACES.map((face) => document.fonts.load(`20px ${face}`, 'অa')));
  const missing = FACES.filter((_, index) => loaded[index]!.length === 0);
  if (missing.length) throw new Error(`Card fonts did not load: ${missing.join(', ')}`);
}

async function getCardArt(designId: string, side: CardSide, width: number, height: number, scale: number): Promise<CanvasImageSource> {
  if (designId === 'mughal-bagh') {
    const url = `${API_BASE_URL}/api/v1/public/card-assets/mughal-bagh/${side}.jpg`;
    return loadImage(`mughal-bagh:${side}`, url);
  }
  if (DYNAMIC_FRONT_ART_IDS.has(designId) && (side === 'front' || side === 'digital')) {
    const url = `${API_BASE_URL}/api/v1/public/card-assets/${designId}/front.jpg`;
    return loadImage(`${designId}:front`, url);
  }
  return renderDesignBackdrop(designId, side, width, height, scale);
}

/** A card side at full output size; the preview and the download are the same drawing. */
export async function renderCard(
  side: CardSide,
  content: CardContent,
  designId = 'mughal-bagh',
): Promise<{ canvas: HTMLCanvasElement; isTooLong: boolean }> {
  const designData = getCardDesign(designId);
  const design = designData[side];
  const { width, height, scale } = outputSize(design);
  const [art] = await Promise.all([
    getCardArt(designId, side, design.width, design.height, scale),
    loadFonts(),
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d')!;
  const plan = layoutCard(design, content, canvasMeasure(context));
  paintCard(context, design, art, plan, qrMatrix, scale);
  return { canvas, isTooLong: plan.isTooLong };
}
