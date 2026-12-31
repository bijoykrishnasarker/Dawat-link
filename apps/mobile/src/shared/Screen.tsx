import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tokens } from '@dawatlink/design-tokens';

const FOOTER_BOTTOM = 34;

interface ScreenProps {
  /** Header artwork drawn behind the content. */
  backdrop?: React.ReactNode;
  top?: React.ReactNode;
  footer?: React.ReactNode;
  tabBar?: React.ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

export function Screen({ backdrop, top, footer, tabBar, contentStyle, children }: ScreenProps) {
  const bottom = useSafeAreaInsets().bottom;
  const inner = (
    <>
      {backdrop}
      {top}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, contentStyle]}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
      {footer && <View style={[styles.footer, { paddingBottom: Math.max(bottom + 12, FOOTER_BOTTOM) }]}>{footer}</View>}
      {tabBar}
    </>
  );

  // Android already handles keyboard resizing natively via app.json softwareKeyboardLayoutMode="resize".
  // Wrapping Android in KeyboardAvoidingView behavior="height" causes double-resizing and stuck half-screen layouts.
  if (Platform.OS !== 'ios') {
    return <View style={styles.screen}>{inner}</View>;
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior="padding" keyboardVerticalOffset={0}>
      {inner}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.colors.surface },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  footer: { paddingTop: 14, paddingHorizontal: 20, gap: 10, borderTopWidth: 1, borderTopColor: tokens.colors.border, backgroundColor: tokens.colors.surface },
});
