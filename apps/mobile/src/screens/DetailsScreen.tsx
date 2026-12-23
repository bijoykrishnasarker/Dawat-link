import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { CEREMONIES_BY_CATEGORY } from '../lib/eventCatalog';
import { isCoupleEvent } from '../lib/eventDraft';
import { translate } from '../lib/i18n';
import { CREATE_STRINGS } from '../lib/strings/createEvent';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Pill } from '../shared/Pill';
import { TextLink } from '../shared/TextLink';
import { CardThumb, chosenCardTitle } from './create/CardThumb';
import { StepLayout } from './create/StepLayout';
import type { StepProps } from './create/types';

interface Props extends StepProps {
  /** Country and tradition chosen while personalizing; not saved yet. */
  context?: { event: string; details: string[] };
  onChangeCard: () => void;
  onNext: () => void;
}

export function DetailsScreen(props: Props) {
  const { draft, update, locale } = props;
  const t = translate(CREATE_STRINGS, locale);
  const lang = draft.editLang === 'en' ? 'En' : 'Bn';
  const text = (field: 'brideName' | 'groomName' | 'honoree' | 'parents') => {
    const key = `${field}${lang}` as const;
    return { value: draft[key], onChangeText: (value: string) => update({ [key]: value }) };
  };
  const eventName = props.context?.event ?? CEREMONIES_BY_CATEGORY[draft.category]?.[0]?.title.replace(/ \(.*\)$/, '') ?? draft.category;

  return (
    <StepLayout
      title={t('detailsTitle')}
      backLabel={t('back')}
      onBack={props.onBack}
      step={1}
      stepCaption={t('detailsStep')}
      heading={t('detailsHeading')}
      footer={<Button label={t('toVenue')} onPress={props.onNext} />}
    >
      <View style={styles.context}>
        <Pill tone="brand" label={eventName} />
        {props.context?.details.map((detail) => <Pill key={detail} label={detail} />)}
        <View style={styles.push}><TextLink label={t('change')} onPress={props.onChangeCard} /></View>
      </View>

      <View style={styles.cardRow}>
        <CardThumb draft={draft} width={45} height={60} />
        <View style={styles.cardText}>
          <AppText size={15} lineHeight={20} weight="600">{chosenCardTitle(draft, t('designTitle'))}</AppText>
          <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{t('cardNote')}</AppText>
        </View>
        <TextLink label={t('change')} onPress={props.onChangeCard} />
      </View>

      <View style={styles.fields}>
        {isCoupleEvent(draft.category) ? (
          <View style={styles.row}>
            <Input label={t('brideName')} containerStyle={styles.half} {...text('brideName')} />
            <Input label={t('groomName')} containerStyle={styles.half} {...text('groomName')} />
          </View>
        ) : (
          <Input label={t('honoree')} {...text('honoree')} />
        )}
        <Input label={t('familyLine')} {...text('parents')} />
        <View style={styles.row}>
          <Input label={t('date')} icon="calendar" value={draft.dateStr} onChangeText={(dateStr) => update({ dateStr })} containerStyle={styles.date} />
          <Input label={t('time')} icon="clock" value={draft.timeStr} onChangeText={(timeStr) => update({ timeStr })} containerStyle={styles.time} />
        </View>
      </View>
    </StepLayout>
  );
}

const styles = StyleSheet.create({
  context: { marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 8 },
  push: { marginLeft: 'auto' },
  half: { flex: 1 },
  cardRow: { marginTop: 20, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, paddingLeft: 12, paddingRight: 16, borderWidth: 1, borderColor: tokens.colors.border, borderRadius: tokens.radii.card },
  cardText: { flex: 1, gap: 2 },
  fields: { marginTop: 22, gap: 16 },
  row: { flexDirection: 'row', gap: 12 },
  date: { flex: 3 },
  time: { flex: 2 },
});
