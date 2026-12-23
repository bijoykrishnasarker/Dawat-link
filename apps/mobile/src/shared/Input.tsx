import React from 'react';
import { StyleSheet, TextInput, View, type StyleProp, type TextInputProps, type ViewStyle } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from './AppText';
import { Ornament } from './Ornament';
import type { OrnamentName } from './ornaments';

interface InputProps extends Omit<TextInputProps, 'style'> {
  label: string;
  icon?: OrnamentName;
  containerStyle?: StyleProp<ViewStyle>;
}

export function Input({ label, icon, containerStyle, ...rest }: InputProps) {
  return (
    <View style={[styles.wrap, containerStyle]}>
      <AppText size={13} lineHeight={18} weight="600" color={tokens.colors.muted}>{label}</AppText>
      <View>
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={tokens.colors.faint}
          {...rest}
          style={[styles.field, icon && styles.withIcon, rest.multiline && styles.multiline]}
        />
        {icon && <Ornament name={icon} width={20} height={20} color={tokens.colors.faint} style={styles.icon} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6, minWidth: 0 },
  field: {
    height: 52,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    borderRadius: tokens.radii.control,
    backgroundColor: tokens.colors.surface,
    paddingHorizontal: 16,
    fontFamily: tokens.fonts.body,
    fontSize: 16,
    color: tokens.colors.ink,
  },
  withIcon: { paddingLeft: 44 },
  multiline: { height: 96, paddingTop: 14, textAlignVertical: 'top' },
  icon: { position: 'absolute', left: 14, top: 16 },
});
