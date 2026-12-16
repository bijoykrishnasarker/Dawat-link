import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { m, type AppLocale } from '../lib/i18n';

interface Props {
  hostName: string;
  hostEmail: string;
  locale?: AppLocale;
  darkMode?: boolean;
  onOpenCredits: () => void;
  onSignOut: () => void;
}

export function ProfileScreen({
  hostName,
  hostEmail,
  locale = 'en',
  darkMode = false,
  onOpenCredits,
  onSignOut,
}: Props) {
  const bg = darkMode ? '#0D1713' : tokens.colors.canvas;
  const cardBg = darkMode ? '#14261F' : tokens.colors.surface;
  const cardBorder = darkMode ? '#223A31' : tokens.colors.border;
  const ink = darkMode ? '#F4F6F5' : tokens.colors.ink;
  const muted = darkMode ? '#A6BBB2' : tokens.colors.muted;
  function handleNativeIap() {
    Alert.alert(
      'In-App Purchase (RevenueCat)',
      'Native Event Passes & AI Credit packs are processed exclusively via Google Play Billing / Apple In-App Purchase.'
    );
  }

  function handleDeleteAccount() {
    Alert.alert(
      'Delete Account',
      'This calls DELETE /api/v1/me to permanently delete your events, RSVPs, and uploaded assets while retaining anonymized tax records.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Confirm Delete', style: 'destructive' },
      ]
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: bg }]} contentContainerStyle={styles.content}>
      <Text style={[styles.heading, { color: ink }]}>{m('profile.heading', locale)}</Text>

      <View style={[styles.card, { backgroundColor: cardBg, borderColor: cardBorder }]}>
        <Text style={[styles.name, { color: ink }]}>{hostName}</Text>
        <Text style={[styles.meta, { color: muted }]}>{hostEmail} • {locale === 'bn' ? 'বাংলা' : 'English'}</Text>
        <View style={[styles.balanceRow, { borderTopColor: cardBorder }]}>
          <Text style={[styles.balanceLabel, { color: ink }]}>{m('profile.creditsLabel', locale)}</Text>
          <Text style={[styles.balanceValue, darkMode && { color: '#7BE0B8' }]}>6</Text>
        </View>
      </View>

      {/* Native IAP ONLY — Strictly zero outbound external web checkout links (App Store 3.1.1) */}
      <View style={[styles.card, { backgroundColor: cardBg, borderColor: cardBorder }]}>
        <Text style={[styles.cardTitle, { color: ink }]}>{m('profile.passesTitle', locale)}</Text>
        <Text style={[styles.meta, { color: muted }]}>
          Unlock unlimited RSVPs, 4–6 ceremonies, and AI Custom Studio credits via Google Play / App
          Store.
        </Text>
        <TouchableOpacity style={styles.primaryBtn} onPress={onOpenCredits}>
          <Text style={styles.primaryBtnText}>{m('profile.openCredits', locale)}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.signOutBtn, { backgroundColor: cardBg, borderColor: cardBorder }]}
        onPress={onSignOut}
      >
        <Text style={[styles.signOutBtnText, { color: ink }]}>{m('profile.signOut', locale)}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.dangerBtn} onPress={handleDeleteAccount}>
        <Text style={styles.dangerBtnText}>{m('profile.deleteAcc', locale)}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: tokens.colors.canvas },
  content: { padding: 16, paddingBottom: 32 },
  heading: { fontSize: 22, fontWeight: '700', color: tokens.colors.ink, marginBottom: 14 },
  card: {
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.radii.card,
    padding: 16,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    marginBottom: 14,
  },
  name: { fontSize: 18, fontWeight: '700', color: tokens.colors.ink },
  cardTitle: { fontSize: 16, fontWeight: '700', color: tokens.colors.ink, marginBottom: 6 },
  meta: { fontSize: 13, color: tokens.colors.muted, marginTop: 4, lineHeight: 19 },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: tokens.colors.border,
  },
  balanceLabel: { fontSize: 14, fontWeight: '600', color: tokens.colors.ink },
  balanceValue: { fontSize: 22, fontWeight: '700', color: tokens.colors.brand },
  primaryBtn: {
    marginTop: 14,
    minHeight: 46,
    borderRadius: tokens.radii.control,
    backgroundColor: tokens.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  dangerBtn: {
    marginTop: 8,
    minHeight: 46,
    borderRadius: tokens.radii.control,
    backgroundColor: tokens.colors.dangerSoft,
    borderWidth: 1,
    borderColor: tokens.colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dangerBtnText: { color: tokens.colors.danger, fontWeight: '700', fontSize: 14 },
  signOutBtn: {
    marginBottom: 10,
    minHeight: 46,
    borderRadius: tokens.radii.control,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    backgroundColor: tokens.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutBtnText: { color: tokens.colors.ink, fontWeight: '700', fontSize: 14 },
});
