import fs from 'node:fs';
import path from 'node:path';
import type { FastifyInstance } from 'fastify';
import { CARD_CATALOG_SPECS } from '../services/cardCatalog.js';
import { and, asc, desc, eq, inArray } from 'drizzle-orm';
import {
  SubmitGuestRsvpDto,
  normalizeBdPhone,
  type PublicInviteResponse,
} from '@dawatlink/contracts';
import { db } from '../db/index.js';
import {
  eventGroupTokens,
  events,
  musicTracks,
  outboxJobs,
  rsvps,
  rsvpSubEventResponses,
  subEvents,
  templates,
} from '../db/schema.js';
import { ApiError } from '../plugins/errorHandler.js';
import { cacheGet, cacheSet, checkRateLimit, purgeInviteCache } from '../plugins/redis.js';
import { generateCalendarIcs } from '../services/icsGenerator.js';
import {
  generateEditToken,
  hashEditToken,
  recomputeEventRsvpStats,
} from '../services/rsvpService.js';
import {
  addLocalRsvp,
  getAdminState,
  getLocalPublishedInvite,
  getLocalRsvps,
  listLocalPublishedInvites,
  saveAdminState,
  saveLocalPublishedInvite,
  type DemoPublishInput,
  type PersistedAdminState,
} from '../services/localPreviewStore.js';

async function resolveVisibleGroups(eventId: string, groupToken?: string | null) {
  const groups: Array<'all' | 'family' | 'vip'> = ['all'];
  let cacheGroupKey = 'all';

  if (groupToken && groupToken.length >= 8) {
    const [matched] = await db
      .select()
      .from(eventGroupTokens)
      .where(and(eq(eventGroupTokens.eventId, eventId), eq(eventGroupTokens.token, groupToken)))
      .limit(1);

    if (matched && (matched.visibilityGroup === 'family' || matched.visibilityGroup === 'vip')) {
      groups.push(matched.visibilityGroup);
      cacheGroupKey = matched.visibilityGroup;
    }
  }

  return { groups, cacheGroupKey };
}

