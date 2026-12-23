import React from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';

const VARIANTS = {
  dark: { background: tokens.colors.ink, text: tokens.colors.surface, border: tokens.colors.ink, height: 54 },
  primary: { background: tokens.colors.brand, text: tokens.colors.surface, border: tokens.colors.brand, height: 54 },
  secondary: { background: tokens.colors.surfaceMuted, text: tokens.colors.ink, border: tokens.colors.surfaceMuted, height: 44 },
  outline: { background: tokens.colors.surface, text: tokens.colors.ink, border: tokens.colors.controlBorder, height: 54 },
} as const;

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: keyof typeof VARIANTS;
  icon?: React.ReactNode;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Button({ label, onPress, variant = 'primary', icon, disabled, style }: ButtonProps) {
  const look = VARIANTS[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.base, { minHeight: look.height, backgroundColor: look.background, borderColor: look.border }, disabled && styles.disabled, style]}
    >
      {icon}
      <AppText size={variant === 'secondary' ? 15 : 16} weight="600" color={look.text} align="center">{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingHorizontal: 18, borderRadius: tokens.radii.button, borderWidth: 1 },
  disabled: { opacity: 0.5 },
});
