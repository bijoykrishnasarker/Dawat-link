import React from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { MUGHAL_BAGH_ART } from '../cards/card-assets';
import { cardContent, SAMPLE_DETAILS } from '../cards/card-content';
import { CardPreview } from '../cards/CardPreview';
import { getCardSpec } from '../cards/designs/catalog';
import { useCardCatalog } from '../cards/useCardCatalog';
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
  designId?: string;
  tradition: Tradition;
  onChangeTradition: (tradition: Tradition) => void;
  onStart: () => void;
  onBack: () => void;
}

export function CardDesignScreen({ locale, designId = 'mughal-bagh', tradition, onChangeTradition, onStart, onBack }: Props) {
  const t = translate(CARD_STRINGS, locale);
  const { cards } = useCardCatalog();
  const spec = cards.find((c) => c.id === designId) ?? getCardSpec(designId);
  const sample = cardContent(SAMPLE_DETAILS, tradition, null);
  const heading = (label: string) => <AppText accessibilityRole="header" size={16} weight="700" style={styles.heading}>{label}</AppText>;
  return (
    <Screen
      top={<TopBar title={locale === 'bn' ? spec.titleBn : spec.title} backLabel={t('back')} onBack={onBack} />}
      footer={<Button label={t('start')} onPress={onStart} />}
    >
      {heading(t('printed'))}
      {designId === 'mughal-bagh' ? (
        <>
          <View style={[styles.photo, styles.set]}>
            <Image source={MUGHAL_BAGH_ART.printedSet} accessibilityLabel={t('printedSet')} style={styles.fill} />
          </View>
          <View style={[styles.photo, styles.detail]}>
            <Image source={MUGHAL_BAGH_ART.printedDetail} accessibilityLabel={t('printedDetail')} style={styles.fill} />
          </View>
        </>
      ) : (
        <View style={styles.pair}>
          <View style={styles.cardBox}>
            <AppText size={12} weight="600" color={tokens.colors.muted}>{t('front')}</AppText>
            {Platform.OS === 'web' ? (
              <CardPreview side="front" designId={designId} content={sample} label={t('front')} failedText={t('previewFailed')} retryText={t('retry')} tooLongText="" />
            ) : null}
          </View>
          <View style={styles.cardBox}>
            <AppText size={12} weight="600" color={tokens.colors.muted}>{t('backSide')}</AppText>
            {Platform.OS === 'web' ? (
              <CardPreview side="back" designId={designId} content={sample} label={t('backSide')} failedText={t('previewFailed')} retryText={t('retry')} tooLongText="" />
            ) : null}
          </View>
        </View>
      )}

      <View style={styles.specCard}>
        <AppText size={13} weight="700">{locale === 'bn' ? 'প্রিন্ট ও খাম বিবরণ' : 'Print & Envelope Details'}</AppText>
        <AppText size={12} color={tokens.colors.muted}>{`${locale === 'bn' ? 'ফিনিশ' : 'Print finish'}: ${spec.printFinish}`}</AppText>
        <AppText size={12} color={tokens.colors.muted}>{`${locale === 'bn' ? 'খাম' : 'Envelope'}: ${spec.envelope}`}</AppText>
        {spec.extras !== 'None' && (
          <AppText size={12} color={tokens.colors.muted}>{`${locale === 'bn' ? 'অতিরিক্ত' : 'Extras'}: ${spec.extras}`}</AppText>
        )}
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
  pair: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  cardBox: { flex: 1, gap: 6 },
  specCard: {
    padding: 12,
    borderRadius: tokens.radii.card,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.surface,
    gap: 4,
    marginBottom: 8,
  },
});
