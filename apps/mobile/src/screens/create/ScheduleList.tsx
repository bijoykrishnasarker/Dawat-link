import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { eventKind } from '../../lib/eventKinds';
import { changeDetails, detailsFor } from '../../lib/eventSchedule';
import { translate } from '../../lib/i18n';
import { CREATE_STRINGS } from '../../lib/strings/createEvent';
import { AppText } from '../../shared/AppText';
import { Input } from '../../shared/Input';
import { Toggle } from '../../shared/Toggle';
import type { StepProps } from './types';

/** Date, time and venue for each event of an invitation that has several. */
export function ScheduleList({ draft, update, locale }: Omit<StepProps, 'onBack'>) {
  const t = translate(CREATE_STRINGS, locale);

  return (
    <View style={styles.list}>
      <View style={styles.same}>
        <AppText size={15} lineHeight={20} weight="600" style={styles.fill}>{t('sameVenue')}</AppText>
        <Toggle label={t('sameVenue')} value={draft.sameVenue} onChange={(sameVenue) => update({ sameVenue })} />
      </View>
      {draft.events.map((id) => {
        const details = detailsFor(draft, id);
        const name = eventKind(id)[locale];
        // With one venue for all, it is typed under the leading event.
        const hasVenue = !draft.sameVenue || id === draft.event;
        return (
          <View key={id} style={styles.event}>
            <AppText accessibilityRole="header" size={16} lineHeight={22} weight="700">{name}</AppText>
            <View style={styles.row}>
              <Input label={t('date')} accessibilityLabel={`${name}: ${t('date')}`} icon="calendar" value={details.date} onChangeText={(date) => update(changeDetails(draft, id, { date }))} containerStyle={styles.date} />
              <Input label={t('time')} accessibilityLabel={`${name}: ${t('time')}`} icon="clock" value={details.time} onChangeText={(time) => update(changeDetails(draft, id, { time }))} containerStyle={styles.time} />
            </View>
            {hasVenue && (
              <>
                <Input label={t('venue')} accessibilityLabel={`${name}: ${t('venue')}`} value={details.venue} onChangeText={(venue) => update(changeDetails(draft, id, { venue }))} />
                <Input label={t('area')} accessibilityLabel={`${name}: ${t('area')}`} icon="pin" value={details.area} onChangeText={(area) => update(changeDetails(draft, id, { area }))} />
              </>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { marginTop: 20, gap: 24 },
  same: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, paddingLeft: 16, paddingRight: 14, borderWidth: 1, borderColor: tokens.colors.border, borderRadius: tokens.radii.card },
  fill: { flex: 1 },
  event: { gap: 14 },
  row: { flexDirection: 'row', gap: 12 },
  date: { flex: 3 },
  time: { flex: 2 },
});
