import type { FastifyInstance } from 'fastify';
import { and, eq, sql } from 'drizzle-orm';
import { GenerateAiCardDto, GenerateAiCopyDto } from '@dawatlink/contracts';
import { db } from '../db/index.js';
import { aiGenerations, creditLedger, events, outboxJobs, users } from '../db/schema.js';
import { requireAuth } from '../plugins/auth.js';
import { ApiError } from '../plugins/errorHandler.js';
import { checkRateLimit } from '../plugins/redis.js';

const UNSAFE_PROMPT_REGEX = /\b(nude|nsfw|gore|weapon|violence|hate|terror|explicit)\b/i;

function compileCardSystemPrompt(userPrompt: string, stylePreset: string): string {
  return (
    `Design a vertical 9:16 luxury event invitation card background frame inspired by: ${userPrompt}. ` +
    `Style: ${stylePreset}. CRITICAL RULES: Keep the central 55% of the canvas clean, uncluttered, ` +
    `and softly textured so dark or light typography can be overlaid clearly. DO NOT render any letters, ` +
    `words, numbers, calligraphy, watermarks, signatures, or fake text anywhere in the image. ` +
    `Purely decorative border, floral, and textural artwork.`
  );
}

export async function aiRoutes(app: FastifyInstance) {
  // POST /api/v1/ai/generate-card
  app.post('/ai/generate-card', async (request, reply) => {
    const authUser = await requireAuth(request);
    const body = GenerateAiCardDto.parse(request.body);

    if (UNSAFE_PROMPT_REGEX.test(body.prompt)) {
      throw new ApiError(422, 'PROMPT_REJECTED_SAFETY', 'errors.promptRejectedSafety');
    }

    if (body.inspirationImageKey && !body.inspirationImageKey.startsWith(`staging/${authUser.id}/`)) {
      throw new ApiError(403, 'FORBIDDEN', 'errors.invalidInspirationKey');
    }

    const compiledPrompt = compileCardSystemPrompt(body.prompt, body.stylePreset);
    const modelUsed = body.mode === 'inspiration_to_bg' ? 'gemini-flash-image' : 'flux-2-dev';

    const generation = await db.transaction(async (tx) => {
      const [lockedUser] = await tx
        .select()
        .from(users)
        .where(eq(users.id, authUser.id))
        .for('update');

      if (!lockedUser) throw new ApiError(404, 'NOT_FOUND', 'errors.userNotFound');

      let isWatermarked = false;
      let creditsCharged = 0;

      if (lockedUser.aiCreditsBalance >= 1) {
        creditsCharged = 1;
        await tx
          .update(users)
          .set({ aiCreditsBalance: sql`${users.aiCreditsBalance} - 1`, updatedAt: new Date() })
          .where(eq(users.id, authUser.id));
      } else if (!lockedUser.freeWatermarkPreviewUsed) {
        isWatermarked = true;
        await tx
          .update(users)
          .set({ freeWatermarkPreviewUsed: true, updatedAt: new Date() })
          .where(eq(users.id, authUser.id));
      } else {
        throw new ApiError(402, 'INSUFFICIENT_AI_CREDITS', 'errors.insufficientAiCredits');
      }

      const [gen] = await tx
        .insert(aiGenerations)
        .values({
          userId: authUser.id,
          eventId: body.eventId ?? null,
          mode: body.mode,
          promptUser: body.prompt,
          promptCompiled: compiledPrompt,
          inspirationImageKey: body.inspirationImageKey ?? null,
          isWatermarked,
          modelUsed,
          creditsCharged,
          status: 'queued',
        })
        .returning();

      if (creditsCharged > 0) {
        await tx.insert(creditLedger).values({
          userId: authUser.id,
          delta: -creditsCharged,
          reason: 'ai_generation',
          referenceId: gen!.id,
        });
      }

      await tx
        .insert(outboxJobs)
        .values({
          jobType: 'process_ai_image',
          payload: { generationId: gen!.id },
          dedupeKey: `ai:${gen!.id}`,
        })
        .onConflictDoNothing({ target: outboxJobs.dedupeKey });

      return gen!;
    });

    return reply.status(202).send({
      data: { generationId: generation.id, status: generation.status, isWatermarked: generation.isWatermarked },
      meta: { requestId: request.id },
    });
  });

  // GET /api/v1/ai/generations/:id
  app.get<{ Params: { id: string } }>('/ai/generations/:id', async (request) => {
    const authUser = await requireAuth(request);
    const [gen] = await db
      .select({
        id: aiGenerations.id,
        status: aiGenerations.status,
        outputImageUrl: aiGenerations.outputImageUrl,
        isWatermarked: aiGenerations.isWatermarked,
        modelUsed: aiGenerations.modelUsed,
        errorCode: aiGenerations.errorCode,
        createdAt: aiGenerations.createdAt,
      })
      .from(aiGenerations)
      .where(and(eq(aiGenerations.id, request.params.id), eq(aiGenerations.userId, authUser.id)))
      .limit(1);

    if (!gen) throw new ApiError(404, 'NOT_FOUND', 'errors.generationNotFound');
    return { data: gen, meta: { requestId: request.id } };
  });

  // POST /api/v1/ai/generations/:id/unlock
  app.post<{ Params: { id: string } }>('/ai/generations/:id/unlock', async (request) => {
    const authUser = await requireAuth(request);

    const unlocked = await db.transaction(async (tx) => {
      const [gen] = await tx
        .select()
        .from(aiGenerations)
        .where(and(eq(aiGenerations.id, request.params.id), eq(aiGenerations.userId, authUser.id)))
        .for('update');

      if (!gen) throw new ApiError(404, 'NOT_FOUND', 'errors.generationNotFound');
      if (!gen.isWatermarked) return gen;

      let coveredByPaidEvent = false;
      if (gen.eventId) {
        const [evt] = await tx.select().from(events).where(eq(events.id, gen.eventId)).limit(1);
        if (evt && evt.tier !== 'free') coveredByPaidEvent = true;
      }

      if (!coveredByPaidEvent) {
        const [u] = await tx.select().from(users).where(eq(users.id, authUser.id)).for('update');
        if (!u || u.aiCreditsBalance < 1) {
          throw new ApiError(402, 'INSUFFICIENT_AI_CREDITS', 'errors.insufficientAiCredits');
        }
        await tx
          .update(users)
          .set({ aiCreditsBalance: sql`${users.aiCreditsBalance} - 1`, updatedAt: new Date() })
          .where(eq(users.id, authUser.id));
        await tx.insert(creditLedger).values({
          userId: authUser.id,
          delta: -1,
          reason: 'ai_preview_unlock',
          referenceId: gen.id,
        });
      }

      const promotedUrl = gen.outputImageUrl?.replace('-watermarked.webp', '.webp') ?? gen.outputImageUrl;
      const [updated] = await tx
        .update(aiGenerations)
        .set({ isWatermarked: false, outputImageUrl: promotedUrl })
        .where(eq(aiGenerations.id, gen.id))
        .returning();

      return updated!;
    });

    return {
      data: { id: unlocked.id, outputImageUrl: unlocked.outputImageUrl, isWatermarked: false },
      meta: { requestId: request.id },
    };
  });

  // POST /api/v1/ai/generate-copy (Gemini Flash-Lite bilingual Dawatnama assistant)
  app.post('/ai/generate-copy', async (request) => {
    const authUser = await requireAuth(request);
    const allowed = await checkRateLimit(`rl:copy:${authUser.id}`, 20, 3600);
    if (!allowed) throw new ApiError(429, 'RATE_LIMITED', 'errors.rateLimited');

    const body = GenerateAiCopyDto.parse(request.body);

    const defaultEn = `With the blessings of Almighty Allah and our families, we warmly invite you to celebrate the ${body.category} of ${body.hostNames}. Your presence and prayers will make our celebration truly memorable.`;
    const defaultBn = `পরম করুণাময় আল্লাহর অশেষ রহমতে ও পরিবারের সকলের দোয়ায় ${body.hostNames}-এর শুভ অনুষ্ঠানে আপনার ও আপনার পরিবারের সাদর আমন্ত্রণ রইল। আপনার উপস্থিতি ও দোয়া আমাদের আনন্দকে আরও স্মরণীয় করে তুলবে।`;

    return {
      data: { en: defaultEn, bn: defaultBn },
      meta: { requestId: request.id },
    };
  });
}
