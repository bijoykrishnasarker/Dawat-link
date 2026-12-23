import React, { useEffect, useState } from 'react';
import { AnimatedCardPreviewModal } from '../components/AnimatedCardPreviewModal';
import type { FrameVariant } from '../components/DecorativeCardFrame';
import { CATEGORIES, CEREMONIES_BY_CATEGORY } from '../lib/eventCatalog';
import { createDraft, suggestSlug, type EventDraft } from '../lib/eventDraft';
import type { AppLocale } from '../lib/i18n';
import { eventNames, publishEvent } from '../lib/publishEvent';
import type { CardDesign } from '../shared/CardArt';
import { DesignScreen } from './DesignScreen';
import { DetailsScreen } from './DetailsScreen';
import { PreviewScreen } from './PreviewScreen';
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
  initialSource?: EventDraft['designSource'];
  locale?: AppLocale;
  onChangeLocale?: (loc: AppLocale) => void;
  onStepChange?: (step: WizardStep) => void;
  onCancel: () => void;
  onPublished: (evt: PublishedEventDraft) => void;
  onOpenAiStudio?: () => void;
}

export function CreateEventWizard({ initialStep = 'details', initialVariant = 'emerald', initialDesign, initialSource = 'template', locale = 'en', onChangeLocale, onStepChange, onCancel, onPublished, onOpenAiStudio }: Props) {
  const [step, setStep] = useState<WizardStep>(initialStep);
  const [draft, setDraft] = useState<EventDraft>(() => ({ ...createDraft(initialVariant, initialDesign, locale), designSource: initialSource }));
  const [isAnimating, setIsAnimating] = useState(false);
  useEffect(() => {
    onStepChange?.(step);
  }, [step, onStepChange]);

  const update = (changes: Partial<EventDraft>) => setDraft((current) => ({ ...current, ...changes }));
  const toggleLocale = onChangeLocale && (() => onChangeLocale(locale === 'en' ? 'bn' : 'en'));
  const shared = { draft, update, locale, onChangeLocale: toggleLocale };

  const changeCategory = (category: string) => {
    const first = CEREMONIES_BY_CATEGORY[category]?.[0];
    const style = CATEGORIES.find((item) => item.id === category)?.defaultVariant;
    // A chosen printed card keeps its own guest style.
    update({ category, ceremonies: [first?.id ?? 'custom'], ...(!draft.design && style && { variant: style }) });
  };

  const publish = async (slug: string) => {
    update({ slug });
    await publishEvent(draft, slug);
    onPublished({ slug, category: draft.category, ...eventNames(draft), subEventCount: draft.ceremonies.length, variant: draft.variant });
  };

  const toPreview = () => {
    if (!draft.slug.trim()) update({ slug: suggestSlug(draft) });
    setStep('preview');
  };

  const inCardLanguage = (en: string, bn: string) => (draft.editLang === 'bn' ? bn.trim() : en.trim()) || en.trim() || bn.trim();

  return (
    <>
      {step === 'details' && <DetailsScreen {...shared} onBack={onCancel} onChangeCategory={changeCategory} onChangeCard={() => setStep('design')} onNext={() => setStep('venue')} />}
      {step === 'design' && <DesignScreen {...shared} onBack={() => setStep('details')} onOpenAiStudio={onOpenAiStudio} onPreviewAnimation={() => setIsAnimating(true)} />}
      {step === 'venue' && <VenueScreen {...shared} onBack={() => setStep('details')} onNext={toPreview} />}
      {step === 'preview' && <PreviewScreen {...shared} onBack={() => setStep('venue')} onChangeCard={() => setStep('design')} onEditDetails={() => setStep('details')} onAnimate={() => setIsAnimating(true)} onPublish={publish} />}
      <AnimatedCardPreviewModal
        visible={isAnimating}
        animStyle={draft.animStyle}
        groomName={inCardLanguage(draft.groomNameEn, draft.groomNameBn)}
        brideName={inCardLanguage(draft.brideNameEn, draft.brideNameBn)}
        eventTitle={inCardLanguage(draft.titleEn, draft.titleBn) || draft.category}
        dateText={draft.dateStr.trim() || '18 Dec 2026'}
        timeText={draft.timeStr.trim() || '7:00 PM'}
        venueText={draft.venueStr.trim() || 'Dhaka, Bangladesh'}
        mapsUrl={draft.mapsUrl.trim() || undefined}
        onClose={() => setIsAnimating(false)}
      />
    </>
  );
}
