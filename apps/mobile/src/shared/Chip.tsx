import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';
import { Ornament } from './Ornament';

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  /** filter: dark when on. event: maroon when on, with a tick or plus. */
  kind?: 'filter' | 'event';
}

export function Chip({ label, selected, onPress, kind = 'filter' }: ChipProps) {
  const isEvent = kind === 'event';
  const fill = isEvent ? tokens.colors.selected : tokens.colors.ink;
  const idleText = isEvent ? tokens.colors.ink : tokens.colors.muted;
  const textColor = selected ? tokens.colors.surface : idleText;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      aria-pressed={selected}
      onPress={onPress}
      style={[styles.base, isEvent ? styles.event : styles.filter, selected && { backgroundColor: fill, borderColor: fill }]}
    >
      {isEvent && <Ornament name={selected ? 'check' : 'plus'} width={16} height={16} color={textColor} />}
      <AppText size={isEvent ? 15 : 14} weight="600" color={textColor} numberOfLines={1}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderColor: tokens.colors.controlBorder, backgroundColor: tokens.colors.surface },
  filter: { minHeight: 38, paddingHorizontal: 16, borderRadius: 19 },
  event: { minHeight: 40, paddingLeft: 11, paddingRight: 14, borderRadius: 20 },
});
