import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const DREAMY_ENVELOPE_IMG = require('../../assets/themes/dreamy-lavender/envelope-bg.jpg');
const DREAMY_SKY_IMG = require('../../assets/themes/dreamy-lavender/sky-clouds-bg.jpg');

export type AnimationStyleKey =
  | 'dreamy_lavender'
  | 'royal_emerald'
  | 'marigold_holud'
  | 'midnight_shimmer';

export const ANIMATION_STYLES: Array<{
  id: AnimationStyleKey;
  label: string;
  desc: string;
  envBg: string;
  flapBg: string;
  sealBg: string;
  sealInk: string;
  skyTop: string;
  skyBottom: string;
  ink: string;
  accent: string;
  particle: string;
}> = [
  {
    id: 'dreamy_lavender',
    label: 'Dreamy Clouds ✨',
    desc: 'Lavender wax-seal envelope, floating clouds & dove',
    envBg: '#C6B6E8',
    flapBg: '#D8CEF2',
    sealBg: '#F6CFE0',
    sealInk: '#7D4660',
    skyTop: '#B39DDB',
    skyBottom: '#F3D9E5',
    ink: '#2B1F47',
    accent: '#6B4EAE',
    particle: '🕊️',
  },
  {
    id: 'royal_emerald',
    label: 'Emerald Wax Seal',
    desc: 'Deep emerald & gold seal with falling rose petals',
    envBg: '#0B4D38',
    flapBg: '#126349',
    sealBg: '#C59B27',
    sealInk: '#18221E',
    skyTop: '#0B4D38',
    skyBottom: '#FFFDF7',
    ink: '#18221E',
    accent: '#0F5C44',
    particle: '🌸',
  },
  {
    id: 'marigold_holud',
    label: 'Marigold Petals',
    desc: 'Warm saffron envelope with drifting marigold petals',
    envBg: '#B45309',
    flapBg: '#D97706',
    sealBg: '#FEF3C7',
    sealInk: '#78350F',
    skyTop: '#FDE68A',
    skyBottom: '#FFFBEB',
    ink: '#451A03',
    accent: '#B45309',
    particle: '🌼',
  },
  {
    id: 'midnight_shimmer',
    label: 'Midnight Shimmer',
    desc: 'Navy & gold crest with sparkling starlight reveal',
    envBg: '#0F172A',
    flapBg: '#1E293B',
    sealBg: '#D4AF37',
    sealInk: '#0F172A',
    skyTop: '#0F172A',
    skyBottom: '#1E293B',
    ink: '#F8FAFC',
    accent: '#D4AF37',
    particle: '✦',
  },
];

interface Props {
  visible: boolean;
  animStyle: AnimationStyleKey;
  groomName: string;
  brideName: string;
  eventTitle: string;
  dateText: string;
  timeText: string;
  venueText: string;
  mapsUrl?: string;
  onClose: () => void;
}

function getInitials(groom: string, bride: string): string {
  const g = groom.trim()[0]?.toUpperCase() || 'G';
  const b = bride.trim()[0]?.toUpperCase() || 'B';
  return `${g} & ${b}`;
}

