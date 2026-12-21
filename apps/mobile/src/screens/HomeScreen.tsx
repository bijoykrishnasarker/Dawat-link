import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { DecorativeCardFrame, type FrameVariant } from '../components/DecorativeCardFrame';
import { m, type AppLocale } from '../lib/i18n';
import { API_BASE_URL } from '../lib/supabase';

export interface HomeEventItem {
  id: string;
  slug: string;
  titleEn: string;
  titleBn: string;
  ceremoniesCount: number;
  rsvpCount: number;
  attendingHeads: number;
  variant: FrameVariant;
}

interface Props {
  hostName: string;
  publishedEvents: HomeEventItem[];
  locale: AppLocale;
  onChangeLocale: (loc: AppLocale) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenDashboard: (evt: HomeEventItem) => void;
  onOpenCredits: () => void;
  onOpenProfile: () => void;
  onOpenCreateWizard: () => void;
  onOpenShareSheet: (evt: HomeEventItem) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]![0] ?? ''}${parts[1]![0] ?? ''}`.toUpperCase();
  }
  if (parts.length === 1) {
    return parts[0]!.slice(0, 2).toUpperCase();
  }
  return 'U';
}

export function HomeScreen({
  hostName,
  publishedEvents,
  locale,
  onChangeLocale,
  darkMode,
  onToggleDarkMode,
  onOpenDashboard,
  onOpenProfile,
  onOpenCreateWizard,
  onOpenShareSheet,
}: Props) {
  const [apiEvents, setApiEvents] = useState<HomeEventItem[]>([]);

  useEffect(() => {
    const apiBase = API_BASE_URL;
    fetch(`${apiBase}/api/v1/public/demo-events`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const list = json?.data as Array<{
          id: string;
          slug: string;
          title: { en: string; bn: string };
          subEvents: Array<unknown>;
          rsvpCount: number;
          attendingHeads: number;
        }> | undefined;
        if (list) {
          setApiEvents(
            list.map((e) => ({
              id: e.id,
              slug: e.slug,
              titleEn: e.title.en,
              titleBn: e.title.bn,
              ceremoniesCount: e.subEvents?.length ?? 1,
              rsvpCount: e.rsvpCount ?? 0,
              attendingHeads: e.attendingHeads ?? 0,
              variant: 'emerald',
            }))
          );
        }
      })
      .catch(() => null);
  }, [publishedEvents.length]);

  const mergedEvents = [
    ...publishedEvents,
    ...apiEvents.filter((ae) => !publishedEvents.some((pe) => pe.slug === ae.slug)),
  ];
  const totalPlates = mergedEvents.reduce((sum, e) => sum + e.attendingHeads, 0);

  const bg = darkMode ? '#0D1713' : tokens.colors.canvas;
  const cardBg = darkMode ? '#14261F' : tokens.colors.surface;
  const cardBorder = darkMode ? '#223A31' : tokens.colors.border;
  const inkColor = darkMode ? '#F4F6F5' : tokens.colors.ink;
  const mutedColor = darkMode ? '#A6BBB2' : tokens.colors.muted;
  const initials = getInitials(hostName);

  return (
    <ScrollView style={[styles.container, { backgroundColor: bg }]} contentContainerStyle={styles.content}>
      {/* Screen 2 Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={[styles.greetingSub, { color: mutedColor }]}>{m('home.greeting', locale)}</Text>
          <Text style={[styles.greetingName, { color: inkColor }]}>{hostName}</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={[
              styles.themeBtn,
              { backgroundColor: darkMode ? '#1C352C' : tokens.colors.surface, borderColor: cardBorder },
            ]}
            onPress={() => onChangeLocale(locale === 'en' ? 'bn' : 'en')}
          >
            <Text style={[styles.themeBtnText, { color: inkColor }]}>
              {locale === 'en' ? 'বাংলা' : 'EN'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.themeBtn,
              {
                backgroundColor: darkMode ? '#1C352C' : tokens.colors.surface,
                borderColor: cardBorder,
              },
            ]}
            onPress={onToggleDarkMode}
          >
            <Text style={[styles.themeBtnText, { color: inkColor }]}>
              {darkMode ? m('home.light', locale) : m('home.dark', locale)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.avatar} onPress={onOpenProfile} accessibilityLabel="Account Settings">
            <Text style={styles.avatarText}>{initials}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 2 KPI Cards */}
      <View style={styles.kpiRow}>
        <View style={[styles.kpiCard, { backgroundColor: cardBg, borderColor: cardBorder }]}>
          <Text style={[styles.kpiValueGreen, darkMode && { color: '#7BE0B8' }]}>{totalPlates}</Text>
          <Text style={[styles.kpiLabel, { color: mutedColor }]}>{m('home.plates', locale)}</Text>
        </View>
        <View style={[styles.kpiCard, { backgroundColor: cardBg, borderColor: cardBorder }]}>
          <Text style={[styles.kpiValueDark, { color: inkColor }]}>{mergedEvents.length}</Text>
          <Text style={[styles.kpiLabel, { color: mutedColor }]}>{m('home.activeEvents', locale)}</Text>
        </View>
      </View>

      {/* Primary Create Button */}
      <TouchableOpacity style={styles.createBtn} onPress={onOpenCreateWizard}>
        <Text style={styles.createBtnText}>{m('home.createCta', locale)}</Text>
      </TouchableOpacity>

      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: inkColor }]}>{m('home.yourEvents', locale)}</Text>
      </View>

      {mergedEvents.length === 0 ? (
        <View style={[styles.eventCard, { backgroundColor: cardBg, borderColor: cardBorder, alignItems: 'center', paddingVertical: 28 }]}>
          <Text style={[styles.eventTitle, { color: inkColor, textAlign: 'center' }]}>
            {locale === 'bn' ? 'এখনো কোনো দাওয়াতনামা তৈরি হয়নি' : 'No invitations created yet'}
          </Text>
          <Text style={[styles.eventMeta, { color: mutedColor, textAlign: 'center', marginTop: 6 }]}>
            {locale === 'bn'
              ? 'উপরের "+ নতুন দাওয়াতনামা তৈরি করুন" বাটনে ক্লিক করে আপনার প্রথম ইভেন্ট তৈরি করুন।'
              : 'Tap "+ Create New Invitation" above to design and publish your first DawatLink.'}
          </Text>
        </View>
      ) : (
        mergedEvents.map((evt) => (
          <View key={evt.slug} style={[styles.eventCard, { backgroundColor: cardBg, borderColor: cardBorder }]}>
            <View style={styles.cardTopRow}>
              <DecorativeCardFrame
                variant={evt.variant}
                width={64}
                height={88}
                previewData={{
                  coupleNames: locale === 'bn' ? evt.titleBn : evt.titleEn,
                  eventTitle:
                    evt.ceremoniesCount === 1
                      ? locale === 'bn'
                        ? '১ অনুষ্ঠান'
                        : '1 Ceremony'
                      : locale === 'bn'
                      ? `${evt.ceremoniesCount} অনুষ্ঠান`
                      : `${evt.ceremoniesCount} Events`,
                }}
              />
              <View style={styles.cardInfo}>
                <View style={styles.badgeRow}>
                  <View style={styles.publishedPill}>
                    <Text style={styles.publishedText}>{m('home.published', locale)}</Text>
                  </View>
                </View>
                <Text style={[styles.eventTitle, { color: inkColor }]}>
                  {locale === 'bn' ? evt.titleBn : evt.titleEn}
                </Text>
                <Text style={[styles.eventSlug, { color: mutedColor }]}>dawat.link/i/{evt.slug}</Text>
                <Text style={[styles.eventMeta, { color: mutedColor }]}>
                  {evt.ceremoniesCount} {evt.ceremoniesCount === 1 ? 'Ceremony' : 'Ceremonies'}
                </Text>
              </View>
            </View>

            <View style={[styles.cardDivider, { backgroundColor: cardBorder }]} />

            <View style={styles.cardBottomRow}>
              <Text style={[styles.rsvpStats, { color: mutedColor }]}>
                <Text style={[styles.rsvpGreen, darkMode && { color: '#7BE0B8' }]}>{evt.attendingHeads}</Text>{' '}
                {m('home.attending', locale)} ·{' '}
                <Text style={[styles.rsvpBold, { color: inkColor }]}>{evt.rsvpCount}</Text>{' '}
                {m('home.rsvps', locale)}
              </Text>
              <View style={styles.btnPair}>
                <TouchableOpacity style={styles.softBtn} onPress={() => onOpenDashboard(evt)}>
                  <Text style={styles.softBtnText}>{m('home.dashboard', locale)}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.solidBtn} onPress={() => onOpenShareSheet(evt)}>
                  <Text style={styles.solidBtnText}>{m('home.share', locale)}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))
      )}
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
    marginBottom: 16,
  },
  greetingSub: { fontSize: 12, color: tokens.colors.muted },
  greetingName: { fontSize: 19, fontWeight: '800', color: tokens.colors.ink, marginTop: 1 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  creditPill: {
    backgroundColor: tokens.colors.goldSoft,
    borderWidth: 1,
    borderColor: '#E8CC7A',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
  },
  creditText: { fontSize: 11, fontWeight: '700', color: tokens.colors.goldText },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: tokens.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  kpiCard: {
    flex: 1,
    backgroundColor: tokens.colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  kpiValueGreen: { fontSize: 28, fontWeight: '800', color: tokens.colors.brand },
  kpiValueDark: { fontSize: 28, fontWeight: '800', color: tokens.colors.ink },
  kpiLabel: { fontSize: 12, color: tokens.colors.muted, marginTop: 2 },
  createBtn: {
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: tokens.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  createBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: tokens.colors.ink },
  viewAll: { fontSize: 13, fontWeight: '700', color: tokens.colors.brand },
  eventCard: {
    backgroundColor: tokens.colors.surface,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    marginBottom: 14,
    ...tokens.shadows.card,
  },
  cardTopRow: { flexDirection: 'row', gap: 12 },
  cardInfo: { flex: 1 },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  publishedPill: {
    backgroundColor: tokens.colors.brandSoft,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  publishedText: { fontSize: 11, fontWeight: '700', color: tokens.colors.brand },
  passPill: {
    backgroundColor: '#EBF5F1',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  passText: { fontSize: 11, fontWeight: '700', color: tokens.colors.brand },
  draftPill: {
    backgroundColor: '#F1F0EB',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  draftText: { fontSize: 11, fontWeight: '600', color: tokens.colors.muted },
  eventTitle: { fontSize: 15, fontWeight: '700', color: tokens.colors.ink },
  eventSlug: { fontSize: 12, color: tokens.colors.muted, marginTop: 2 },
  eventMeta: { fontSize: 11, color: tokens.colors.muted, marginTop: 2 },
  offlineNote: { fontSize: 11, fontWeight: '600', color: tokens.colors.warning, marginTop: 4 },
  cardDivider: { height: 1, backgroundColor: tokens.colors.border, marginVertical: 12 },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  rsvpStats: { fontSize: 12, color: tokens.colors.muted },
  rsvpGreen: { color: tokens.colors.brand, fontWeight: '800' },
  rsvpBold: { color: tokens.colors.ink, fontWeight: '800' },
  btnPair: { flexDirection: 'row', gap: 8 },
  softBtn: {
    backgroundColor: tokens.colors.brandSoft,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  softBtnText: { fontSize: 12, fontWeight: '700', color: tokens.colors.brand },
  solidBtn: {
    backgroundColor: tokens.colors.brand,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  solidBtnText: { fontSize: 12, fontWeight: '700', color: '#FFFFFF' },
  freeHint: { fontSize: 11, color: tokens.colors.muted },
  outlineBtn: {
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  outlineBtnText: { fontSize: 12, fontWeight: '700', color: tokens.colors.ink },
  themeBtn: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  themeBtnText: { fontSize: 11, fontWeight: '700' },
});
