/** Type and Android stand-in for card-render.web.ts, which needs a browser canvas. */
import type { CardSide } from './card-assets';
import type { CardContent } from './card-content';

export async function renderCard(_side: CardSide, _content: CardContent, _designId = 'mughal-bagh'): Promise<{ canvas: HTMLCanvasElement; isTooLong: boolean }> {
  throw new Error('Card rendering is not built for Android yet (spec 007).');
}
