import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { translate, type AppLocale } from '../lib/i18n';
import { PERSONALIZE_STRINGS } from '../lib/strings/personalize';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { ListRow } from '../shared/ListRow';
import { Ornament } from '../shared/Ornament';
import { TextLink } from '../shared/TextLink';
import { PersonalizeLayout } from './PersonalizeLayout';

export type Tradition = 'muslim' | 'hindu' | 'christian' | 'buddhist' | 'none';

const TILES: Array<Exclude<Tradition, 'none'>> = ['muslim', 'hindu', 'christian', 'buddhist'];

interface Props {
  locale: AppLocale;
  tradition: Tradition;
  onChangeTradition: (tradition: Tradition) => void;
  onBack: () => void;
  onSkip: () => void;
  onContinue: () => void;
}

export function PersonalizeTraditionScreen(props: Props) {
  const t = translate(PERSONALIZE_STRINGS, props.locale);
  const second = translate(PERSONALIZE_STRINGS, props.locale === 'en' ? 'bn' : 'en');

  return (
    <PersonalizeLayout
      title={t('title')}
      backLabel={t('back')}
      onBack={props.onBack}
      right={<TextLink size={15} label={t('skip')} onPress={props.onSkip} />}
      step={2}
      stepCaption={t('traditionStep')}
      heading={t('traditionHeading')}
      help={t('traditionHelp')}
      footer={<Button label={t('continue')} onPress={props.onContinue} />}
    >
      <View style={styles.grid} accessibilityRole="radiogroup">
        {TILES.map((key) => {
          const selected = props.tradition === key;
          return (
            <Pressable key={key} accessibilityRole="radio" aria-checked={selected} onPress={() => props.onChangeTradition(key)} style={[styles.tile, selected && styles.tileOn]}>
              <AppText size={16} lineHeight={22} weight="700">{t(key)}</AppText>
              <AppText size={14} lineHeight={18} color={tokens.colors.muted}>{second(key)}</AppText>
              {selected && (
                <View style={styles.tick}>
                  <Ornament name="tileTick" width={13} height={13} color={tokens.colors.surface} />
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
      <View style={styles.none}>
        <ListRow title={t('noPreference')} subtitle={t('noPreferenceHelp')} selected={props.tradition === 'none'} onPress={() => props.onChangeTradition('none')} />
      </View>
      <View style={styles.privacy}>
        <Ornament name="noteLock" width={16} height={16} />
        <AppText size={13} lineHeight={18} color={tokens.colors.muted} style={styles.privacyText}>{t('privacy')}</AppText>
      </View>
    </PersonalizeLayout>
  );
}

const styles = StyleSheet.create({
  privacy: { marginTop: 16, flexDirection: 'row', gap: 8 },
  privacyText: { flex: 1 },
  grid: { marginTop: 20, flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tile: { width: '48%', flexGrow: 1, height: 76, justifyContent: 'center', gap: 2, paddingHorizontal: 16, borderRadius: tokens.radii.card, borderWidth: 1, borderColor: tokens.colors.border },
  tileOn: { borderWidth: 1.5, borderColor: tokens.colors.brand, backgroundColor: tokens.colors.surfaceTint },
  tick: { position: 'absolute', right: 12, top: 12, width: 22, height: 22, borderRadius: 11, backgroundColor: tokens.colors.brand, alignItems: 'center', justifyContent: 'center' },
  none: { marginTop: 10 },
});
