import React from 'react';
import { Pressable } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';

interface TextLinkProps {
  label: string;
  onPress: () => void;
  size?: number;
  color?: string;
  icon?: React.ReactNode;
}

export function TextLink({ label, onPress, size = 14, color = tokens.colors.brand, icon }: TextLinkProps) {
  return (
    <Pressable accessibilityRole="link" onPress={onPress} hitSlop={8} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 10, paddingHorizontal: 4 }}>
      {icon}
      <AppText size={size} weight="600" color={color}>{label}</AppText>
    </Pressable>
  );
}
