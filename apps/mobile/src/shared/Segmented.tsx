import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';

interface SegmentedProps<Key extends string> {
  label: string;
  options: Array<{ key: Key; label: string }>;
  value: Key;
  onChange: (key: Key) => void;
}

export function Segmented<Key extends string>({ label, options, value, onChange }: SegmentedProps<Key>) {
  return (
    <View style={styles.track} accessibilityLabel={label}>
      {options.map((option) => {
        const isOn = option.key === value;
        return (
          <Pressable key={option.key} accessibilityRole="button" accessibilityState={{ selected: isOn }} aria-pressed={isOn} onPress={() => onChange(option.key)} style={[styles.option, isOn && styles.on]}>
            <AppText size={14} weight="600" color={isOn ? tokens.colors.ink : tokens.colors.muted}>{option.label}</AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', padding: 3, borderRadius: 12, backgroundColor: tokens.colors.surfaceMuted },
  option: { minHeight: 32, justifyContent: 'center', paddingHorizontal: 12, borderRadius: 9 },
  on: { backgroundColor: tokens.colors.surface, ...tokens.shadows.segment },
});
