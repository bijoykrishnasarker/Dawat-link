import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';

const TONES = {
  neutral: { background: tokens.colors.surfaceMuted, text: tokens.colors.muted },
  brand: { background: tokens.colors.brandSoft, text: tokens.colors.brand },
  success: { background: tokens.colors.successSoft, text: tokens.colors.success },
  gold: { background: tokens.colors.goldSoft, text: tokens.colors.goldText },
  info: { background: tokens.colors.infoSoft, text: tokens.colors.info },
} as const;

export type PillTone = keyof typeof TONES;

export function Pill({ label, tone = 'neutral', icon }: { label: string; tone?: PillTone; icon?: React.ReactNode }) {
  return (
    <View style={[styles.base, { backgroundColor: TONES[tone].background }]}>
      {icon}
      <AppText size={12} weight="600" color={TONES[tone].text} numberOfLines={1}>{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 24, paddingHorizontal: 9, borderRadius: 12 },
});
