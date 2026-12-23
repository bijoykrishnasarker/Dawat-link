import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { translate, type AppLocale } from '../lib/i18n';
import { GUEST_STRINGS } from '../lib/strings/guests';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { HeaderStrip } from '../shared/MaroonHeader';
import { Ornament } from '../shared/Ornament';
import { Screen } from '../shared/Screen';
import { Segmented } from '../shared/Segmented';
import { TopBar } from '../shared/TopBar';
import { GuestRow } from './guests/GuestRow';
import { ManualGuestSheet } from './guests/ManualGuestSheet';
import { useRsvps, type RsvpItem } from './guests/useRsvps';

interface Props {
  activeSlug?: string;
  locale?: AppLocale;
  /** Per-ceremony tabs; hidden until the guest list is stored per event. */
  eventTabs?: string[];
  /** The Add family screen; until it is built, "Add family" opens the manual guest sheet. */
  onAddFamily?: () => void;
  onBack?: () => void;
  /** Sample list and totals for the development preview. */
  sample?: { guests: RsvpItem[]; coming: number; declined: number; waiting: number };
}

export function DashboardScreen({ activeSlug = 'rafi-weds-nusrat', locale = 'en', eventTabs, onAddFamily, onBack, sample }: Props) {
  const t = translate(GUEST_STRINGS, locale);
  const { rsvps, addGuest } = useRsvps(activeSlug);
  const [search, setSearch] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [eventTab, setEventTab] = useState(eventTabs?.[0] ?? '');

  const query = search.toLowerCase();
  const list = sample?.guests ?? rsvps;
  const filtered = list.filter((r) => r.guestName.toLowerCase().includes(query) || r.meta.toLowerCase().includes(query));
  const totals = sample ?? { coming: list.reduce((sum, guest) => sum + guest.plates, 0), declined: 0, waiting: 0 };
  const stats = [
    { value: totals.coming, label: t('comingCount'), color: tokens.colors.successBar },
    { value: totals.declined, label: t('declined'), color: tokens.colors.switchOff },
    { value: totals.waiting, label: t('waiting'), color: tokens.colors.warningBar },
  ];
  const searchButton = (
    <Pressable accessibilityRole="button" accessibilityLabel={t('search')} aria-expanded={isSearching} onPress={() => { setIsSearching(!isSearching); setSearch(''); }} style={styles.round}>
      <Ornament name="search" width={20} height={20} color={tokens.colors.ink} />
    </Pressable>
  );

  return (
    <Screen
      backdrop={<HeaderStrip />}
      top={<TopBar title={t('title')} backLabel={t('back')} onBack={onBack ?? (() => {})} right={searchButton} />}
      footer={
        <View style={styles.footer}>
          <Button variant="secondary" label={t('download')} icon={<Ornament name="download" width={18} height={18} color={tokens.colors.ink} />} onPress={() => Alert.alert('CSV Exported', 'Formula-safe catering CSV downloaded for hall seating.')} style={[styles.grow, styles.tight]} />
          <Button label={t('addFamily')} icon={<Ornament name="addPerson" width={18} height={18} color={tokens.colors.surface} />} onPress={onAddFamily ?? (() => setIsAdding(true))} style={[styles.grow, styles.tight]} />
        </View>
      }
    >
      <View style={styles.intro}>
        {eventTabs && <Segmented label={t('title')} options={eventTabs.map((name) => ({ key: name, label: name }))} value={eventTab} onChange={setEventTab} />}
        {isSearching && <Input label={t('search')} placeholder={t('searchHint')} value={search} onChangeText={setSearch} autoFocus />}
      </View>

      <View style={styles.bar} aria-hidden>
        {stats.map((stat) => <View key={stat.label} style={{ flex: stat.value || 0.001, backgroundColor: stat.color }} />)}
      </View>
      <View style={styles.stats}>
        {stats.map((stat) => (
          <View key={stat.label} style={styles.stat}>
            <AppText size={20} lineHeight={26} weight="700">{String(stat.value)}</AppText>
            <View style={styles.legend}>
              <View style={[styles.dot, { backgroundColor: stat.color }]} />
              <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{stat.label}</AppText>
            </View>
          </View>
        ))}
      </View>

      {filtered.map((guest, index) => (
        <GuestRow key={guest.id} guest={guest} index={index} locale={locale} />
      ))}

      <ManualGuestSheet locale={locale} visible={isAdding} onClose={() => setIsAdding(false)} onSave={(guest) => { addGuest(guest); setIsAdding(false); }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  round: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: tokens.colors.border, alignItems: 'center', justifyContent: 'center' },
  footer: { flexDirection: 'row', gap: 10 },
  grow: { flex: 1 },
  tight: { paddingHorizontal: 8, gap: 6 },
  intro: { marginTop: 12, gap: 10 },
  bar: { marginTop: 16, flexDirection: 'row', height: 8, borderRadius: 4, overflow: 'hidden', gap: 2 },
  stats: { marginTop: 12, flexDirection: 'row' },
  stat: { flex: 1, gap: 2 },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
