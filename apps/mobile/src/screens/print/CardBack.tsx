import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from '../../shared/AppText';
import { Ornament } from '../../shared/Ornament';

export interface BackEvent {
  name: string;
  when: string;
}

interface Props {
  width: number;
  shortLink: string;
  events: BackEvent[];
  label: string;
}

const ARTBOARD_WIDTH = 500;
const ARTBOARD_HEIGHT = 700;

/** The printed card's back, drawn at the artboard's size and scaled to `width`. */
export function CardBack({ width, shortLink, events, label }: Props) {
  const scale = width / ARTBOARD_WIDTH;
  const size = (value: number) => value * scale;
  const card = tokens.cards.jamdani;
  const serif = (value: number, color: string, text: string) => (
    <AppText size={size(value)} lineHeight={size(value * 1.45)} color={color} align="center" style={styles.serif}>{text}</AppText>
  );

  return (
    <View accessibilityRole="image" accessibilityLabel={label} style={[styles.card, { width, height: size(ARTBOARD_HEIGHT), borderRadius: size(14), backgroundColor: card.ground }]}>
      <View style={[styles.rule, { top: size(14), left: size(14), right: size(14), bottom: size(14), borderColor: card.line, borderRadius: size(6) }]} />
      <Ornament name="backTop" width={size(447.2)} height={size(13.2)} style={[styles.edge, { top: size(22), left: size(26.4) }]} />
      <Ornament name="backBottom" width={size(447.2)} height={size(13.2)} style={[styles.edge, { bottom: size(22), left: size(26.4) }]} />
      <View style={styles.content}>
        <Ornament name="backCrest" width={size(70)} height={size(28)} />
        <View style={{ marginTop: size(14) }}>{serif(30, card.name, 'আপনি আসছেন তো?')}</View>
        {serif(19, card.title, 'Kindly reply by 5 January')}
        <View style={{ marginTop: size(22), padding: size(12), borderRadius: size(10), backgroundColor: tokens.colors.cream }}>
          <Ornament name="sampleQr" width={size(150)} height={size(150)} />
        </View>
        <AppText size={size(17)} weight="700" color={card.name} style={{ marginTop: size(12) }}>{shortLink}</AppText>
        <View style={{ marginTop: size(8), maxWidth: size(330) }}>{serif(14.5, card.title, 'স্ক্যান করে আপনার ফোন নম্বর দিন,\nপরিবারের সবার উত্তর একসাথে জানান')}</View>
        <View style={[styles.events, { marginTop: size(20), width: size(300), paddingTop: size(14), borderTopColor: card.line }]}>
          {events.map((event) => (
            <View key={event.name} style={styles.event}>
              {serif(17, card.name, event.name)}
              {serif(17, card.title, event.when)}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { overflow: 'hidden' },
  rule: { position: 'absolute', borderWidth: 1, opacity: 0.8 },
  edge: { position: 'absolute' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  serif: { fontFamily: tokens.fonts.cardBangla },
  events: { borderTopWidth: StyleSheet.hairlineWidth },
  event: { flexDirection: 'row', justifyContent: 'space-between' },
});
