import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { translate, type AppLocale } from '../lib/i18n';
import { GUEST_STRINGS } from '../lib/strings/guests';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { HeaderStrip } from '../shared/MaroonHeader';
import { Ornament } from '../shared/Ornament';
import { RowGroup } from '../shared/RowGroup';
import { Screen } from '../shared/Screen';
import { Stepper } from '../shared/Stepper';
import { TextLink } from '../shared/TextLink';
import { TopBar } from '../shared/TopBar';

export interface FamilyInvite {
  name: string;
  date: string;
  isInvited: boolean;
  seats: number;
}

interface Props {
  locale?: AppLocale;
  initialName: string;
  initialPhone: string;
  initialInvites: FamilyInvite[];
  onContacts: () => void;
  onSave: (payload?: { name: string; phone: string; invites: FamilyInvite[] }) => void;
  onBack: () => void;
}

const MAX_SEATS = 20;

/** Preview only: nothing stores families yet (spec 012, criterion 5). */
export function AddFamilyScreen({ locale = 'en', initialName, initialPhone, initialInvites, onContacts, onSave, onBack }: Props) {
  const t = translate(GUEST_STRINGS, locale);
  const [name, setName] = useState(initialName);
  const [phone, setPhone] = useState(initialPhone);
  const [invites, setInvites] = useState(initialInvites);
  const change = (index: number, changes: Partial<FamilyInvite>) =>
    setInvites((current) => current.map((invite, i) => (i === index ? { ...invite, ...changes } : invite)));

  return (
    <Screen
      backdrop={<HeaderStrip />}
      top={<TopBar title={t('addFamily')} backLabel={t('back')} onBack={onBack} right={<TextLink size={15} label={t('contacts')} onPress={onContacts} />} />}
      footer={<Button label={t('saveFamily')} onPress={() => onSave({ name, phone, invites })} />}
    >
      <View style={styles.fields}>
        <Input label={t('familyName')} icon="person" value={name} onChangeText={setName} />
        <Input label={t('phone')} icon="phone" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
      </View>
      <AppText size={13} lineHeight={18} color={tokens.colors.muted} style={styles.help}>{t('phoneHelp')}</AppText>

      <AppText accessibilityRole="header" size={16} lineHeight={22} weight="700" style={styles.heading}>{t('invitedTo')}</AppText>
      <RowGroup>
        {invites.map((invite, index) => (
          <View key={invite.name} style={styles.row}>
            <Pressable accessibilityRole="checkbox" aria-checked={invite.isInvited} onPress={() => change(index, { isInvited: !invite.isInvited })} style={styles.check}>
              <View style={[styles.box, invite.isInvited && styles.boxOn]}>
                {invite.isInvited && <Ornament name="checkbox" width={14} height={14} color={tokens.colors.surface} />}
              </View>
              <View style={styles.text}>
                <AppText size={15} lineHeight={20} weight="600">{invite.name}</AppText>
                <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{invite.date}</AppText>
              </View>
            </Pressable>
            <Stepper value={invite.seats} unit={t('seats')} fewerLabel={`${t('fewer')}: ${invite.name}`} moreLabel={`${t('more')}: ${invite.name}`} min={1} max={MAX_SEATS} onChange={(seats) => change(index, { seats })} />
          </View>
        ))}
      </RowGroup>
      <AppText size={13} lineHeight={18} color={tokens.colors.faint} style={styles.help}>{t('seatsHelp')}</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  fields: { marginTop: 18, gap: 14 },
  help: { marginTop: 8 },
  heading: { marginTop: 22, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 68, paddingLeft: 16, paddingRight: 14 },
  check: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 68 },
  box: { width: 24, height: 24, borderRadius: 7, borderWidth: 2, borderColor: tokens.colors.radioBorder, alignItems: 'center', justifyContent: 'center' },
  boxOn: { backgroundColor: tokens.colors.brand, borderColor: tokens.colors.brand },
  text: { flex: 1, gap: 2 },
});
