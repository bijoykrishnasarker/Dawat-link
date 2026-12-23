import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../shared/AppText';
import { Pill, type PillTone } from '../shared/Pill';

interface CardTileProps {
  width: number;
  title: string;
  tierLabel: string;
  tierTone: PillTone;
  tierIcon?: React.ReactNode;
  onPress: () => void;
  children: React.ReactNode;
}

export function CardTile({ width, title, tierLabel, tierTone, tierIcon, onPress, children }: CardTileProps) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} onPress={onPress} style={[styles.tile, { width }]}>
      {children}
      <View style={styles.row}>
        <AppText size={15} lineHeight={20} weight="600" numberOfLines={2} style={styles.title}>{title}</AppText>
        <Pill label={tierLabel} tone={tierTone} icon={tierIcon} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: { gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  title: { flexShrink: 1 },
});
