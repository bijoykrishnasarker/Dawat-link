import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { DecorativeCardFrame, type FrameVariant } from '../components/DecorativeCardFrame';
import { m, type AppLocale } from '../lib/i18n';

interface Props {
  locale?: AppLocale;
  darkMode?: boolean;
  onOpenAiStudio: () => void;
  onSelectTemplate: (variant: FrameVariant) => void;
  onUploadOwn: () => void;
}

const CATEGORIES = ['All', 'Wedding', 'Holud', 'Birthday', 'Aqeeqah'];

const TEMPLATE_ITEMS: Array<{
  id: string;
  templateId?: string;
  category: string;
  tier: 'Premium' | 'Free';
  title: string;
  subtitle: string;
  variant: FrameVariant;
}> = [
  {
    id: 'sacred-hands-temple',
    templateId: 'sacred-hands-temple',
    category: 'Wedding',
    tier: 'Premium',
    title: 'Sacred Hands & Temple Parchment 🕉️',
    subtitle: 'Divine Hands Joining · Om & Trishul · Parchment',
    variant: 'marigold',
  },
  {
    id: 'royal-crimson-palace',
    templateId: 'royal-crimson-palace',
    category: 'Wedding',
    tier: 'Premium',
    title: 'Royal Crimson Palace & Scratch Reveal 👑',
    subtitle: 'Palace Curtains · Scratch Card · Calendar',
    variant: 'crimson',
  },
  {
    id: 'crimson-tulip-olive',
    templateId: 'crimson-tulip-olive',
    category: 'Wedding',
    tier: 'Premium',
    title: 'Crimson Tulip & Olive Envelope 🌷',
    subtitle: 'Olive Embroidered Envelope · Watercolor Tulips',
    variant: 'botanical',
  },
  {
    id: 'crimson-satin-curtain',
    templateId: 'crimson-satin-curtain',
    category: 'Wedding',
    tier: 'Premium',
    title: 'Crimson Satin Curtain & Ivory Arch 🎭',
    subtitle: 'Parting Satin Curtains · Diamond Crest · Arch',
    variant: 'crimson',
  },
  {
    id: 'paper-cut-gazebo',
    templateId: 'paper-cut-gazebo',
    category: 'Wedding',
    tier: 'Premium',
    title: 'Paper-Cut Gazebo & Slate Bows 🏛️',
    subtitle: '3D Layered Arch · Ivory Gazebo · Slate Bows',
    variant: 'powder',
  },
  {
    id: 'bangla-illustrated',
    templateId: 'bangla-illustrated',
    category: 'Wedding',
    tier: 'Free',
    title: 'Bangla Illustrated & Wax Seal 🇧🇩',
    subtitle: 'একটা দাওয়াত আছে · ক্রিমি খাম ও হার্টবিট লাইন',
    variant: 'crimson',
  },
  {
    id: 'rose-gold-mughal',
    templateId: 'rose-gold',
    category: 'Wedding',
    tier: 'Premium',
    title: 'Rose Gold Mughal Tassel 🎀',
    subtitle: 'Dusty-Pink Pocketfold · Hanging Tassels',
    variant: 'blush',
  },
  {
    id: 'ever-after-burgundy',
    templateId: 'ever-after',
    category: 'Wedding',
    tier: 'Premium',
    title: 'Ever After Burgundy & Gold 🍷',
    subtitle: 'Maroon Velvet Pocketfold · Gold Arch',
    variant: 'crimson',
  },
  {
    id: 'pearl-arch-linen',
    templateId: 'pearl-arch',
    category: 'Wedding',
    tier: 'Premium',
    title: 'Pearl Arch & Floral Linen 🦪',
    subtitle: 'Embroidered Pearl Envelope · Blush Elephants',
    variant: 'crimson',
  },
  {
    id: 'botanical-curtain-olive',
    templateId: 'botanical-curtain',
    category: 'Wedding',
    tier: 'Premium',
    title: 'Botanical Curtain & Olive Seal 🌿',
    subtitle: 'Blush Envelope · Chandelier · Olive Arch',
    variant: 'botanical',
  },
  {
    id: 'royal-lotus-nikkah',
    templateId: 'royal-lotus',
    category: 'Wedding',
    tier: 'Premium',
    title: 'Royal Lotus Nikkah 🪷',
    subtitle: 'Scalloped Gate · Silk Ribbon · Animated',
    variant: 'blush',
  },
  {
    id: 'lavender-cloud',
    templateId: 'lavender-cloud',
    category: 'Wedding',
    tier: 'Premium',
    title: 'Lavender Cloud & Wax Seal ☁️',
    subtitle: 'Painted Sky · Flying Birds · Animated',
    variant: 'indigo',
  },
];

