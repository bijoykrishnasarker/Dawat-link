import React, { useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { cardContent, downloadBlock, weddingLink, withSamples } from '../cards/card-content';
import { CardPreview } from '../cards/CardPreview';
import { canDownload, saveDigitalCard, savePrintCards } from '../cards/save-cards';
import type { Tradition } from '../cards/wording';
import { translate, type AppLocale } from '../lib/i18n';
import { CARD_STRINGS } from '../lib/strings/cards';
import { WEB_SITE_ORIGIN } from '../lib/supabase';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Screen } from '../shared/Screen';
import { TopBar } from '../shared/TopBar';
import { CardDetailsForm } from './cards/CardDetailsForm';
import { TraditionChips } from './cards/TraditionChips';
import { useCardDetails } from './cards/useCardDetails';

const SIDES = [['front', 'front'], ['back', 'backSide'], ['digital', 'digital']] as const;

interface Props {
  locale: AppLocale;
  designId?: string;
  tradition: Tradition;
  /** The published wedding's link name; empty before publishing. */
  slug: string;
  onChangeTradition: (tradition: Tradition) => void;
  onBack: () => void;
}

export function CardEditorScreen({ locale, designId = 'mughal-bagh', tradition, slug, onChangeTradition, onBack }: Props) {
  const t = translate(CARD_STRINGS, locale);
  const [details, setDetails] = useCardDetails();
  const [hasFailed, setHasFailed] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const digitalCaptureRef = useRef<View>(null);

  const fallbackSlug = useMemo(() => {
    const raw = `${details.bride}-${details.groom}`
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return raw.length >= 3 ? raw : 'dawatlink-invite';
  }, [details.bride, details.groom]);

  const link = useMemo(
    () => weddingLink(WEB_SITE_ORIGIN, slug || fallbackSlug),
    [slug, fallbackSlug],
  );
  const content = useMemo(() => cardContent(withSamples(details), tradition, link), [details, tradition, link]);
  const block = downloadBlock(details, link);

  const exportDigital = () => {
    setHasFailed(false);
    setIsExporting(true);
    const exportDetails = block === null ? details : withSamples(details);
    saveDigitalCard(cardContent(exportDetails, tradition, link), designId, digitalCaptureRef)
      .catch((error: Error) => {
        console.warn(`Card download failed (${designId}): ${error.message}`);
        setHasFailed(true);
      })
      .finally(() => setIsExporting(false));
  };

  const exportPdf = () => {
    setHasFailed(false);
    setIsExporting(true);
    const exportDetails = block === null ? details : withSamples(details);
    savePrintCards(cardContent(exportDetails, tradition, link), designId)
      .catch((error: Error) => {
        console.warn(`Card PDF export failed (${designId}): ${error.message}`);
        setHasFailed(true);
      })
      .finally(() => setIsExporting(false));
  };

  const notice = (text: string) => <AppText size={13} lineHeight={18} color={tokens.colors.brand}>{text}</AppText>;

  return (
    <Screen top={<TopBar title={t('editor')} backLabel={t('back')} onBack={onBack} />}>
      <View style={styles.stack}>
        {SIDES.map(([side, label]) => (
          <View key={side} style={[styles.card, side === 'digital' && styles.digital]}>
            <AppText size={13} weight="600" color={tokens.colors.muted}>{t(label)}</AppText>
            {side === 'digital' ? (
              <View ref={digitalCaptureRef} collapsable={false}>
                <CardPreview side={side} designId={designId} content={content} label={t(label)} failedText={t('previewFailed')} retryText={t('retry')} tooLongText={t('tooLong')} />
              </View>
            ) : (
              <CardPreview side={side} designId={designId} content={content} label={t(label)} failedText={t('previewFailed')} retryText={t('retry')} tooLongText={t('tooLong')} />
            )}
          </View>
        ))}
        <AppText size={13} color={tokens.colors.muted}>{t('sample')}</AppText>

        <TraditionChips locale={locale} value={tradition} onChange={onChangeTradition} />
        <CardDetailsForm locale={locale} tradition={tradition} details={details} onChange={setDetails} />

        {!canDownload && notice(t('noAndroid'))}
        {hasFailed && notice(t('saveFailed'))}
        <Button label={t('savePng')} disabled={!canDownload || isExporting} onPress={exportDigital} />
        <Button label={t('savePdf')} variant="outline" disabled={!canDownload || isExporting} onPress={exportPdf} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { gap: 14, marginTop: 12 },
  card: { gap: 6 },
  digital: { width: '80%', alignSelf: 'center' },
});
