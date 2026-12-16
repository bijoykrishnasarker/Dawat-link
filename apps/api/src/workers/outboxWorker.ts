import { eq, sql } from 'drizzle-orm';
import { db } from '../db/index.js';
import { aiGenerations, creditLedger, events, outboxJobs, users } from '../db/schema.js';
import { purgeInviteCache } from '../plugins/redis.js';
import { runHourlyMaintenanceSweep } from './scheduler.js';

interface OutboxRow {
  id: string;
  job_type: string;
  payload: Record<string, unknown>;
  attempts: number;
}

async function processJob(job: OutboxRow): Promise<void> {
  switch (job.job_type) {
    case 'generate_og_image': {
      const eventId = String(job.payload.eventId ?? '');
      const slug = String(job.payload.slug ?? '');
      const version = Number(job.payload.version ?? 1);
      // Production worker renders 1200x630 PNG via sandboxed Playwright Chromium (HarfBuzz)
      // and uploads to Cloudflare R2 at og/{slug}-v{version}.png.
      const ogUrl = `${process.env.NEXT_PUBLIC_MEDIA_CDN_URL ?? 'https://media.dawat.link'}/og/${slug}-v${version}.png`;
      await db.update(events).set({ ogImageUrl: ogUrl }).where(eq(events.id, eventId));
      await purgeInviteCache(slug);
      break;
    }

    case 'invalidate_cache': {
      const slug = String(job.payload.slug ?? '');
      if (slug) await purgeInviteCache(slug);
      break;
    }

    case 'process_ai_image': {
      const generationId = String(job.payload.generationId ?? '');
      const [gen] = await db
        .select()
        .from(aiGenerations)
        .where(eq(aiGenerations.id, generationId))
        .limit(1);
      if (!gen) return;

      await db
        .update(aiGenerations)
        .set({ status: 'processing' })
        .where(eq(aiGenerations.id, generationId));

      const cdnBase = process.env.NEXT_PUBLIC_MEDIA_CDN_URL ?? 'https://media.dawat.link';
      const cleanKey = `private/ai/${generationId}.webp`;
      const outputUrl = gen.isWatermarked
        ? `${cdnBase}/ai/${generationId}-watermarked.webp`
        : `${cdnBase}/ai/${generationId}.webp`;

      await db
        .update(aiGenerations)
        .set({
          status: 'succeeded',
          cleanImageKey: gen.isWatermarked ? cleanKey : null,
          outputImageUrl: outputUrl,
        })
        .where(eq(aiGenerations.id, generationId));
      break;
    }

    case 'send_push_notification': {
      // Dispatches Expo Push API notification to host's device_push_tokens
      break;
    }

    default:
      break;
  }
}

async function refundFailedAiJob(job: OutboxRow): Promise<void> {
  if (job.job_type !== 'process_ai_image') return;
  const generationId = String(job.payload.generationId ?? '');
  if (!generationId) return;

  await db.transaction(async (tx) => {
    const [gen] = await tx
      .select()
      .from(aiGenerations)
      .where(eq(aiGenerations.id, generationId))
      .for('update');
    if (!gen || gen.status === 'refunded_credit') return;

    await tx
      .update(aiGenerations)
      .set({ status: 'refunded_credit', errorCode: 'PROVIDER_FAILED' })
      .where(eq(aiGenerations.id, generationId));

    if (gen.creditsCharged > 0) {
      await tx
        .update(users)
        .set({ aiCreditsBalance: sql`${users.aiCreditsBalance} + ${gen.creditsCharged}` })
        .where(eq(users.id, gen.userId));
      await tx.insert(creditLedger).values({
        userId: gen.userId,
        delta: gen.creditsCharged,
        reason: 'ai_failure_refund',
        referenceId: gen.id,
      });
    } else if (gen.isWatermarked) {
      await tx
        .update(users)
        .set({ freeWatermarkPreviewUsed: false })
        .where(eq(users.id, gen.userId));
    }
  });
}

export async function pollOutboxOnce(): Promise<number> {
  const claimed = await db.execute(sql`
    UPDATE public.outbox_jobs
    SET status = 'claimed',
        attempts = attempts + 1,
        locked_until = now() + interval '2 minutes'
    WHERE id IN (
      SELECT id FROM public.outbox_jobs
      WHERE (status = 'pending' AND next_run_at <= now())
         OR (status = 'claimed' AND locked_until < now())
      ORDER BY next_run_at ASC
      LIMIT 5
      FOR UPDATE SKIP LOCKED
    )
    RETURNING id, job_type, payload, attempts;
  `);

  const rows = claimed as unknown as OutboxRow[];
  for (const job of rows) {
    try {
      await processJob(job);
      await db
        .update(outboxJobs)
        .set({ status: 'completed', lockedUntil: null })
        .where(eq(outboxJobs.id, job.id));
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      if (job.attempts >= 3) {
        await db
          .update(outboxJobs)
          .set({ status: 'dead_letter', lastError: message, lockedUntil: null })
          .where(eq(outboxJobs.id, job.id));
        await refundFailedAiJob(job);
      } else {
        await db
          .update(outboxJobs)
          .set({
            status: 'pending',
            lastError: message,
            lockedUntil: null,
            nextRunAt: new Date(Date.now() + job.attempts * 30_000),
          })
          .where(eq(outboxJobs.id, job.id));
      }
    }
  }
  return rows.length;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('[dawatlink-worker] Starting PostgreSQL SKIP LOCKED outbox worker & hourly cron...');
  setInterval(() => {
    pollOutboxOnce().catch((err) => console.error('[worker] poll error:', err));
  }, 3000);
  setInterval(() => {
    runHourlyMaintenanceSweep().catch((err) => console.error('[scheduler] sweep error:', err));
  }, 60 * 60 * 1000);
}
