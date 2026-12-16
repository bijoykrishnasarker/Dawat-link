import type { FastifyInstance } from 'fastify';
import { and, asc, desc, eq } from 'drizzle-orm';
import {
  BANGLADESH_THEME_PRESETS,
  CreateEventDto,
  FREE_TIER_GUEST_HEAD_LIMIT,
  ManualHostRsvpDto,
  RESERVED_SLUGS,
  SLUG_REGEX,
  TIER_SUB_EVENT_LIMITS,
  UpdateEventDto,
  UpsertSubEventsDto,
  normalizeBdPhone,
  sanitizeCsvCell,
} from '@dawatlink/contracts';
import { env } from '../config/env.js';
import { db } from '../db/index.js';
import {
  devicePushTokens,
  eventGroupTokens,
  eventRsvpStats,
  events,
  outboxJobs,
  rsvps,
  rsvpSubEventResponses,
  subEvents,
  templates,
  users,
} from '../db/schema.js';
import { requireAuth } from '../plugins/auth.js';
import { ApiError } from '../plugins/errorHandler.js';
import { checkRateLimit, purgeInviteCache } from '../plugins/redis.js';
import {
  generateEditToken,
  generateOpaqueGroupToken,
  recomputeEventRsvpStats,
} from '../services/rsvpService.js';

