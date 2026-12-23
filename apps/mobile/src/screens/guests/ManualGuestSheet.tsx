import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { translate, type AppLocale } from '../../lib/i18n';
import { GUEST_STRINGS } from '../../lib/strings/guests';
import { AppText } from '../../shared/AppText';
import { Button } from '../../shared/Button';
import { Chip } from '../../shared/Chip';
import { Input } from '../../shared/Input';
import { Stepper } from '../../shared/Stepper';
import { TextLink } from '../../shared/TextLink';
import { platesFor, type ManualGuest } from './useRsvps';

const MAX_PEOPLE = 15;
const EMPTY: ManualGuest = { name: '', phone: '', isWalima: true, isHolud: false, adults: 3, kids: 1 };

interface Props {
  locale: AppLocale;
  visible: boolean;
  onClose: () => void;
  onSave: (guest: ManualGuest) => void;
}

export function ManualGuestSheet({ locale, visible, onClose, onSave }: Props) {
  const t = translate(GUEST_STRINGS, locale);
  const [guest, setGuest] = useState<ManualGuest>(EMPTY);
  const update = (changes: Partial<ManualGuest>) => setGuest((current) => ({ ...current, ...changes }));
  const counter = (label: string, value: number, min: number, onChange: (next: number) => void) => (
    <View style={styles.counter}>
      <AppText size={15} weight="600">{label}</AppText>
      <Stepper value={value} unit="" fewerLabel={`${t('fewer')} ${label}`} moreLabel={`${t('more')} ${label}`} min={min} max={MAX_PEOPLE} onChange={onChange} />
    </View>
  );

  const save = () => {
    if (!guest.name.trim()) return;
    onSave(guest);
    setGuest(EMPTY);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.header}>
              <AppText accessibilityRole="header" size={20} weight="700" style={styles.grow}>{t('addGuest')}</AppText>
              <TextLink label={t('close')} onPress={onClose} />
            </View>
            <AppText size={13} color={tokens.colors.muted}>{t('addGuestHelp')}</AppText>
            <Input label={t('guestName')} value={guest.name} onChangeText={(name) => update({ name })} />
            <Input label={t('mobile')} keyboardType="phone-pad" value={guest.phone} onChangeText={(phone) => update({ phone })} />
            <View style={styles.chips}>
              <Chip label="Akd & Walima (18 Dec)" selected={guest.isWalima} onPress={() => update({ isWalima: !guest.isWalima })} />
              <Chip label="Gaye Holud (16 Dec)" selected={guest.isHolud} onPress={() => update({ isHolud: !guest.isHolud })} />
            </View>
            {guest.isWalima && (
              <>
                {counter(t('adultsLabel'), guest.adults, 1, (adults) => update({ adults }))}
                {counter(t('kidsLabel'), guest.kids, 0, (kids) => update({ kids }))}
              </>
            )}
            <Button label={`${t('save')} (${platesFor(guest)} ${t('plates')})`} onPress={save} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: tokens.colors.scrim },
  sheet: { maxHeight: '90%', width: '100%', maxWidth: 430, alignSelf: 'center', backgroundColor: tokens.colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  content: { padding: 20, gap: 14 },
  header: { flexDirection: 'row', alignItems: 'center' },
  grow: { flex: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  counter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
