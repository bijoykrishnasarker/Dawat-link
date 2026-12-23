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
}

export function TopBar({ title, backLabel, onBack, right, onDark = false }: TopBarProps) {
  const ink = onDark ? tokens.colors.headerInk : tokens.colors.ink;
  const inset = useSafeAreaInsets().top;
  return (
    <View style={{ paddingTop: Math.max(inset + 8, TOP_PADDING) }}>
      <View style={styles.row}>
        {onBack ? (
          <Pressable accessibilityRole="button" accessibilityLabel={backLabel} onPress={onBack} style={[styles.back, onDark && styles.backOnDark]}>
            <Ornament name="back" width={22} height={22} color={ink} />
          </Pressable>
        ) : (
          <View style={styles.side} />
        )}
        <AppText size={17} weight="600" color={ink}>{title}</AppText>
        <View style={[styles.side, styles.right]}>{right}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 44, paddingHorizontal: 16 },
  back: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: tokens.colors.border, alignItems: 'center', justifyContent: 'center' },
  backOnDark: { borderColor: tokens.colors.lineOnHeader },
  side: { minWidth: 44, height: 44 },
  right: { alignItems: 'flex-end', justifyContent: 'center' },
});
