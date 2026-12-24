import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import type { CardDetails, CardEvent } from '../../cards/card-content';
import { WORDING, type Tradition } from '../../cards/wording';
import { translate, type AppLocale } from '../../lib/i18n';
import { CARD_STRINGS } from '../../lib/strings/cards';
import { AppText } from '../../shared/AppText';
import { Input } from '../../shared/Input';
import { Toggle } from '../../shared/Toggle';

interface Props {
  locale: AppLocale;
  tradition: Tradition;
  details: CardDetails;
  onChange: (details: CardDetails) => void;
}

export function CardDetailsForm({ locale, tradition, details, onChange }: Props) {
  const t = translate(CARD_STRINGS, locale);
  const field = (key: 'bride' | 'groom' | 'venueName' | 'venueArea' | 'replyBy', label: string, placeholder?: string) => (
    <Input label={label} value={details[key]} placeholder={placeholder} onChangeText={(value) => onChange({ ...details, [key]: value })} />
  );
  const changeEvent = (slot: CardEvent['slot'], change: Partial<CardEvent>) =>
    onChange({ ...details, events: details.events.map((item) => (item.slot === slot ? { ...item, ...change } : item)) });

  return (
    <View style={styles.form}>
      {field('bride', t('bride'))}
      {field('groom', t('groom'))}
      {field('venueName', t('venue'))}
      {field('venueArea', t('area'))}
      {field('replyBy', t('replyBy'), '2027-01-05')}

      <AppText accessibilityRole="header" size={16} weight="700">{t('events')}</AppText>
      {details.events.map((item) => {
        const title = WORDING[tradition].events[item.slot];
        return (
          <View key={item.slot} style={styles.event}>
            <View style={styles.row}>
              <View style={styles.grow}>
                <AppText size={15} weight="600">{title}</AppText>
                {item.slot === 'main' && <AppText size={13} color={tokens.colors.muted}>{t('mainEvent')}</AppText>}
              </View>
              <Toggle label={title} value={item.isShown} onChange={(isShown) => changeEvent(item.slot, { isShown })} />
            </View>
            {(item.isShown || item.slot === 'main') && (
              <>
                <Input label={t('eventName')} value={item.name} placeholder={title} onChangeText={(name) => changeEvent(item.slot, { name })} />
                <View style={styles.row}>
                  <Input containerStyle={styles.grow} label={t('date')} value={item.date} placeholder="2027-01-15" onChangeText={(date) => changeEvent(item.slot, { date })} />
                  <Input containerStyle={styles.grow} label={t('time')} value={item.time} placeholder="19:30" onChangeText={(time) => changeEvent(item.slot, { time })} />
                </View>
              </>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 14 },
  event: { gap: 10, paddingTop: 12, borderTopWidth: 1, borderTopColor: tokens.colors.border },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  grow: { flex: 1 },
});