export async function eventRoutes(app: FastifyInstance) {
  // GET /api/v1/me
  app.get('/me', async (request) => {
    const authUser = await requireAuth(request);
    const [profile] = await db.select().from(users).where(eq(users.id, authUser.id)).limit(1);
    if (!profile) {
      throw new ApiError(404, 'NOT_FOUND', 'errors.userNotFound');
    }
    return { data: profile, meta: { requestId: request.id } };
  });

  // POST /api/v1/me/push-token
  app.post<{ Body: { expoPushToken: string; platform: 'android' | 'ios' } }>(
    '/me/push-token',
    async (request) => {
      const authUser = await requireAuth(request);
      const { expoPushToken, platform } = request.body;
      if (!expoPushToken || !['android', 'ios'].includes(platform)) {
        throw new ApiError(400, 'VALIDATION_ERROR', 'errors.invalidPushToken');
      }
      await db
        .insert(devicePushTokens)
        .values({ userId: authUser.id, expoPushToken, platform, updatedAt: new Date() })
        .onConflictDoUpdate({
          target: devicePushTokens.expoPushToken,
          set: { userId: authUser.id, platform, updatedAt: new Date() },
        });
      return { data: { registered: true }, meta: { requestId: request.id } };
    }
  );

  // DELETE /api/v1/me (App Store / Play Store compliant account deletion)
  app.delete('/me', async (request) => {
    const authUser = await requireAuth(request);
    await db.transaction(async (tx) => {
      await tx.delete(events).where(eq(events.hostId, authUser.id));
      await tx.delete(devicePushTokens).where(eq(devicePushTokens.userId, authUser.id));
      await tx
        .update(users)
        .set({
          deletedAt: new Date(),
          email: null,
          phoneE164: null,
          fullName: 'Deleted User',
          updatedAt: new Date(),
        })
        .where(eq(users.id, authUser.id));
    });
    return { data: { deleted: true }, meta: { requestId: request.id } };
  });

  // GET /api/v1/me/events
  app.get('/me/events', async (request) => {
    const authUser = await requireAuth(request);
    const hostEvents = await db
      .select({
        event: events,
        stats: eventRsvpStats,
      })
      .from(events)
      .leftJoin(eventRsvpStats, eq(eventRsvpStats.eventId, events.id))
      .where(eq(events.hostId, authUser.id))
      .orderBy(desc(events.createdAt));

    return {
      data: hostEvents.map((row) => ({
        ...row.event,
        stats: row.stats ?? {
          eventId: row.event.id,
          totalResponses: 0,
          totalAttendingHeads: 0,
          totalDeclined: 0,
        },
      })),
      meta: { requestId: request.id },
    };
  });

  // GET /api/v1/events/check-slug
  app.get<{ Querystring: { slug?: string } }>('/events/check-slug', async (request) => {
    const authUser = await requireAuth(request);
    const allowed = await checkRateLimit(`rl:slug:${authUser.id}`, 30, 60);
    if (!allowed) throw new ApiError(429, 'RATE_LIMITED', 'errors.rateLimited');

    const slug = (request.query.slug ?? '').trim().toLowerCase();
    if (!SLUG_REGEX.test(slug)) {
      return { data: { slug, available: false, reason: 'INVALID_FORMAT' }, meta: { requestId: request.id } };
    }
    if (RESERVED_SLUGS.has(slug)) {
      return { data: { slug, available: false, reason: 'SLUG_RESERVED' }, meta: { requestId: request.id } };
    }
    const [existing] = await db
      .select({ id: events.id })
      .from(events)
      .where(eq(events.slug, slug))
      .limit(1);

    return {
      data: { slug, available: !existing, reason: existing ? 'SLUG_TAKEN' : null },
      meta: { requestId: request.id },
    };
  });

  // POST /api/v1/events
  app.post('/events', async (request, reply) => {
    const authUser = await requireAuth(request);
    const body = CreateEventDto.parse(request.body);

    const [existingSlug] = await db
      .select({ id: events.id })
      .from(events)
      .where(eq(events.slug, body.slug))
      .limit(1);
    if (existingSlug) {
      throw new ApiError(409, 'SLUG_TAKEN', 'errors.slugTaken');
    }

    const themeTokens = body.themeTokens ?? BANGLADESH_THEME_PRESETS.royal_emerald!;

    const created = await db.transaction(async (tx) => {
      const [evt] = await tx
        .insert(events)
        .values({
          hostId: authUser.id,
          slug: body.slug,
          category: body.category,
          templateId: body.templateId ?? null,
          titleEn: body.titleEn,
          titleBn: body.titleBn,
          hostNamesEn: body.hostNamesEn,
          hostNamesBn: body.hostNamesBn,
          messageEn: body.messageEn,
          messageBn: body.messageBn,
          themeTokens,
          guestLimit: FREE_TIER_GUEST_HEAD_LIMIT,
        })
        .returning();

      await tx.insert(eventRsvpStats).values({ eventId: evt!.id });
      return evt!;
    });

    return reply.status(201).send({ data: created, meta: { requestId: request.id } });
  });

  // PATCH /api/v1/events/:id
  app.patch<{ Params: { id: string } }>('/events/:id', async (request) => {
    const authUser = await requireAuth(request);
    const body = UpdateEventDto.parse(request.body);

    const [event] = await db
      .select()
      .from(events)
      .where(and(eq(events.id, request.params.id), eq(events.hostId, authUser.id)))
      .limit(1);

    if (!event) throw new ApiError(404, 'NOT_FOUND', 'errors.eventNotFound');
    if (event.version !== body.version) {
      throw new ApiError(409, 'VERSION_CONFLICT', 'errors.versionConflict');
    }
    if (body.slug && body.slug !== event.slug && event.slugLocked) {
      throw new ApiError(400, 'SLUG_LOCKED', 'errors.slugLocked');
    }
    if (body.customBgUrl && !body.customBgUrl.startsWith(env.NEXT_PUBLIC_MEDIA_CDN_URL)) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'errors.invalidAssetOrigin');
    }

    const nextVersion = event.version + 1;
    const [updated] = await db.transaction(async (tx) => {
      const rows = await tx
        .update(events)
        .set({
          slug: body.slug ?? event.slug,
          titleEn: body.titleEn ?? event.titleEn,
          titleBn: body.titleBn ?? event.titleBn,
          hostNamesEn: body.hostNamesEn ?? event.hostNamesEn,
          hostNamesBn: body.hostNamesBn ?? event.hostNamesBn,
          messageEn: body.messageEn ?? event.messageEn,
          messageBn: body.messageBn ?? event.messageBn,
          pausedNoteEn: body.pausedNoteEn !== undefined ? body.pausedNoteEn : event.pausedNoteEn,
          pausedNoteBn: body.pausedNoteBn !== undefined ? body.pausedNoteBn : event.pausedNoteBn,
          designSource: body.designSource ?? event.designSource,
          templateId: body.templateId !== undefined ? body.templateId : event.templateId,
          customBgUrl: body.customBgUrl !== undefined ? body.customBgUrl : event.customBgUrl,
          hideCardTextOverlay:
            body.hideCardTextOverlay ??
            (body.designSource === 'uploaded_own' ? true : event.hideCardTextOverlay),
          themeTokens: body.themeTokens ?? event.themeTokens,
          musicTrackId: body.musicTrackId !== undefined ? body.musicTrackId : event.musicTrackId,
          rsvpDeadline:
            body.rsvpDeadline !== undefined
              ? body.rsvpDeadline
                ? new Date(body.rsvpDeadline)
                : null
              : event.rsvpDeadline,
          showPublicWishes: body.showPublicWishes ?? event.showPublicWishes,
          publicContactPhone:
            body.publicContactPhone !== undefined
              ? body.publicContactPhone
              : event.publicContactPhone,
          status: body.status ?? event.status,
          version: nextVersion,
          updatedAt: new Date(),
        })
        .where(eq(events.id, event.id))
        .returning();

      if (event.status === 'published') {
        await tx
          .insert(outboxJobs)
          .values({
            jobType: 'generate_og_image',
            payload: { eventId: event.id, slug: event.slug, version: nextVersion },
            dedupeKey: `og:${event.id}:v${nextVersion}`,
          })
          .onConflictDoNothing({ target: outboxJobs.dedupeKey });
      }
      return rows;
    });

    await purgeInviteCache(event.slug);
    return { data: updated, meta: { requestId: request.id, version: nextVersion } };
  });

  // PUT /api/v1/events/:id/sub-events
  app.put<{ Params: { id: string } }>('/events/:id/sub-events', async (request) => {
    const authUser = await requireAuth(request);
    const body = UpsertSubEventsDto.parse(request.body);

    const [event] = await db
      .select()
      .from(events)
      .where(and(eq(events.id, request.params.id), eq(events.hostId, authUser.id)))
      .limit(1);
    if (!event) throw new ApiError(404, 'NOT_FOUND', 'errors.eventNotFound');

    const maxAllowed =
      TIER_SUB_EVENT_LIMITS[event.tier as keyof typeof TIER_SUB_EVENT_LIMITS] ?? 1;
    if (body.subEvents.length > maxAllowed) {
      throw new ApiError(403, 'TIER_LIMIT_EXCEEDED', 'errors.subEventTierLimitExceeded');
    }

    const inserted = await db.transaction(async (tx) => {
      await tx.delete(subEvents).where(eq(subEvents.eventId, event.id));
      return tx
        .insert(subEvents)
        .values(
          body.subEvents.map((s, idx) => ({
            eventId: event.id,
            type: s.type,
            titleEn: s.titleEn,
            titleBn: s.titleBn,
            startsAt: new Date(s.startsAt),
            endsAt: s.endsAt ? new Date(s.endsAt) : null,
            venueNameEn: s.venueNameEn,
            venueNameBn: s.venueNameBn,
            landmarkNoteEn: s.landmarkNoteEn,
            landmarkNoteBn: s.landmarkNoteBn,
            googleMapsUrl: s.googleMapsUrl ?? null,
            dressCodeEn: s.dressCodeEn,
            dressCodeBn: s.dressCodeBn,
            visibilityGroup: event.tier === 'signature' ? s.visibilityGroup : 'all',
            sortOrder: s.sortOrder ?? idx,
            isCancelled: s.isCancelled,
          }))
        )
        .returning();
    });

    await purgeInviteCache(event.slug);
    return { data: inserted, meta: { requestId: request.id } };
  });

  // POST /api/v1/events/:id/group-tokens (Signature tier only)
  app.post<{ Params: { id: string }; Body: { visibilityGroup: 'family' | 'vip' } }>(
    '/events/:id/group-tokens',
    async (request) => {
      const authUser = await requireAuth(request);
      const group = request.body?.visibilityGroup;
      if (group !== 'family' && group !== 'vip') {
        throw new ApiError(400, 'VALIDATION_ERROR', 'errors.invalidVisibilityGroup');
      }

      const [event] = await db
        .select()
        .from(events)
        .where(and(eq(events.id, request.params.id), eq(events.hostId, authUser.id)))
        .limit(1);
      if (!event) throw new ApiError(404, 'NOT_FOUND', 'errors.eventNotFound');
      if (event.tier !== 'signature') {
        throw new ApiError(403, 'TIER_LIMIT_EXCEEDED', 'errors.signatureRequired');
      }

      const token = generateOpaqueGroupToken();
      const [row] = await db
        .insert(eventGroupTokens)
        .values({ eventId: event.id, visibilityGroup: group, token })
        .onConflictDoUpdate({
          target: [eventGroupTokens.eventId, eventGroupTokens.visibilityGroup],
          set: { token, createdAt: new Date() },
        })
        .returning();

      await purgeInviteCache(event.slug);
      return { data: row, meta: { requestId: request.id } };
    }
  );

  // POST /api/v1/events/:id/publish
  app.post<{ Params: { id: string } }>('/events/:id/publish', async (request) => {
    const authUser = await requireAuth(request);
    const [event] = await db
      .select()
      .from(events)
      .where(and(eq(events.id, request.params.id), eq(events.hostId, authUser.id)))
      .limit(1);
    if (!event) throw new ApiError(404, 'NOT_FOUND', 'errors.eventNotFound');

    const nextVersion = event.version + 1;
    const [published] = await db.transaction(async (tx) => {
      const rows = await tx
        .update(events)
        .set({
          status: 'published',
          slugLocked: true,
          publishedAt: event.publishedAt ?? new Date(),
          version: nextVersion,
          updatedAt: new Date(),
        })
        .where(eq(events.id, event.id))
        .returning();

      await tx
        .insert(outboxJobs)
        .values({
          jobType: 'generate_og_image',
          payload: { eventId: event.id, slug: event.slug, version: nextVersion },
          dedupeKey: `og:${event.id}:v${nextVersion}`,
        })
        .onConflictDoNothing({ target: outboxJobs.dedupeKey });

      return rows;
    });

    await purgeInviteCache(event.slug);
    return { data: published, meta: { requestId: request.id, version: nextVersion } };
  });

  // GET /api/v1/events/:id/rsvps (Strict server-side Free Tier 75-head PII redaction)
  app.get<{ Params: { id: string } }>('/events/:id/rsvps', async (request) => {
    const authUser = await requireAuth(request);
    const [event] = await db
      .select()
      .from(events)
      .where(and(eq(events.id, request.params.id), eq(events.hostId, authUser.id)))
      .limit(1);
    if (!event) throw new ApiError(404, 'NOT_FOUND', 'errors.eventNotFound');

    const eventSubs = await db
      .select()
      .from(subEvents)
      .where(eq(subEvents.eventId, event.id))
      .orderBy(asc(subEvents.sortOrder));

    const rsvpRows = await db
      .select()
      .from(rsvps)
      .where(eq(rsvps.eventId, event.id))
      .orderBy(asc(rsvps.createdAt), asc(rsvps.id));

    const allResponses = await db
      .select()
      .from(rsvpSubEventResponses)
      .innerJoin(rsvps, eq(rsvps.id, rsvpSubEventResponses.rsvpId))
      .where(eq(rsvps.eventId, event.id));

    const respByRsvp = new Map<string, Array<(typeof allResponses)[number]['rsvp_sub_event_responses']>>();
    const perCeremonyTotals = new Map<string, { adults: number; kids: number; declined: number }>();
    for (const sub of eventSubs) {
      perCeremonyTotals.set(sub.id, { adults: 0, kids: 0, declined: 0 });
    }

    for (const row of allResponses) {
      const r = row.rsvp_sub_event_responses;
      const list = respByRsvp.get(r.rsvpId) ?? [];
      list.push(r);
      respByRsvp.set(r.rsvpId, list);

      const agg = perCeremonyTotals.get(r.subEventId);
      if (agg) {
        if (r.status === 'attending') {
          agg.adults += r.adultsCount;
          agg.kids += r.kidsCount;
        } else {
          agg.declined += 1;
        }
      }
    }

    const headLimit = event.tier === 'free' ? (event.guestLimit ?? FREE_TIER_GUEST_HEAD_LIMIT) : null;
    let runningHeads = 0;

    const items = rsvpRows.map((row) => {
      const responses = respByRsvp.get(row.id) ?? [];
      const rowHeads = responses.reduce(
        (sum, item) => sum + (item.status === 'attending' ? item.adultsCount + item.kidsCount : 0),
        0
      );
      runningHeads += rowHeads;
      const isLockedByFreeTier = headLimit !== null && runningHeads > headLimit;

      return {
        id: row.id,
        source: row.source,
        guestName: isLockedByFreeTier ? null : row.guestName,
        guestPhoneE164: isLockedByFreeTier ? null : row.guestPhoneE164,
        wishMessage: isLockedByFreeTier ? null : row.wishMessage,
        isWishHidden: row.isWishHidden,
        isLockedByFreeTier,
        responses: responses.map((r) => ({
          subEventId: r.subEventId,
          status: r.status,
          adultsCount: r.adultsCount,
          kidsCount: r.kidsCount,
        })),
        createdAt: row.createdAt.toISOString(),
      };
    });

    return {
      data: {
        items,
        ceremonyBreakdown: eventSubs.map((s) => ({
          subEventId: s.id,
          titleEn: s.titleEn,
          titleBn: s.titleBn,
          ...(perCeremonyTotals.get(s.id) ?? { adults: 0, kids: 0, declined: 0 }),
        })),
      },
      meta: { requestId: request.id },
    };
  });

  // POST /api/v1/events/:id/rsvps/manual (Host manual entry, phone optional)
  app.post<{ Params: { id: string } }>('/events/:id/rsvps/manual', async (request, reply) => {
    const authUser = await requireAuth(request);
    const body = ManualHostRsvpDto.parse(request.body);

    const [event] = await db
      .select()
      .from(events)
      .where(and(eq(events.id, request.params.id), eq(events.hostId, authUser.id)))
      .limit(1);
    if (!event) throw new ApiError(404, 'NOT_FOUND', 'errors.eventNotFound');

    let phoneE164: string | null = null;
    if (body.guestPhone && body.guestPhone.trim().length > 0) {
      phoneE164 = normalizeBdPhone(body.guestPhone);
      if (!phoneE164) throw new ApiError(400, 'INVALID_PHONE', 'errors.invalidBdPhone');
    }

    const { hash } = generateEditToken();
    const insertedId = await db.transaction(async (tx) => {
      const [row] = await tx
        .insert(rsvps)
        .values({
          eventId: event.id,
          guestName: body.guestName,
          guestPhoneE164: phoneE164,
          source: 'host_manual',
          editTokenHash: hash,
          wishMessage: body.wishMessage ?? null,
        })
        .returning({ id: rsvps.id });

      for (const item of body.responses) {
        await tx.insert(rsvpSubEventResponses).values({
          rsvpId: row!.id,
          subEventId: item.subEventId,
          status: item.status,
          adultsCount: item.adultsCount,
          kidsCount: item.kidsCount,
        });
      }

      await recomputeEventRsvpStats(tx as unknown as typeof db, event.id);
      return row!.id;
    });

    return reply.status(201).send({
      data: { rsvpId: insertedId },
      meta: { requestId: request.id },
    });
  });

  // PATCH /api/v1/events/:id/rsvps/:rsvpId/wish
  app.patch<{ Params: { id: string; rsvpId: string }; Body: { isWishHidden: boolean } }>(
    '/events/:id/rsvps/:rsvpId/wish',
    async (request) => {
      const authUser = await requireAuth(request);
      const [event] = await db
        .select()
        .from(events)
        .where(and(eq(events.id, request.params.id), eq(events.hostId, authUser.id)))
        .limit(1);
      if (!event) throw new ApiError(404, 'NOT_FOUND', 'errors.eventNotFound');

      await db
        .update(rsvps)
        .set({ isWishHidden: Boolean(request.body?.isWishHidden), updatedAt: new Date() })
        .where(and(eq(rsvps.id, request.params.rsvpId), eq(rsvps.eventId, event.id)));

      await purgeInviteCache(event.slug);
      return { data: { updated: true }, meta: { requestId: request.id } };
    }
  );

  // GET /api/v1/events/:id/rsvps/export.csv (Paid tiers, formula-injection sanitized)
  app.get<{ Params: { id: string } }>('/events/:id/rsvps/export.csv', async (request, reply) => {
    const authUser = await requireAuth(request);
    const [event] = await db
      .select()
      .from(events)
      .where(and(eq(events.id, request.params.id), eq(events.hostId, authUser.id)))
      .limit(1);
    if (!event) throw new ApiError(404, 'NOT_FOUND', 'errors.eventNotFound');
    if (event.tier === 'free') {
      throw new ApiError(403, 'TIER_LIMIT_EXCEEDED', 'errors.paidTierRequired');
    }

    const rows = await db
      .select({
        guestName: rsvps.guestName,
        guestPhone: rsvps.guestPhoneE164,
        source: rsvps.source,
        ceremony: subEvents.titleEn,
        status: rsvpSubEventResponses.status,
        adults: rsvpSubEventResponses.adultsCount,
        kids: rsvpSubEventResponses.kidsCount,
        wish: rsvps.wishMessage,
      })
      .from(rsvps)
      .innerJoin(rsvpSubEventResponses, eq(rsvpSubEventResponses.rsvpId, rsvps.id))
      .innerJoin(subEvents, eq(subEvents.id, rsvpSubEventResponses.subEventId))
      .where(eq(rsvps.eventId, event.id))
      .orderBy(asc(rsvps.createdAt));

    const header = ['Guest Name', 'Mobile', 'Source', 'Ceremony', 'Status', 'Adults', 'Kids', 'Wish'];
    const csvLines = [
      header.join(','),
      ...rows.map((r) =>
        [
          sanitizeCsvCell(r.guestName),
          sanitizeCsvCell(r.guestPhone ?? ''),
          sanitizeCsvCell(r.source),
          sanitizeCsvCell(r.ceremony),
          sanitizeCsvCell(r.status),
          sanitizeCsvCell(r.adults),
          sanitizeCsvCell(r.kids),
          sanitizeCsvCell(r.wish ?? ''),
        ].join(',')
      ),
    ];

    return reply
      .header('Content-Type', 'text/csv; charset=utf-8')
      .header('Content-Disposition', `attachment; filename="${event.slug}-rsvps.csv"`)
      .send(csvLines.join('\r\n'));
  });
}
