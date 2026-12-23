import { RESERVED_SLUGS, SLUG_REGEX } from '@dawatlink/contracts';
import type { AnimationStyleKey } from '../components/AnimatedCardPreviewModal';
import type { FrameVariant } from '../components/DecorativeCardFrame';
import type { CardDesign } from '../shared/CardArt';
import { eventKind, type EventId } from './eventKinds';

export interface EventDraft {
  event: EventId;
  category: string;
  ceremonies: string[];
  variant: FrameVariant;
  templateId: string | undefined;
  /** Set when the host picked one of the four printed designs. */
  design: CardDesign | undefined;
  animStyle: AnimationStyleKey;
  designSource: 'template' | 'ai_custom' | 'uploaded_own';
  hideCardTextOverlay: boolean;
  editLang: 'en' | 'bn';
  cardLang: 'en' | 'bn';
  groomNameEn: string;
  groomNameBn: string;
  groomParentsEn: string;
  groomParentsBn: string;
  groomPhotoUrl: string | null;
  brideNameEn: string;
  brideNameBn: string;
  brideParentsEn: string;
  brideParentsBn: string;
  bridePhotoUrl: string | null;
  honoreeEn: string;
  honoreeBn: string;
  religiousHeader: string;
  titleEn: string;
  titleBn: string;
  parentsEn: string;
  parentsBn: string;
  dateStr: string;
  timeStr: string;
  venueStr: string;
  landmarkStr: string;
  mapsUrl: string;
  couplePhotoUrl: string | null;
  slug: string;
}

/** The draft fields that follow from the chosen event. */
export function eventFields(id: EventId) {
  const kind = eventKind(id);
  return { event: kind.id, category: kind.category as string, ceremonies: [kind.ceremony as string] };
}

export function createDraft(variant: FrameVariant, design: CardDesign | undefined, locale: 'en' | 'bn', event: EventId = 'biye'): EventDraft {
  return {
    ...eventFields(event),
    variant,
    templateId: 'royal-lotus',
    design,
    animStyle: 'royal_lotus',
    designSource: 'template',
    hideCardTextOverlay: false,
    editLang: locale,
    cardLang: locale,
    groomNameEn: '', groomNameBn: '', groomParentsEn: '', groomParentsBn: '', groomPhotoUrl: null,
    brideNameEn: '', brideNameBn: '', brideParentsEn: '', brideParentsBn: '', bridePhotoUrl: null,
    honoreeEn: '', honoreeBn: '', religiousHeader: '', titleEn: '', titleBn: '', parentsEn: '', parentsBn: '',
    dateStr: '', timeStr: '', venueStr: '', landmarkStr: '', mapsUrl: '', couplePhotoUrl: null, slug: '',
  };
}

export function isCoupleEvent(draft: EventDraft): boolean {
  return eventKind(draft.event).couple;
}

export function combinedNames(draft: EventDraft, lang: 'en' | 'bn'): string {
  if (!isCoupleEvent(draft)) return (lang === 'bn' ? draft.honoreeBn : draft.honoreeEn).trim();
  const names = lang === 'bn' ? [draft.groomNameBn, draft.brideNameBn] : [draft.groomNameEn, draft.brideNameEn];
  return names.map((name) => name.trim()).filter(Boolean).join(lang === 'bn' ? ' ও ' : ' & ');
}

export function slugifyTitle(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 48);
  if (cleaned.length >= 3 && !RESERVED_SLUGS.has(cleaned)) return cleaned;
  return `dawat-${Math.floor(1000 + Math.random() * 9000)}`;
}

export type SlugState = 'empty' | 'invalid' | 'reserved' | 'available';

export function slugState(slug: string): SlugState {
  const clean = slug.trim().toLowerCase();
  if (!clean) return 'empty';
  if (!SLUG_REGEX.test(clean)) return 'invalid';
  if (RESERVED_SLUGS.has(clean)) return 'reserved';
  return 'available';
}

export function suggestSlug(draft: EventDraft): string {
  return slugifyTitle(combinedNames(draft, 'en') || draft.titleEn || draft.parentsEn || draft.category);
}

/** The typed link name when usable, otherwise one made from the names. */
export function publishSlug(draft: EventDraft): string {
  return slugState(draft.slug) === 'available' ? draft.slug.trim().toLowerCase() : suggestSlug(draft);
}
