import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';
import { Ornament } from './Ornament';
import type { OrnamentName } from './ornaments';

const HEIGHT = 84;

export interface TabItem<Key extends string> {
  key: Key;
  label: string;
  icon: OrnamentName;
}

interface TabBarProps<Key extends string> {
  items: TabItem<Key>[];
  active: Key;
  onChange: (key: Key) => void;
}

export function TabBar<Key extends string>({ items, active, onChange }: TabBarProps<Key>) {
  const bottom = useSafeAreaInsets().bottom;
  return (
    <View style={[styles.bar, { minHeight: HEIGHT, paddingBottom: bottom }]} accessibilityRole="tablist">
      {items.map((item) => {
        const isActive = item.key === active;
        const color = isActive ? tokens.colors.brand : tokens.colors.faint;
        return (
          <Pressable key={item.key} accessibilityRole="tab" accessibilityState={{ selected: isActive }} onPress={() => onChange(item.key)} style={styles.item}>
            {isActive && <Ornament name="tabMark" width={22} height={6} style={styles.mark} />}
            <Ornament name={item.icon} width={24} height={24} color={color} />
            <AppText size={11} lineHeight={14} weight="600" color={color}>{item.label}</AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: tokens.colors.surface, borderTopWidth: 1, borderTopColor: tokens.colors.border },
  item: { flex: 1, alignItems: 'center', gap: 4, paddingTop: 10 },
  mark: { position: 'absolute', top: 0 },
});
