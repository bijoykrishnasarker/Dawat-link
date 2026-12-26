import type { CardContent } from './card-content';
import { buildCardPdf } from './card-pdf';
import { renderCard } from './card-render';

export const canDownload = true;

const toBlob = (canvas: HTMLCanvasElement, type: string, quality?: number) =>
  new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('The browser could not create the image.'))), type, quality);
  });

function save(blob: Blob, name: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export async function saveDigitalCard(content: CardContent, designId = 'mughal-bagh', _captureTarget?: unknown) {
  const { canvas } = await renderCard('digital', content, designId);
  save(await toBlob(canvas, 'image/png'), `dawatlink-${designId}.png`);
}

export async function savePrintCards(content: CardContent, designId = 'mughal-bagh') {
  const pages = await Promise.all((['front', 'back'] as const).map(async (side) => {
    const { canvas } = await renderCard(side, content, designId);
    const jpeg = new Uint8Array(await (await toBlob(canvas, 'image/jpeg', 0.95)).arrayBuffer());
    return { jpeg, width: canvas.width, height: canvas.height };
  }));
  save(new Blob([buildCardPdf(pages) as BlobPart], { type: 'application/pdf' }), `dawatlink-${designId}-5x7.pdf`);
}
