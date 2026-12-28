import React from 'react';
import { View } from 'react-native';
import { DecorativeCardFrame } from '../../components/DecorativeCardFrame';
import { combinedNames, isCoupleEvent, type EventDraft } from '../../lib/eventDraft';
import { eventKind } from '../../lib/eventKinds';
import { cardEvent } from '../../lib/eventSchedule';
import { GUEST_TEMPLATES, PRINTED_CARDS } from '../../lib/templateCatalog';
import { CardArt } from '../../shared/CardArt';

/** The names on the card, bride first as drawn, with sample names until the host types them. */
export function cardNames(draft: EventDraft, lang: 'en' | 'bn'): string[] {
  const sample = lang === 'bn' ? ['কনে', 'বর'] : ['Bride', 'Groom'];
  if (!isCoupleEvent(draft)) return [combinedNames(draft, lang) || draft.titleEn.trim() || (lang === 'bn' ? 'নাম' : 'Name')];
  const bride = (lang === 'bn' ? draft.brideNameBn : draft.brideNameEn).trim() || draft.brideNameEn.trim();
  const groom = (lang === 'bn' ? draft.groomNameBn : draft.groomNameEn).trim() || draft.groomNameEn.trim();
  return [bride || sample[0]!, groom || sample[1]!];
}

export function chosenCardTitle(draft: EventDraft, fallback: string): string {
  const guest = GUEST_TEMPLATES.find((tpl) => tpl.templateId === draft.templateId || tpl.id === draft.templateId);
  if (guest) return guest.title;
  return PRINTED_CARDS.find((card) => card.design === draft.design)?.title ?? fallback;
}

export function CardThumb({ draft, width, height }: { draft: EventDraft; width: number; height: number }) {
  const printed = PRINTED_CARDS.find((card) => card.design === draft.design);
  if (printed) {
    return <CardArt design={printed.design} width={width} height={height} radius={6} title={eventKind(cardEvent(printed.events, draft.events)).greeting} names={[]} date="" label={printed.title} />;
  }
  return (
    <View style={{ width, height, overflow: 'hidden', borderRadius: 6 }}>
      <DecorativeCardFrame variant={draft.variant} templateId={draft.templateId} width={width} height={height} />
    </View>
  );
}
