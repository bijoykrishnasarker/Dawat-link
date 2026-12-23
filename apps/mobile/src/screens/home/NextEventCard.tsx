import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { m, type AppLocale } from '../../lib/i18n';
import { AppText } from '../../shared/AppText';
import { Button } from '../../shared/Button';
import { Ornament } from '../../shared/Ornament';
import { Pill } from '../../shared/Pill';
import { EventThumb } from './EventThumb';
import { homeText } from './homeText';
import type { HomeEventItem } from './useHomeEvents';

interface Props {
  event: HomeEventItem;
  locale: AppLocale;
  onGuests: () => void;
  onShare: () => void;
}

function ReplyBar({ event }: { event: HomeEventItem }) {
  const parts = [
    { size: event.attendingHeads, color: tokens.colors.successBar },
    { size: event.declined ?? 0, color: tokens.colors.switchOff },
    { size: event.waiting ?? 0, color: tokens.colors.warningBar },
  ];
  return (
    <View aria-hidden style={styles.bar}>
      {parts.map((part) => part.size > 0 && <View key={part.color} style={{ flex: part.size, backgroundColor: part.color }} />)}
    </View>
  );
}

export function NextEventCard({ event, locale, onGuests, onShare }: Props) {
  const text = homeText(locale);
  const title = text.title(event);
  return (
    <>
      <View style={styles.top}>
        <EventThumb event={event} title={title} width={84} height={112} />
        <View style={styles.text}>
          <View style={styles.start}><Pill tone="brand" label={event.tag ?? text.published} /></View>
          <AppText size={19} lineHeight={24} weight="700" style={event.headline ? styles.headline : undefined}>{event.headline ?? title}</AppText>
          <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{event.when ?? `${text.ceremonies(event.ceremoniesCount)} · dawat.link/i/${event.slug}`}</AppText>
        </View>
      </View>
      <View style={styles.replies}>
        {event.waiting !== undefined && <ReplyBar event={event} />}
        <View style={styles.totals}>
          <AppText size={15} weight="700">{text.count(event.attendingHeads)} <AppText size={15} weight="500" color={tokens.colors.muted}>{text.guestsComing}</AppText></AppText>
          <AppText size={13} weight="600" color={tokens.colors.goldText}>{event.waiting !== undefined ? text.waiting(event.waiting) : text.replies(event.rsvpCount)}</AppText>
        </View>
      </View>
      <View style={styles.pair}>
        <Button variant="secondary" label={m('home.dashboard', locale)} icon={<Ornament name="guestsIcon" width={18} height={18} color={tokens.colors.ink} />} onPress={onGuests} style={styles.button} />
        <Button variant="secondary" label={m('home.share', locale)} icon={<Ornament name="shareCard" width={20} height={20} color={tokens.colors.ink} />} onPress={onShare} style={styles.button} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', gap: 16 },
  text: { flex: 1, minWidth: 0, gap: 6, paddingTop: 2 },
  start: { alignItems: 'flex-start' },
  headline: { maxWidth: 150 },
  replies: { gap: 10 },
  bar: { flexDirection: 'row', height: 8, borderRadius: 4, overflow: 'hidden', gap: 2 },
  totals: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 4 },
  pair: { flexDirection: 'row', gap: 10 },
  button: { flex: 1, paddingHorizontal: 8 },
});
