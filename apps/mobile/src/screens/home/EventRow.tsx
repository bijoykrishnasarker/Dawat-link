import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { m, type AppLocale } from '../../lib/i18n';
import { AppText } from '../../shared/AppText';
import { TextLink } from '../../shared/TextLink';
import { EventThumb } from './EventThumb';
import { homeText } from './homeText';
import type { HomeEventItem } from './useHomeEvents';

const BADGE_TONES = [
  { background: tokens.colors.warningBar, text: tokens.colors.onGold },
  { background: tokens.colors.info, text: tokens.colors.surface },
];

interface Props {
  event: HomeEventItem;
  index: number;
  locale: AppLocale;
  onOpen: () => void;
  onShare: () => void;
}

export function EventRow({ event, index, locale, onOpen, onShare }: Props) {
  const text = homeText(locale);
  const title = text.title(event);
  const tone = BADGE_TONES[index % BADGE_TONES.length]!;
  return (
    <View style={styles.card}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${m('home.dashboard', locale)}: ${title}`} onPress={onOpen} style={styles.main}>
        {event.date ? (
          <View style={[styles.badge, { backgroundColor: tone.background }]}>
            <AppText size={11} lineHeight={14} weight="700" color={tone.text}>{event.date.month}</AppText>
            <AppText size={20} lineHeight={24} weight="700" color={tone.text}>{event.date.day}</AppText>
          </View>
        ) : (
          <EventThumb event={event} title={title} width={48} height={64} />
        )}
        <View style={styles.text}>
          <AppText size={16} lineHeight={22} weight="600">{title}</AppText>
          <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{event.when ?? text.ceremonies(event.ceremoniesCount)}</AppText>
        </View>
        <View style={styles.total}>
          <AppText size={16} lineHeight={22} weight="700">{text.count(event.attendingHeads)}</AppText>
          <AppText size={12} lineHeight={16} color={tokens.colors.faint}>{text.coming}</AppText>
        </View>
      </Pressable>
      {/* Events with a date are the artboard's rows; the rest keep their share link. */}
      {!event.date && <View style={styles.share}><TextLink label={m('home.share', locale)} onPress={onShare} /></View>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: tokens.colors.border, borderRadius: tokens.radii.card, paddingHorizontal: 14 },
  main: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12 },
  badge: { width: 48, height: 56, paddingTop: 4, borderTopLeftRadius: 24, borderTopRightRadius: 24, borderBottomLeftRadius: 12, borderBottomRightRadius: 12, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, minWidth: 0, gap: 2 },
  total: { alignItems: 'flex-end' },
  share: { alignItems: 'flex-end', borderTopWidth: 1, borderTopColor: tokens.colors.border },
});
