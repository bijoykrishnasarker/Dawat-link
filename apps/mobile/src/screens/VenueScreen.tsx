import React, { useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { GOOGLE_MAPS_URL_REGEX } from '@dawatlink/contracts';
import { tokens } from '@dawatlink/design-tokens';
import { translate } from '../lib/i18n';
import { CREATE_STRINGS } from '../lib/strings/createEvent';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Ornament } from '../shared/Ornament';
import { Pill } from '../shared/Pill';
import { TextLink } from '../shared/TextLink';
import { CeremonyList } from './create/CeremonyList';
import { StepLayout } from './create/StepLayout';
import type { StepProps } from './create/types';

interface Props extends StepProps {
  /** Plan-gated map switch; hidden until plan limits are built. */
  mapButton?: { isOn: boolean; onChange: (isOn: boolean) => void };
  onNext: () => void;
}

export function VenueScreen(props: Props) {
  const { draft, update, locale, mapButton } = props;
  const t = translate(CREATE_STRINGS, locale);
  const [isPlaying, setIsPlaying] = useState(false);
  const isMapInvalid = Boolean(draft.mapsUrl.trim()) && !GOOGLE_MAPS_URL_REGEX.test(draft.mapsUrl.trim());

  return (
    <StepLayout
      title={t('venueTitle')}
      backLabel={t('back')}
      onBack={props.onBack}
      step={2}
      stepCaption={t('venueStep')}
      heading={t('venueHeading')}
      footer={<Button label={t('toPreview')} onPress={props.onNext} />}
    >
      <CeremonyList draft={draft} update={update} locale={locale} />

      <View style={styles.fields}>
        <Input label={t('venue')} value={draft.venueStr} onChangeText={(venueStr) => update({ venueStr })} />
        <Input label={t('area')} value={draft.landmarkStr} onChangeText={(landmarkStr) => update({ landmarkStr })} />
        <Input label={t('maps')} autoCapitalize="none" value={draft.mapsUrl} onChangeText={(mapsUrl) => update({ mapsUrl })} />
        {isMapInvalid && <AppText size={13} color={tokens.colors.danger}>{t('mapsInvalid')}</AppText>}
      </View>

      {mapButton && (
        <View style={styles.box}>
          <View style={styles.boxText}>
            <AppText size={15} lineHeight={20} weight="600">{t('mapButton')}</AppText>
            <Pill tone="brand" label={t('basicPlan')} icon={<Ornament name="lock" width={13} height={13} color={tokens.colors.brand} />} />
          </View>
          <Switch accessibilityLabel={t('mapButton')} value={mapButton.isOn} onValueChange={mapButton.onChange} trackColor={{ true: tokens.colors.brand, false: tokens.colors.radioBorder }} thumbColor={tokens.colors.surface} />
        </View>
      )}

      <View style={styles.box}>
        <View style={styles.boxText}>
          <AppText size={15} lineHeight={20} weight="600">{t('music')}</AppText>
          <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{t('musicHelp')}</AppText>
        </View>
        <TextLink label={isPlaying ? t('stop') : t('play')} onPress={() => setIsPlaying(!isPlaying)} />
      </View>
    </StepLayout>
  );
}

const styles = StyleSheet.create({
  fields: { marginTop: 24, gap: 14 },
  box: { marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, paddingLeft: 16, paddingRight: 14, borderWidth: 1, borderColor: tokens.colors.border, borderRadius: tokens.radii.card },
  boxText: { flex: 1, gap: 4 },
});
