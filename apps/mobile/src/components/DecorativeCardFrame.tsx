import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type ImageSourcePropType,
} from 'react-native';

export const TEMPLATE_IMAGES: Record<string, ImageSourcePropType> = {
  'sacred-hands-temple': require('../../assets/themes/sacred-hands-temple/cover.png'),
  'royal-crimson-palace': require('../../assets/themes/royal-crimson-palace/cover.png'),
  'crimson-tulip-olive': require('../../assets/themes/crimson-tulip-olive/cover.png'),
  'crimson-satin-curtain': require('../../assets/themes/crimson-satin-curtain/cover.png'),
  'paper-cut-gazebo': require('../../assets/themes/paper-cut-gazebo/cover.png'),
  'bangla-illustrated': require('../../assets/themes/bangla-illustrated/cover.png'),
  'rose-gold': require('../../assets/themes/rose-gold-mughal/cover.png'),
  'ever-after': require('../../assets/themes/ever-after/cover.png'),
  'pearl-arch': require('../../assets/themes/pearl-arch/envelope.jpg'),
  'botanical-curtain': require('../../assets/themes/botanical-curtain/envelope.jpg'),
  'royal-lotus': require('../../assets/themes/royal-lotus/gate-cover.jpg'),
  'lavender-cloud': require('../../assets/themes/dreamy-lavender/sky-clouds-bg.jpg'),
  'tpl-01': require('../../assets/templates/tpl-01-emerald-floral.jpg'),
  'tpl-02': require('../../assets/templates/tpl-02-frosted-blush.jpg'),
  'tpl-03': require('../../assets/templates/tpl-03-indigo-arabesque.jpg'),
  'tpl-04': require('../../assets/templates/tpl-04-palace-botanical.jpg'),
  'tpl-05': require('../../assets/templates/tpl-05-midnight-gold.jpg'),
  'tpl-06': require('../../assets/templates/tpl-06-powder-blue.jpg'),
  'tpl-07': require('../../assets/templates/tpl-07-meadow-wreath.jpg'),
  'tpl-08': require('../../assets/templates/tpl-08-sage-roses.jpg'),
  'tpl-09': require('../../assets/templates/tpl-09-pastel-arch.jpg'),
  'tpl-10': require('../../assets/templates/tpl-10-olive-envelope.jpg'),
};

export type FrameVariant =
  | 'emerald'
  | 'marigold'
  | 'crimson'
  | 'blush'
  | 'midnight'
  | 'indigo'
  | 'powder'
  | 'botanical';

export interface CardPreviewData {
  headerText?: string;
  coupleNames?: string;
  groomName?: string;
  brideName?: string;
  parentsText?: string;
  brideParentsText?: string;
  eventTitle?: string;
  dateText?: string;
  timeText?: string;
  venueText?: string;
}

