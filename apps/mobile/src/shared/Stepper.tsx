import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';
import { Ornament } from './Ornament';

interface StepperProps {
  value: number;
  unit: string;
  fewerLabel: string;
  moreLabel: string;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export function Stepper({ value, unit, fewerLabel, moreLabel, min, max, onChange }: StepperProps) {
  return (
    <View style={styles.row}>
      <Pressable accessibilityRole="button" accessibilityLabel={fewerLabel} hitSlop={6} onPress={() => onChange(Math.max(min, value - 1))} style={styles.button}>
        <Ornament name="minus" width={16} height={16} color={tokens.colors.ink} />
      </Pressable>
      <View style={styles.value}>
        <AppText size={17} lineHeight={19} weight="700">{String(value)}</AppText>
        <AppText size={11} lineHeight={13} color={tokens.colors.faint}>{unit}</AppText>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={moreLabel} hitSlop={6} onPress={() => onChange(Math.min(max, value + 1))} style={styles.button}>
        <Ornament name="more" width={16} height={16} color={tokens.colors.ink} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  button: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: tokens.colors.border, alignItems: 'center', justifyContent: 'center' },
  value: { minWidth: 44, alignItems: 'center' },
});
