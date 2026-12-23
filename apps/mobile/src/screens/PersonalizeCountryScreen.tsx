import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { translate, type AppLocale } from '../lib/i18n';
import { PERSONALIZE_STRINGS } from '../lib/strings/personalize';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Chip } from '../shared/Chip';
import { ListRow } from '../shared/ListRow';
import { Ornament } from '../shared/Ornament';
import { TextLink } from '../shared/TextLink';
import { PersonalizeLayout } from './PersonalizeLayout';

export type Country = 'bangladesh' | 'india' | 'other';
export type CardLanguage = 'bn' | 'en' | 'both';

const LANGUAGES: Array<{ key: CardLanguage; label: string }> = [
  { key: 'bn', label: 'বাংলা' },
  { key: 'en', label: 'English' },
  { key: 'both', label: 'বাংলা + English' },
];

interface Props {
  locale: AppLocale;
  country: Country;
  cardLanguage: CardLanguage;
  onChangeCountry: (country: Country) => void;
  onChangeCardLanguage: (language: CardLanguage) => void;
  onBack: () => void;
  onSkip: () => void;
  onContinue: () => void;
}

export function PersonalizeCountryScreen(props: Props) {
  const t = translate(PERSONALIZE_STRINGS, props.locale);
  const otherLocale: AppLocale = props.locale === 'en' ? 'bn' : 'en';
  const second = translate(PERSONALIZE_STRINGS, otherLocale);
  const radio = (country: Country) => ({ selected: props.country === country, onPress: () => props.onChangeCountry(country) });

  return (
    <PersonalizeLayout
      title={t('title')}
      backLabel={t('back')}
      onBack={props.onBack}
      right={<TextLink size={15} label={t('skip')} onPress={props.onSkip} />}
      step={1}
      stepCaption={t('countryStep')}
      heading={t('countryHeading')}
      help={t('countryHelp')}
      footer={<Button label={t('continue')} onPress={props.onContinue} />}
    >
      <View style={styles.list} accessibilityRole="radiogroup">
        <ListRow title={t('bangladesh')} subtitle={second('bangladesh')} leading={<Ornament name="flagBangladesh" width={40} height={28} style={styles.flag} />} {...radio('bangladesh')} />
        <ListRow title={t('india')} subtitle={props.locale === 'en' ? 'ভারত · भारत' : 'India · भारत'} leading={<Ornament name="flagIndia" width={40} height={28} style={styles.flag} />} {...radio('india')} />
        <ListRow
          title={t('otherCountry')}
          subtitle={t('otherCountryHelp')}
          leading={<View style={styles.globe}><Ornament name="globe" width={18} height={18} color={tokens.colors.muted} /></View>}
          {...radio('other')}
        />
      </View>
      <AppText size={16} lineHeight={22} weight="700" style={styles.subheading}>{t('cardLanguage')}</AppText>
      <View style={styles.chips}>
        {LANGUAGES.map((language) => (
          <Chip key={language.key} label={language.label} selected={props.cardLanguage === language.key} onPress={() => props.onChangeCardLanguage(language.key)} />
        ))}
      </View>
    </PersonalizeLayout>
  );
}

const styles = StyleSheet.create({
  list: { marginTop: 20, gap: 10 },
  flag: { borderRadius: 5, overflow: 'hidden' },
  globe: { width: 40, height: 28, borderRadius: 5, backgroundColor: tokens.colors.surfaceMuted, alignItems: 'center', justifyContent: 'center' },
  subheading: { marginTop: 26 },
  chips: { marginTop: 10, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
