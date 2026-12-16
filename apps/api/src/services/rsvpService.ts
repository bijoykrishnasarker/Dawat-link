import crypto from 'node:crypto';
import { sql } from 'drizzle-orm';
import type { Database } from '../db/index.js';

export function generateEditToken(): { token: string; hash: string } {
  const token = crypto.randomBytes(32).toString('base64url');
  const hash = hashEditToken(token);
  return { token, hash };
}

export function hashEditToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function generateOpaqueGroupToken(): string {
  const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  const bytes = crypto.randomBytes(10);
  let out = '';
  for (let i = 0; i < 10; i++) {
    out += alphabet[bytes[i]! % alphabet.length];
  }
  return out;
}

/**
 * Recomputes PII-free event_rsvp_stats atomically inside a transaction
 * matching Section 11.1 exact SQL formulas.
 */
export async function recomputeEventRsvpStats(tx: Database, eventId: string): Promise<void> {
  await tx.execute(sql`
    INSERT INTO public.event_rsvp_stats (event_id, total_responses, total_attending_heads, total_declined, updated_at)
    SELECT
      ${eventId}::uuid,
      COALESCE((SELECT COUNT(DISTINCT id)::int FROM public.rsvps WHERE event_id = ${eventId}::uuid), 0),
      COALESCE((
        SELECT SUM(rsr.adults_count + rsr.kids_count) FILTER (WHERE rsr.status = 'attending')::int
        FROM public.rsvp_sub_event_responses rsr
        JOIN public.rsvps r ON r.id = rsr.rsvp_id
        WHERE r.event_id = ${eventId}::uuid
      ), 0),
      COALESCE((
        SELECT COUNT(DISTINCT r.id)::int
        FROM public.rsvps r
        WHERE r.event_id = ${eventId}::uuid
          AND NOT EXISTS (
            SELECT 1 FROM public.rsvp_sub_event_responses rsr
            WHERE rsr.rsvp_id = r.id AND rsr.status = 'attending'
          )
          AND EXISTS (
            SELECT 1 FROM public.rsvp_sub_event_responses rsr
            WHERE rsr.rsvp_id = r.id AND rsr.status = 'declined'
          )
      ), 0),
      now()
    ON CONFLICT (event_id) DO UPDATE SET
      total_responses = EXCLUDED.total_responses,
      total_attending_heads = EXCLUDED.total_attending_heads,
      total_declined = EXCLUDED.total_declined,
      updated_at = now();
  `);
}
