import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { m, type AppLocale } from '../lib/i18n';
import { TabBar } from '../shared/TabBar';
import { PREVIEW_SCREENS } from './previewScreens';

const TABS = [
  { key: 'home', labelKey: 'tab.home', icon: 'tabHome' },
  { key: 'cards', labelKey: 'tab.templates', icon: 'tabCards' },
  { key: 'plans', labelKey: 'tab.credits', icon: 'tabPlans' },
  { key: 'profile', labelKey: 'tab.profile', icon: 'tabProfile' },
] as const;

/** Clicks through the design with sample data. Development only. */
export function PreviewHost({ start, locale }: { start: string; locale: AppLocale }) {
  const [name, setName] = useState(start);
  const Current = PREVIEW_SCREENS[name]!;
  const tab = TABS.find((item) => item.key === name);
  return (
    <View style={styles.root}>
      <Current key={name} locale={locale} go={setName} />
      {tab && <TabBar items={TABS.map((item) => ({ key: item.key, icon: item.icon, label: m(item.labelKey, locale) }))} active={tab.key} onChange={setName} />}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
