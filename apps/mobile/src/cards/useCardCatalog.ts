import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { readStoredJson, writeStoredJson } from '../lib/device-storage';
import { API_BASE_URL } from '../lib/supabase';
import { CARD_SPECS, type CardPaletteSpec } from './designs/catalog';

const CATALOG_CACHE_KEY = 'dawatlink_card_catalog_v1';

export interface RemoteCardSpec extends CardPaletteSpec {
  hasFrontImage?: boolean;
  frontImageUrl?: string | null;
  backImageUrl?: string | null;
  digitalImageUrl?: string | null;
  printedSetUrl?: string | null;
  printedDetailUrl?: string | null;
}

let memoryCache: RemoteCardSpec[] | null = null;

function loadWebCachedSpecs(): RemoteCardSpec[] | null {
  if (memoryCache) return memoryCache;
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(CATALOG_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RemoteCardSpec[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          memoryCache = parsed;
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
  }
  return null;
}

export function getCardAssetUrl(designId: string, file: string): string {
  return `${API_BASE_URL}/api/v1/public/card-assets/${encodeURIComponent(designId)}/${encodeURIComponent(file)}`;
}

export function useCardCatalog() {
  const [cards, setCards] = useState<RemoteCardSpec[]>(() => loadWebCachedSpecs() ?? CARD_SPECS);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    if (Platform.OS !== 'web' && !memoryCache) {
      void readStoredJson<RemoteCardSpec[]>(CATALOG_CACHE_KEY).then((cached) => {
        if (active && Array.isArray(cached) && cached.length > 0) {
          memoryCache = cached;
          setCards(cached);
        }
      });
    }

    setLoading(true);
    fetch(`${API_BASE_URL}/api/v1/public/cards`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active) return;
        const list = json?.data as RemoteCardSpec[] | undefined;
        if (Array.isArray(list) && list.length > 0) {
          memoryCache = list;
          setCards(list);
          void writeStoredJson(CATALOG_CACHE_KEY, list);
        }
      })
      .catch(() => null)
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { cards, loading };
}
