import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';
import { Button } from './Button';
import { Ornament } from './Ornament';

interface Props<Key extends string> {
  label: string;
  /** Nothing ticked reads as `allLabel`. */
  values: Key[];
  options: Array<{ key: Key; label: string }>;
  allLabel: string;
  doneLabel: string;
  onChange: (keys: Key[]) => void;
}

function Row({ label, isOn, hasDivider, onPress }: { label: string; isOn: boolean; hasDivider: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="checkbox" aria-checked={isOn} onPress={onPress} style={[styles.row, hasDivider && styles.divider]}>
      <AppText size={15} lineHeight={20} weight={isOn ? '700' : '600'} style={styles.text}>{label}</AppText>
      {isOn && <View style={styles.tick}><Ornament name="check" width={14} height={14} /></View>}
    </Pressable>
  );
}

/** A field that opens a sheet where several choices can be ticked. */
export function Dropdown<Key extends string>({ label, values, options, allLabel, doneLabel, onChange }: Props<Key>) {
  const [isOpen, setIsOpen] = useState(false);
  const chosen = options.filter((option) => values.includes(option.key)).map((option) => option.label).join(', ') || allLabel;
  const toggle = (key: Key) => onChange(values.includes(key) ? values.filter((value) => value !== key) : [...values, key]);
  const close = () => setIsOpen(false);

  return (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel={`${label}: ${chosen}`} aria-expanded={isOpen} onPress={() => setIsOpen(true)} style={styles.field}>
        <AppText size={15} lineHeight={20} weight="600" numberOfLines={1} style={styles.text}>{chosen}</AppText>
        <View style={styles.down}><Ornament name="chevronRight" width={18} height={18} color={tokens.colors.muted} /></View>
      </Pressable>
      <Modal visible={isOpen} transparent animationType="fade" onRequestClose={close}>
        <Pressable accessibilityRole="button" accessibilityLabel={doneLabel} onPress={close} style={styles.shade} />
        <View style={styles.sheet}>
          <ScrollView>
            <Row label={allLabel} isOn={values.length === 0} hasDivider={false} onPress={() => onChange([])} />
            {options.map((option) => <Row key={option.key} label={option.label} isOn={values.includes(option.key)} hasDivider onPress={() => toggle(option.key)} />)}
          </ScrollView>
          <View style={styles.footer}><Button label={doneLabel} onPress={close} /></View>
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
  sheet: { marginTop: 'auto', width: '100%', maxWidth: 430, maxHeight: '80%', alignSelf: 'center', paddingTop: 8, borderTopLeftRadius: tokens.radii.sheet, borderTopRightRadius: tokens.radii.sheet, backgroundColor: tokens.colors.surface },
  footer: { paddingHorizontal: 20, paddingVertical: 12, borderTopWidth: 1, borderTopColor: tokens.colors.border },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, paddingHorizontal: 20 },
  tick: { width: 24, height: 24, borderRadius: 12, backgroundColor: tokens.colors.brand, alignItems: 'center', justifyContent: 'center' },
  divider: { borderTopWidth: 1, borderTopColor: tokens.colors.border },
});
