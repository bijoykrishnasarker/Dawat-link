import React, { useEffect, useState } from 'react';
import type { AnimationStyleKey } from '../components/AnimatedCardPreviewModal';
import type { FrameVariant } from '../components/DecorativeCardFrame';
import { createDraft, suggestSlug, type EventDraft } from '../lib/eventDraft';
import type { EventId } from '../lib/eventKinds';
import { withEvents } from '../lib/eventSchedule';
import { TEMPLATE_ANIMATIONS } from '../lib/eventCatalog';
import type { GuestTemplate, PrintedCard } from '../lib/templateCatalog';
import type { AppLocale } from '../lib/i18n';
import { eventNames, publishEvent } from '../lib/publishEvent';
import type { CardDesign } from '../shared/CardArt';
import { buildPublicShareUrl } from '../lib/animatedPreviewUrl';
import { WEB_SITE_ORIGIN } from '../lib/supabase';
import { cardNames } from './create/CardThumb';
import { DetailsScreen } from './DetailsScreen';
import { PreviewScreen } from './PreviewScreen';
import { TemplatesScreen } from './TemplatesScreen';
import { VenueScreen } from './VenueScreen';

export interface PublishedEventDraft {
  slug: string;
  category: string;
  titleEn: string;
  titleBn: string;
  hostNamesEn: string;
  hostNamesBn: string;
  subEventCount: number;
  variant: FrameVariant;
  shareUrl?: string;
}

export type WizardStep = 'details' | 'design' | 'venue' | 'preview';

interface Props {
  initialStep?: WizardStep;
  initialVariant?: FrameVariant;
  initialDesign?: CardDesign;
  initialTemplateId?: string;
  initialAnimStyle?: AnimationStyleKey;
  initialEvents?: EventId[];
  locale?: AppLocale;
  onStepChange?: (step: WizardStep) => void;
  onCancel: () => void;
  onPublished: (evt: PublishedEventDraft) => void;
}

export function CreateEventWizard({ initialStep = 'details', initialVariant = 'emerald', initialDesign, initialTemplateId, initialAnimStyle, initialEvents, locale = 'en', onStepChange, onCancel, onPublished }: Props) {
  const [step, setStep] = useState<WizardStep>(initialStep);
  const [isMapOn, setIsMapOn] = useState(true);
  const [draft, setDraft] = useState<EventDraft>(() => ({
    ...createDraft(initialVariant, initialDesign, locale, initialEvents),
    ...(initialTemplateId ? { templateId: initialTemplateId } : {}),
    ...(initialAnimStyle ? { animStyle: initialAnimStyle } : {}),
  }));
  useEffect(() => {
    onStepChange?.(step);
  }, [step, onStepChange]);

  const update = (changes: Partial<EventDraft>) => setDraft((current) => ({ ...current, ...changes }));
  const shared = { draft, update, locale };

  const publish = async (slug: string) => {
    update({ slug });
    await publishEvent(draft, slug);
    const resolved = eventNames(draft);
    const names = cardNames(draft, draft.cardLang);
    const brideName = names[0] ?? (draft.cardLang === 'bn' ? 'কনে' : 'Bride');
    const groomName = names[1] ?? brideName;
    const shareUrl = buildPublicShareUrl(WEB_SITE_ORIGIN, {
      animStyle: draft.animStyle,
      groomName,
      brideName,
      eventTitle: draft.cardLang === 'bn' ? resolved.titleBn : resolved.titleEn,
      headerText: draft.religiousHeader.trim() || undefined,
      parentsText:
        draft.cardLang === 'bn'
          ? (draft.parentsBn.trim() || draft.parentsEn.trim() || undefined)
          : (draft.parentsEn.trim() || draft.parentsBn.trim() || undefined),
      dateText: draft.dateStr.trim() || undefined,
      timeText: draft.timeStr.trim() || undefined,
      venueText: draft.venueStr.trim() || undefined,
      areaText: draft.landmarkStr.trim() || undefined,
      mapsUrl: draft.mapsUrl.trim() || undefined,
      lang: draft.cardLang,
    });
    onPublished({ slug, category: draft.category, ...resolved, subEventCount: draft.ceremonies.length, variant: draft.variant, shareUrl });
  };

  const toPreview = () => {
    if (!draft.slug.trim()) update({ slug: suggestSlug(draft) });
    setStep('preview');
  };

  const chooseCard = (card: PrintedCard, events: EventId[]) => {
    // Keeps the ceremonies the host added unless the events themselves change.
    const isSame = events.length === 0 || (events.length === draft.events.length && events.every((id) => draft.events.includes(id)));
    update({ variant: card.variant, design: card.design, ...(isSame ? {} : withEvents(draft, events)) });
    setStep('details');
  };

  const chooseGuestTemplate = (tpl: GuestTemplate, events: EventId[]) => {
    const isSame = events.length === 0 || (events.length === draft.events.length && events.every((id) => draft.events.includes(id)));
    update({
      variant: tpl.variant,
      design: undefined,
      templateId: tpl.templateId,
      animStyle: TEMPLATE_ANIMATIONS[tpl.id] ?? draft.animStyle,
      ...(isSame ? {} : withEvents(draft, events)),
    });
    setStep('details');
  };

  return (
    <>
      {step === 'details' && <DetailsScreen {...shared} onBack={onCancel} onChangeCard={() => setStep('design')} onNext={() => setStep('venue')} />}
      {step === 'design' && <TemplatesScreen locale={locale} initialEvents={draft.events} onSelectTemplate={chooseCard} onSelectGuestTemplate={chooseGuestTemplate} />}
      {step === 'venue' && <VenueScreen {...shared} mapButton={{ isOn: isMapOn, onChange: setIsMapOn }} onBack={() => setStep('details')} onNext={toPreview} />}
      {step === 'preview' && <PreviewScreen {...shared} onBack={() => setStep('venue')} onChangeCard={() => setStep('design')} onEditDetails={() => setStep('details')} onPublish={publish} />}
    </>
  );
}