export function TemplatesScreen({
  locale = 'en',
  darkMode = false,
  onOpenAiStudio,
  onSelectTemplate,
  onUploadOwn,
}: Props) {
  const [selectedCat, setSelectedCat] = useState('All');
  const [previewSide, setPreviewSide] = useState<'cover' | 'inside'>('inside');
  const bg = darkMode ? '#0D1713' : tokens.colors.canvas;
  const cardBg = darkMode ? '#14261F' : tokens.colors.surface;
  const cardBorder = darkMode ? '#223A31' : tokens.colors.border;
  const ink = darkMode ? '#F4F6F5' : tokens.colors.ink;
  const muted = darkMode ? '#A6BBB2' : tokens.colors.muted;

  const filtered =
    selectedCat === 'All'
      ? TEMPLATE_ITEMS
      : TEMPLATE_ITEMS.filter(
          (item) =>
            item.category === selectedCat ||
            (selectedCat === 'Birthday' && item.variant === 'blush')
        );

  return (
    <ScrollView style={[styles.container, { backgroundColor: bg }]} contentContainerStyle={styles.content}>
      {/* Screen 3 Header */}
      <View style={styles.headerRow}>
        <Text style={[styles.heading, { color: ink }]}>{m('tpl.heading', locale)}</Text>
        <TouchableOpacity style={[styles.uploadBtn, { backgroundColor: cardBg, borderColor: cardBorder }]} onPress={onUploadOwn}>
          <Text style={[styles.uploadBtnText, { color: ink }]}>{m('tpl.uploadOwn', locale)}</Text>
        </TouchableOpacity>
      </View>

      {/* Category Pills */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillsRow}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setSelectedCat(cat)}
            style={[
              styles.pill,
              { backgroundColor: cardBg, borderColor: cardBorder },
              selectedCat === cat && styles.pillActive,
            ]}
          >
            <Text style={[styles.pillText, { color: ink }, selectedCat === cat && styles.pillTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Dark Emerald AI Custom Studio Banner */}
      <View style={styles.aiBanner}>
        <View style={{ flex: 1 }}>
          <View style={styles.aiTag}>
            <Text style={styles.aiTagText}>✦ AI Custom Studio</Text>
          </View>
          <Text style={styles.aiTitle}>{m('tpl.aiTitle', locale)}</Text>
          <Text style={styles.aiSub}>{m('tpl.aiSub', locale)}</Text>
        </View>
        <TouchableOpacity style={styles.tryAiBtn} onPress={onOpenAiStudio}>
          <Text style={styles.tryAiText}>{m('tpl.tryAi', locale)}</Text>
        </TouchableOpacity>
      </View>

      {/* Cover vs Inside Card View Toggle */}
      <View style={styles.sideToggleRow}>
        <TouchableOpacity
          onPress={() => setPreviewSide('cover')}
          style={[
            styles.sideBtn,
            { borderColor: cardBorder, backgroundColor: cardBg },
            previewSide === 'cover' && styles.sideBtnActive,
          ]}
        >
          <Text style={[styles.sideBtnText, { color: ink }, previewSide === 'cover' && styles.sideBtnTextActive]}>
            {locale === 'bn' ? '✉️ বাইরের কভার' : '✉️ Cover Page'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setPreviewSide('inside')}
          style={[
            styles.sideBtn,
            { borderColor: cardBorder, backgroundColor: cardBg },
            previewSide === 'inside' && styles.sideBtnActive,
          ]}
        >
          <Text style={[styles.sideBtnText, { color: ink }, previewSide === 'inside' && styles.sideBtnTextActive]}>
            {locale === 'bn' ? '💌 ভেতরের কার্ড' : '💌 Inside Card'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* 2-Column Template Grid */}
      <View style={styles.grid}>
        {filtered.map((tpl) => (
          <TouchableOpacity
            key={tpl.id}
            style={[styles.gridItem, { backgroundColor: cardBg, borderColor: cardBorder }]}
            onPress={() => onSelectTemplate(tpl.variant)}
          >
            <DecorativeCardFrame
              variant={tpl.variant}
              templateId={tpl.templateId}
              height={195}
              badge={tpl.tier}
              cardSide={previewSide}
            />
            <View style={styles.cardFooter}>
              <Text style={[styles.tplTitle, { color: ink }]} numberOfLines={1}>
                {tpl.title}
              </Text>
              <Text style={[styles.tplSub, { color: muted }]}>{tpl.subtitle}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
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
    marginBottom: 14,
  },
  heading: { fontSize: 19, fontWeight: '800', color: tokens.colors.ink },
  uploadBtn: {
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    borderRadius: 10,
    backgroundColor: tokens.colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  uploadBtnText: { fontSize: 12, fontWeight: '700', color: tokens.colors.ink },
  pillsRow: { marginBottom: 14 },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.surface,
    marginRight: 8,
  },
  pillActive: { backgroundColor: tokens.colors.brand, borderColor: tokens.colors.brand },
  pillText: { fontSize: 13, fontWeight: '600', color: tokens.colors.ink },
  pillTextActive: { color: '#FFFFFF' },
  aiBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#0B4D38',
    borderRadius: 18,
    padding: 15,
    marginBottom: 16,
  },
  aiTag: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.colors.goldSoft,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 6,
  },
  aiTagText: { fontSize: 10, fontWeight: '700', color: tokens.colors.goldText },
  aiTitle: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  aiSub: { fontSize: 11, color: '#D3EAE2', marginTop: 3 },
  tryAiBtn: {
    backgroundColor: tokens.colors.goldSoft,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  tryAiText: { fontSize: 12, fontWeight: '800', color: tokens.colors.goldText },
  sideToggleRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  sideBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  sideBtnActive: {
    backgroundColor: tokens.colors.brand,
    borderColor: tokens.colors.brand,
  },
  sideBtnText: { fontSize: 12.5, fontWeight: '700' },
  sideBtnTextActive: { color: '#FFFFFF' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  gridItem: {
    width: '48%',
    backgroundColor: tokens.colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    overflow: 'hidden',
    ...tokens.shadows.card,
  },
  cardFooter: { padding: 10 },
  tplTitle: { fontSize: 13, fontWeight: '700', color: tokens.colors.ink },
  tplSub: { fontSize: 11, color: tokens.colors.muted, marginTop: 2 },
});
