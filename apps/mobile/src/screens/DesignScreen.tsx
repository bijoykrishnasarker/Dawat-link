import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { translate } from '../lib/i18n';
import { CREATE_STRINGS } from '../lib/strings/createEvent';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Chip } from '../shared/Chip';
import { TextLink } from '../shared/TextLink';
import { Toggle } from '../shared/Toggle';
import { AnimatedThemes } from './create/AnimatedThemes';
import { StepLayout } from './create/StepLayout';
import { TemplatePicker } from './create/TemplatePicker';
import type { StepProps } from './create/types';

const SOURCES = [
  { key: 'template', label: 'templates' },
  { key: 'ai_custom', label: 'aiStudio' },
  { key: 'uploaded_own', label: 'uploadOwn' },
] as const;

interface Props extends StepProps {
  onOpenAiStudio?: () => void;
  onPreviewAnimation: () => void;
}

export function DesignScreen(props: Props) {
  const { draft, update, locale } = props;
  const t = translate(CREATE_STRINGS, locale);
  const cardWidth = (Math.min(useWindowDimensions().width, 430) - 52) / 2;

  return (
    <StepLayout title={t('designTitle')} backLabel={t('back')} locale={locale} onChangeLocale={props.onChangeLocale} onBack={props.onBack} footer={<Button label={t('useDesign')} onPress={props.onBack} />}>
      <View style={styles.sources}>
        {SOURCES.filter((source) => source.key !== 'ai_custom' || props.onOpenAiStudio).map((source) => (
          <Chip key={source.key} label={t(source.label)} selected={draft.designSource === source.key} onPress={() => update({ designSource: source.key, ...(source.key === 'uploaded_own' && { hideCardTextOverlay: true }) })} />
        ))}
      </View>

      {draft.designSource === 'template' && (
        <>
          <TemplatePicker draft={draft} update={update} locale={locale} width={cardWidth} />
          <View style={styles.themesHeader}>
            <AppText size={16} weight="700" style={styles.grow}>{t('animatedThemes')}</AppText>
            <TextLink label={t('previewSelected')} onPress={props.onPreviewAnimation} />
          </View>
          <AnimatedThemes locale={locale} width={cardWidth} selected={draft.animStyle} onSelect={(animStyle) => { update({ animStyle }); props.onPreviewAnimation(); }} />
        </>
      )}

      {draft.designSource === 'ai_custom' && props.onOpenAiStudio && (
        <View style={styles.panel}>
          <AppText color={tokens.colors.muted}>{t('aiHelp')}</AppText>
          <Button variant="secondary" label={t('openAi')} onPress={props.onOpenAiStudio} />
        </View>
      )}

      {draft.designSource === 'uploaded_own' && (
        <View style={styles.panel}>
          <AppText color={tokens.colors.muted}>{t('uploadHelp')}</AppText>
          <View style={styles.switchRow}>
            <AppText style={styles.grow}>{t('hideText')}</AppText>
            <Toggle label={t('hideText')} value={draft.hideCardTextOverlay} onChange={(hideCardTextOverlay) => update({ hideCardTextOverlay })} />
          </View>
        </View>
      )}
    </StepLayout>
  );
}

const styles = StyleSheet.create({
  sources: { marginTop: 14, marginBottom: 16, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  themesHeader: { marginTop: 26, marginBottom: 10, flexDirection: 'row', alignItems: 'center' },
  grow: { flex: 1 },
  panel: { gap: 14 },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
