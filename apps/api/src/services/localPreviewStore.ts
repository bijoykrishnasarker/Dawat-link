import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { BANGLADESH_THEME_PRESETS, type PublicInviteResponse } from '@dawatlink/contracts';

const DATA_DIR =
  process.env.VERCEL === '1'
    ? path.join('/tmp', '.local-data')
    : path.resolve(process.cwd(), '.local-data');
const DATA_FILE = path.join(DATA_DIR, 'invites.json');

export interface LocalRsvpRecord {
  id: string;
  guestName: string;
  guestPhone: string | null;
  source: 'guest_web' | 'host_manual';
  wishMessage: string | null;
  isWishHidden: boolean;
  adultsCount: number;
  kidsCount: number;
  status: 'attending' | 'declined';
  createdAt: string;
}

interface StoredData {
  invites: Record<string, PublicInviteResponse>;
  rsvps: Record<string, LocalRsvpRecord[]>;
}

function loadStore(): StoredData {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(raw) as StoredData;
    }
  } catch {
    // ignore corrupt cache
  }
  return { invites: {}, rsvps: {} };
}

function persistStore(data: StoredData): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch {
    // ignore disk errors
  }
}

export interface DemoPublishInput {
  slug: string;
  category: PublicInviteResponse['category'];
  titleEn: string;
  titleBn: string;
  hostNamesEn: string;
  hostNamesBn: string;
  venueEn: string;
  landmarkEn?: string;
  googleMapsUrl?: string | null;
  startsAt?: string;
  dateDisplay?: string;
  timeDisplay?: string;
  religiousHeader?: string;
  hostFamilyLine?: string;
  themeKey?: string;
  couplePhotoUrl?: string | null;
  groomPhotoUrl?: string | null;
  bridePhotoUrl?: string | null;
  ceremonies?: Array<{ id: string; titleEn: string; titleBn: string }>;
}

export function saveLocalPublishedInvite(input: DemoPublishInput): PublicInviteResponse {
  const store = loadStore();
  const cleanSlug = input.slug.toLowerCase();
  const theme =
    BANGLADESH_THEME_PRESETS[input.themeKey ?? 'royal_emerald'] ??
    BANGLADESH_THEME_PRESETS.royal_emerald!;

  const startsAt = input.startsAt || new Date(Date.now() + 7 * 86400 * 1000).toISOString();
  const ceremonies =
    input.ceremonies && input.ceremonies.length > 0
      ? input.ceremonies
      : [{ id: 'sub-main', titleEn: input.titleEn, titleBn: input.titleBn }];

  const existingRsvps = store.rsvps[cleanSlug] ?? [];

  const invite: PublicInviteResponse = {
    id: store.invites[cleanSlug]?.id ?? crypto.randomUUID(),
    slug: cleanSlug,
    status: 'published',
    tier: 'signature',
    showWatermark: false,
    allowPersonalizedGreeting: true,
    hideCardTextOverlay: false,
    category: input.category,
    title: { en: input.titleEn, bn: input.titleBn || input.titleEn },
    hostNames: { en: input.hostNamesEn, bn: input.hostNamesBn || input.hostNamesEn },
    message: {
      en: 'With the blessings of Almighty Allah, we cordially invite you and your family to grace our celebration.',
      bn: 'পরম করুণাময় আল্লাহর অশেষ রহমতে আমাদের অনুষ্ঠানে আপনার ও আপনার পরিবারের সাদর আমন্ত্রণ রইল।',
    },
    artwork: {
      backgroundUrl: null,
      ogImageUrl: null,
      couplePhotoUrl: input.couplePhotoUrl ?? null,
      groomPhotoUrl: input.groomPhotoUrl ?? null,
      bridePhotoUrl: input.bridePhotoUrl ?? null,
      themeTokens: theme,
    },
    musicTrackUrl: null,
    subEvents: ceremonies.map((c, idx) => ({
      id: store.invites[cleanSlug]?.subEvents[idx]?.id ?? crypto.randomUUID(),
      type: 'walima',
      title: { en: c.titleEn, bn: c.titleBn || c.titleEn },
      startsAt,
      endsAt: null,
      venueName: { en: input.venueEn || 'Dhaka', bn: input.venueEn || 'ঢাকা' },
      landmarkNote: { en: input.landmarkEn || '', bn: input.landmarkEn || '' },
      googleMapsUrl: input.googleMapsUrl ?? null,
      dressCode: { en: 'Festive Formal', bn: 'উৎসবমুখর পোশাক' },
      isCancelled: false,
    })),
    rsvpOpen: true,
    showPublicWishes: true,
    publicContactPhone: null,
    publicWishes: existingRsvps
      .filter((r) => !r.isWishHidden && r.wishMessage)
      .map((r) => ({ id: r.id, guestName: r.guestName, wishMessage: r.wishMessage! })),
    version: (store.invites[cleanSlug]?.version ?? 0) + 1,
    updatedAt: new Date().toISOString(),
    ...(input.dateDisplay ? { dateDisplay: input.dateDisplay } : {}),
    ...(input.timeDisplay ? { timeDisplay: input.timeDisplay } : {}),
    ...(input.religiousHeader ? { religiousHeader: input.religiousHeader } : {}),
    ...(input.hostFamilyLine ? { hostFamilyLine: input.hostFamilyLine } : {}),
  } as PublicInviteResponse;

  store.invites[cleanSlug] = invite;
  if (!store.rsvps[cleanSlug]) store.rsvps[cleanSlug] = [];
  persistStore(store);
  return invite;
}

