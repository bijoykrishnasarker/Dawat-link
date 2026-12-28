import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';
import { Ornament } from './Ornament';

const TOP_PADDING = 54;

interface TopBarProps {
  title: string;
  backLabel: string;
  onBack?: () => void;
  right?: React.ReactNode;
  /** Set when the bar sits on the maroon header. */
  onDark?: boolean;
  /** Tighter vertical chrome for dense preview/editor screens. */
  compact?: boolean;
}

export function TopBar({ title, backLabel, onBack, right, onDark = false, compact = false }: TopBarProps) {
  const ink = onDark ? tokens.colors.headerInk : tokens.colors.ink;
  const inset = useSafeAreaInsets().top;
  return (
    <View style={{ paddingTop: compact ? Math.max(inset + 6, 14) : Math.max(inset + 8, TOP_PADDING) }}>
      <View style={[styles.row, compact && styles.rowCompact]}>
        {onBack ? (
          <Pressable accessibilityRole="button" accessibilityLabel={backLabel} onPress={onBack} style={[styles.back, compact && styles.backCompact, onDark && styles.backOnDark]}>
            <Ornament name="back" width={compact ? 18 : 22} height={compact ? 18 : 22} color={ink} />
          </Pressable>
        ) : (
          <View style={[styles.side, compact && styles.sideCompact]} />
        )}
        <AppText size={compact ? 15 : 17} weight="600" color={ink}>{title}</AppText>
        <View style={[styles.side, compact && styles.sideCompact, styles.right]}>{right}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 44, paddingHorizontal: 16 },
  rowCompact: { height: 36, paddingHorizontal: 14 },
  back: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: tokens.colors.border, alignItems: 'center', justifyContent: 'center' },
  backCompact: { width: 34, height: 34, borderRadius: 17 },
  backOnDark: { borderColor: tokens.colors.lineOnHeader },
  side: { minWidth: 44, height: 44 },
  sideCompact: { minWidth: 34, height: 34 },
  right: { alignItems: 'flex-end', justifyContent: 'center' },
});
