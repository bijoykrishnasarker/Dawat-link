import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { EMPTY_DETAILS, type CardDetails } from '../../cards/card-content';
import { readStoredJson, writeStoredJson } from '../../lib/device-storage';

const STORAGE_KEY = 'dawatlink_card_details_v1';

function loadInitialDetails(): CardDetails {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return EMPTY_DETAILS;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? { ...EMPTY_DETAILS, ...(JSON.parse(saved) as Partial<CardDetails>) } : EMPTY_DETAILS;
  } catch {
    return EMPTY_DETAILS;
  }
}

/** The host's card details, kept on this device across restarts. */
export function useCardDetails() {
  const [details, setDetails] = useState<CardDetails>(loadInitialDetails);
  const hasHydrated = useRef(Platform.OS === 'web');

  useEffect(() => {
    if (Platform.OS === 'web') return;
    let active = true;
    void readStoredJson<Partial<CardDetails>>(STORAGE_KEY).then((saved) => {
      if (!active) return;
      hasHydrated.current = true;
      if (saved) {
        setDetails((prev) => ({ ...EMPTY_DETAILS, ...saved, ...prev }));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hasHydrated.current && Platform.OS !== 'web') return;
    void writeStoredJson(STORAGE_KEY, details);
  }, [details]);

  return [details, setDetails] as const;
}
