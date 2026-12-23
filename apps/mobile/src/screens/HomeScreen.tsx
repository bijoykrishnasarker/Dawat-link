import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tokens } from '@dawatlink/design-tokens';
import { m, type AppLocale } from '../lib/i18n';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { MaroonHeader } from '../shared/MaroonHeader';
import { Ornament } from '../shared/Ornament';
import { Screen } from '../shared/Screen';
import { TextLink } from '../shared/TextLink';
import { EventRow } from './home/EventRow';
import { homeText } from './home/homeText';
import { NextEventCard } from './home/NextEventCard';
import { useHomeEvents, type HomeEventItem } from './home/useHomeEvents';

export type { HomeEventItem };

interface Props {
  hostName: string;
  publishedEvents: HomeEventItem[];
  locale: AppLocale;
  onChangeLocale: (loc: AppLocale) => void;
  onOpenDashboard: (evt: HomeEventItem) => void;
  onOpenProfile: () => void;
  onOpenCreateWizard: () => void;
  onOpenShareSheet: (evt: HomeEventItem) => void;
  onSeeAll?: () => void;
}

export function HomeScreen(props: Props) {
  const { hostName, locale, onOpenDashboard, onOpenShareSheet } = props;
  const events = useHomeEvents(props.publishedEvents);
  const top = useSafeAreaInsets().top;
  const text = homeText(locale);
  const [next, ...others] = events;

  return (
    <Screen
      backdrop={<View style={styles.backdrop}><MaroonHeader height={236} jali="homeJali" rosette={{ name: 'homeRosette', size: 340, top: -150, right: -130, opacity: 0.38 }} /></View>}
    >
      <View style={[styles.header, { paddingTop: Math.max(top + 10, 58) }]}>
        <Pressable accessibilityRole="button" accessibilityLabel="Account Settings" onPress={props.onOpenProfile} style={styles.avatar}>
          <AppText size={18} weight="700" color={tokens.colors.header}>{(hostName.trim().charAt(0) || 'U').toUpperCase()}</AppText>
        </Pressable>
        <View style={styles.grow}>
          <AppText size={13} lineHeight={18} color={tokens.colors.headerAccent}>{m('home.greeting', locale)}</AppText>
          <AppText size={20} lineHeight={26} weight="700" color={tokens.colors.headerInk}>{hostName}</AppText>
        </View>
        <Pressable accessibilityRole="button" onPress={() => props.onChangeLocale(locale === 'en' ? 'bn' : 'en')} style={styles.locale}>
          <Ornament name="homeGlobe" width={16} height={16} color={tokens.colors.headerInk} />
          <AppText size={14} weight="600" color={tokens.colors.headerInk}>{locale === 'en' ? 'বাংলা' : 'EN'}</AppText>
        </Pressable>
      </View>

      <View style={styles.hero}>
        {next ? (
          <NextEventCard event={next} locale={locale} onGuests={() => onOpenDashboard(next)} onShare={() => onOpenShareSheet(next)} />
        ) : (
          <>
            <AppText size={17} weight="700" align="center">{locale === 'bn' ? 'এখনো কোনো দাওয়াতনামা তৈরি হয়নি' : 'No invitations created yet'}</AppText>
            <AppText size={13} lineHeight={18} color={tokens.colors.muted} align="center">{locale === 'bn' ? 'নিচের বাটনে চাপ দিয়ে প্রথম দাওয়াতনামা তৈরি করুন।' : 'Use the button below to design and publish your first DawatLink.'}</AppText>
          </>
        )}
      </View>

      <Button label={m('home.createCta', locale)} icon={<Ornament name="createCard" width={20} height={20} color={tokens.colors.surface} />} onPress={props.onOpenCreateWizard} style={styles.create} />
      <Ornament name="homeDivider" width={350} height={14} style={styles.ornament} />

      <View style={styles.sectionHead}>
        <AppText accessibilityRole="header" size={18} lineHeight={24} weight="700">{m('home.yourEvents', locale)}</AppText>
        {props.onSeeAll && <TextLink label={text.seeAll} onPress={props.onSeeAll} />}
      </View>
      <View style={styles.rows}>
        {others.map((event, index) => (
          <EventRow key={event.slug} event={event} index={index} locale={locale} onOpen={() => onOpenDashboard(event)} onShare={() => onOpenShareSheet(event)} />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, height: 236 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  grow: { flex: 1, minWidth: 0 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: tokens.colors.goldAccent, alignItems: 'center', justifyContent: 'center' },
  locale: { height: 36, paddingHorizontal: 12, borderRadius: 18, borderWidth: 1, borderColor: tokens.colors.lineOnHeader, flexDirection: 'row', alignItems: 'center', gap: 6 },
  hero: { marginTop: 20, padding: 16, gap: 16, borderRadius: 22, borderWidth: 1, borderColor: tokens.colors.border, backgroundColor: tokens.colors.surface, ...tokens.shadows.invitation },
  create: { marginTop: 14 },
  ornament: { marginTop: 18, alignSelf: 'center' },
  sectionHead: { marginTop: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  rows: { gap: 10 },
});
