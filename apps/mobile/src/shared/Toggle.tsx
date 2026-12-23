import React from 'react';
import { Platform, Switch } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';

interface ToggleProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}

/** The canvas switch: red track when on, white knob on both web and Android. */
export function Toggle({ label, value, onChange }: ToggleProps) {
  // react-native-web colours the "on" knob separately and would draw it teal.
  const webThumb = Platform.OS === 'web' ? { activeThumbColor: tokens.colors.surface } : {};
  return (
    <Switch
      accessibilityLabel={label}
      value={value}
      onValueChange={onChange}
      trackColor={{ true: tokens.colors.brand, false: tokens.colors.switchOff }}
      thumbColor={tokens.colors.surface}
      {...webThumb}
    />
  );
}
