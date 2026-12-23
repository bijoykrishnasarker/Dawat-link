import { TEMPLATE_ANIMATIONS, THEME_KEYS } from './eventCatalog';
import { combinedNames, type EventDraft } from './eventDraft';
import { eventKind } from './eventKinds';
import { dawatApi } from './api';
import { API_BASE_URL, supabase, WEB_SITE_ORIGIN } from './supabase';

export function shareableLink(draft: EventDraft, slug: string): string {
  const template = Object.keys(TEMPLATE_ANIMATIONS).find((id) => TEMPLATE_ANIMATIONS[id] === draft.animStyle);
  return `${WEB_SITE_ORIGIN}/e/${slug}?tpl=${template ?? 'lavender-cloud'}&lang=${draft.cardLang}`;
}

export function eventNames(draft: EventDraft) {
  const hostNamesEn = combinedNames(draft, 'en') || draft.parentsEn.trim() || 'Host Family';
  const hostNamesBn = combinedNames(draft, 'bn') || draft.parentsBn.trim() || hostNamesEn;
  const titleEn = draft.titleEn.trim() || `${hostNamesEn}'s ${eventKind(draft.event).en}`;
  const titleBn = draft.titleBn.trim() || titleEn;
  return { hostNamesEn, hostNamesBn, titleEn, titleBn };
}

async function registerLivePreview(body: Record<string, unknown>) {
  try {
    await fetch(`${API_BASE_URL}/api/v1/public/demo-publish`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    // The live preview is optional; publishing continues when the server is offline.
  }
}

function previewBody(draft: EventDraft, slug: string) {
  return {
    slug,
    category: draft.category,
    ...eventNames(draft),
    venueEn: draft.venueStr.trim() || 'Dhaka',
    landmarkEn: draft.landmarkStr.trim(),
    googleMapsUrl: draft.mapsUrl.trim() || null,
    couplePhotoUrl: draft.couplePhotoUrl,
    groomPhotoUrl: draft.groomPhotoUrl,
    bridePhotoUrl: draft.bridePhotoUrl,
    themeKey: THEME_KEYS[draft.variant],
    ceremonies: draft.ceremonies.map((id) => ({ id, titleEn: id.toUpperCase(), titleBn: id.toUpperCase() })),
  };
}

export async function syncPreview(draft: EventDraft, slug: string) {
  await registerLivePreview({
    ...previewBody(draft, slug),
    dateDisplay: draft.dateStr.trim() || undefined,
    timeDisplay: draft.timeStr.trim() || undefined,
    religiousHeader: draft.religiousHeader.trim() || undefined,
    hostFamilyLine: draft.parentsEn.trim() || draft.parentsBn.trim() || undefined,
  });
}

async function saveEvent(draft: EventDraft, slug: string) {
  const { data } = await supabase.auth.getSession();
  if (!data.session?.access_token) return;
  const names = eventNames(draft);
  const created = await dawatApi.createEvent({ slug, category: draft.category, ...names });
  const eventId = String(created.id);
  await dawatApi.upsertSubEvents(eventId, [
    {
      type: draft.ceremonies[0] ?? 'walima',
      titleEn: names.titleEn,
      titleBn: names.titleBn,
      startsAt: new Date(Date.now() + 7 * 86400 * 1000).toISOString(),
      venueNameEn: draft.venueStr.trim() || 'Dhaka',
      landmarkNoteEn: draft.landmarkStr.trim(),
      googleMapsUrl: draft.mapsUrl.trim() || null,
      visibilityGroup: 'all',
      sortOrder: 0,
      isCancelled: false,
    },
  ]);
  await dawatApi.publishEvent(eventId);
}

export async function publishEvent(draft: EventDraft, slug: string) {
  try {
    await saveEvent(draft, slug);
  } catch (err) {
    console.warn('[publish] Supabase fallback to live local API:', err);
  }
  await registerLivePreview(previewBody(draft, slug));
}
