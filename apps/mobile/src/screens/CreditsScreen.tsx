import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { m, type AppLocale } from '../lib/i18n';

export function CreditsScreen({
  locale = 'en',
  darkMode = false,
}: {
  locale?: AppLocale;
  darkMode?: boolean;
}) {
  const [balance, setBalance] = useState(6);
  const bg = darkMode ? '#0D1713' : tokens.colors.canvas;
  const cardBg = darkMode ? '#14261F' : tokens.colors.surface;
  const cardBorder = darkMode ? '#223A31' : tokens.colors.border;
  const ink = darkMode ? '#F4F6F5' : tokens.colors.ink;
  const muted = darkMode ? '#A6BBB2' : tokens.colors.muted;

  function handleNativeIap(label: string, creditsAdded: number) {
    Alert.alert('Google Play / Apple IAP (RevenueCat)', `Confirm purchase for "${label}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Confirm',
        onPress: () => setBalance((b) => b + creditsAdded),
      },
    ]);
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: bg }]} contentContainerStyle={styles.content}>
      {/* Screen 11 Header */}
      <View style={styles.headerRow}>
        <Text style={[styles.heading, { color: ink }]}>{m('credits.heading', locale)}</Text>
        <View style={styles.creditPill}>
          <Text style={styles.creditPillText}>✦ {balance}</Text>
        </View>
      </View>

      <Text style={[styles.sub, { color: muted }]}>{m('credits.sub', locale)}</Text>

      {/* Standard Event Pass */}
      <View style={[styles.standardCard, { backgroundColor: cardBg }]}>
        <View style={styles.rowBetween}>
          <View>
            <View style={styles.popularPill}>
              <Text style={styles.popularText}>Most Popular</Text>
            </View>
            <Text style={[styles.passTitle, { color: ink }]}>Standard Event Pass</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[styles.priceGreen, darkMode && { color: '#7BE0B8' }]}>৳499</Text>
            <Text style={[styles.priceMeta, { color: muted }]}>One-time / event</Text>
          </View>
        </View>

        <Text style={[styles.featureLine, { color: ink }]}>
          ✓ Unlimited RSVPs · Up to 4 ceremonies · Curated Premium templates · 6 AI Credits ·
          Watermark removal · CSV export
        </Text>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => handleNativeIap('Standard Event Pass (৳499)', 6)}
        >
          <Text style={styles.primaryBtnText}>{m('credits.purchaseStore', locale)}</Text>
        </TouchableOpacity>
      </View>

      {/* Signature Wedding Pass */}
      <View style={styles.signatureCard}>
        <View style={styles.rowBetween}>
          <View>
            <View style={styles.completePill}>
              <Text style={styles.completeText}>Complete Wedding</Text>
            </View>
            <Text style={styles.passTitle}>Signature Wedding Pass</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.priceGold}>৳1,499</Text>
            <Text style={styles.priceMeta}>Upgrade: ৳1,000</Text>
          </View>
        </View>

        <Text style={styles.featureLine}>
          ✓ Up to 6 ceremonies · 18 AI Credits · Family &amp; VIP private links · Personalized guest
          links · Priority support
        </Text>

        <TouchableOpacity
          style={styles.goldBtn}
          onPress={() => handleNativeIap('Upgrade to Signature (+12 Credits)', 12)}
        >
          <Text style={styles.goldBtnText}>{m('credits.upgradeSig', locale)}</Text>
        </TouchableOpacity>
      </View>

      {/* Side-by-Side AI Credit Top-Ups */}
      <View style={styles.topupRow}>
        <View style={[styles.topupCard, { backgroundColor: cardBg, borderColor: cardBorder }]}>
          <Text style={[styles.topupTitle, { color: ink }]}>5 AI Credits</Text>
          <Text style={[styles.topupPrice, darkMode && { color: '#7BE0B8' }]}>৳99</Text>
          <TouchableOpacity
            style={[styles.addPackBtn, { borderColor: cardBorder }]}
            onPress={() => handleNativeIap('5 AI Credits Pack (৳99)', 5)}
          >
            <Text style={[styles.addPackText, { color: ink }]}>Add Pack</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.topupCard, { backgroundColor: cardBg, borderColor: cardBorder }]}>
          <Text style={[styles.topupTitle, { color: ink }]}>15 AI Credits</Text>
          <Text style={[styles.topupPrice, darkMode && { color: '#7BE0B8' }]}>৳249</Text>
          <TouchableOpacity
            style={[styles.addPackBtn, { borderColor: cardBorder }]}
            onPress={() => handleNativeIap('15 AI Credits Pack (৳249)', 15)}
          >
            <Text style={[styles.addPackText, { color: ink }]}>Add Pack</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.footerNote}>
        Processed securely by Google Play / Apple In-App Purchase via RevenueCat.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: tokens.colors.canvas },
  content: { padding: 16, paddingBottom: 28 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  heading: { fontSize: 18, fontWeight: '800', color: tokens.colors.ink },
  creditPill: {
    backgroundColor: tokens.colors.goldSoft,
    borderWidth: 1,
    borderColor: '#E5C76B',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  creditPillText: { fontSize: 11, fontWeight: '700', color: tokens.colors.goldText },
  sub: { fontSize: 12, color: tokens.colors.muted, marginBottom: 14 },
  standardCard: {
    backgroundColor: tokens.colors.surface,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: tokens.colors.brand,
    padding: 15,
    marginBottom: 14,
  },
  signatureCard: {
    backgroundColor: '#FFFBF0',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: tokens.colors.goldAccent,
    padding: 15,
    marginBottom: 14,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  popularPill: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.colors.brandSoft,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 6,
  },
  popularText: { fontSize: 10, fontWeight: '700', color: tokens.colors.brand },
  completePill: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.colors.goldSoft,
    borderWidth: 1,
    borderColor: '#E5C76B',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 6,
  },
  completeText: { fontSize: 10, fontWeight: '700', color: tokens.colors.goldText },
  passTitle: { fontSize: 16, fontWeight: '800', color: tokens.colors.ink },
  priceGreen: { fontSize: 22, fontWeight: '800', color: tokens.colors.brand },
  priceGold: { fontSize: 22, fontWeight: '800', color: tokens.colors.goldText },
  priceMeta: { fontSize: 11, color: tokens.colors.muted, marginTop: 1 },
  featureLine: { fontSize: 12, color: tokens.colors.ink, marginTop: 10, lineHeight: 18 },
  primaryBtn: {
    marginTop: 14,
    minHeight: 46,
    borderRadius: 12,
    backgroundColor: tokens.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  goldBtn: {
    marginTop: 14,
    minHeight: 46,
    borderRadius: 12,
    backgroundColor: tokens.colors.goldSoft,
    borderWidth: 1,
    borderColor: tokens.colors.goldAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldBtnText: { color: tokens.colors.goldText, fontSize: 14, fontWeight: '700' },
  topupRow: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  topupCard: {
    flex: 1,
    backgroundColor: tokens.colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 14,
    alignItems: 'center',
  },
  topupTitle: { fontSize: 14, fontWeight: '700', color: tokens.colors.ink },
  topupPrice: { fontSize: 18, fontWeight: '800', color: tokens.colors.brand, marginTop: 4, marginBottom: 10 },
  addPackBtn: {
    width: '100%',
    minHeight: 38,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPackText: { fontSize: 12, fontWeight: '700', color: tokens.colors.ink },
  footerNote: {
    fontSize: 11,
    color: tokens.colors.muted,
    textAlign: 'center',
    lineHeight: 16,
    marginTop: 6,
  },
});
