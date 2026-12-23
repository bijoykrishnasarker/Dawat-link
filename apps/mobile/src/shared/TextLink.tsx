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
  underline?: boolean;
}

export function TextLink({ label, onPress, size = 14, color = tokens.colors.brand, icon, underline }: TextLinkProps) {
  return (
    <Pressable accessibilityRole="link" onPress={onPress} hitSlop={8} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 10, paddingHorizontal: 4 }}>
      {icon}
      <AppText size={size} weight="600" color={color} style={underline ? { textDecorationLine: 'underline' } : undefined}>{label}</AppText>
    </Pressable>
  );
}
