import React, { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { m, type AppLocale } from '../lib/i18n';
import { API_BASE_URL } from '../lib/supabase';

interface Props {
  activeSlug?: string;
  activeTitle?: string;
  locale?: AppLocale;
  onBack?: () => void;
  onUnlockAll?: () => void;
}

interface RsvpItem {
  id: string;
  guestName: string;
  meta: string;
  badge: 'Attending' | 'Host Manual';
  wish?: string;
  wishPublic?: boolean;
  plates: number;
}

const INITIAL_RSVPS: RsvpItem[] = [
  {
    id: '1',
    guestName: 'Tanvir Ahmed & Family',
    meta: '+880 1711-223344 · Holud (2A), Walima (2A+1K)',
    badge: 'Attending',
    wish: 'Mubarak! Wishing you both happiness.',
    wishPublic: true,
    plates: 5,
  },
  {
    id: '2',
    guestName: 'Abdul Karim (Chacha)',
    meta: 'No phone recorded · Walima (3A + 0K)',
    badge: 'Host Manual',
    plates: 3,
  },
];

export function DashboardScreen({
  activeSlug = 'rafi-weds-nusrat',
  activeTitle = 'Rafiul & Nusrat',
  locale = 'en',
  onBack,
  onUnlockAll,
}: Props) {
  const [rsvps, setRsvps] = useState<RsvpItem[]>(INITIAL_RSVPS);
  const [search, setSearch] = useState('');
  const [manualModalOpen, setManualModalOpen] = useState(false);

  useEffect(() => {
    const apiBase = API_BASE_URL;
    fetch(`${apiBase}/api/v1/public/demo-events/${activeSlug}/rsvps`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const list = json?.data as Array<{
          id: string;
          guestName: string;
          guestPhone: string | null;
          source: 'guest_web' | 'host_manual';
          wishMessage: string | null;
          isWishHidden: boolean;
          adultsCount: number;
          kidsCount: number;
        }> | undefined;
        if (list && list.length > 0) {
          setRsvps(
            list.map((item) => ({
              id: item.id,
              guestName: item.guestName,
              meta: `${item.guestPhone ?? 'No phone recorded'} · ${item.adultsCount}A + ${item.kidsCount}K`,
              badge: item.source === 'host_manual' ? 'Host Manual' : 'Attending',
              wish: item.wishMessage ?? undefined,
              wishPublic: !item.isWishHidden,
              plates: item.adultsCount + item.kidsCount,
            }))
          );
        }
      })
      .catch(() => null);
  }, [activeSlug]);

  // Screen 9 Modal State (empty by default)
  const [manualName, setManualName] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [walimaAttending, setWalimaAttending] = useState(true);
  const [walimaAdults, setWalimaAdults] = useState(3);
  const [walimaKids, setWalimaKids] = useState(1);
  const [holudAttending, setHoludAttending] = useState(false);

  const modalPlates = (walimaAttending ? walimaAdults + walimaKids : 0) + (holudAttending ? 2 : 0);

  const filtered = rsvps.filter(
    (r) =>
      r.guestName.toLowerCase().includes(search.toLowerCase()) ||
      r.meta.toLowerCase().includes(search.toLowerCase())
  );

  function toggleWishVisibility(id: string) {
    setRsvps((prev) =>
      prev.map((item) => (item.id === id ? { ...item, wishPublic: !item.wishPublic } : item))
    );
  }

  async function handleSaveManualGuest() {
    if (!manualName.trim()) return;
    const phonePart = manualPhone.trim() ? manualPhone.trim() : 'No phone recorded';
    const parts: string[] = [];
    if (walimaAttending) parts.push(`Walima (${walimaAdults}A+${walimaKids}K)`);
    if (holudAttending) parts.push('Holud (2A)');

    try {
      const apiBase = API_BASE_URL;
      await fetch(`${apiBase}/api/v1/public/demo-events/${activeSlug}/rsvps`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestName: manualName.trim(),
          guestPhone: manualPhone.trim() || null,
          adultsCount: walimaAttending ? walimaAdults : 2,
          kidsCount: walimaAttending ? walimaKids : 0,
        }),
      });
    } catch {
      // ignore if offline
    }

    setRsvps((prev) => [
      {
        id: String(Date.now()),
        guestName: manualName.trim(),
        meta: `${phonePart} · ${parts.join(', ') || 'Declined'}`,
        badge: 'Host Manual',
        plates: modalPlates,
      },
      ...prev,
    ]);
    setManualModalOpen(false);
    setManualPhone('');
  }

  return (
    <View style={styles.root}>
      {/* Screen 8 Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.topTitle}>{activeTitle}</Text>
          <Text style={styles.syncSub}>• Live Catering Sync</Text>
        </View>
        <TouchableOpacity
          style={styles.csvBtn}
          onPress={() =>
            Alert.alert('CSV Exported', 'Formula-safe catering CSV downloaded for hall seating.')
          }
        >
          <Text style={styles.csvText}>CSV ↓</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* 3 KPI Cards */}
        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiNumDark}>94</Text>
            <Text style={styles.kpiLabel}>RSVPs</Text>
          </View>
          <View style={[styles.kpiCard, styles.kpiHighlight]}>
            <Text style={styles.kpiNumGreen}>{186 + (rsvps.length - 2) * 4}</Text>
            <Text style={styles.kpiLabel}>Total Plates</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiNumMaroon}>12</Text>
            <Text style={styles.kpiLabel}>Declined</Text>
          </View>
        </View>

        {/* Catering Breakdown by Ceremony */}
        <View style={styles.breakdownCard}>
          <View style={styles.rowBetween}>
            <Text style={styles.breakdownTitle}>Catering Breakdown by Ceremony</Text>
            <Text style={styles.breakdownSub}>Adults + Kids</Text>
          </View>

          <View style={styles.breakdownRow}>
            <Text style={styles.cerLabel}>✿ Gaye Holud</Text>
            <Text style={styles.cerMath}>
              64 Adults + 14 Kids = <Text style={styles.cerTotal}>78</Text>
            </Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.cerLabel}>💍 Akd &amp; Walima</Text>
            <Text style={styles.cerMath}>
              92 Adults + 16 Kids = <Text style={styles.cerTotal}>108</Text>
            </Text>
          </View>
        </View>

        {/* Search + [+ Manual] Button */}
        <View style={styles.searchRow}>
          <TextInput
            placeholder="Search guest name or phone..."
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
          <TouchableOpacity
            style={styles.manualBtn}
            onPress={() => setManualModalOpen(true)}
          >
            <Text style={styles.manualBtnText}>+ Manual</Text>
          </TouchableOpacity>
        </View>

        {/* Guest List Cards */}
        {filtered.map((item) => (
          <View key={item.id} style={styles.guestCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.guestName}>{item.guestName}</Text>
              <View
                style={[
                  styles.statusPill,
                  item.badge === 'Attending' ? styles.pillGreen : styles.pillGray,
                ]}
              >
                <Text
                  style={[
                    styles.statusPillText,
                    { color: item.badge === 'Attending' ? tokens.colors.brand : tokens.colors.muted },
                  ]}
                >
                  {item.badge}
                </Text>
              </View>
            </View>
            <Text style={styles.guestMeta}>{item.meta}</Text>

            {item.wish && (
              <View style={styles.wishBox}>
                <Text style={styles.wishText} numberOfLines={1}>
                  &ldquo;{item.wish}&rdquo;
                </Text>
                <TouchableOpacity onPress={() => toggleWishVisibility(item.id)}>
                  <Text style={styles.wishToggle}>
                    Wish: {item.wishPublic ? 'Public' : 'Hidden'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}

        {/* 75-Head Free Tier Server-Side Redacted Card */}
        <View style={styles.redactedCard}>
          <View style={styles.blurPlaceholderLine1} />
          <View style={styles.blurPlaceholderLine2} />
          <View style={[styles.rowBetween, { marginTop: 12 }]}>
            <Text style={styles.redactedLabel}>🔒 Guest #76+ hidden on Free Tier</Text>
            <TouchableOpacity style={styles.unlockAllBtn} onPress={onUnlockAll}>
              <Text style={styles.unlockAllText}>Unlock All</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* SCREEN 9 — Add Guest Manually Bottom Sheet Modal */}
      <Modal
        visible={manualModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setManualModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <Text style={styles.backdropNote}>
            Host Dashboard · Record phone-call or verbal confirmations
          </Text>

          <View style={styles.bottomSheet}>
            <View style={styles.handleBar} />

            <View style={styles.rowBetween}>
              <View>
                <Text style={styles.sheetTitle}>Add Guest Manually</Text>
                <Text style={styles.sheetSub}>
                  For elderly relatives or guests who confirmed by phone call.
                </Text>
              </View>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setManualModalOpen(false)}
              >
                <Text style={styles.closeX}>✕</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.sheetLabel}>Guest Full Name *</Text>
            <TextInput
              value={manualName}
              onChangeText={setManualName}
              style={styles.sheetInput}
            />

            <View style={styles.rowBetween}>
              <Text style={styles.sheetLabel}>Mobile Number</Text>
              <View style={styles.optionalPill}>
                <Text style={styles.optionalText}>Optional</Text>
              </View>
            </View>
            <TextInput
              value={manualPhone}
              onChangeText={setManualPhone}
              keyboardType="phone-pad"
              style={styles.sheetInput}
            />

            {/* Ceremony 1: Akd & Walima */}
            <View style={[styles.cerSelectCard, walimaAttending && styles.cerSelectActive]}>
              <TouchableOpacity
                style={styles.rowBetween}
                onPress={() => setWalimaAttending((v) => !v)}
              >
                <Text style={styles.cerSelectTitle}>
                  {walimaAttending ? '✓ ' : '○ '}Akd &amp; Walima (18 Dec)
                </Text>
                <View style={walimaAttending ? styles.pillGreen : styles.pillGray}>
                  <Text
                    style={[
                      styles.statusPillText,
                      { color: walimaAttending ? tokens.colors.brand : tokens.colors.muted },
                    ]}
                  >
                    {walimaAttending ? 'Attending' : 'Not Attending'}
                  </Text>
                </View>
              </TouchableOpacity>

              {walimaAttending && (
                <View style={styles.steppersRow}>
                  <View style={styles.stepperGroup}>
                    <Text style={styles.stepperLabel}>Adults</Text>
                    <View style={styles.stepperBox}>
                      <TouchableOpacity
                        style={styles.stepBtn}
                        onPress={() => setWalimaAdults((n) => Math.max(1, n - 1))}
                      >
                        <Text style={styles.stepBtnText}>−</Text>
                      </TouchableOpacity>
                      <Text style={styles.stepVal}>{walimaAdults}</Text>
                      <TouchableOpacity
                        style={styles.stepBtn}
                        onPress={() => setWalimaAdults((n) => Math.min(15, n + 1))}
                      >
                        <Text style={styles.stepBtnText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View style={styles.stepperGroup}>
                    <Text style={styles.stepperLabel}>Kids</Text>
                    <View style={styles.stepperBox}>
                      <TouchableOpacity
                        style={styles.stepBtn}
                        onPress={() => setWalimaKids((n) => Math.max(0, n - 1))}
                      >
                        <Text style={styles.stepBtnText}>−</Text>
                      </TouchableOpacity>
                      <Text style={styles.stepVal}>{walimaKids}</Text>
                      <TouchableOpacity
                        style={styles.stepBtn}
                        onPress={() => setWalimaKids((n) => Math.min(15, n + 1))}
                      >
                        <Text style={styles.stepBtnText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            </View>

            {/* Ceremony 2: Gaye Holud */}
            <TouchableOpacity
              style={[styles.cerSelectCard, holudAttending && styles.cerSelectActive]}
              onPress={() => setHoludAttending((v) => !v)}
            >
              <View style={styles.rowBetween}>
                <Text style={styles.cerSelectTitle}>
                  {holudAttending ? '✓ ' : '○ '}Gaye Holud (16 Dec)
                </Text>
                <View style={holudAttending ? styles.pillGreen : styles.pillGray}>
                  <Text
                    style={[
                      styles.statusPillText,
                      { color: holudAttending ? tokens.colors.brand : tokens.colors.muted },
                    ]}
                  >
                    {holudAttending ? 'Attending' : 'Not Attending'}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.saveSheetBtn} onPress={handleSaveManualGuest}>
              <Text style={styles.saveSheetText}>
                Save to Catering List ({modalPlates} Plates)
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.canvas },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: tokens.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: tokens.colors.border,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: { fontSize: 16, fontWeight: '700', color: tokens.colors.ink },
  topTitle: { fontSize: 16, fontWeight: '800', color: tokens.colors.ink },
  syncSub: { fontSize: 11, fontWeight: '700', color: tokens.colors.brand },
  csvBtn: {
    backgroundColor: tokens.colors.brandSoft,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  csvText: { fontSize: 12, fontWeight: '700', color: tokens.colors.brand },
  scroll: { flex: 1 },
  content: { padding: 14, paddingBottom: 28 },
  kpiRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  kpiCard: {
    flex: 1,
    backgroundColor: tokens.colors.surface,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  kpiHighlight: { borderColor: tokens.colors.brand, borderWidth: 1.5 },
  kpiNumDark: { fontSize: 22, fontWeight: '800', color: tokens.colors.ink },
  kpiNumGreen: { fontSize: 22, fontWeight: '800', color: tokens.colors.brand },
  kpiNumMaroon: { fontSize: 22, fontWeight: '800', color: tokens.colors.maroon },
  kpiLabel: { fontSize: 11, color: tokens.colors.muted, marginTop: 2 },
  breakdownCard: {
    backgroundColor: tokens.colors.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    marginBottom: 14,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  breakdownTitle: { fontSize: 13, fontWeight: '700', color: tokens.colors.ink },
  breakdownSub: { fontSize: 11, color: tokens.colors.muted },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  cerLabel: { fontSize: 12, fontWeight: '600', color: tokens.colors.ink },
  cerMath: { fontSize: 12, color: tokens.colors.muted },
  cerTotal: { fontWeight: '800', color: tokens.colors.brand },
  searchRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  searchInput: {
    flex: 1,
    minHeight: 44,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 13,
  },
  manualBtn: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: tokens.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  manualBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  guestCard: {
    backgroundColor: tokens.colors.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    marginBottom: 10,
  },
  guestName: { fontSize: 14, fontWeight: '700', color: tokens.colors.ink },
  guestMeta: { fontSize: 11, color: tokens.colors.muted, marginTop: 3 },
  statusPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  pillGreen: { backgroundColor: tokens.colors.brandSoft, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  pillGray: { backgroundColor: '#F1F0EB', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  statusPillText: { fontSize: 10, fontWeight: '700' },
  wishBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F6F5F0',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 10,
    gap: 8,
  },
  wishText: { fontSize: 11, color: tokens.colors.ink, flex: 1 },
  wishToggle: { fontSize: 11, fontWeight: '700', color: tokens.colors.brand },
  redactedCard: {
    backgroundColor: '#FFFDF6',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: tokens.colors.goldAccent,
    marginTop: 4,
  },
  blurPlaceholderLine1: { height: 12, width: '58%', borderRadius: 6, backgroundColor: '#E5E2DA', marginBottom: 6 },
  blurPlaceholderLine2: { height: 10, width: '76%', borderRadius: 6, backgroundColor: '#EDEBE4' },
  redactedLabel: { fontSize: 11, fontWeight: '700', color: tokens.colors.goldText },
  unlockAllBtn: {
    backgroundColor: tokens.colors.goldSoft,
    borderWidth: 1,
    borderColor: tokens.colors.goldAccent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  unlockAllText: { fontSize: 11, fontWeight: '800', color: tokens.colors.goldText },

  // Screen 9 Bottom Sheet Styles
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(24, 34, 30, 0.55)',
    justifyContent: 'flex-end',
  },
  backdropNote: {
    color: '#FFFFFF',
    fontSize: 11,
    textAlign: 'center',
    marginBottom: 10,
    opacity: 0.9,
  },
  bottomSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 18,
    paddingBottom: 28,
  },
  handleBar: {
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D6D3CB',
    alignSelf: 'center',
    marginBottom: 14,
  },
  sheetTitle: { fontSize: 18, fontWeight: '800', color: tokens.colors.ink },
  sheetSub: { fontSize: 12, color: tokens.colors.muted, marginTop: 2, marginBottom: 12 },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeX: { fontSize: 14, fontWeight: '700', color: tokens.colors.ink },
  sheetLabel: { fontSize: 12, fontWeight: '700', color: tokens.colors.ink, marginBottom: 6, marginTop: 4 },
  optionalPill: { backgroundColor: '#F1F0EB', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999 },
  optionalText: { fontSize: 10, fontWeight: '600', color: tokens.colors.muted },
  sheetInput: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 10,
    fontSize: 13,
    color: tokens.colors.ink,
  },
  cerSelectCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 12,
    marginBottom: 10,
  },
  cerSelectActive: { borderColor: tokens.colors.brand, borderWidth: 1.5, backgroundColor: '#F9FCFB' },
  cerSelectTitle: { fontSize: 13, fontWeight: '700', color: tokens.colors.ink },
  steppersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 12,
  },
  stepperGroup: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepperLabel: { fontSize: 12, fontWeight: '600', color: tokens.colors.ink },
  stepperBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  stepBtn: { width: 30, height: 32, alignItems: 'center', justifyContent: 'center' },
  stepBtnText: { fontSize: 16, fontWeight: '700', color: tokens.colors.ink },
  stepVal: { minWidth: 24, textAlign: 'center', fontSize: 13, fontWeight: '700', color: tokens.colors.ink },
  saveSheetBtn: {
    marginTop: 6,
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: tokens.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveSheetText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
