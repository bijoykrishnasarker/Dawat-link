import React from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { Ornament } from './Ornament';

export type CardDesign = keyof typeof tokens.cards;

// Every measure is a share of the card width, taken from the 169 px thumbnail on the canvas.
const DRAWN_WIDTH = 169;
const BENGALI = /[\u0980-\u09FF]/;

interface CardArtProps {
  design: CardDesign;
  width: number;
  height: number;
  radius: number;
  title: string;
  /** One name, or two joined by an ampersand (ও in Bangla). */
  names: string[];
  date: string;
  /** Lines under the date, such as time and venue on the large preview. */
  details?: string[];
  label: string;
  style?: StyleProp<ViewStyle>;
}

type Scale = (drawn: number) => number;

type CrestName = 'jamdani' | 'flower' | 'mughal' | 'shapla';
type FrameName = 'strips' | 'arch' | 'none';

const ART: Record<CardDesign, { crest: CrestName; frame: FrameName }> = {
  jamdani: { crest: 'jamdani', frame: 'strips' },
  holud: { crest: 'flower', frame: 'none' },
  mughal: { crest: 'mughal', frame: 'arch' },
  shapla: { crest: 'shapla', frame: 'none' },
  angti: { crest: 'mughal', frame: 'arch' },
  noor: { crest: 'jamdani', frame: 'strips' },
  phool: { crest: 'flower', frame: 'none' },
  mahfil: { crest: 'mughal', frame: 'strips' },
  shonali: { crest: 'jamdani', frame: 'arch' },
  dhaan: { crest: 'shapla', frame: 'none' },
  payesh: { crest: 'shapla', frame: 'strips' },
  poite: { crest: 'mughal', frame: 'strips' },
  griha: { crest: 'jamdani', frame: 'arch' },
};

function Crest({ design, px }: { design: CardDesign; px: Scale }) {
  const { crest } = ART[design];
  if (crest === 'jamdani') return <Ornament name="jamdaniCrest" width={px(37.6)} height={px(15)} />;
  if (crest === 'flower') return <Ornament name="holudFlower" width={px(26.3)} height={px(26.3)} />;
  if (crest === 'mughal') return <Ornament name="mughalCrest" width={px(37.6)} height={px(15)} />;
  return <Ornament name="shaplaCrest" width={px(37.6)} height={px(22.5)} />;
}

function Frame({ design, width, height, px }: { design: CardDesign; width: number; height: number; px: Scale }) {
  const { frame } = ART[design];
  if (frame === 'strips') {
    const stripWidth = width - px(22.5);
    return (
      <>
        <Ornament name="jamdaniTop" width={stripWidth} height={px(5.6)} style={{ position: 'absolute', left: px(11.3), top: px(9.4) }} />
        <Ornament name="jamdaniBottom" width={stripWidth} height={px(5.6)} style={{ position: 'absolute', left: px(11.3), bottom: px(9.4) }} />
      </>
    );
  }
  if (frame === 'arch') {
    return <Ornament name="mughalFrame" width={width - px(30)} height={height - px(30)} style={{ position: 'absolute', left: px(15), top: px(15) }} />;
  }
  return null;
}

export function CardArt({ design, width, height, radius, title, names, date, details = [], label, style }: CardArtProps) {
  const px: Scale = (drawn) => (drawn * width) / DRAWN_WIDTH;
  const look = tokens.cards[design];
  // Thumbnails under this width are too small for readable text; the canvas shows only the artwork.
  const showText = width >= 60;
  const name = (value: string) =>
    BENGALI.test(value)
      ? { fontFamily: tokens.fonts.cardBangla, fontSize: px(23.5), lineHeight: px(27), color: look.name }
      : { fontFamily: tokens.fonts.cardName, fontSize: px(25.4), lineHeight: px(27), color: look.name };

  return (
    <View accessibilityRole="image" accessibilityLabel={label} style={[{ width, height, borderRadius: radius, backgroundColor: look.ground, overflow: 'hidden' }, style]}>
      <View style={[styles.inset, { top: px(5.6), left: px(5.6), right: px(5.6), bottom: px(5.6), borderColor: look.line, borderRadius: radius * 0.3 }]} />
      <Frame design={design} width={width} height={height} px={px} />
      <View style={[StyleSheet.absoluteFill, styles.body, { gap: px(6.6), paddingVertical: px(20.7), paddingHorizontal: px(16.9) }]}>
        <Crest design={design} px={px} />
        {showText && (
          <>
            <Text style={{ fontFamily: tokens.fonts.cardBangla, fontSize: px(10.8), lineHeight: px(15), color: look.title }}>{title}</Text>
            <View style={{ alignItems: 'center', gap: px(1.9) }}>
              {names.map((value, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <Text style={{ fontFamily: BENGALI.test(value) ? tokens.fonts.cardBangla : tokens.fonts.cardScript, fontSize: px(14.1), color: look.title }}>{BENGALI.test(value) ? 'ও' : '&'}</Text>}
                  <Text style={name(value)}>{value}</Text>
                </React.Fragment>
              ))}
            </View>
            <View style={[styles.rule, { width: px(33.8), backgroundColor: look.line }]} />
            {date ? <Text style={details.length > 0 ? [styles.center, { fontFamily: tokens.fonts.cardBangla, fontSize: px(9.9), lineHeight: px(13.4), color: look.date }] : { fontFamily: tokens.fonts.bodySemiBold, fontSize: px(8), letterSpacing: px(1.3), color: look.date }}>{date}</Text> : null}
            {details.map((line, index) => (
              <Text key={index} style={[styles.center, { fontFamily: tokens.fonts.cardBangla, fontSize: px(8.9), lineHeight: px(12.5), color: look.title }]}>{line}</Text>
            ))}
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inset: { position: 'absolute', borderWidth: 1, opacity: 0.7 },
  body: { alignItems: 'center', justifyContent: 'center' },
  rule: { height: 1, opacity: 0.8 },
  center: { textAlign: 'center' },
});
