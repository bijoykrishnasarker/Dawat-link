import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';

const MARKS = {
  googleOnDark: { letter: 'G', background: tokens.colors.surface, text: tokens.colors.ink },
  google: { letter: 'G', background: tokens.colors.surfaceMuted, text: tokens.colors.ink },
  facebook: { letter: 'f', background: tokens.colors.facebook, text: tokens.colors.surface },
} as const;

export function ProviderMark({ provider }: { provider: keyof typeof MARKS }) {
  const mark = MARKS[provider];
  return (
    <View aria-hidden style={[styles.circle, { backgroundColor: mark.background }]}>
      <AppText size={14} lineHeight={18} weight="700" color={mark.text}>{mark.letter}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
});
