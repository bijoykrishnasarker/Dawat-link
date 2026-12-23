import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tokens } from '@dawatlink/design-tokens';
import { m, translate, type AppLocale } from '../lib/i18n';
import { ACCOUNT_STRINGS } from '../lib/strings/account';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { MaroonHeader } from '../shared/MaroonHeader';
import { Ornament } from '../shared/Ornament';
import type { OrnamentName } from '../shared/ornaments';
import { Pill } from '../shared/Pill';
import { GroupRow, RowGroup } from '../shared/RowGroup';
import { Screen } from '../shared/Screen';

interface Props {
  hostName: string;
  hostEmail: string;
  locale?: AppLocale;
  onChangeLocale: () => void;
  onOpenCredits: () => void;
  onSignOut: () => void;
  /** Not built yet: the product passes none of these (spec 012, criterion 5). */
  account?: { id: string; planName: string; credits: number; onCopyId: () => void; onHelp: () => void; onPrivacy: () => void };
}

const CREDITS = 6;

function confirmDelete() {
  Alert.alert('Delete Account', 'This calls DELETE /api/v1/me to permanently delete your events, RSVPs, and uploaded assets while retaining anonymized tax records.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Confirm Delete', style: 'destructive' },
  ]);
}

const rowIcon = (name: OrnamentName, color: string = tokens.colors.muted) => <Ornament name={name} width={22} height={22} color={color} />;

export function ProfileScreen({ hostName, hostEmail, locale = 'en', onChangeLocale, onOpenCredits, onSignOut, account }: Props) {
  const t = translate(ACCOUNT_STRINGS, locale);
  const top = useSafeAreaInsets().top;
  const chevron = <Ornament name="chevron" width={18} height={18} color={tokens.colors.faint} />;

  return (
    <Screen
      backdrop={<View style={styles.backdrop}><MaroonHeader height={264} jali="profileJali" rosette={{ name: 'accountRosette', size: 330, top: -130, right: -120, opacity: 0.34 }} hasArch /></View>}
    >
      <AppText accessibilityRole="header" size={28} lineHeight={32} weight="700" color={tokens.colors.headerInk} style={{ paddingTop: Math.max(top + 14, 62) }}>{m('profile.heading', locale)}</AppText>
      <View style={styles.identity}>
        <View style={styles.avatar}>
          <AppText size={24} weight="700" color={tokens.colors.header}>{(hostName.trim().charAt(0) || 'U').toUpperCase()}</AppText>
        </View>
        <View style={styles.grow}>
          <AppText size={18} lineHeight={24} weight="700" color={tokens.colors.headerInk}>{hostName}</AppText>
          <AppText size={14} lineHeight={20} color={tokens.colors.headerAccent}>{hostEmail}</AppText>
          <View style={styles.pills}>
            {account && <Pill tone="brand" label={account.planName} />}
            <Pill tone="gold" label={`${account?.credits ?? CREDITS} ${t('aiCredits')}`} icon={<Ornament name="credit" width={13} height={13} color={tokens.colors.goldText} />} />
          </View>
        </View>
      </View>

      <View style={styles.below}>
        {account && (
          <View style={styles.accountId}>
            <View style={styles.grow}>
              <AppText size={12} lineHeight={16} color={tokens.colors.muted}>{t('accountId')}</AppText>
              <AppText size={15} lineHeight={20} weight="600">{account.id}</AppText>
            </View>
            <Button variant="outline" label={t('copy')} icon={<Ornament name="copy" width={16} height={16} color={tokens.colors.ink} />} onPress={account.onCopyId} style={styles.copy} />
          </View>
        )}
        <RowGroup>
          <GroupRow title={t('language')} leading={rowIcon('rowLanguage')} onPress={onChangeLocale} trailing={<View style={styles.value}><AppText size={14} color={tokens.colors.faint}>{locale === 'bn' ? 'বাংলা' : 'English'}</AppText><Ornament name="chevronDown" width={18} height={18} color={tokens.colors.faint} /></View>} />
          <GroupRow title={t('changePlan')} leading={rowIcon('rowPlan')} trailing={chevron} onPress={onOpenCredits} />
          {account && <GroupRow title={t('help')} leading={rowIcon('rowHelp')} trailing={chevron} onPress={account.onHelp} />}
          {account && <GroupRow title={t('privacy')} leading={rowIcon('rowPrivacy')} trailing={chevron} onPress={account.onPrivacy} />}
        </RowGroup>
        <RowGroup>
          <GroupRow title={m('profile.signOut', locale)} leading={rowIcon('rowSignOut')} onPress={onSignOut} />
          <GroupRow title={m('profile.deleteAcc', locale)} titleColor={tokens.colors.danger} leading={rowIcon('rowDelete', tokens.colors.danger)} onPress={confirmDelete} />
        </RowGroup>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, height: 264 },
  identity: { marginTop: 20, flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { borderWidth: 3, borderColor: tokens.colors.lineOnHeader, width: 66, marginLeft: -3, marginRight: -3, height: 66, borderRadius: 33, backgroundColor: tokens.colors.goldAccent, alignItems: 'center', justifyContent: 'center' },
  grow: { flex: 1, minWidth: 0, gap: 2 },
  pills: { marginTop: 6, flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  below: { marginTop: 62, gap: 14 },
  accountId: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, paddingLeft: 16, paddingRight: 8, borderRadius: tokens.radii.button, backgroundColor: tokens.colors.surfaceMuted },
  copy: { minHeight: 40, paddingHorizontal: 14, borderRadius: 12, gap: 6 },
  value: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
