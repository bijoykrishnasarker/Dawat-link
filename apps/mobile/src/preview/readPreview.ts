import { Platform } from 'react-native';
import type { AppLocale } from '../lib/i18n';
import { PREVIEW_SCREENS } from './previewScreens';

/** Development only: open a screen with sample data using ?preview=name&locale=bn on web. */
export function readPreview() {
  if (!__DEV__ || Platform.OS !== 'web' || typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const start = params.get('preview') ?? '';
  if (!PREVIEW_SCREENS[start]) return null;
  const locale: AppLocale = params.get('locale') === 'bn' ? 'bn' : 'en';
  return { start, locale };
}
