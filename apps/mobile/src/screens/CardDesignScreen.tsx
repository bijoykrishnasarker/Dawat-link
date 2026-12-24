import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { MUGHAL_BAGH_ART } from '../cards/card-assets';
import { MUGHAL_BAGH } from '../cards/designs/mughal-bagh';
import type { Tradition } from '../cards/wording';
import { translate, type AppLocale } from '../lib/i18n';
import { CARD_STRINGS } from '../lib/strings/cards';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Screen } from '../shared/Screen';
import { TopBar } from '../shared/TopBar';
import { TraditionChips } from './cards/TraditionChips';

interface Props {
  locale: AppLocale;
  tradition: Tradition;
  onChangeTradition: (tradition: Tradition) => void;
  onStart: () => void;
  onBack: () => void;
}

export function CardDesignScreen({ locale, tradition, onChangeTradition, onStart, onBack }: Props) {
  const t = translate(CARD_STRINGS, locale);
  const heading = (label: string) => <AppText accessibilityRole="header" size={16} weight="700" style={styles.heading}>{label}</AppText>;
  return (
    <Screen
      top={<TopBar title={MUGHAL_BAGH.title} backLabel={t('back')} onBack={onBack} />}
      footer={<Button label={t('start')} onPress={onStart} />}
    >
      {heading(t('printed'))}
      <View style={[styles.photo, styles.set]}>
        <Image source={MUGHAL_BAGH_ART.printedSet} accessibilityLabel={t('printedSet')} style={styles.fill} />
      </View>
      <View style={[styles.photo, styles.detail]}>
        <Image source={MUGHAL_BAGH_ART.printedDetail} accessibilityLabel={t('printedDetail')} style={styles.fill} />
      </View>
      {heading(t('tradition'))}
      <TraditionChips locale={locale} value={tradition} onChange={onChangeTradition} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { marginTop: 16, marginBottom: 10 },
  photo: { width: '100%', borderRadius: tokens.radii.card, overflow: 'hidden', marginBottom: 10 },
  fill: { width: '100%', height: '100%' },
  set: { aspectRatio: 960 / 720 },
  detail: { aspectRatio: 640 / 720 },
});
