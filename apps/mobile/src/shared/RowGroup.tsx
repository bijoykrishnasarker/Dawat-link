import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';

/** A bordered list whose rows are divided by inset hairlines. */
export function RowGroup({ children }: { children: React.ReactNode }) {
  const rows = React.Children.toArray(children);
  return (
    <View style={styles.group}>
      {rows.map((row, index) => (
        <View key={index}>
          {index > 0 && <View style={styles.divider} />}
          {row}
        </View>
      ))}
    </View>
  );
}

interface RowProps {
  title: string;
  subtitle?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  extra?: React.ReactNode;
  onPress?: () => void;
  titleColor?: string;
}

export function GroupRow({ title, subtitle, leading, trailing, extra, onPress, titleColor }: RowProps) {
  return (
    <Pressable accessibilityRole={onPress ? 'button' : undefined} disabled={!onPress} onPress={onPress} style={styles.row}>
      {leading}
      <View style={styles.text}>
        <AppText size={15} lineHeight={20} weight="600" color={titleColor}>{title}</AppText>
        {subtitle ? <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{subtitle}</AppText> : null}
        {extra}
      </View>
      {trailing}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  group: { borderWidth: 1, borderColor: tokens.colors.border, borderRadius: tokens.radii.card, overflow: 'hidden' },
  divider: { height: 1, marginLeft: 16, backgroundColor: tokens.colors.border },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 64, paddingHorizontal: 16, paddingVertical: 10 },
  text: { flex: 1, minWidth: 0, gap: 2 },
});
