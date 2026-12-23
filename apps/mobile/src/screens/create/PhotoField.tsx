import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { pickPhoto } from '../../lib/pickPhoto';
import { AppText } from '../../shared/AppText';
import { Button } from '../../shared/Button';
import { TextLink } from '../../shared/TextLink';

interface PhotoFieldProps {
  label: string;
  uploadLabel: string;
  changeLabel: string;
  removeLabel: string;
  value: string | null;
  onChange: (value: string | null) => void;
}

export function PhotoField({ label, uploadLabel, changeLabel, removeLabel, value, onChange }: PhotoFieldProps) {
  return (
    <View style={styles.wrap}>
      <AppText size={13} lineHeight={18} weight="600" color={tokens.colors.muted}>{label}</AppText>
      {value ? (
        <View style={styles.row}>
          <Image source={{ uri: value }} style={styles.thumb} />
          <TextLink label={changeLabel} onPress={() => pickPhoto(onChange)} />
          <TextLink label={removeLabel} onPress={() => onChange(null)} />
        </View>
      ) : (
        <Button variant="secondary" label={uploadLabel} onPress={() => pickPhoto(onChange)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, gap: 6, minWidth: 0 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  thumb: { width: 44, height: 44, borderRadius: 10 },
});
