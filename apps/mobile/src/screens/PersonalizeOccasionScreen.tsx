import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { translate, type AppLocale } from '../lib/i18n';
import { PERSONALIZE_STRINGS } from '../lib/strings/personalize';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Chip } from '../shared/Chip';
import { Pill } from '../shared/Pill';
import { TextLink } from '../shared/TextLink';
import { PersonalizeLayout } from './PersonalizeLayout';

const GROUPS = [
  { title: 'weddingGroup', events: ['holud', 'nikah', 'reception', 'walima', 'engagement'] },
  { title: 'familyGroup', events: ['aqiqah', 'birthday', 'milad', 'anniversary'] },
] as const;

export type Occasion = (typeof GROUPS)[number]['events'][number];

interface Props {
  locale: AppLocale;
  summary: string[];
  occasions: Occasion[];
  onToggleOccasion: (occasion: Occasion) => void;
  onBack: () => void;
  onChange: () => void;
  onContinue: () => void;
}

export function PersonalizeOccasionScreen(props: Props) {
  const t = translate(PERSONALIZE_STRINGS, props.locale);

  return (
    <PersonalizeLayout
      title={t('title')}
      backLabel={t('back')}
      onBack={props.onBack}
      step={3}
      stepCaption={t('occasionStep')}
      heading={t('occasionHeading')}
      help={t('occasionHelp')}
      footer={
        <>
          <AppText size={13} lineHeight={18} color={tokens.colors.muted} align="center">{`${props.occasions.length.toLocaleString(props.locale === 'bn' ? 'bn-BD' : 'en-GB')}${t('selected')}`}</AppText>
          <Button label={t('showCards')} onPress={props.onContinue} />
        </>
      }
    >
      <View style={styles.summary}>
        {props.summary.map((item) => <Pill key={item} label={item} />)}
        <View style={styles.change}><TextLink label={t('change')} onPress={props.onChange} /></View>
      </View>
      {GROUPS.map((group) => (
        <View key={group.title}>
          <AppText size={16} lineHeight={22} weight="700" style={styles.subheading}>{t(group.title)}</AppText>
          <View style={styles.chips}>
            {group.events.map((event) => (
              <Chip key={event} kind="event" label={t(event)} selected={props.occasions.includes(event)} onPress={() => props.onToggleOccasion(event)} />
            ))}
          </View>
        </View>
      ))}
    </PersonalizeLayout>
  );
}

const styles = StyleSheet.create({
  summary: { marginTop: 14, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  change: { marginLeft: 'auto' },
  subheading: { marginTop: 22 },
  chips: { marginTop: 10, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