export function getLocalPublishedInvite(slug: string): PublicInviteResponse | null {
  const store = loadStore();
  return store.invites[slug.toLowerCase()] ?? null;
}

export function listLocalPublishedInvites(): Array<
  PublicInviteResponse & { rsvpCount: number; attendingHeads: number }
> {
  const store = loadStore();
  return Object.values(store.invites)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .map((inv) => {
      const rsvps = store.rsvps[inv.slug] ?? [];
      const attendingHeads = rsvps.reduce(
        (sum, r) => sum + (r.status === 'attending' ? r.adultsCount + r.kidsCount : 0),
        0
      );
      return { ...inv, rsvpCount: rsvps.length, attendingHeads };
    });
}

export function addLocalRsvp(
  slug: string,
  rsvp: Omit<LocalRsvpRecord, 'id' | 'createdAt' | 'isWishHidden'>
): LocalRsvpRecord {
  const store = loadStore();
  const cleanSlug = slug.toLowerCase();
  const record: LocalRsvpRecord = {
    ...rsvp,
    id: `rsvp-${Date.now()}`,
    isWishHidden: false,
    createdAt: new Date().toISOString(),
  };
  store.rsvps[cleanSlug] = [record, ...(store.rsvps[cleanSlug] ?? [])];

  if (store.invites[cleanSlug] && record.wishMessage) {
    store.invites[cleanSlug]!.publicWishes = [
      { id: record.id, guestName: record.guestName, wishMessage: record.wishMessage },
      ...store.invites[cleanSlug]!.publicWishes,
    ];
  }
  persistStore(store);
  return record;
}

export function getLocalRsvps(slug: string): LocalRsvpRecord[] {
  const store = loadStore();
  return store.rsvps[slug.toLowerCase()] ?? [];
}

const ADMIN_FILE = path.join(DATA_DIR, 'admin-state.json');

export interface PersistedAdminState {
  jobs: unknown[];
  templates: unknown[];
  moderation: unknown[];
  payments: unknown[];
  flags: unknown[];
  creditGrants: Array<{ id: string; email: string; credits: number; grantedAt: string }>;
  auditLogs: unknown[];
  updatedAt: string;
}

export function getAdminState(): PersistedAdminState | null {
  try {
    if (fs.existsSync(ADMIN_FILE)) {
      const raw = fs.readFileSync(ADMIN_FILE, 'utf8');
      return JSON.parse(raw) as PersistedAdminState;
    }
  } catch {
    // ignore corrupt cache
  }
  return null;
}

export function saveAdminState(
  input: Omit<PersistedAdminState, 'updatedAt'>
): PersistedAdminState {
  const next: PersistedAdminState = {
    ...input,
    updatedAt: new Date().toISOString(),
  };
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(ADMIN_FILE, JSON.stringify(next, null, 2), 'utf8');
  } catch {
    // ignore disk errors
  }
  return next;
}
