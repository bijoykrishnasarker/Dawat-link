import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';

interface ListRowProps {
  title: string;
  subtitle?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  onPress?: () => void;
  /** Pass true or false to make the row a radio choice. */
  selected?: boolean;
  /** Draw the radio before the text instead of after it. */
  radioFirst?: boolean;
}

export function ListRow({ title, subtitle, leading, trailing, onPress, selected, radioFirst }: ListRowProps) {
  const isChoice = selected !== undefined;
  const radio = isChoice && <View style={[styles.radio, selected && styles.radioOn]} />;
  return (
    <Pressable
      accessibilityRole={isChoice ? 'radio' : onPress ? 'button' : undefined}
      accessibilityState={isChoice ? { checked: selected } : undefined}
      aria-checked={isChoice ? selected : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.row, selected && styles.selected]}
    >
      {radioFirst && radio}
      {leading}
      <View style={styles.text}>
        <AppText size={16} lineHeight={22} weight="700">{title}</AppText>
        {subtitle ? <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{subtitle}</AppText> : null}
      </View>
      {trailing}
      {!radioFirst && radio}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, paddingHorizontal: 16, borderRadius: tokens.radii.card, borderWidth: 1, borderColor: tokens.colors.border, backgroundColor: tokens.colors.surface },
  selected: { borderWidth: 1.5, borderColor: tokens.colors.brand, backgroundColor: tokens.colors.surfaceTint },
  text: { flex: 1, minWidth: 0, gap: 2 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: tokens.colors.radioBorder },
  radioOn: { borderWidth: 6, borderColor: tokens.colors.brand },
});
