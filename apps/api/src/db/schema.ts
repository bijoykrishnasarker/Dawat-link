import {
  pgTable,
  uuid,
  text,
  varchar,
  integer,
  boolean,
  timestamp,
  jsonb,
  bigint,
  unique,
} from 'drizzle-orm/pg-core';
import type { CardLayout } from '@dawatlink/contracts';

// 1. users
export const users = pgTable('users', {
  id: uuid('id').primaryKey(),
  fullName: text('full_name').notNull().default(''),
  phoneE164: varchar('phone_e164', { length: 20 }).unique(),
  email: text('email'),
  passwordHash: text('password_hash'),
  googleSub: text('google_sub').unique(),
  emailVerified: boolean('email_verified').notNull().default(false),
  preferredLocale: varchar('preferred_locale', { length: 4 }).notNull().default('bn'),
  aiCreditsBalance: integer('ai_credits_balance').notNull().default(0),
  freeWatermarkPreviewUsed: boolean('free_watermark_preview_used').notNull().default(false),
  role: varchar('role', { length: 16 }).notNull().default('user'),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

// 1b. email_otps (6-digit hashed verification & password-reset codes)
export const emailOtps = pgTable('email_otps', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull(),
  purpose: varchar('purpose', { length: 24 }).notNull(),
  codeHash: text('code_hash').notNull(),
  attempts: integer('attempts').notNull().default(0),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

// 2. templates
export const templates = pgTable('templates', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: varchar('slug', { length: 64 }).notNull().unique(),
  category: varchar('category', { length: 24 }).notNull(),
  tier: varchar('tier', { length: 16 }).notNull().default('free'),
  titleEn: text('title_en').notNull(),
  titleBn: text('title_bn').notNull(),
  bgImageUrl: text('bg_image_url').notNull(),
  thumbnailUrl: text('thumbnail_url').notNull(),
  themeTokens: jsonb('theme_tokens').$type<CardLayout>().notNull(),
  isActive: boolean('is_active').notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

// 3. music_tracks
export const musicTracks = pgTable('music_tracks', {
  id: uuid('id').primaryKey().defaultRandom(),
  titleEn: text('title_en').notNull(),
  titleBn: text('title_bn').notNull(),
  category: varchar('category', { length: 24 }).notNull(),
  audioUrl: text('audio_url').notNull(),
  durationSec: integer('duration_sec').notNull().default(120),
  isActive: boolean('is_active').notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
});

// 4. events
export const events = pgTable('events', {
  id: uuid('id').primaryKey().defaultRandom(),
  hostId: uuid('host_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  slug: varchar('slug', { length: 64 }).notNull().unique(),
  slugLocked: boolean('slug_locked').notNull().default(false),
  category: varchar('category', { length: 24 }).notNull(),
  status: varchar('status', { length: 16 }).notNull().default('draft'),
  tier: varchar('tier', { length: 16 }).notNull().default('free'),
  designSource: varchar('design_source', { length: 16 }).notNull().default('template'),
  templateId: uuid('template_id').references(() => templates.id, { onDelete: 'set null' }),
  customBgUrl: text('custom_bg_url'),
  hideCardTextOverlay: boolean('hide_card_text_overlay').notNull().default(false),
  ogImageUrl: text('og_image_url'),
  titleEn: text('title_en').notNull(),
  titleBn: text('title_bn').notNull().default(''),
  hostNamesEn: text('host_names_en').notNull(),
  hostNamesBn: text('host_names_bn').notNull().default(''),
  messageEn: text('message_en').notNull().default(''),
  messageBn: text('message_bn').notNull().default(''),
  pausedNoteEn: text('paused_note_en'),
  pausedNoteBn: text('paused_note_bn'),
  themeTokens: jsonb('theme_tokens').$type<CardLayout>().notNull(),
  musicTrackId: uuid('music_track_id').references(() => musicTracks.id, { onDelete: 'set null' }),
  rsvpDeadline: timestamp('rsvp_deadline', { withTimezone: true }),
  showPublicWishes: boolean('show_public_wishes').notNull().default(true),
  publicContactPhone: varchar('public_contact_phone', { length: 24 }),
  guestLimit: integer('guest_limit').default(75),
  version: integer('version').notNull().default(1),
  publishedAt: timestamp('published_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

// 5. event_group_tokens
export const eventGroupTokens = pgTable(
  'event_group_tokens',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    eventId: uuid('event_id')
      .notNull()
      .references(() => events.id, { onDelete: 'cascade' }),
    visibilityGroup: varchar('visibility_group', { length: 16 }).notNull(),
    token: varchar('token', { length: 16 }).notNull().unique(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique().on(t.eventId, t.visibilityGroup)]
);

// 6. sub_events
export const subEvents = pgTable('sub_events', {
  id: uuid('id').primaryKey().defaultRandom(),
  eventId: uuid('event_id')
    .notNull()
    .references(() => events.id, { onDelete: 'cascade' }),
  type: varchar('type', { length: 24 }).notNull(),
  titleEn: text('title_en').notNull(),
  titleBn: text('title_bn').notNull().default(''),
  startsAt: timestamp('starts_at', { withTimezone: true }).notNull(),
  endsAt: timestamp('ends_at', { withTimezone: true }),
  venueNameEn: text('venue_name_en').notNull(),
  venueNameBn: text('venue_name_bn').notNull().default(''),
  landmarkNoteEn: text('landmark_note_en').notNull().default(''),
  landmarkNoteBn: text('landmark_note_bn').notNull().default(''),
  googleMapsUrl: text('google_maps_url'),
  dressCodeEn: text('dress_code_en').notNull().default(''),
  dressCodeBn: text('dress_code_bn').notNull().default(''),
  visibilityGroup: varchar('visibility_group', { length: 16 }).notNull().default('all'),
  sortOrder: integer('sort_order').notNull().default(0),
  isCancelled: boolean('is_cancelled').notNull().default(false),
});

// 7. rsvps
export const rsvps = pgTable('rsvps', {
  id: uuid('id').primaryKey().defaultRandom(),
  eventId: uuid('event_id')
    .notNull()
    .references(() => events.id, { onDelete: 'cascade' }),
  guestName: varchar('guest_name', { length: 100 }).notNull(),
  guestPhoneE164: varchar('guest_phone_e164', { length: 20 }),
  source: varchar('source', { length: 16 }).notNull().default('guest_web'),
  editTokenHash: varchar('edit_token_hash', { length: 64 }).notNull(),
  wishMessage: varchar('wish_message', { length: 300 }),
  isWishHidden: boolean('is_wish_hidden').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

// 8. rsvp_sub_event_responses
export const rsvpSubEventResponses = pgTable(
  'rsvp_sub_event_responses',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    rsvpId: uuid('rsvp_id')
      .notNull()
      .references(() => rsvps.id, { onDelete: 'cascade' }),
    subEventId: uuid('sub_event_id')
      .notNull()
      .references(() => subEvents.id, { onDelete: 'cascade' }),
    status: varchar('status', { length: 16 }).notNull(),
    adultsCount: integer('adults_count').notNull().default(1),
    kidsCount: integer('kids_count').notNull().default(0),
  },
  (t) => [unique().on(t.rsvpId, t.subEventId)]
);

// 9. event_rsvp_stats (PII-Free Realtime Summary Table)
export const eventRsvpStats = pgTable('event_rsvp_stats', {
  eventId: uuid('event_id')
    .primaryKey()
    .references(() => events.id, { onDelete: 'cascade' }),
  totalResponses: integer('total_responses').notNull().default(0),
  totalAttendingHeads: integer('total_attending_heads').notNull().default(0),
  totalDeclined: integer('total_declined').notNull().default(0),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

// 10. ai_generations
export const aiGenerations = pgTable('ai_generations', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  eventId: uuid('event_id').references(() => events.id, { onDelete: 'set null' }),
  mode: varchar('mode', { length: 24 }).notNull(),
  promptUser: text('prompt_user').notNull(),
  promptCompiled: text('prompt_compiled').notNull(),
  inspirationImageKey: text('inspiration_image_key'),
  cleanImageKey: text('clean_image_key'),
  outputImageUrl: text('output_image_url'),
  isWatermarked: boolean('is_watermarked').notNull().default(false),
  modelUsed: varchar('model_used', { length: 64 }).notNull(),
  providerCostUsdMicros: bigint('provider_cost_usd_micros', { mode: 'number' })
    .notNull()
    .default(0),
  creditsCharged: integer('credits_charged').notNull().default(0),
  status: varchar('status', { length: 24 }).notNull().default('queued'),
  errorCode: varchar('error_code', { length: 64 }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

// 11. credit_ledger
export const creditLedger = pgTable('credit_ledger', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  delta: integer('delta').notNull(),
  reason: varchar('reason', { length: 32 }).notNull(),
  referenceId: uuid('reference_id'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

// 12. payments
export const payments = pgTable('payments', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
  eventId: uuid('event_id').references(() => events.id, { onDelete: 'set null' }),
  productType: varchar('product_type', { length: 40 }).notNull(),
  amountPaisa: integer('amount_paisa').notNull(),
  currency: varchar('currency', { length: 8 }).notNull().default('BDT'),
  gateway: varchar('gateway', { length: 24 }).notNull(),
  gatewaySessionId: text('gateway_session_id'),
  gatewayTrxId: text('gateway_trx_id').unique(),
  status: varchar('status', { length: 24 }).notNull().default('initiated'),
  idempotencyKey: varchar('idempotency_key', { length: 128 }).notNull().unique(),
  verifiedAt: timestamp('verified_at', { withTimezone: true }),
  rawIpnRedacted: jsonb('raw_ipn_redacted'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

// 13. outbox_jobs
export const outboxJobs = pgTable('outbox_jobs', {
  id: uuid('id').primaryKey().defaultRandom(),
  jobType: varchar('job_type', { length: 32 }).notNull(),
  payload: jsonb('payload').notNull(),
  dedupeKey: varchar('dedupe_key', { length: 128 }).notNull().unique(),
  status: varchar('status', { length: 16 }).notNull().default('pending'),
  attempts: integer('attempts').notNull().default(0),
  lockedUntil: timestamp('locked_until', { withTimezone: true }),
  nextRunAt: timestamp('next_run_at', { withTimezone: true }).notNull().defaultNow(),
  lastError: text('last_error'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

// 14. system_config
export const systemConfig = pgTable('system_config', {
  key: varchar('key', { length: 64 }).primaryKey(),
  value: jsonb('value').notNull(),
  updatedBy: uuid('updated_by').references(() => users.id, { onDelete: 'set null' }),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

// 15. device_push_tokens
export const devicePushTokens = pgTable('device_push_tokens', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  expoPushToken: varchar('expo_push_token', { length: 255 }).notNull().unique(),
  platform: varchar('platform', { length: 16 }).notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

// 16. admin_audit_logs
export const adminAuditLogs = pgTable('admin_audit_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  adminUserId: uuid('admin_user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  action: varchar('action', { length: 64 }).notNull(),
  targetType: varchar('target_type', { length: 32 }).notNull(),
  targetId: uuid('target_id').notNull(),
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});
