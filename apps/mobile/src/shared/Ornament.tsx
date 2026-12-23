import React from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { ornaments, type OrnamentName } from './ornaments';

interface OrnamentProps {
  name: OrnamentName;
  width: number;
  height: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

// Root style, role and aria attributes are for the browser; the wrapping View does those jobs.
function withoutRootStyle(svg: string): string {
  const openTagEnd = svg.indexOf('>');
  return svg.slice(0, openTagEnd).replace(/ (style|role|aria-[a-z]+)="[^"]*"/g, '') + svg.slice(openTagEnd);
}

export function Ornament({ name, width, height, color, style }: OrnamentProps) {
  return (
    <View style={[{ width, height, pointerEvents: 'none' }, style]} aria-hidden>
      <SvgXml xml={withoutRootStyle(ornaments[name])} width={width} height={height} color={color} />
    </View>
  );
}
