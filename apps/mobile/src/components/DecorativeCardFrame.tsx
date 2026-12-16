import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export type FrameVariant = 'emerald' | 'marigold' | 'crimson' | 'blush';

export interface CardPreviewData {
  headerText?: string;
  coupleNames?: string;
  parentsText?: string;
  eventTitle?: string;
  dateText?: string;
  venueText?: string;
}

interface Props {
  variant: FrameVariant;
  width?: number;
  height?: number;
  badge?: string;
  previewData?: CardPreviewData;
  children?: React.ReactNode;
}

const FRAME_STYLES: Record<
  FrameVariant,
  {
    outerBg: string;
    border: string;
    innerBg: string;
    accent: string;
    titleInk: string;
    coupleInk: string;
    mutedInk: string;
    cornerIcon: string;
    defaultHeader: string;
    defaultCouple: string;
    defaultEvent: string;
    defaultDate: string;
    defaultVenue: string;
  }
> = {
  emerald: {
    outerBg: '#0F5C44',
    border: '#C59B27',
    innerBg: '#FFFDF7',
    accent: '#C59B27',
    titleInk: '#0F5C44',
    coupleInk: '#18221E',
    mutedInk: '#55635D',
    cornerIcon: '❀',
    defaultHeader: 'বিসমিল্লাহির রাহমানির রাহিম',
    defaultCouple: 'Rafiul & Nusrat',
    defaultEvent: 'Nikah & Wedding Reception',
    defaultDate: '18 Dec 2026 · 7:00 PM',
    defaultVenue: 'Gulshan, Dhaka',
  },
  marigold: {
    outerBg: '#FFF3C4',
    border: '#D97706',
    innerBg: '#FFFBEB',
    accent: '#B45309',
    titleInk: '#B45309',
    coupleInk: '#451A03',
    mutedInk: '#78350F',
    cornerIcon: '✿',
    defaultHeader: 'শুভ গায়ে হলুদ',
    defaultCouple: 'Ayaan & Mehezabin',
    defaultEvent: 'Gaye Holud & Mehendi',
    defaultDate: '16 Dec 2026 · 5:30 PM',
    defaultVenue: 'Banani, Dhaka',
  },
  crimson: {
    outerBg: '#6B1429',
    border: '#C59B27',
    innerBg: '#FFF7F8',
    accent: '#C59B27',
    titleInk: '#6B1429',
    coupleInk: '#2D0A14',
    mutedInk: '#6E3B46',
    cornerIcon: '❁',
    defaultHeader: 'WALIMA INVITATION',
    defaultCouple: 'Farhan & Tasnim',
    defaultEvent: 'Royal Walima Dinner',
    defaultDate: '20 Dec 2026 · 7:30 PM',
    defaultVenue: 'Dhanmondi, Dhaka',
  },
  blush: {
    outerBg: '#F4EAE6',
    border: '#7A9B8E',
    innerBg: '#FDFBF9',
    accent: '#B7796B',
    titleInk: '#5C7A6E',
    coupleInk: '#2E2421',
    mutedInk: '#6E5D57',
    cornerIcon: '🌿',
    defaultHeader: 'CORDIALLY INVITED',
    defaultCouple: 'Baby Ayaan',
    defaultEvent: 'Aqeeqah & Celebration',
    defaultDate: '25 Dec 2026 · 1:00 PM',
    defaultVenue: 'Uttara, Dhaka',
  },
};

