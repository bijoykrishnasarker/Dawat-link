import React from 'react';
import { StyleSheet, View } from 'react-native';
import { TRADITIONS, WORDING, type Tradition } from '../../cards/wording';
import type { AppLocale } from '../../lib/i18n';
import { Chip } from '../../shared/Chip';

interface Props {
  locale: AppLocale;
  value: Tradition;
  onChange: (tradition: Tradition) => void;
}

export function TraditionChips({ locale, value, onChange }: Props) {
  return (
    <View style={styles.row}>
      {TRADITIONS.map((id) => <Chip key={id} label={WORDING[id].label[locale]} selected={value === id} onPress={() => onChange(id)} />)}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 } });
