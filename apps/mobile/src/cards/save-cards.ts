/** Android is not built yet (spec 007, criterion 12). */
import type { CardContent } from './card-content';

export const canDownload = false;

export async function saveDigitalCard(_content: CardContent, _designId = 'mughal-bagh'): Promise<void> {
  throw new Error('Downloads are not built for Android yet.');
}

export async function savePrintCards(_content: CardContent, _designId = 'mughal-bagh'): Promise<void> {
  throw new Error('Downloads are not built for Android yet.');
}
