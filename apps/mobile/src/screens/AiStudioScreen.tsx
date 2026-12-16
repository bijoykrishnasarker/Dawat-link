import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { DecorativeCardFrame, type FrameVariant } from '../components/DecorativeCardFrame';

interface Props {
  onBack?: () => void;
  onUseFrame?: (variant: FrameVariant) => void;
}

const STYLE_CHIPS: Array<{ label: string; variant: FrameVariant }> = [
  { label: 'Mughal Gold', variant: 'emerald' },
  { label: 'Marigold Holud', variant: 'marigold' },
  { label: 'Jamdani Motif', variant: 'crimson' },
  { label: 'Royal Maroon', variant: 'crimson' },
];

export function AiStudioScreen({ onBack, onUseFrame }: Props) {
  const [prompt, setPrompt] = useState('');
  const [selectedChip, setSelectedChip] = useState('Mughal Gold');
  const [variant, setVariant] = useState<FrameVariant>('emerald');
  const [scrimEnabled, setScrimEnabled] = useState(true);
  const [darkTone, setDarkTone] = useState(true);
  const [freePreviewWatermark, setFreePreviewWatermark] = useState(false);
  const [credits, setCredits] = useState(6);

  return (
    <View style={styles.root}>
      {/* Screen 5 Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>AI Custom Card Studio</Text>
        <View style={styles.creditPill}>
          <Text style={styles.creditPillText}>✦ {credits} Credits</Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Prompt Label + Ref Photo */}
        <View style={styles.labelRow}>
          <Text style={styles.label}>Describe decorative frame (No text baked in)</Text>
          <TouchableOpacity
            onPress={() =>
              Alert.alert(
                'Inspiration Photo',
                'Select a Pinterest or gallery reference photo for Gemini Flash Image style-transfer.'
              )
            }
          >
            <Text style={styles.refPhotoLink}>+ Ref Photo</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          multiline
          value={prompt}
          onChangeText={setPrompt}
          style={styles.promptBox}
        />

        {/* Style Chips */}
        <View style={styles.chipsWrap}>
          {STYLE_CHIPS.map((chip) => {
            const active = selectedChip === chip.label;
            return (
              <TouchableOpacity
                key={chip.label}
                onPress={() => {
                  setSelectedChip(chip.label);
                  setVariant(chip.variant);
                }}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{chip.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Large 9:16 Decorative Arch Canvas */}
        <View style={styles.canvasWrap}>
          <DecorativeCardFrame variant={variant} height={360}>
            {freePreviewWatermark && (
              <View style={styles.watermarkBanner}>
                <Text style={styles.watermarkText}>FREE PREVIEW • WATERMARKED</Text>
              </View>
            )}

            <View
              style={[
                styles.liveScrimCard,
                {
                  backgroundColor: scrimEnabled
                    ? darkTone
                      ? 'rgba(255, 253, 249, 0.94)'
                      : 'rgba(15, 23, 42, 0.85)'
                    : 'transparent',
                  borderColor: scrimEnabled ? '#E5D9B6' : 'transparent',
                },
              ]}
            >
              <Text style={[styles.bismillah, { color: darkTone ? '#0F5C44' : '#FBF4E2' }]}>
                বিসমিল্লাহির রাহমানির রাহিম
              </Text>
              <Text style={[styles.coupleNames, { color: darkTone ? '#18221E' : '#FFFFFF' }]}>
                Your Event Name
              </Text>
              <Text style={[styles.dateText, { color: darkTone ? '#55635D' : '#E2E8F0' }]}>
                Date &amp; Venue (Editable Layer)
              </Text>
              <View style={styles.editablePill}>
                <Text style={styles.editablePillText}>Editable Live Text Layer</Text>
              </View>
            </View>
          </DecorativeCardFrame>
        </View>

        {/* Scrim / Tone / Free Preview Control Strip */}
        <View style={styles.controlStrip}>
          <TouchableOpacity
            style={[styles.ctrlPill, scrimEnabled && styles.ctrlPillActive]}
            onPress={() => setScrimEnabled((s) => !s)}
          >
            <Text style={[styles.ctrlText, scrimEnabled && styles.ctrlTextActive]}>
              Scrim: {scrimEnabled ? 'On' : 'Off'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.ctrlPill}
            onPress={() => setDarkTone((d) => !d)}
          >
            <Text style={styles.ctrlText}>Tone: {darkTone ? 'Dark' : 'Light'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.ctrlPill, freePreviewWatermark && styles.ctrlPillGold]}
            onPress={() => setFreePreviewWatermark((w) => !w)}
          >
            <Text style={[styles.ctrlText, freePreviewWatermark && { color: tokens.colors.goldText }]}>
              {freePreviewWatermark ? 'Unlock HD' : 'Free Preview'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Action Row */}
        <View style={styles.bottomRow}>
          <TouchableOpacity
            style={styles.regenBtn}
            onPress={() => {
              if (credits > 0) setCredits((c) => c - 1);
              Alert.alert('AI Regenerated', 'Generated a fresh decorative border using 1 AI Credit.');
            }}
          >
            <Text style={styles.regenText}>↻ Regenerate (1 Cr)</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.useBtn}
            onPress={() => (onUseFrame ? onUseFrame(variant) : Alert.alert('Frame Selected', 'Applied to your event draft!'))}
          >
            <Text style={styles.useText}>Use This Frame →</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
    backgroundColor: '#FFFFFF',
  },
  backArrow: { fontSize: 16, fontWeight: '700', color: tokens.colors.ink },
  topTitle: { fontSize: 16, fontWeight: '700', color: tokens.colors.ink },
  creditPill: {
    backgroundColor: tokens.colors.goldSoft,
    borderWidth: 1,
    borderColor: '#E8CC7A',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  creditPillText: { fontSize: 11, fontWeight: '700', color: tokens.colors.goldText },
  scroll: { flex: 1 },
  content: { padding: 14, paddingBottom: 28 },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: { fontSize: 12, fontWeight: '700', color: tokens.colors.ink },
  refPhotoLink: { fontSize: 12, fontWeight: '700', color: tokens.colors.brand },
  promptBox: {
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    borderRadius: 12,
    padding: 12,
    minHeight: 72,
    fontSize: 13,
    color: tokens.colors.ink,
    textAlignVertical: 'top',
  },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10, marginBottom: 14 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.surface,
  },
  chipActive: { backgroundColor: tokens.colors.brand, borderColor: tokens.colors.brand },
  chipText: { fontSize: 12, fontWeight: '600', color: tokens.colors.ink },
  chipTextActive: { color: '#FFFFFF' },
  canvasWrap: { marginBottom: 12 },
  watermarkBanner: {
    position: 'absolute',
    top: 14,
    backgroundColor: tokens.colors.goldSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  watermarkText: { fontSize: 10, fontWeight: '800', color: tokens.colors.goldText },
  liveScrimCard: {
    width: '88%',
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 20,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  bismillah: { fontSize: 12, fontWeight: '700', lineHeight: 20 },
  coupleNames: { fontSize: 22, fontWeight: '700', marginTop: 6 },
  dateText: { fontSize: 12, marginTop: 4 },
  editablePill: {
    marginTop: 10,
    backgroundColor: tokens.colors.brandSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  editablePillText: { fontSize: 10, fontWeight: '700', color: tokens.colors.brand },
  controlStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: tokens.colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 8,
    marginBottom: 12,
    gap: 8,
  },
  ctrlPill: {
    flex: 1,
    minHeight: 36,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctrlPillActive: { backgroundColor: tokens.colors.brand, borderColor: tokens.colors.brand },
  ctrlPillGold: { backgroundColor: tokens.colors.goldSoft, borderColor: tokens.colors.goldAccent },
  ctrlText: { fontSize: 12, fontWeight: '700', color: tokens.colors.ink },
  ctrlTextActive: { color: '#FFFFFF' },
  bottomRow: { flexDirection: 'row', gap: 10 },
  regenBtn: {
    flex: 1,
    minHeight: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    backgroundColor: tokens.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  regenText: { fontSize: 13, fontWeight: '700', color: tokens.colors.ink },
  useBtn: {
    flex: 1,
    minHeight: 46,
    borderRadius: 12,
    backgroundColor: tokens.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  useText: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
});
