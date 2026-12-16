import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export type FrameVariant = 'emerald' | 'marigold' | 'crimson' | 'blush';

interface Props {
  variant: FrameVariant;
  width?: number;
  height?: number;
  badge?: string;
  children?: React.ReactNode;
}

const FRAME_STYLES: Record<
  FrameVariant,
  { outerBg: string; border: string; innerBg: string; accent: string; cornerIcon: string }
> = {
  emerald: {
    outerBg: '#0F5C44',
    border: '#C59B27',
    innerBg: '#FFFDF7',
    accent: '#C59B27',
    cornerIcon: '❀',
  },
  marigold: {
    outerBg: '#FFF3C4',
    border: '#D97706',
    innerBg: '#FFFBEB',
    accent: '#B45309',
    cornerIcon: '✿',
  },
  crimson: {
    outerBg: '#6B1429',
    border: '#C59B27',
    innerBg: '#FFF7F8',
    accent: '#C59B27',
    cornerIcon: '❁',
  },
  blush: {
    outerBg: '#F4EAE6',
    border: '#7A9B8E',
    innerBg: '#FDFBF9',
    accent: '#B7796B',
    cornerIcon: '🌿',
  },
};

export function DecorativeCardFrame({ variant, width, height, badge, children }: Props) {
  const palette = FRAME_STYLES[variant];
  const isMini = (width ?? 200) < 90;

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
          },
        ]}
      >
        {children}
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
});