interface Props {
  variant: FrameVariant;
  templateId?: string;
  width?: number;
  height?: number;
  badge?: string;
  cardSide?: 'cover' | 'inside';
  allowFlip?: boolean;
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
    coverBg: string;
    coverInk: string;
    sealBg: string;
    sealInk: string;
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
    defaultEvent: 'THE WEDDING RECEPTION',
    defaultDate: '18 DEC 2026',
    defaultVenue: 'Gulshan, Dhaka',
    coverBg: '#0B4634',
    coverInk: '#FFFDF7',
    sealBg: '#C59B27',
    sealInk: '#18221E',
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
    defaultEvent: 'GAYE HOLUD & MEHENDI',
    defaultDate: '16 DEC 2026',
    defaultVenue: 'Banani, Dhaka',
    coverBg: '#D97706',
    coverInk: '#FFFBEB',
    sealBg: '#FEF3C7',
    sealInk: '#78350F',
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
    defaultHeader: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    defaultCouple: 'Farhan & Tasnim',
    defaultEvent: 'ROYAL WALIMA DINNER',
    defaultDate: '20 DEC 2026',
    defaultVenue: 'Dhanmondi, Dhaka',
    coverBg: '#540E1F',
    coverInk: '#FFF7F8',
    sealBg: '#C59B27',
    sealInk: '#2D0A14',
  },
  blush: {
    outerBg: '#8FA38D',
    border: '#C59B27',
    innerBg: '#FDFBF9',
    accent: '#9C8357',
    titleInk: '#4A5D49',
    coupleInk: '#2E2421',
    mutedInk: '#6E5D57',
    cornerIcon: '🌿',
    defaultHeader: 'ASSALAMU ALAIKUM',
    defaultCouple: 'Nusrat & Aminul',
    defaultEvent: 'WEDDING CEREMONY',
    defaultDate: '24 APR 2026',
    defaultVenue: 'Uttara, Dhaka',
    coverBg: '#7E917C',
    coverInk: '#FDFBF9',
    sealBg: '#D4B06A',
    sealInk: '#2E2421',
  },
  midnight: {
    outerBg: '#0F172A',
    border: '#D4AF37',
    innerBg: '#131C31',
    accent: '#D4AF37',
    titleInk: '#EAB308',
    coupleInk: '#F8FAFC',
    mutedInk: '#CBD5E1',
    cornerIcon: '✦',
    defaultHeader: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    defaultCouple: 'Furqan & Lina',
    defaultEvent: 'THE WEDDING RECEPTION',
    defaultDate: '26 OCT 2026',
    defaultVenue: 'Radisson Blu, Dhaka',
    coverBg: '#090E1A',
    coverInk: '#F8FAFC',
    sealBg: '#D4AF37',
    sealInk: '#0F172A',
  },
  indigo: {
    outerBg: '#2E1A47',
    border: '#D4AF37',
    innerBg: '#F4F1EA',
    accent: '#B48A3E',
    titleInk: '#2E1A47',
    coupleInk: '#1F1630',
    mutedInk: '#5A4D6E',
    cornerIcon: '۞',
    defaultHeader: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    defaultCouple: 'Abdullah & Tarima',
    defaultEvent: 'THE WEDDING RECEPTION',
    defaultDate: '14 DEC 2026',
    defaultVenue: "Officer's Club, Dhaka",
    coverBg: '#241338',
    coverInk: '#FAF6EE',
    sealBg: '#D4AF37',
    sealInk: '#241338',
  },
  powder: {
    outerBg: '#8FAEC4',
    border: '#E2E8F0',
    innerBg: '#F8FAFC',
    accent: '#64748B',
    titleInk: '#334155',
    coupleInk: '#1E293B',
    mutedInk: '#64748B',
    cornerIcon: '❀',
    defaultHeader: 'IN THE NAME OF ALLAH',
    defaultCouple: 'Airah & Tahseen',
    defaultEvent: 'NIKAH & RECEPTION',
    defaultDate: '26 JUL 2026',
    defaultVenue: 'United Convention, Dhaka',
    coverBg: '#7C9DB5',
    coverInk: '#FFFFFF',
    sealBg: '#CBD5E1',
    sealInk: '#1E293B',
  },
  botanical: {
    outerBg: '#C8D8CE',
    border: '#B89B5E',
    innerBg: '#FFFDF9',
    accent: '#B89B5E',
    titleInk: '#3B5E4C',
    coupleInk: '#1E2923',
    mutedInk: '#5F6F65',
    cornerIcon: '🌸',
    defaultHeader: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    defaultCouple: 'Ornob & Arila',
    defaultEvent: 'THE WEDDING RECEPTION',
    defaultDate: '22 DEC 2026',
    defaultVenue: 'Radisson Blu, Dhaka',
    coverBg: '#E6DDD0',
    coverInk: '#3B5E4C',
    sealBg: '#C59B27',
    sealInk: '#FFFDF9',
  },
};

