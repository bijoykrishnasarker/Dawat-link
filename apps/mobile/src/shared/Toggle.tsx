import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';

interface ToggleProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}

/** The canvas switch, drawn here so web and Android look the same. */
export function Toggle({ label, value, onChange }: ToggleProps) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      aria-checked={value}
      onPress={() => onChange(!value)}
      hitSlop={8}
      style={[styles.track, value ? styles.on : styles.off]}
    >
      <View style={styles.knob} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: { width: 50, height: 30, borderRadius: 15, padding: 3, flexDirection: 'row' },
  on: { backgroundColor: tokens.colors.brand, justifyContent: 'flex-end' },
  off: { backgroundColor: tokens.colors.switchOff, justifyContent: 'flex-start' },
  knob: { width: 24, height: 24, borderRadius: 12, backgroundColor: tokens.colors.surface, ...tokens.shadows.invitation },
});
