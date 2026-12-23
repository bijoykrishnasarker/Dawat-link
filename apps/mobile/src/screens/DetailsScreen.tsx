import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { CATEGORIES } from '../lib/eventCatalog';
import { translate } from '../lib/i18n';
import { CREATE_STRINGS } from '../lib/strings/createEvent';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Chip } from '../shared/Chip';
import { Input } from '../shared/Input';
import { Segmented } from '../shared/Segmented';
import { TextLink } from '../shared/TextLink';
import { CardThumb, chosenCardTitle } from './create/CardThumb';
import { PeopleFields } from './create/PeopleFields';
import { StepLayout } from './create/StepLayout';
import type { StepProps } from './create/types';

interface Props extends StepProps {
  onChangeLocale?: () => void;
  onChangeCategory: (category: string) => void;
  onChangeCard: () => void;
  onNext: () => void;
}

export function DetailsScreen(props: Props) {
  const { draft, update, locale } = props;
  const t = translate(CREATE_STRINGS, locale);
  const title = draft.editLang === 'en' ? 'titleEn' : 'titleBn';

  return (
    <StepLayout
      title={t('detailsTitle')}
      backLabel={t('back')}
      onBack={props.onBack}
      right={props.onChangeLocale && <TextLink label={locale === 'en' ? 'বাংলা' : 'EN'} onPress={props.onChangeLocale} />}
      step={1}
      stepCaption={t('detailsStep')}
      heading={t('detailsHeading')}
      footer={<Button label={t('toVenue')} onPress={props.onNext} />}
    >
      <View style={styles.chips}>
        {CATEGORIES.map((category) => (
          <Chip key={category.id} label={category[locale]} selected={draft.category === category.id} onPress={() => props.onChangeCategory(category.id)} />
        ))}
      </View>

      <View style={styles.cardRow}>
        <CardThumb draft={draft} width={45} height={60} />
        <View style={styles.cardText}>
          <AppText size={15} lineHeight={20} weight="600">{chosenCardTitle(draft, t('designTitle'))}</AppText>
          <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{t('cardNote')}</AppText>
        </View>
        <TextLink label={t('change')} onPress={props.onChangeCard} />
      </View>

      <View style={styles.language}>
        <Segmented label={t('cardLanguage')} options={[{ key: 'en', label: 'English' }, { key: 'bn', label: 'বাংলা' }]} value={draft.editLang} onChange={(editLang) => update({ editLang })} />
        <TextLink label={t('translate')} onPress={() => Alert.alert('AI Translate', 'Bilingual Bangla & English copy synced!')} />
      </View>

      <View style={styles.fields}>
        <PeopleFields draft={draft} update={update} locale={locale} />
        <Input label={t('eventTitle')} value={draft[title]} onChangeText={(value) => update({ [title]: value })} />
        <View style={styles.row}>
          <Input label={t('date')} icon="calendar" value={draft.dateStr} onChangeText={(dateStr) => update({ dateStr })} containerStyle={styles.date} />
          <Input label={t('time')} icon="clock" value={draft.timeStr} onChangeText={(timeStr) => update({ timeStr })} containerStyle={styles.time} />
        </View>
        <Input label={t('blessing')} placeholder={t('blessingHint')} value={draft.religiousHeader} onChangeText={(religiousHeader) => update({ religiousHeader })} />
      </View>
    </StepLayout>
  );
}

const styles = StyleSheet.create({
  chips: { marginTop: 14, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cardRow: { marginTop: 20, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, paddingLeft: 12, paddingRight: 16, borderWidth: 1, borderColor: tokens.colors.border, borderRadius: tokens.radii.card },
  cardText: { flex: 1, gap: 2 },
  language: { marginTop: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  fields: { marginTop: 16, gap: 16 },
  row: { flexDirection: 'row', gap: 12 },
  date: { flex: 3 },
  time: { flex: 2 },
});
