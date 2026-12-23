import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';
import { Ornament } from './Ornament';

interface Props<Key extends string> {
  label: string;
  value: Key;
  options: Array<{ key: Key; label: string }>;
  onChange: (key: Key) => void;
}

/** A field that opens its choices in a sheet. */
export function Dropdown<Key extends string>({ label, value, options, onChange }: Props<Key>) {
  const [isOpen, setIsOpen] = useState(false);
  const chosen = options.find((option) => option.key === value)?.label ?? '';
  const choose = (key: Key) => {
    onChange(key);
    setIsOpen(false);
  };

  return (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel={`${label}: ${chosen}`} aria-expanded={isOpen} onPress={() => setIsOpen(true)} style={styles.field}>
        <AppText size={15} lineHeight={20} weight="600" style={styles.text}>{chosen}</AppText>
        <View style={styles.down}><Ornament name="chevronRight" width={18} height={18} color={tokens.colors.muted} /></View>
      </Pressable>
      <Modal visible={isOpen} transparent animationType="fade" onRequestClose={() => setIsOpen(false)}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={() => setIsOpen(false)} style={styles.shade} />
        <View style={styles.sheet}>
          <ScrollView>
            {options.map((option, index) => (
              <Pressable key={option.key} accessibilityRole="radio" aria-checked={option.key === value} onPress={() => choose(option.key)} style={[styles.row, index > 0 && styles.divider]}>
                <AppText size={15} lineHeight={20} weight={option.key === value ? '700' : '600'} style={styles.text}>{option.label}</AppText>
                {option.key === value && <View style={styles.tick}><Ornament name="check" width={14} height={14} /></View>}
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  field: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48, paddingHorizontal: 16, borderWidth: 1, borderColor: tokens.colors.controlBorder, borderRadius: tokens.radii.control, backgroundColor: tokens.colors.surface },
  down: { transform: [{ rotate: '90deg' }] },
  text: { flex: 1 },
  shade: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: tokens.colors.ink, opacity: 0.45 },
  sheet: { marginTop: 'auto', width: '100%', maxWidth: 430, maxHeight: '75%', alignSelf: 'center', paddingVertical: 8, borderTopLeftRadius: tokens.radii.sheet, borderTopRightRadius: tokens.radii.sheet, backgroundColor: tokens.colors.surface },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, paddingHorizontal: 20 },
  tick: { width: 24, height: 24, borderRadius: 12, backgroundColor: tokens.colors.brand, alignItems: 'center', justifyContent: 'center' },
  divider: { borderTopWidth: 1, borderTopColor: tokens.colors.border },
});
