import React from 'react';
import { Pressable } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';

interface TextLinkProps {
  label: string;
  onPress: () => void;
  size?: number;
  color?: string;
}

export function TextLink({ label, onPress, size = 14, color = tokens.colors.brand }: TextLinkProps) {
  return (
    <Pressable accessibilityRole="link" onPress={onPress} hitSlop={8} style={{ paddingVertical: 10, paddingHorizontal: 4 }}>
      <AppText size={size} weight="600" color={color}>{label}</AppText>
    </Pressable>
  );
}
