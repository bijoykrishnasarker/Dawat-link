import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { DecorativeCardFrame } from '../../components/DecorativeCardFrame';
import { combinedNames, type EventDraft } from '../../lib/eventDraft';
import { eventKind } from '../../lib/eventKinds';
import { cardEvent, detailsFor } from '../../lib/eventSchedule';
import { PRINTED_CARDS } from '../../lib/templateCatalog';
import { CardArt } from '../../shared/CardArt';
import { cardNames } from './CardThumb';

const WIDTH = 262;
const HEIGHT = 368;
// Room added to the card for each event after the first.
const EVENT_HEIGHT = 44;

function pick(draft: EventDraft, en: string, bn: string): string | undefined {
  const preferred = draft.cardLang === 'bn' ? bn : en;
  return preferred.trim() || en.trim() || bn.trim() || undefined;
}

/** Each event with its date and venue, for an invitation that has several. */
function eventLines(draft: EventDraft): string[] {
  const place = (id: EventDraft['event']) => {
    const { venue, area } = detailsFor(draft, id);
    return [venue, area].map((part) => part.trim()).filter(Boolean).join(', ');
  };
  const lines = draft.events.flatMap((id) => {
    const { date, time } = detailsFor(draft, id);
    const heading = [eventKind(id)[draft.cardLang], date.trim(), time.trim()].filter(Boolean).join(' · ');
    return [heading, draft.sameVenue ? '' : place(id)];
  });
  return [...lines, draft.sameVenue ? place(draft.event) : ''].filter(Boolean);
}

export function InvitationPreview({ draft, side }: { draft: EventDraft; side: 'cover' | 'inside' }) {
  const printed = PRINTED_CARDS.find((card) => card.design === draft.design);
  const names = cardNames(draft, draft.cardLang);
  if (printed && side === 'inside') {
    const when = [draft.dateStr.trim(), draft.timeStr.trim()].filter(Boolean).join(draft.cardLang === 'bn' ? '\n' : ' · ');
    const isSeveral = draft.events.length > 1;
    const height = HEIGHT + (draft.events.length - 1) * EVENT_HEIGHT;
    const greeting = draft.religiousHeader.trim() || eventKind(cardEvent(printed.events, draft.events)).greeting;
    const details = isSeveral ? eventLines(draft) : [draft.venueStr, draft.landmarkStr].map((line) => line.trim()).filter(Boolean);
    return (
      <View style={styles.shadow}>
        <CardArt design={printed.design} width={WIDTH} height={height} radius={15} title={greeting} names={names} date={isSeveral ? '' : when} details={details} label={names.join(' & ')} />
      </View>
    );
  }
  return (
    <View style={styles.frame}>
      <DecorativeCardFrame
        variant={draft.variant}
        templateId={draft.templateId}
        width={WIDTH}
        height={HEIGHT}
        cardSide={side}
        allowFlip
        previewData={{
          headerText: draft.religiousHeader.trim() || undefined,
          coupleNames: combinedNames(draft, draft.cardLang) || (draft.cardLang === 'bn' ? 'পাত্র ও পাত্রীর নাম' : 'Groom & Bride'),
          groomName: pick(draft, draft.groomNameEn, draft.groomNameBn),
          brideName: pick(draft, draft.brideNameEn, draft.brideNameBn),
          parentsText: pick(draft, draft.groomParentsEn || draft.parentsEn, draft.groomParentsBn || draft.parentsBn),
          brideParentsText: pick(draft, draft.brideParentsEn, draft.brideParentsBn),
          eventTitle: pick(draft, draft.titleEn, draft.titleBn) ?? draft.category,
          dateText: draft.dateStr.trim() || '18 DEC 2026',
          timeText: draft.timeStr.trim() || '7:00 PM',
          venueText: draft.venueStr.trim() || 'Dhaka, Bangladesh',
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: { borderRadius: 15, ...tokens.shadows.invitation },
  frame: { width: WIDTH },
});