export function DecorativeCardFrame({
  variant,
  width,
  height,
  badge,
  previewData,
  children,
}: Props) {
  const palette = FRAME_STYLES[variant];
  const isMini = (width ?? 200) < 90;
  const isCompact = !isMini && (height ?? 240) <= 210;

  const headerText = previewData?.headerText || palette.defaultHeader;
  const coupleNames = previewData?.coupleNames || palette.defaultCouple;
  const parentsText = previewData?.parentsText;
  const eventTitle = previewData?.eventTitle || palette.defaultEvent;
  const dateText = previewData?.dateText || palette.defaultDate;
  const venueText = previewData?.venueText || palette.defaultVenue;

  return (
    <View
      style={[
        styles.outer,
        {
          backgroundColor: palette.outerBg,
          borderColor: palette.border,
          ...(width ? { width } : {}),
          ...(height ? { height } : {}),
          padding: isMini ? 4 : 10,
          borderRadius: isMini ? 10 : 14,
        },
      ]}
    >
      {/* Decorative Corner Motifs */}
      {!isMini && (
        <>
          <Text style={[styles.cornerTL, { color: palette.accent }]}>{palette.cornerIcon}</Text>
          <Text style={[styles.cornerTR, { color: palette.accent }]}>{palette.cornerIcon}</Text>
          <Text style={[styles.cornerBL, { color: palette.accent }]}>{palette.cornerIcon}</Text>
          <Text style={[styles.cornerBR, { color: palette.accent }]}>{palette.cornerIcon}</Text>
        </>
      )}

      {/* Inner Mughal Arch Canvas */}
      <View
        style={[
          styles.archInner,
          {
            backgroundColor: palette.innerBg,
            borderColor: palette.border,
            borderTopLeftRadius: isMini ? 22 : 68,
            borderTopRightRadius: isMini ? 22 : 68,
            borderBottomLeftRadius: isMini ? 6 : 12,
            borderBottomRightRadius: isMini ? 6 : 12,
            paddingHorizontal: isMini ? 4 : isCompact ? 10 : 16,
            paddingVertical: isMini ? 4 : isCompact ? 10 : 14,
          },
        ]}
      >
        {children ??
          (isMini ? (
            <View style={styles.miniInner}>
              <Text style={[styles.miniOrnament, { color: palette.accent }]}>✦</Text>
              <Text
                style={[styles.miniCouple, { color: palette.coupleInk }]}
                numberOfLines={2}
              >
                {coupleNames}
              </Text>
              <View style={[styles.miniRule, { backgroundColor: palette.accent }]} />
              <Text style={[styles.miniEvent, { color: palette.titleInk }]} numberOfLines={1}>
                {eventTitle}
              </Text>
            </View>
          ) : (
            <View style={styles.cardBody}>
              <Text
                style={[
                  styles.cardHeader,
                  { color: palette.titleInk, fontSize: isCompact ? 8.5 : 11 },
                ]}
                numberOfLines={1}
              >
                {headerText}
              </Text>

              <View style={styles.ornamentRow}>
                <View style={[styles.ruleLine, { backgroundColor: palette.accent }]} />
                <Text style={[styles.ornamentGlyph, { color: palette.accent }]}>❖</Text>
                <View style={[styles.ruleLine, { backgroundColor: palette.accent }]} />
              </View>

              {parentsText ? (
                <Text
                  style={[
                    styles.parentsLine,
                    { color: palette.mutedInk, fontSize: isCompact ? 8 : 10 },
                  ]}
                  numberOfLines={2}
                >
                  {parentsText}
                </Text>
              ) : (
                <Text
                  style={[
                    styles.inviteLabel,
                    { color: palette.mutedInk, fontSize: isCompact ? 8 : 10 },
                  ]}
                  numberOfLines={1}
                >
                  TOGETHER WITH THEIR FAMILIES
                </Text>
              )}

              <Text
                style={[
                  styles.coupleMain,
                  {
                    color: palette.coupleInk,
                    fontSize: isCompact ? 14 : 20,
                    lineHeight: isCompact ? 18 : 25,
                  },
                ]}
                numberOfLines={2}
              >
                {coupleNames}
              </Text>

              <View
                style={[
                  styles.eventBadge,
                  {
                    borderColor: palette.accent,
                    paddingHorizontal: isCompact ? 8 : 12,
                    paddingVertical: isCompact ? 2 : 4,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.eventBadgeText,
                    { color: palette.titleInk, fontSize: isCompact ? 8.5 : 10.5 },
                  ]}
                  numberOfLines={1}
                >
                  {eventTitle}
                </Text>
              </View>

              <Text
                style={[
                  styles.dateVenueLine,
                  { color: palette.mutedInk, fontSize: isCompact ? 8.5 : 10.5 },
                ]}
                numberOfLines={1}
              >
                {dateText}
              </Text>
              <Text
                style={[
                  styles.dateVenueLine,
                  { color: palette.titleInk, fontSize: isCompact ? 8.5 : 10.5, fontWeight: '600' },
                ]}
                numberOfLines={1}
              >
                {venueText}
              </Text>
            </View>
          ))}
      </View>

      {badge && (
        <View
          style={[
            styles.badge,
            badge === 'Free' ? styles.badgeFree : styles.badgePremium,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              badge === 'Free' ? styles.badgeTextFree : styles.badgeTextPremium,
            ]}
          >
            {badge}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    borderWidth: 1.5,
    position: 'relative',
    overflow: 'hidden',
  },
  archInner: {
    flex: 1,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
  },
  cornerTL: { position: 'absolute', top: 4, left: 6, fontSize: 14, zIndex: 2 },
  cornerTR: { position: 'absolute', top: 4, right: 6, fontSize: 14, zIndex: 2 },
  cornerBL: { position: 'absolute', bottom: 4, left: 6, fontSize: 14, zIndex: 2 },
  cornerBR: { position: 'absolute', bottom: 4, right: 6, fontSize: 14, zIndex: 2 },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    zIndex: 5,
  },
  badgeFree: { backgroundColor: '#E6F2EE' },
  badgePremium: { backgroundColor: '#FBF4E2', borderWidth: 1, borderColor: '#E5C76B' },
  badgeText: { fontSize: 10, fontWeight: '700' },
  badgeTextFree: { color: '#0F5C44' },
  badgeTextPremium: { color: '#8A6200' },
  miniInner: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingHorizontal: 2,
  },
  miniOrnament: { fontSize: 8, fontWeight: '700' },
  miniCouple: {
    fontSize: 8.5,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 10.5,
  },
  miniRule: { width: 18, height: 1, marginVertical: 1, opacity: 0.7 },
  miniEvent: { fontSize: 6.5, fontWeight: '700', textAlign: 'center' },
  cardBody: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  cardHeader: {
    fontWeight: '700',
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  ornamentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    width: '68%',
    marginVertical: 1,
  },
  ruleLine: { flex: 1, height: 1, opacity: 0.65 },
  ornamentGlyph: { fontSize: 9 },
  inviteLabel: {
    fontWeight: '600',
    letterSpacing: 0.8,
    textAlign: 'center',
  },
  parentsLine: {
    fontWeight: '500',
    textAlign: 'center',
    paddingHorizontal: 4,
  },
  coupleMain: {
    fontWeight: '800',
    textAlign: 'center',
    marginVertical: 2,
  },
  eventBadge: {
    borderWidth: 1,
    borderRadius: 999,
    marginVertical: 2,
    backgroundColor: 'rgba(197, 155, 39, 0.08)',
  },
  eventBadgeText: {
    fontWeight: '700',
    textAlign: 'center',
  },
  dateVenueLine: {
    textAlign: 'center',
  },
});