export function AnimatedCardPreviewModal({
  visible,
  animStyle,
  groomName,
  brideName,
  eventTitle,
  dateText,
  timeText,
  venueText,
  mapsUrl,
  onClose,
}: Props) {
  const [opened, setOpened] = useState(false);

  const sealScale = useRef(new Animated.Value(1)).current;
  const cloudDrift = useRef(new Animated.Value(0)).current;
  const particleY = useRef(new Animated.Value(0)).current;
  const seq1 = useRef(new Animated.Value(0)).current;
  const seq2 = useRef(new Animated.Value(0)).current;
  const seq3 = useRef(new Animated.Value(0)).current;
  const seq4 = useRef(new Animated.Value(0)).current;

  const theme = ANIMATION_STYLES.find((s) => s.id === animStyle) ?? ANIMATION_STYLES[0];

  useEffect(() => {
    if (!visible) {
      setOpened(false);
      return;
    }
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(sealScale, { toValue: 1.08, duration: 900, useNativeDriver: true }),
        Animated.timing(sealScale, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [visible, sealScale]);

  useEffect(() => {
    if (!opened) {
      seq1.setValue(0);
      seq2.setValue(0);
      seq3.setValue(0);
      seq4.setValue(0);
      return;
    }

    Animated.stagger(260, [
      Animated.timing(seq1, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(seq2, { toValue: 1, duration: 550, useNativeDriver: true }),
      Animated.timing(seq3, { toValue: 1, duration: 550, useNativeDriver: true }),
      Animated.timing(seq4, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();

    const drift = Animated.loop(
      Animated.sequence([
        Animated.timing(cloudDrift, { toValue: 18, duration: 3200, useNativeDriver: true }),
        Animated.timing(cloudDrift, { toValue: -14, duration: 3200, useNativeDriver: true }),
      ])
    );
    const fall = Animated.loop(
      Animated.sequence([
        Animated.timing(particleY, { toValue: 1, duration: 4200, useNativeDriver: true }),
        Animated.timing(particleY, { toValue: 0, duration: 0, useNativeDriver: true }),
      ])
    );
    drift.start();
    fall.start();
    return () => {
      drift.stop();
      fall.stop();
    };
  }, [opened, cloudDrift, particleY, seq1, seq2, seq3, seq4]);

  const gDisplay = groomName.trim() || 'Groom Name';
  const bDisplay = brideName.trim() || 'Bride Name';
  const initials = getInitials(gDisplay, bDisplay);

  const particleTranslateY = particleY.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, 280],
  });

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.phoneFrame}>
          {/* Top Bar */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Live Animation Preview · {theme.label}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
          </View>

          {!opened ? (
            /* Scene 1: Animated Wax-Seal Envelope */
            <View style={[styles.envelopeStage, { backgroundColor: theme.envBg }]}>
              {animStyle === 'dreamy_lavender' ? (
                <Image
                  source={DREAMY_ENVELOPE_IMG}
                  style={StyleSheet.absoluteFillObject}
                  resizeMode="cover"
                />
              ) : (
                <View style={[styles.flapTriangle, { backgroundColor: theme.flapBg }]} />
              )}

              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setOpened(true)}
                style={styles.envelopeTapArea}
              >
                <Animated.View
                  style={[
                    styles.waxSeal,
                    {
                      backgroundColor: theme.sealBg,
                      transform: [{ scale: sealScale }],
                    },
                  ]}
                >
                  <Text style={[styles.waxInitials, { color: theme.sealInk }]}>{initials}</Text>
                </Animated.View>
                {animStyle !== 'dreamy_lavender' && (
                  <>
                    <Text style={[styles.envCouple, { color: '#FFFFFF' }]}>
                      {gDisplay} &amp; {bDisplay}
                    </Text>
                    <Text style={[styles.envTapHint, { color: '#E2E8F0' }]}>
                      Tap the wax seal to open ✨
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          ) : (
            /* Scene 2: Painted Sky Clouds / Petals + Sequential Custom Info Reveal */
            <View style={{ flex: 1, position: 'relative' }}>
              {animStyle === 'dreamy_lavender' && (
                <Image
                  source={DREAMY_SKY_IMG}
                  style={StyleSheet.absoluteFillObject}
                  resizeMode="cover"
                />
              )}
              <ScrollView
                style={[
                  styles.cardStage,
                  {
                    backgroundColor:
                      animStyle === 'dreamy_lavender' ? 'transparent' : theme.skyBottom,
                  },
                ]}
                contentContainerStyle={styles.cardStageContent}
              >
                {animStyle !== 'dreamy_lavender' && (
                  <Animated.View
                    style={[
                      styles.cloudBlob,
                      {
                        backgroundColor: theme.skyTop,
                        transform: [{ translateX: cloudDrift }],
                      },
                    ]}
                  />
                )}
              <Animated.Text
                style={[
                  styles.floatingParticle,
                  {
                    transform: [
                      { translateY: particleTranslateY },
                      { translateX: cloudDrift },
                    ],
                  },
                ]}
              >
                {theme.particle}
              </Animated.Text>

              <Animated.Text
                style={[
                  styles.joyfulLabel,
                  {
                    color: theme.accent,
                    opacity: seq1,
                    transform: [
                      {
                        translateY: seq1.interpolate({
                          inputRange: [0, 1],
                          outputRange: [12, 0],
                        }),
                      },
                    ],
                  },
                ]}
              >
                WE JOYFULLY INVITE YOU TO {eventTitle.toUpperCase()}
              </Animated.Text>

              <Animated.Text
                style={[
                  styles.scriptName,
                  {
                    color: theme.ink,
                    opacity: seq2,
                    transform: [
                      {
                        translateY: seq2.interpolate({
                          inputRange: [0, 1],
                          outputRange: [14, 0],
                        }),
                      },
                    ],
                  },
                ]}
              >
                {gDisplay}
              </Animated.Text>

              <Animated.Text style={[styles.amp, { color: theme.accent, opacity: seq3 }]}>
                &amp;
              </Animated.Text>

              <Animated.Text
                style={[
                  styles.scriptName,
                  {
                    color: theme.ink,
                    opacity: seq3,
                    transform: [
                      {
                        translateY: seq3.interpolate({
                          inputRange: [0, 1],
                          outputRange: [14, 0],
                        }),
                      },
                    ],
                  },
                ]}
              >
                {bDisplay}
              </Animated.Text>

              {/* Dynamic Date, Venue & Google Maps Card */}
              <Animated.View style={[styles.venueCard, { opacity: seq4 }]}>
                <Text style={styles.venueDate}>
                  📅 {dateText || '18 Dec 2026'} · {timeText || '7:00 PM'}
                </Text>
                <Text style={styles.venueTitle}>📍 {venueText || 'Dhaka, Bangladesh'}</Text>
                <View style={styles.mapMock}>
                  <Text style={styles.mapMockText}>
                    🗺️ Google Maps Pin · {venueText || 'Dhaka'}
                  </Text>
                  {mapsUrl ? (
                    <Text style={styles.mapUrlPreview} numberOfLines={1}>
                      {mapsUrl}
                    </Text>
                  ) : null}
                </View>
                <View style={styles.ctaRow}>
                  <View style={[styles.ctaPrimary, { backgroundColor: theme.accent }]}>
                    <Text style={styles.ctaPrimaryText}>GET DIRECTIONS</Text>
                  </View>
                  <View style={styles.ctaOutline}>
                    <Text style={styles.ctaOutlineText}>ADD TO CALENDAR</Text>
                  </View>
                </View>
              </Animated.View>

              <TouchableOpacity
                onPress={() => setOpened(false)}
                style={styles.replayBtn}
              >
                <Text style={styles.replayBtnText}>↺ Replay Envelope Animation</Text>
              </TouchableOpacity>
              </ScrollView>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  phoneFrame: {
    width: '100%',
    maxWidth: 390,
    height: 580,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E2DFD7',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#18221E',
  },
  modalTitle: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  envelopeStage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: 20,
  },
  flapTriangle: {
    position: 'absolute',
    top: -120,
    width: 420,
    height: 260,
    borderBottomLeftRadius: 210,
    borderBottomRightRadius: 210,
    opacity: 0.9,
  },
  envelopeTapArea: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
    marginTop: 24,
  },
  waxSeal: {
    width: 82,
    height: 82,
    borderRadius: 41,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.85)',
    marginBottom: 18,
  },
  waxInitials: { fontSize: 20, fontWeight: '800', letterSpacing: 1 },
  envCouple: { fontSize: 22, fontWeight: '800', textAlign: 'center' },
  envTapHint: { fontSize: 13, fontWeight: '600', marginTop: 10 },
  cardStage: { flex: 1, position: 'relative' },
  cardStageContent: {
    padding: 22,
    alignItems: 'center',
    minHeight: 510,
    justifyContent: 'center',
  },
  cloudBlob: {
    position: 'absolute',
    top: -30,
    width: 320,
    height: 120,
    borderRadius: 90,
    opacity: 0.45,
  },
  floatingParticle: {
    position: 'absolute',
    top: 24,
    right: 34,
    fontSize: 22,
    zIndex: 2,
  },
  joyfulLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.6,
    textAlign: 'center',
    marginBottom: 12,
  },
  scriptName: {
    fontSize: 30,
    fontWeight: '800',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  amp: { fontSize: 18, fontWeight: '700', marginVertical: 4 },
  venueCard: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    padding: 14,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E2DFD7',
    alignItems: 'center',
  },
  venueDate: { fontSize: 12, fontWeight: '700', color: '#18221E', marginBottom: 4 },
  venueTitle: { fontSize: 13, fontWeight: '800', color: '#0F5C44', marginBottom: 10 },
  mapMock: {
    width: '100%',
    backgroundColor: '#E6F2EE',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  mapMockText: { fontSize: 11.5, fontWeight: '700', color: '#0F5C44' },
  mapUrlPreview: { fontSize: 10, color: '#55635D', marginTop: 2 },
  ctaRow: { flexDirection: 'row', gap: 8, width: '100%' },
  ctaPrimary: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
  },
  ctaPrimaryText: { color: '#FFFFFF', fontSize: 10.5, fontWeight: '800' },
  ctaOutline: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#94A3B8',
    alignItems: 'center',
  },
  ctaOutlineText: { color: '#18221E', fontSize: 10.5, fontWeight: '700' },
  replayBtn: {
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  replayBtnText: { fontSize: 11.5, fontWeight: '700', color: '#18221E' },
});