export async function publicRoutes(app: FastifyInstance) {
  // GET /api/v1/public/templates
  app.get<{ Querystring: { category?: string; tier?: string } }>(
    '/public/templates',
    async (request) => {
      const { category, tier } = request.query;
      const cacheKey = `catalog:templates:${category ?? 'all'}:${tier ?? 'all'}`;
      const cached = await cacheGet<unknown[]>(cacheKey);
      if (cached) {
        return { data: cached, meta: { requestId: request.id } };
      }

      const conditions = [eq(templates.isActive, true)];
      if (category) conditions.push(eq(templates.category, category));
      if (tier) conditions.push(eq(templates.tier, tier));

      const rows = await db
        .select()
        .from(templates)
        .where(and(...conditions))
        .orderBy(asc(templates.sortOrder));

      await cacheSet(cacheKey, rows, 300);
      return { data: rows, meta: { requestId: request.id } };
    }
  );

  // GET /api/v1/public/music-tracks
  app.get('/public/music-tracks', async (request) => {
    const cacheKey = 'catalog:music-tracks';
    const cached = await cacheGet<unknown[]>(cacheKey);
    if (cached) {
      return { data: cached, meta: { requestId: request.id } };
    }

    const rows = await db
      .select()
      .from(musicTracks)
      .where(eq(musicTracks.isActive, true))
      .orderBy(asc(musicTracks.sortOrder));

    await cacheSet(cacheKey, rows, 300);
    return { data: rows, meta: { requestId: request.id } };
  });

  // POST /api/v1/public/demo-publish (Instant live link generation for local preview)
  app.post<{ Body: DemoPublishInput }>('/public/demo-publish', async (request, reply) => {
    const body = request.body;
    if (!body?.slug) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'errors.slugRequired');
    }
    const saved = saveLocalPublishedInvite(body);
    await purgeInviteCache(saved.slug);
    return reply.status(201).send({ data: saved, meta: { requestId: request.id } });
  });

  // GET /api/v1/public/cards (Dynamic invitation card designs + backend image URLs)
  app.get<{ Querystring: { event?: string; q?: string } }>(
    '/public/cards',
    async (request) => {
      const eventFilter = request.query.event?.trim().toLowerCase();
      const query = request.query.q?.trim().toLowerCase();

      const withUrls = CARD_CATALOG_SPECS.map((spec) => ({
        ...spec,
        frontImageUrl: spec.hasFrontImage ? `/api/v1/public/card-assets/${spec.id}/front.jpg` : null,
        backImageUrl: spec.hasBackImage ? `/api/v1/public/card-assets/${spec.id}/back.jpg` : null,
        digitalImageUrl: spec.hasDigitalImage ? `/api/v1/public/card-assets/${spec.id}/digital.jpg` : null,
        printedSetUrl: spec.id === 'mughal-bagh' ? `/api/v1/public/card-assets/mughal-bagh/printed-set.jpg` : null,
        printedDetailUrl: spec.id === 'mughal-bagh' ? `/api/v1/public/card-assets/mughal-bagh/printed-detail.jpg` : null,
      }));

      const filtered = withUrls.filter((item) => {
        const matchesEvent = !eventFilter || item.events.includes(eventFilter);
        const matchesQuery =
          !query ||
          item.title.toLowerCase().includes(query) ||
          item.titleBn.toLowerCase().includes(query);
        return matchesEvent && matchesQuery;
      });

      return { data: filtered, meta: { requestId: request.id, total: filtered.length } };
    }
  );

  // GET /api/v1/public/card-assets/:designId/:file (Streams card artwork from backend storage)
  app.get<{ Params: { designId: string; file: string } }>(
    '/public/card-assets/:designId/:file',
    async (request, reply) => {
      const { designId, file } = request.params;
      if (!/^[a-z0-9-]+$/.test(designId) || !/^[a-z0-9-]+\.(jpg|png)$/i.test(file)) {
        throw new ApiError(400, 'VALIDATION_ERROR', 'errors.invalidAssetPath');
      }
      const candidates = [
        path.resolve(process.cwd(), 'assets/cards', designId, file),
        path.resolve(process.cwd(), '../api/assets/cards', designId, file),
        path.resolve(process.cwd(), 'apps/api/assets/cards', designId, file),
      ];
      const filePath = candidates.find((p) => fs.existsSync(p));
      if (!filePath) {
        throw new ApiError(404, 'NOT_FOUND', 'errors.assetNotFound');
      }
      const bytes = fs.readFileSync(filePath);
      const mime = file.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg';
      reply.header('Content-Type', mime);
      reply.header('Cache-Control', 'public, max-age=86400');
      return reply.send(bytes);
    }
  );

  // GET /api/v1/public/demo-events (Lists persisted local events + RSVP totals)
  app.get('/public/demo-events', async (request) => {
    return { data: listLocalPublishedInvites(), meta: { requestId: request.id } };
  });

  // GET /api/v1/public/admin/state (Loads persisted admin config, templates, flags, audit logs & live events)
  app.get('/public/admin/state', async (request) => {
    return {
      data: {
        state: getAdminState(),
        events: listLocalPublishedInvites(),
      },
      meta: { requestId: request.id },
    };
  });

  // PUT /api/v1/public/admin/state (Persists all admin panel changes)
  app.put<{ Body: Omit<PersistedAdminState, 'updatedAt'> }>(
    '/public/admin/state',
    async (request) => {
      const saved = saveAdminState(request.body);
      return { data: saved, meta: { requestId: request.id } };
    }
  );

  // GET /api/v1/public/demo-events/:slug/rsvps
  app.get<{ Params: { slug: string } }>('/public/demo-events/:slug/rsvps', async (request) => {
    return {
      data: getLocalRsvps(request.params.slug.toLowerCase()),
      meta: { requestId: request.id },
    };
  });

  // POST /api/v1/public/demo-events/:slug/rsvps (Host manual entry for local events)
  app.post<{
    Params: { slug: string };
    Body: { guestName: string; guestPhone?: string | null; adultsCount: number; kidsCount?: number };
  }>('/public/demo-events/:slug/rsvps', async (request, reply) => {
    const record = addLocalRsvp(request.params.slug.toLowerCase(), {
      guestName: request.body.guestName,
      guestPhone: request.body.guestPhone ?? null,
      source: 'host_manual',
      wishMessage: null,
      adultsCount: Math.max(1, Number(request.body.adultsCount) || 1),
      kidsCount: Math.max(0, Number(request.body.kidsCount) || 0),
      status: 'attending',
    });
    return reply.status(201).send({ data: record, meta: { requestId: request.id } });
  });

  // GET /api/v1/public/invites/:slug
  app.get<{ Params: { slug: string }; Querystring: { g?: string } }>(
    '/public/invites/:slug',
    async (request) => {
      const slug = request.params.slug.toLowerCase();
      const groupToken = request.query.g ?? null;

      const localInvite = getLocalPublishedInvite(slug);
      if (localInvite) {
        return { data: localInvite, meta: { requestId: request.id, version: localInvite.version } };
      }

      const [event] = await db
        .select()
        .from(events)
        .where(eq(events.slug, slug))
        .limit(1);

      if (!event || !['published', 'paused', 'completed'].includes(event.status)) {
        throw new ApiError(404, 'NOT_FOUND', 'errors.inviteNotFound');
      }

      const { groups, cacheGroupKey } = await resolveVisibleGroups(event.id, groupToken);
      const cacheKey = `evt:${slug}:${cacheGroupKey}`;
      const cached = await cacheGet<PublicInviteResponse>(cacheKey);
      if (cached) {
        return { data: cached, meta: { requestId: request.id, version: cached.version } };
      }

      const [tpl] = event.templateId
        ? await db.select().from(templates).where(eq(templates.id, event.templateId)).limit(1)
        : [null];

      const [track] = event.musicTrackId
        ? await db
            .select()
            .from(musicTracks)
            .where(eq(musicTracks.id, event.musicTrackId))
            .limit(1)
        : [null];

      const visibleSubEvents = await db
        .select()
        .from(subEvents)
        .where(and(eq(subEvents.eventId, event.id), inArray(subEvents.visibilityGroup, groups)))
        .orderBy(asc(subEvents.sortOrder));

      const publicWishesRows = event.showPublicWishes
        ? await db
            .select({
              id: rsvps.id,
              guestName: rsvps.guestName,
              wishMessage: rsvps.wishMessage,
            })
            .from(rsvps)
            .where(and(eq(rsvps.eventId, event.id), eq(rsvps.isWishHidden, false)))
            .orderBy(desc(rsvps.createdAt))
            .limit(50)
        : [];

      const now = new Date();
      const rsvpOpen =
        event.status === 'published' && (!event.rsvpDeadline || event.rsvpDeadline > now);

      const payload: PublicInviteResponse = {
        id: event.id,
        slug: event.slug,
        status: event.status as PublicInviteResponse['status'],
        tier: event.tier as PublicInviteResponse['tier'],
        showWatermark: event.tier === 'free',
        allowPersonalizedGreeting: event.tier === 'signature',
        hideCardTextOverlay: event.hideCardTextOverlay,
        category: event.category as PublicInviteResponse['category'],
        title: { en: event.titleEn, bn: event.titleBn || event.titleEn },
        hostNames: { en: event.hostNamesEn, bn: event.hostNamesBn || event.hostNamesEn },
        message: { en: event.messageEn, bn: event.messageBn || event.messageEn },
        ...(event.status === 'paused'
          ? { pausedNote: { en: event.pausedNoteEn, bn: event.pausedNoteBn } }
          : {}),
        artwork: {
          backgroundUrl: event.customBgUrl ?? tpl?.bgImageUrl ?? null,
          ogImageUrl: event.ogImageUrl ?? event.customBgUrl ?? tpl?.thumbnailUrl ?? null,
          themeTokens: event.themeTokens,
        },
        musicTrackUrl: track?.audioUrl ?? null,
        subEvents: visibleSubEvents.map((s) => ({
          id: s.id,
          type: s.type as PublicInviteResponse['subEvents'][number]['type'],
          title: { en: s.titleEn, bn: s.titleBn || s.titleEn },
          startsAt: s.startsAt.toISOString(),
          endsAt: s.endsAt ? s.endsAt.toISOString() : null,
          venueName: { en: s.venueNameEn, bn: s.venueNameBn || s.venueNameEn },
          landmarkNote: { en: s.landmarkNoteEn, bn: s.landmarkNoteBn || s.landmarkNoteEn },
          googleMapsUrl: s.googleMapsUrl,
          dressCode: { en: s.dressCodeEn, bn: s.dressCodeBn || s.dressCodeEn },
          isCancelled: s.isCancelled,
        })),
        rsvpOpen,
        showPublicWishes: event.showPublicWishes,
        publicContactPhone: event.publicContactPhone,
        publicWishes: publicWishesRows
          .filter((w): w is { id: string; guestName: string; wishMessage: string } =>
            Boolean(w.wishMessage && w.wishMessage.trim().length > 0)
          ),
        version: event.version,
        updatedAt: event.updatedAt.toISOString(),
      };

      await cacheSet(cacheKey, payload, 60);
      return { data: payload, meta: { requestId: request.id, version: payload.version } };
    }
  );

  // GET /api/v1/public/invites/:slug/calendar.ics
  app.get<{ Params: { slug: string }; Querystring: { g?: string } }>(
    '/public/invites/:slug/calendar.ics',
    async (request, reply) => {
      const slug = request.params.slug.toLowerCase();
      const localInvite = getLocalPublishedInvite(slug);
      if (localInvite) {
        const ics = generateCalendarIcs(
          localInvite.slug,
          localInvite.title.en,
          localInvite.subEvents.map((s) => ({
            id: s.id,
            titleEn: s.title.en,
            startsAt: new Date(s.startsAt),
            endsAt: s.endsAt ? new Date(s.endsAt) : null,
            venueNameEn: s.venueName.en,
            landmarkNoteEn: s.landmarkNote.en,
            googleMapsUrl: s.googleMapsUrl,
          }))
        );
        return reply
          .header('Content-Type', 'text/calendar; charset=utf-8')
          .header('Content-Disposition', `attachment; filename="${localInvite.slug}.ics"`)
          .send(ics);
      }

      const [event] = await db.select().from(events).where(eq(events.slug, slug)).limit(1);
      if (!event || !['published', 'paused', 'completed'].includes(event.status)) {
        throw new ApiError(404, 'NOT_FOUND', 'errors.inviteNotFound');
      }

      const { groups } = await resolveVisibleGroups(event.id, request.query.g ?? null);
      const visibleSubs = await db
        .select()
        .from(subEvents)
        .where(
          and(
            eq(subEvents.eventId, event.id),
            eq(subEvents.isCancelled, false),
            inArray(subEvents.visibilityGroup, groups)
          )
        )
        .orderBy(asc(subEvents.sortOrder));

      const ics = generateCalendarIcs(event.slug, event.titleEn, visibleSubs);
      return reply
        .header('Content-Type', 'text/calendar; charset=utf-8')
        .header('Content-Disposition', `attachment; filename="${event.slug}.ics"`)
        .send(ics);
    }
  );

  // POST /api/v1/public/invites/:slug/rsvp
  app.post<{ Params: { slug: string } }>('/public/invites/:slug/rsvp', async (request, reply) => {
    const allowed = await checkRateLimit(`rl:rsvp:${request.ip}`, 5, 60);
    if (!allowed) {
      throw new ApiError(429, 'RATE_LIMITED', 'errors.rateLimited');
    }

    const body = SubmitGuestRsvpDto.parse(request.body);
    const phoneE164 = normalizeBdPhone(body.guestPhone);
    if (!phoneE164) {
      throw new ApiError(400, 'INVALID_PHONE', 'errors.invalidBdPhone');
    }

    const slug = request.params.slug.toLowerCase();
    const localInvite = getLocalPublishedInvite(slug);
    if (localInvite) {
      const totalAdults = body.responses.reduce(
        (sum, r) => sum + (r.status === 'attending' ? r.adultsCount : 0),
        0
      );
      const totalKids = body.responses.reduce(
        (sum, r) => sum + (r.status === 'attending' ? r.kidsCount : 0),
        0
      );
      const anyAttending = body.responses.some((r) => r.status === 'attending');
      const saved = addLocalRsvp(slug, {
        guestName: body.guestName,
        guestPhone: phoneE164,
        source: 'guest_web',
        wishMessage: body.wishMessage ?? null,
        adultsCount: totalAdults,
        kidsCount: totalKids,
        status: anyAttending ? 'attending' : 'declined',
      });
      return reply.status(201).send({
        data: { rsvpId: saved.id, editToken: `local-${saved.id}`, updatedAt: saved.createdAt },
        meta: { requestId: request.id },
      });
    }

    const [event] = await db.select().from(events).where(eq(events.slug, slug)).limit(1);
    if (!event || event.status !== 'published') {
      throw new ApiError(404, 'NOT_FOUND', 'errors.inviteNotFound');
    }
    if (event.rsvpDeadline && event.rsvpDeadline <= new Date()) {
      throw new ApiError(403, 'RSVP_CLOSED', 'errors.rsvpClosed');
    }

    const { groups } = await resolveVisibleGroups(event.id, body.groupToken ?? null);
    const eventSubs = await db.select().from(subEvents).where(eq(subEvents.eventId, event.id));
    const subMap = new Map(eventSubs.map((s) => [s.id, s]));

    for (const item of body.responses) {
      const sub = subMap.get(item.subEventId);
      if (!sub || sub.isCancelled || !groups.includes(sub.visibilityGroup as 'all' | 'family' | 'vip')) {
        throw new ApiError(403, 'SUB_EVENT_NOT_AUTHORIZED', 'errors.subEventNotAuthorized');
      }
    }

    const result = await db.transaction(async (tx) => {
      const [existing] = await tx
        .select()
        .from(rsvps)
        .where(and(eq(rsvps.eventId, event.id), eq(rsvps.guestPhoneE164, phoneE164)))
        .limit(1);

      let rsvpId: string;
      let returnedEditToken: string | null = null;
      const now = new Date();

      if (existing) {
        if (!body.editToken) {
          throw new ApiError(409, 'RSVP_ALREADY_EXISTS', 'errors.rsvpAlreadyExists');
        }
        if (hashEditToken(body.editToken) !== existing.editTokenHash) {
          throw new ApiError(403, 'INVALID_EDIT_TOKEN', 'errors.invalidEditToken');
        }
        await tx
          .update(rsvps)
          .set({
            guestName: body.guestName,
            wishMessage: body.wishMessage ?? null,
            updatedAt: now,
          })
          .where(eq(rsvps.id, existing.id));
        rsvpId = existing.id;
      } else {
        const { token, hash } = generateEditToken();
        returnedEditToken = token;
        const [inserted] = await tx
          .insert(rsvps)
          .values({
            eventId: event.id,
            guestName: body.guestName,
            guestPhoneE164: phoneE164,
            source: 'guest_web',
            editTokenHash: hash,
            wishMessage: body.wishMessage ?? null,
            updatedAt: now,
          })
          .returning({ id: rsvps.id });
        rsvpId = inserted!.id;
      }

      for (const item of body.responses) {
        await tx
          .insert(rsvpSubEventResponses)
          .values({
            rsvpId,
            subEventId: item.subEventId,
            status: item.status,
            adultsCount: item.adultsCount,
            kidsCount: item.kidsCount,
          })
          .onConflictDoUpdate({
            target: [rsvpSubEventResponses.rsvpId, rsvpSubEventResponses.subEventId],
            set: {
              status: item.status,
              adultsCount: item.adultsCount,
              kidsCount: item.kidsCount,
            },
          });
      }

      await recomputeEventRsvpStats(tx as unknown as typeof db, event.id);

      await tx
        .insert(outboxJobs)
        .values({
          jobType: 'send_push_notification',
          payload: { eventId: event.id, hostId: event.hostId, guestName: body.guestName },
          dedupeKey: `push:rsvp:${rsvpId}:${now.getTime()}`,
        })
        .onConflictDoNothing({ target: outboxJobs.dedupeKey });

      return { rsvpId, editToken: returnedEditToken, updatedAt: now.toISOString() };
    });

    await purgeInviteCache(event.slug);
    return reply.status(result.editToken ? 201 : 200).send({
      data: result,
      meta: { requestId: request.id },
    });
  });
}
