import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { EMPTY_DETAILS, type CardDetails } from '../../cards/card-content';

const STORAGE_KEY = 'dawatlink_card_details_v1';
const canStore = Platform.OS === 'web' && typeof window !== 'undefined';

function loadDetails(): CardDetails {
  if (!canStore) return EMPTY_DETAILS;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? { ...EMPTY_DETAILS, ...(JSON.parse(saved) as Partial<CardDetails>) } : EMPTY_DETAILS;
  } catch {
    return EMPTY_DETAILS;
  }
}

/** The host's card details, kept on this device. */
export function useCardDetails() {
  const [details, setDetails] = useState<CardDetails>(loadDetails);
  useEffect(() => {
    if (!canStore) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(details));
    } catch {
      console.warn('Card details were not saved: browser storage is full or blocked.');
    }
  }, [details]);
  return [details, setDetails] as const;
}
