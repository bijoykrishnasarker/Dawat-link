import React from 'react';
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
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
  return (
    <View style={styles.screen}>
      {backdrop}
      {top}
      <ScrollView style={styles.scroll} contentContainerStyle={[styles.content, contentStyle]} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      {footer && <View style={[styles.footer, { paddingBottom: Math.max(bottom + 12, FOOTER_BOTTOM) }]}>{footer}</View>}
      {tabBar}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.colors.surface },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  footer: { paddingTop: 14, paddingHorizontal: 20, gap: 10, borderTopWidth: 1, borderTopColor: tokens.colors.border, backgroundColor: tokens.colors.surface },
});