function extractMonogram(coupleText: string): string {
  const parts = coupleText
    .split(/&|\+|ও|with/i)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]?.toUpperCase() ?? 'D'} & ${parts[1][0]?.toUpperCase() ?? 'L'}`;
  }
  return coupleText.slice(0, 2).toUpperCase() || 'DL';
}

function splitCoupleNames(coupleText: string): { first: string; second: string | null } {
  const parts = coupleText
    .split(/\s*(?:&|\+|ও|\bwith\b)\s*/i)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return { first: parts[0], second: parts[1] };
  }
  return { first: coupleText, second: null };
}

export function DecorativeCardFrame({
  variant,
  templateId,
  width,
  height,
  badge,
  cardSide = 'inside',
  allowFlip = false,
  previewData,
  children,
}: Props) {
  const [flippedSide, setFlippedSide] = useState<'cover' | 'inside'>(cardSide);
  const activeSide = allowFlip ? flippedSide : cardSide;

  const palette = FRAME_STYLES[variant];
  const templateImg = templateId ? TEMPLATE_IMAGES[templateId] : undefined;
  const isMini = (width ?? 200) < 90;
  const isCompact = !isMini && (height ?? 240) <= 215;

  const isTemplatePlaceholder = !previewData;
  const showRawTemplatePhoto =
    Boolean(templateImg) && isTemplatePlaceholder && !children && !isMini;

  const headerText = previewData?.headerText?.trim() || '';
  const coupleNames = previewData?.coupleNames || 'Groom & Bride';
  const split = splitCoupleNames(coupleNames);
  const groomName = isTemplatePlaceholder
    ? 'Groom Name'
    : previewData?.groomName || split.first;
  const brideName = isTemplatePlaceholder
    ? 'Bride Name'
    : previewData?.brideName || split.second;
  const parentsText = previewData?.parentsText;
  const brideParentsText = previewData?.brideParentsText;
  const eventTitle = previewData?.eventTitle || palette.defaultEvent;
  const dateText = isTemplatePlaceholder
    ? 'Event Date'
    : previewData?.dateText || palette.defaultDate;
  const timeText = isTemplatePlaceholder
    ? 'Time'
    : previewData?.timeText || '7:00 PM';
  const venueText = isTemplatePlaceholder
    ? 'Venue Location'
    : previewData?.venueText || palette.defaultVenue;
  const monogram = isTemplatePlaceholder
    ? '✦'
    : extractMonogram(brideName ? `${groomName} & ${brideName}` : coupleNames);

  const Wrapper: React.ComponentType<any> = allowFlip ? TouchableOpacity : View;
  const wrapperProps = allowFlip
    ? {
        activeOpacity: 0.9,
        onPress: () => setFlippedSide((s) => (s === 'cover' ? 'inside' : 'cover')),
      }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      style={[
        styles.outer,
        {
          backgroundColor: showRawTemplatePhoto
            ? palette.innerBg
            : activeSide === 'cover'
            ? palette.coverBg
            : palette.outerBg,
          borderColor: palette.border,
          ...(width ? { width } : { width: '100%' }),
          ...(height ? { height } : { aspectRatio: 5 / 7 }),
          padding: showRawTemplatePhoto ? 0 : isMini ? 4 : 10,
          borderRadius: isMini ? 10 : 14,
          overflow: 'hidden',
        },
      ]}
    >
      {/* Template photo: full-view 5:7 in template gallery, cover background when overlaid */}
      {templateImg && !isMini && (
        <Image
          source={templateImg}
          style={
            showRawTemplatePhoto
              ? { width: '100%', height: '100%' }
              : StyleSheet.absoluteFillObject
          }
          resizeMode={showRawTemplatePhoto ? 'contain' : 'cover'}
        />
      )}

      {/* Decorative Corner Motifs */}
      {!isMini && !showRawTemplatePhoto && (
        <>
          <Text style={[styles.cornerTL, { color: palette.accent }]}>{palette.cornerIcon}</Text>
          <Text style={[styles.cornerTR, { color: palette.accent }]}>{palette.cornerIcon}</Text>
          <Text style={[styles.cornerBL, { color: palette.accent }]}>{palette.cornerIcon}</Text>
          <Text style={[styles.cornerBR, { color: palette.accent }]}>{palette.cornerIcon}</Text>
        </>
      )}

      {showRawTemplatePhoto ? null : activeSide === 'cover' && !isMini && !children ? (
        /* Outer Cover / Envelope View */
        <View
          style={[
            styles.coverInner,
            {
              borderColor: palette.border,
              backgroundColor: palette.coverBg,
              paddingHorizontal: isCompact ? 10 : 18,
              paddingVertical: isCompact ? 12 : 18,
            },
          ]}
        >
          {/* Envelope V-flap accent lines */}
          <View style={[styles.coverTopArch, { borderColor: palette.border }]} />

          <Text
            style={[
              styles.coverSaveDate,
              { color: palette.accent, fontSize: isCompact ? 7.5 : 9.5 },
            ]}
          >
            DAWATLINK INVITATION
          </Text>

          {/* Wax Seal Monogram */}
          <View
            style={[
              styles.waxSeal,
              {
                backgroundColor: palette.sealBg,
                borderColor: palette.border,
                width: isCompact ? 42 : 56,
                height: isCompact ? 42 : 56,
                borderRadius: isCompact ? 21 : 28,
              },
            ]}
          >
            <Text
              style={[
                styles.waxSealText,
                { color: palette.sealInk, fontSize: isCompact ? 11 : 14 },
              ]}
            >
              {monogram}
            </Text>
          </View>

          <Text
            style={[
              styles.coverCouple,
              { color: palette.coverInk, fontSize: isCompact ? 13 : 18 },
            ]}
            numberOfLines={2}
          >
            {brideName ? `${groomName} & ${brideName}` : coupleNames}
          </Text>

          <View style={[styles.coverRule, { backgroundColor: palette.accent }]} />

          <Text
            style={[
              styles.coverDate,
              { color: palette.coverInk, fontSize: isCompact ? 8.5 : 10.5 },
            ]}
            numberOfLines={1}
          >
            {dateText.toUpperCase()}
          </Text>

          {allowFlip && (
            <View style={[styles.flipHintPill, { borderColor: palette.accent }]}>
              <Text style={[styles.flipHintText, { color: palette.coverInk }]}>
                Tap to Open Card ✦
              </Text>
            </View>
          )}
        </View>
      ) : (
        /* Inner Mughal Arch Canvas (Inside Card) */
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
              paddingTop: isMini ? 4 : isCompact ? 14 : 16,
              paddingBottom: isMini ? 4 : isCompact ? 8 : 14,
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
              <View style={[styles.cardBody, isCompact && { gap: 2 }]}>
                {headerText ? (
                  <Text
                    style={[
                      styles.cardHeader,
                      { color: palette.titleInk, fontSize: isCompact ? 7.5 : 10.5 },
                    ]}
                    numberOfLines={1}
                  >
                    {headerText}
                  </Text>
                ) : null}

                <View style={styles.ornamentRow}>
                  <View style={[styles.ruleLine, { backgroundColor: palette.accent }]} />
                  <Text style={[styles.ornamentGlyph, { color: palette.accent }]}>❖</Text>
                  <View style={[styles.ruleLine, { backgroundColor: palette.accent }]} />
                </View>

                <Text
                  style={[
                    styles.parentsLine,
                    { color: palette.mutedInk, fontSize: isCompact ? 7 : 8.8 },
                  ]}
                  numberOfLines={2}
                >
                  {parentsText
                    ? `${parentsText}\nCORDIALLY INVITE YOU TO`
                    : 'TOGETHER WITH THEIR FAMILIES\nCORDIALLY INVITE YOU TO'}
                </Text>

                <Text
                  style={[
                    styles.eventHeading,
                    { color: palette.titleInk, fontSize: isCompact ? 7.5 : 9.5 },
                  ]}
                  numberOfLines={1}
                >
                  {eventTitle.toUpperCase()}
                </Text>

                {/* Classic Groom WITH Bride Typography */}
                {brideName ? (
                  <View style={styles.coupleBlock}>
                    <Text
                      style={[
                        styles.coupleMain,
                        {
                          color: isTemplatePlaceholder ? palette.mutedInk : palette.coupleInk,
                          fontSize: isCompact ? 11.5 : 18,
                          lineHeight: isCompact ? 14 : 22,
                          fontStyle: isTemplatePlaceholder ? 'italic' : 'normal',
                          opacity: isTemplatePlaceholder ? 0.8 : 1,
                        },
                      ]}
                      numberOfLines={1}
                    >
                      {groomName}
                    </Text>
                    <Text
                      style={[
                        styles.withWord,
                        { color: palette.accent, fontSize: isCompact ? 6.5 : 8.5 },
                      ]}
                    >
                      WITH
                    </Text>
                    <Text
                      style={[
                        styles.coupleMain,
                        {
                          color: isTemplatePlaceholder ? palette.mutedInk : palette.coupleInk,
                          fontSize: isCompact ? 11.5 : 18,
                          lineHeight: isCompact ? 14 : 22,
                          fontStyle: isTemplatePlaceholder ? 'italic' : 'normal',
                          opacity: isTemplatePlaceholder ? 0.8 : 1,
                        },
                      ]}
                      numberOfLines={1}
                    >
                      {brideName}
                    </Text>
                  </View>
                ) : (
                  <Text
                    style={[
                      styles.coupleMain,
                      {
                        color: palette.coupleInk,
                        fontSize: isCompact ? 13.5 : 19,
                        lineHeight: isCompact ? 17 : 24,
                      },
                    ]}
                    numberOfLines={2}
                  >
                    {groomName}
                  </Text>
                )}

                {brideParentsText ? (
                  <Text
                    style={[
                      styles.parentsLine,
                      { color: palette.mutedInk, fontSize: isCompact ? 6.8 : 8.2 },
                    ]}
                    numberOfLines={1}
                  >
                    {brideParentsText}
                  </Text>
                ) : null}

                {/* Split Date | Time Block */}
                <View style={[styles.dateTimeSplit, { borderColor: palette.accent }]}>
                  <Text
                    style={[
                      styles.splitText,
                      { color: palette.coupleInk, fontSize: isCompact ? 8 : 9.5 },
                    ]}
                    numberOfLines={1}
                  >
                    {dateText}
                  </Text>
                  <View style={[styles.splitDivider, { backgroundColor: palette.accent }]} />
                  <Text
                    style={[
                      styles.splitText,
                      { color: palette.coupleInk, fontSize: isCompact ? 8 : 9.5 },
                    ]}
                    numberOfLines={1}
                  >
                    {timeText}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.dateVenueLine,
                    { color: palette.titleInk, fontSize: isCompact ? 8 : 9.8, fontWeight: '700' },
                  ]}
                  numberOfLines={1}
                >
                  {venueText}
                </Text>

                {allowFlip && (
                  <Text style={[styles.tapFlipSmall, { color: palette.mutedInk }]}>
                    Tap card to view Cover
                  </Text>
                )}
              </View>
            ))}
        </View>
      )}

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
    </Wrapper>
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
  coverInner: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    position: 'relative',
    overflow: 'hidden',
  },
  coverTopArch: {
    position: 'absolute',
    top: -40,
    width: '120%',
    height: 75,
    borderBottomWidth: 1,
    borderRadius: 100,
    opacity: 0.45,
  },
  coverSaveDate: {
    fontWeight: '700',
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  waxSeal: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 2,
  },
  waxSealText: {
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  coverCouple: {
    fontWeight: '800',
    textAlign: 'center',
  },
  coverRule: {
    width: 36,
    height: 1.5,
    opacity: 0.8,
  },
  coverDate: {
    fontWeight: '600',
    letterSpacing: 1,
    textAlign: 'center',
  },
  flipHintPill: {
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
  },
  flipHintText: {
    fontSize: 9,
    fontWeight: '700',
  },
  eventHeading: {
    fontWeight: '700',
    letterSpacing: 0.9,
    textAlign: 'center',
    marginTop: 1,
  },
  coupleBlock: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 1,
  },
  withWord: {
    fontWeight: '700',
    letterSpacing: 1.4,
    marginVertical: 1,
  },
  dateTimeSplit: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: 3,
    paddingHorizontal: 8,
    marginVertical: 2,
  },
  splitText: {
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  splitDivider: {
    width: 1,
    height: 11,
    opacity: 0.75,
  },
  tapFlipSmall: {
    fontSize: 8.5,
    marginTop: 2,
    fontWeight: '600',
  },
});
