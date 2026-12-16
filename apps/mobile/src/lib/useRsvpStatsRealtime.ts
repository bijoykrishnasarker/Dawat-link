import { useEffect } from 'react';
import { supabase } from './supabase';

/**
 * Subscribes strictly to PII-free `event_rsvp_stats` Realtime updates (Section 8.3 & 11.3).
 * Whenever a guest submits or updates an RSVP, the Fastify API atomically updates
 * `event_rsvp_stats`, firing this callback so the Host Dashboard refetches
 * redacted/full RSVPs from Fastify `GET /api/v1/events/:id/rsvps`.
 */
export function useRsvpStatsRealtime(eventId: string | null, onStatsChanged: () => void) {
  useEffect(() => {
    if (!eventId) return;
    const channel = supabase
      .channel(`rsvp-stats-${eventId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'event_rsvp_stats',
          filter: `event_id=eq.${eventId}`,
        },
        () => {
          onStatsChanged();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [eventId, onStatsChanged]);
}
