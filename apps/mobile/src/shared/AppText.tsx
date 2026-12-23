import React from 'react';
import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';

const BENGALI = /[\u0980-\u09FF]/;
const { fonts } = tokens;

const LATIN = { '400': fonts.body, '500': fonts.bodyMedium, '600': fonts.bodySemiBold, '700': fonts.bodyBold };
const BANGLA = { '400': fonts.bangla, '500': fonts.banglaMedium, '600': fonts.banglaSemiBold, '700': fonts.banglaBold };

export type TextWeight = keyof typeof LATIN;

interface AppTextProps extends TextProps {
  size?: number;
  lineHeight?: number;
  weight?: TextWeight;
  color?: string;
  align?: TextStyle['textAlign'];
}

export function AppText({ size = 15, lineHeight, weight = '400', color = tokens.colors.ink, align, style, children, ...rest }: AppTextProps) {
  const text = React.Children.toArray(children).join('');
  const family = BENGALI.test(text) ? BANGLA[weight] : LATIN[weight];
  return (
    <Text {...rest} style={[styles.base, { fontFamily: family, fontSize: size, lineHeight, color, textAlign: align }, style]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({ base: { includeFontPadding: false } });
