import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { translate, type AppLocale } from '../lib/i18n';
import { PRINT_STRINGS } from '../lib/strings/print';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { CardArt } from '../shared/CardArt';
import { Chip } from '../shared/Chip';
import { HeaderStrip } from '../shared/MaroonHeader';
import { Ornament } from '../shared/Ornament';
import { Pill } from '../shared/Pill';
import { GroupRow, RowGroup } from '../shared/RowGroup';
import { Screen } from '../shared/Screen';
import { Toggle } from '../shared/Toggle';
import { TopBar } from '../shared/TopBar';
import { CardBack, type BackEvent } from './print/CardBack';

const SIZES = ['5 × 7 in', 'A5', '6 × 6 in'];
const CARD_WIDTH = 128;

interface Props {
  locale?: AppLocale;
  names: string[];
  date: string;
  shortLink: string;
  events: BackEvent[];
  onSendToPress: () => void;
  onDownload: () => void;
  onBack: () => void;
}

/** Preview only: print export is not built yet (spec 012, criterion 5). */
export function PrintScreen({ locale = 'en', names, date, shortLink, events, onSendToPress, onDownload, onBack }: Props) {
  const t = translate(PRINT_STRINGS, locale);
  const [size, setSize] = useState(SIZES[0]!);
  const [hasQr, setHasQr] = useState(true);
  const [hasFoil, setHasFoil] = useState(false);
  const side = (caption: string, card: React.ReactNode) => (
    <View style={styles.side}>
      <View style={styles.shadow}>{card}</View>
      <AppText size={13} weight="600" color={tokens.colors.muted}>{caption}</AppText>
    </View>
  );

  return (
    <Screen
      backdrop={<HeaderStrip />}
      top={<TopBar title={t('title')} backLabel={t('back')} onBack={onBack} />}
      footer={
        <View style={styles.footer}>
          <Button variant="secondary" label={t('press')} onPress={onSendToPress} style={[styles.grow, styles.tight]} />
          <Button label={t('download')} icon={<Ornament name="press" width={18} height={18} color={tokens.colors.surface} />} onPress={onDownload} style={[styles.grow, styles.tight]} />
        </View>
      }
    >
      <View style={styles.stage}>
        {side(t('front'), <CardArt design="jamdani" width={CARD_WIDTH} height={179} radius={6} title="শুভ বিবাহ" names={names} date={date} label={t('frontLabel')} />)}
        {hasQr && side(t('back_side'), <CardBack width={CARD_WIDTH} shortLink={shortLink} events={events} label={t('backLabel')} />)}
      </View>

      <AppText accessibilityRole="header" size={16} lineHeight={22} weight="700" style={styles.heading}>{t('size')}</AppText>
      <View style={styles.sizes}>
        {SIZES.map((item) => <Chip key={item} label={item} selected={size === item} onPress={() => setSize(item)} />)}
      </View>

      <View style={styles.options}>
        <RowGroup>
          <GroupRow title={t('qr')} subtitle={t('qrHelp')} trailing={<Toggle label={t('qr')} value={hasQr} onChange={setHasQr} />} />
          <GroupRow
            title={t('foil')}
            extra={<View style={styles.pill}><Pill tone="brand" label={t('plusPlan')} icon={<Ornament name="lock" width={13} height={13} color={tokens.colors.brand} />} /></View>}
            trailing={<Toggle label={t('foil')} value={hasFoil} onChange={setHasFoil} />}
          />
        </RowGroup>
      </View>

      <View style={styles.note}>
        <Ornament name="info" width={16} height={16} color={tokens.colors.muted} />
        <AppText size={13} lineHeight={18} color={tokens.colors.muted} style={styles.grow}>{t('note')}</AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  footer: { flexDirection: 'row', gap: 10 },
  grow: { flex: 1 },
  tight: { paddingHorizontal: 8 },
  stage: { marginTop: 16, paddingTop: 18, paddingBottom: 14, borderRadius: 20, backgroundColor: tokens.colors.surfaceMuted, flexDirection: 'row', justifyContent: 'center', gap: 18 },
  side: { alignItems: 'center', gap: 8 },
  shadow: { borderRadius: 6, ...tokens.shadows.invitation },
  heading: { marginTop: 20 },
  sizes: { marginTop: 10, flexDirection: 'row', gap: 8 },
  options: { marginTop: 16 },
  pill: { alignItems: 'flex-start', marginTop: 2 },
  note: { marginTop: 12, flexDirection: 'row', gap: 8 },
});
