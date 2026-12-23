import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { translate, type AppLocale } from '../../lib/i18n';
import { GUEST_STRINGS } from '../../lib/strings/guests';
import { AppText } from '../../shared/AppText';
import { Pill } from '../../shared/Pill';
import { TextLink } from '../../shared/TextLink';
import type { RsvpItem } from './useRsvps';

const AVATAR_TONES = [
  { background: tokens.colors.brandSoft, color: tokens.colors.brand },
  { background: tokens.colors.infoSoft, color: tokens.colors.info },
  { background: tokens.colors.goldSoft, color: tokens.colors.goldText },
];

export function GuestRow({ guest, index, locale, onToggleWish }: { guest: RsvpItem; index: number; locale: AppLocale; onToggleWish: () => void }) {
  const t = translate(GUEST_STRINGS, locale);
  const tone = AVATAR_TONES[index % AVATAR_TONES.length]!;
  return (
    <View style={styles.row}>
      <View style={[styles.avatar, { backgroundColor: tone.background }]}>
        <AppText size={16} weight="700" color={tone.color}>{guest.guestName.trim().charAt(0).toUpperCase()}</AppText>
      </View>
      <View style={styles.body}>
        <View style={styles.head}>
          <AppText size={15} lineHeight={20} weight="600" style={styles.grow}>{guest.guestName}</AppText>
          <Pill tone={guest.badge === 'Attending' ? 'success' : 'neutral'} label={guest.badge === 'Attending' ? t('coming') : t('addedByHost')} />
        </View>
        <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{guest.meta}</AppText>
        {guest.wish ? (
          <>
            <View style={styles.wish}>
              <AppText size={14} lineHeight={20} color={tokens.colors.muted}>“{guest.wish}”</AppText>
            </View>
            <View style={styles.toggle}>
              <TextLink label={guest.wishPublic ? t('wishPublic') : t('wishHidden')} onPress={onToggleWish} />
            </View>
          </>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: tokens.colors.border },
  avatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1, minWidth: 0 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  grow: { flex: 1 },
  wish: { marginTop: 8, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12, backgroundColor: tokens.colors.surfaceMuted },
  toggle: { alignSelf: 'flex-start' },
});
