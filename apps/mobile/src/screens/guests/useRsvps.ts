import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../../lib/supabase';

export interface RsvpItem {
  id: string;
  guestName: string;
  meta: string;
  badge: 'Attending' | 'Host Manual';
  wish?: string;
  wishPublic?: boolean;
  plates: number;
}

const INITIAL_RSVPS: RsvpItem[] = [
  { id: '1', guestName: 'Tanvir Ahmed & Family', meta: '+880 1711-223344 · Holud (2A), Walima (2A+1K)', badge: 'Attending', wish: 'Mubarak! Wishing you both happiness.', wishPublic: true, plates: 5 },
  { id: '2', guestName: 'Abdul Karim (Chacha)', meta: 'No phone recorded · Walima (3A + 0K)', badge: 'Host Manual', plates: 3 },
];

export interface ManualGuest {
  name: string;
  phone: string;
  isWalima: boolean;
  isHolud: boolean;
  adults: number;
  kids: number;
}

export function platesFor(guest: ManualGuest): number {
  return (guest.isWalima ? guest.adults + guest.kids : 0) + (guest.isHolud ? 2 : 0);
}

export function useRsvps(activeSlug: string) {
  const [rsvps, setRsvps] = useState<RsvpItem[]>(INITIAL_RSVPS);

  useEffect(() => {
    const apiBase = API_BASE_URL;
    fetch(`${apiBase}/api/v1/public/demo-events/${activeSlug}/rsvps`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const list = json?.data as Array<{
          id: string;
          guestName: string;
          guestPhone: string | null;
          source: 'guest_web' | 'host_manual';
          wishMessage: string | null;
          isWishHidden: boolean;
          adultsCount: number;
          kidsCount: number;
        }> | undefined;
        if (list && list.length > 0) {
          setRsvps(
            list.map((item) => ({
              id: item.id,
              guestName: item.guestName,
              meta: `${item.guestPhone ?? 'No phone recorded'} · ${item.adultsCount}A + ${item.kidsCount}K`,
              badge: item.source === 'host_manual' ? 'Host Manual' : 'Attending',
              wish: item.wishMessage ?? undefined,
              wishPublic: !item.isWishHidden,
              plates: item.adultsCount + item.kidsCount,
            }))
          );
        }
      })
      .catch(() => null);
  }, [activeSlug]);

  const toggleWish = (id: string) =>
    setRsvps((prev) => prev.map((item) => (item.id === id ? { ...item, wishPublic: !item.wishPublic } : item)));

  const addGuest = async (guest: ManualGuest) => {
    const phonePart = guest.phone.trim() || 'No phone recorded';
    const parts: string[] = [];
    if (guest.isWalima) parts.push(`Walima (${guest.adults}A+${guest.kids}K)`);
    if (guest.isHolud) parts.push('Holud (2A)');
    try {
      await fetch(`${API_BASE_URL}/api/v1/public/demo-events/${activeSlug}/rsvps`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestName: guest.name.trim(),
          guestPhone: guest.phone.trim() || null,
          adultsCount: guest.isWalima ? guest.adults : 2,
          kidsCount: guest.isWalima ? guest.kids : 0,
        }),
      });
    } catch {
      // ignore if offline
    }
    setRsvps((prev) => [
      { id: String(Date.now()), guestName: guest.name.trim(), meta: `${phonePart} · ${parts.join(', ') || 'Declined'}`, badge: 'Host Manual', plates: platesFor(guest) },
      ...prev,
    ]);
  };

  return { rsvps, toggleWish, addGuest };
}
