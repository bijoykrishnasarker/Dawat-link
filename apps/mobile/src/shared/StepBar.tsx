import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';

interface StepBarProps {
  current: number;
  total: number;
  caption: string;
  color?: string;
}

export function StepBar({ current, total, caption, color = tokens.colors.brand }: StepBarProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {Array.from({ length: total }, (_, index) => (
          <View key={index} style={[styles.bar, { backgroundColor: index < current ? color : tokens.colors.border }]} />
        ))}
      </View>
      <AppText size={13} lineHeight={18} color={tokens.colors.faint} style={styles.caption}>{caption}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingTop: 12, paddingHorizontal: 20 },
  row: { flexDirection: 'row', gap: 6 },
  bar: { flex: 1, height: 4, borderRadius: 2 },
  caption: { marginTop: 8 },
});
