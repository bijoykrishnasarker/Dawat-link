import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { Ornament } from './Ornament';

interface SearchFieldProps {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
}

export function SearchField({ label, value, onChangeText }: SearchFieldProps) {
  return (
    <View>
      <TextInput
        accessibilityLabel={label}
        placeholder={label}
        placeholderTextColor={tokens.colors.faint}
        value={value}
        onChangeText={onChangeText}
        style={styles.field}
      />
      <Ornament name="search" width={20} height={20} color={tokens.colors.muted} style={styles.icon} />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { height: 48, borderRadius: tokens.radii.control, backgroundColor: tokens.colors.surface, paddingLeft: 44, paddingRight: 16, fontFamily: tokens.fonts.body, fontSize: 16, color: tokens.colors.ink },
  icon: { position: 'absolute', left: 14, top: 13 },
});
