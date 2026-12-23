import { useEffect, useState } from 'react';
import type { FrameVariant } from '../../components/DecorativeCardFrame';
import { API_BASE_URL } from '../../lib/supabase';

export interface HomeEventItem {
  id: string;
  slug: string;
  titleEn: string;
  titleBn: string;
  ceremoniesCount: number;
  rsvpCount: number;
  attendingHeads: number;
  variant: FrameVariant;
  /** Drawn on the artboard; saved events do not carry these yet. */
  tag?: string;
  headline?: string;
  when?: string;
  date?: { month: string; day: string };
  declined?: number;
  waiting?: number;
}

/** The host's published events, merged with those the API knows about. */
export function useHomeEvents(publishedEvents: HomeEventItem[]): HomeEventItem[] {
  const [apiEvents, setApiEvents] = useState<HomeEventItem[]>([]);

  useEffect(() => {
    const apiBase = API_BASE_URL;
    fetch(`${apiBase}/api/v1/public/demo-events`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const list = json?.data as Array<{
          id: string;
          slug: string;
          title: { en: string; bn: string };
          subEvents: Array<unknown>;
          rsvpCount: number;
          attendingHeads: number;
        }> | undefined;
        if (list) {
          setApiEvents(
            list.map((e) => ({
              id: e.id,
              slug: e.slug,
              titleEn: e.title.en,
              titleBn: e.title.bn,
              ceremoniesCount: e.subEvents?.length ?? 1,
              rsvpCount: e.rsvpCount ?? 0,
              attendingHeads: e.attendingHeads ?? 0,
              variant: 'emerald',
            }))
          );
        }
      })
      .catch(() => null);
  }, [publishedEvents.length]);

  return [...publishedEvents, ...apiEvents.filter((ae) => !publishedEvents.some((pe) => pe.slug === ae.slug))];
}
