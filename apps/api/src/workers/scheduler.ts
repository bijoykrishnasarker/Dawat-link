import { sql } from 'drizzle-orm';
import { db } from '../db/index.js';

const MAINTENANCE_ADVISORY_LOCK_KEY = 88420261;

/**
 * Hourly maintenance loop protected by a PostgreSQL advisory lock
 * so only one worker replica executes each sweep:
 *  1. Marks published events as completed 48h after their last sub-event.
 *  2. Marks inactive free events as archived after 90 days.
 */
export async function runHourlyMaintenanceSweep(): Promise<void> {
  const lockRes = await db.execute(
    sql`SELECT pg_try_advisory_lock(${MAINTENANCE_ADVISORY_LOCK_KEY}) AS acquired`
  );
  const acquired = Boolean((lockRes as unknown as Array<{ acquired: boolean }>)[0]?.acquired);
  if (!acquired) return;

  try {
    await db.execute(sql`
      UPDATE public.events e
      SET status = 'completed', updated_at = now()
      WHERE e.status = 'published'
        AND EXISTS (SELECT 1 FROM public.sub_events s WHERE s.event_id = e.id)
        AND (
          SELECT MAX(COALESCE(s.ends_at, s.starts_at))
          FROM public.sub_events s
          WHERE s.event_id = e.id
        ) < now() - interval '48 hours';
    `);

    await db.execute(sql`
      UPDATE public.events e
      SET status = 'archived', updated_at = now()
      WHERE e.tier = 'free'
        AND e.status IN ('draft', 'completed', 'paused')
        AND e.updated_at < now() - interval '90 days'
        AND NOT EXISTS (
          SELECT 1 FROM public.sub_events s
          WHERE s.event_id = e.id AND s.starts_at > now()
        );
    `);
  } finally {
    await db.execute(sql`SELECT pg_advisory_unlock(${MAINTENANCE_ADVISORY_LOCK_KEY})`);
  }
}
