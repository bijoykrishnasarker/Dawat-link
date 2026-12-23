import { Platform } from 'react-native';
import type { AppLocale } from '../lib/i18n';
import { PREVIEW_SCREENS } from './previewScreens';

/** Development only: open a screen with sample data using ?preview=name&locale=bn on web. */
export function readPreview() {
  if (!__DEV__ || Platform.OS !== 'web' || typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const Component = PREVIEW_SCREENS[params.get('preview') ?? ''];
  if (!Component) return null;
  const locale: AppLocale = params.get('locale') === 'bn' ? 'bn' : 'en';
  return { Component, locale };
}
