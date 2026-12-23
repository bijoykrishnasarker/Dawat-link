import React, { useEffect, useState } from 'react';
import type { FrameVariant } from '../components/DecorativeCardFrame';
import { createDraft, eventFields, suggestSlug, type EventDraft } from '../lib/eventDraft';
import type { EventId } from '../lib/eventKinds';
import type { PrintedCard } from '../lib/templateCatalog';
import type { AppLocale } from '../lib/i18n';
import { eventNames, publishEvent } from '../lib/publishEvent';
import type { CardDesign } from '../shared/CardArt';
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
}

export type WizardStep = 'details' | 'design' | 'venue' | 'preview';

interface Props {
  initialStep?: WizardStep;
  initialVariant?: FrameVariant;
  initialDesign?: CardDesign;
  initialEvent?: EventId;
  locale?: AppLocale;
  onStepChange?: (step: WizardStep) => void;
  onCancel: () => void;
  onPublished: (evt: PublishedEventDraft) => void;
}

export function CreateEventWizard({ initialStep = 'details', initialVariant = 'emerald', initialDesign, initialEvent, locale = 'en', onStepChange, onCancel, onPublished }: Props) {
  const [step, setStep] = useState<WizardStep>(initialStep);
  const [draft, setDraft] = useState<EventDraft>(() => createDraft(initialVariant, initialDesign, locale, initialEvent));
  useEffect(() => {
    onStepChange?.(step);
  }, [step, onStepChange]);

  const update = (changes: Partial<EventDraft>) => setDraft((current) => ({ ...current, ...changes }));
  const shared = { draft, update, locale };

  const publish = async (slug: string) => {
    update({ slug });
    await publishEvent(draft, slug);
    onPublished({ slug, category: draft.category, ...eventNames(draft), subEventCount: draft.ceremonies.length, variant: draft.variant });
  };

  const toPreview = () => {
    if (!draft.slug.trim()) update({ slug: suggestSlug(draft) });
    setStep('preview');
  };

  const chooseCard = (card: PrintedCard, event: EventId) => {
    // Keeps the ceremonies the host added unless the event itself changes.
    update({ variant: card.variant, design: card.design, ...(event === draft.event ? {} : eventFields(event)) });
    setStep('details');
  };

  return (
    <>
      {step === 'details' && <DetailsScreen {...shared} onBack={onCancel} onChangeCard={() => setStep('design')} onNext={() => setStep('venue')} />}
      {step === 'design' && <TemplatesScreen locale={locale} initialEvent={draft.event} onSelectTemplate={chooseCard} />}
      {step === 'venue' && <VenueScreen {...shared} onBack={() => setStep('details')} onNext={toPreview} />}
      {step === 'preview' && <PreviewScreen {...shared} onBack={() => setStep('venue')} onChangeCard={() => setStep('design')} onEditDetails={() => setStep('details')} onPublish={publish} />}
    </>
  );
}
