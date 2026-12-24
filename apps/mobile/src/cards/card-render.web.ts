import { MUGHAL_BAGH_ART, type CardSide } from './card-assets';
import type { CardContent } from './card-content';
import { layoutCard } from './card-layout';
import { canvasMeasure, outputSize, paintCard } from './card-painter';
import { MUGHAL_BAGH } from './designs/mughal-bagh';
import { qrMatrix } from './qr-matrix';

const FACES = ['Galada_400Regular', 'TiroBangla_400Regular', 'CormorantGaramond_600SemiBold_Italic', 'Figtree_700Bold'];
const images = new Map<CardSide, Promise<HTMLImageElement>>();

function loadImage(side: CardSide): Promise<HTMLImageElement> {
  const cached = images.get(side);
  if (cached) return cached;
  const source = MUGHAL_BAGH_ART[side] as string | { uri: string };
  const loading = new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => {
      images.delete(side);
      reject(new Error(`Card artwork did not load: ${side}. Check the connection and try again.`));
    };
    image.src = typeof source === 'string' ? source : source.uri;
  });
  images.set(side, loading);
  return loading;
}

async function loadFonts() {
  const loaded = await Promise.all(FACES.map((face) => document.fonts.load(`20px ${face}`, 'অa')));
  const missing = FACES.filter((_, index) => loaded[index]!.length === 0);
  if (missing.length) throw new Error(`Card fonts did not load: ${missing.join(', ')}`);
}

/** A card side at full output size; the preview and the download are the same drawing. */
export async function renderCard(side: CardSide, content: CardContent): Promise<{ canvas: HTMLCanvasElement; isTooLong: boolean }> {
  const [art] = await Promise.all([loadImage(side), loadFonts()]);
  const design = MUGHAL_BAGH[side];
  const { width, height, scale } = outputSize(design);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d')!;
  const plan = layoutCard(design, content, canvasMeasure(context));
  paintCard(context, design, art, plan, qrMatrix, scale);
  return { canvas, isTooLong: plan.isTooLong };
}
