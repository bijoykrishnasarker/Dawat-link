import type { RefObject } from 'react';
import type { View } from 'react-native';
import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';
import { getLocalCardArt, type CardSide } from './card-assets';
import type { CardContent } from './card-content';
import { buildCardSvgElement, buildPrintPdfHtml } from './card-svg-markup';

export const canDownload = true;

async function resolveArtDataUri(designId: string, side: CardSide): Promise<string | null> {
  const mod = getLocalCardArt(designId, side);
  if (!mod) return null;
  try {
    const asset = Asset.fromModule(mod as number);
    await asset.downloadAsync();
    const localUri = asset.localUri ?? asset.uri;
    if (!localUri) return null;
    const base64 = await FileSystem.readAsStringAsync(localUri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    return `data:image/jpeg;base64,${base64}`;
  } catch (err) {
    console.warn(`[save-cards] Could not inline art (${designId}, ${side}):`, err);
    return null;
  }
}

async function shareFileUri(uri: string, mimeType: string, dialogTitle: string) {
  const available = await Sharing.isAvailableAsync().catch(() => false);
  if (!available) {
    throw new Error(`Sharing unavailable; file saved at ${uri}`);
  }
  await Sharing.shareAsync(uri, { mimeType, dialogTitle });
}

export async function saveDigitalCard(
  content: CardContent,
  designId = 'mughal-bagh',
  captureTarget?: RefObject<View | null>,
): Promise<void> {
  if (captureTarget?.current) {
    const pngUri = await captureRef(captureTarget.current, {
      format: 'png',
      quality: 1,
      result: 'tmpfile',
    });
    await shareFileUri(pngUri, 'image/png', `dawatlink-${designId}.png`);
    return;
  }

  const artUri = await resolveArtDataUri(designId, 'digital');
  const svg = buildCardSvgElement('digital', content, designId, artUri);
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8" /><style>@page{size:540px 960px;margin:0;}body{margin:0;padding:0;}</style></head><body>${svg}</body></html>`;
  const { uri } = await Print.printToFileAsync({ html, width: 540, height: 960 });
  await shareFileUri(uri, 'application/pdf', `dawatlink-${designId}.pdf`);
}

export async function savePrintCards(content: CardContent, designId = 'mughal-bagh'): Promise<void> {
  const [frontArtUri, backArtUri] = await Promise.all([
    resolveArtDataUri(designId, 'front'),
    resolveArtDataUri(designId, 'back'),
  ]);
  const html = buildPrintPdfHtml(content, designId, { frontArtUri, backArtUri });
  // 5x7 in at 72pt/in = 360 x 504 points
  const { uri } = await Print.printToFileAsync({ html, width: 360, height: 504 });
  await shareFileUri(uri, 'application/pdf', `dawatlink-${designId}-5x7.pdf`);
}
