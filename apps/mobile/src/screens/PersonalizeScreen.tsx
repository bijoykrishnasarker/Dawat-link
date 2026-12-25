import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import type { Tradition } from '../cards/wording';
import type { EventId } from '../lib/eventKinds';
import type { AppLocale } from '../lib/i18n';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Chip } from '../shared/Chip';
import { ListRow } from '../shared/ListRow';
import { HeaderStrip } from '../shared/MaroonHeader';
import { Ornament } from '../shared/Ornament';
import { Pill } from '../shared/Pill';
import { Screen } from '../shared/Screen';
import { StepBar } from '../shared/StepBar';
import { TextLink } from '../shared/TextLink';
import { TopBar } from '../shared/TopBar';

export type CountryChoice = 'Bangladesh' | 'India' | 'Other';
export type CardLanguageChoice = 'bn' | 'en' | 'both';

export interface PersonalizationConfig {
  country: CountryChoice;
  cardLanguage: CardLanguageChoice;
  tradition: Tradition;
  events: EventId[];
}

interface Props {
  locale: AppLocale;
  initial: PersonalizationConfig;
  onComplete: (next: PersonalizationConfig) => void;
  onSkip: () => void;
}

const COUNTRIES: Array<{ id: CountryChoice; title: string; sub: string }> = [
  { id: 'Bangladesh', title: 'Bangladesh', sub: 'বাংলাদেশ' },
  { id: 'India', title: 'India', sub: 'ভারত · भारत' },
  { id: 'Other', title: 'Another country', sub: 'International celebration' },
];

const LANGUAGES: Array<{ id: CardLanguageChoice; label: string }> = [
  { id: 'bn', label: 'বাংলা' },
  { id: 'en', label: 'English' },
  { id: 'both', label: 'বাংলা + English' },
];

const TRADITIONS: Array<{ id: Tradition; title: string; sub: string }> = [
  { id: 'muslim', title: 'Muslim', sub: 'মুসলিম' },
  { id: 'hindu', title: 'Hindu', sub: 'হিন্দু' },
  { id: 'christian', title: 'Christian', sub: 'খ্রিস্টান' },
  { id: 'buddhist', title: 'Buddhist', sub: 'বৌদ্ধ' },
  { id: 'universal', title: 'Prefer not to say', sub: 'Universal celebration' },
];

const WEDDING_EVENTS: Array<{ id: EventId; label: string; labelBn: string }> = [
  { id: 'holud', label: 'Gaye Holud', labelBn: 'গায়ে হলুদ' },
  { id: 'nikah', label: 'Akd / Nikah', labelBn: 'আকদ / নিকাহ' },
  { id: 'reception', label: 'Biye reception', labelBn: 'বিয়ে ও সংবর্ধনা' },
  { id: 'walima', label: 'Walima', labelBn: 'ওয়ালিমা' },
  { id: 'engagement', label: 'Engagement', labelBn: 'বাগদান' },
];

const FAMILY_EVENTS: Array<{ id: EventId; label: string; labelBn: string }> = [
  { id: 'aqiqah', label: 'Aqiqah', labelBn: 'আকিকা' },
  { id: 'birthday', label: 'Birthday', labelBn: 'জন্মদিন' },
  { id: 'milad', label: 'Milad mahfil', labelBn: 'মিলাদ মাহফিল' },
  { id: 'anniversary', label: 'Anniversary', labelBn: 'বিবাহবার্ষিকী' },
];

export function PersonalizeScreen({ locale, initial, onComplete, onSkip }: Props) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [country, setCountry] = useState<CountryChoice>(initial.country);
  const [cardLanguage, setCardLanguage] = useState<CardLanguageChoice>(initial.cardLanguage);
  const [tradition, setTradition] = useState<Tradition>(initial.tradition);
  const [events, setEvents] = useState<EventId[]>(initial.events.length > 0 ? initial.events : ['holud', 'nikah', 'walima']);

  const toggleEvent = (id: EventId) => {
    setEvents((curr) =>
      curr.includes(id)
        ? curr.length > 1
          ? curr.filter((x) => x !== id)
          : curr
        : [...curr, id]
    );
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((s) => (s - 1) as 1 | 2 | 3);
    } else {
      onSkip();
    }
  };

  const stepLabel =
    locale === 'bn'
      ? `ধাপ ${step} / ৩ · পছন্দ`
      : `Step ${step} of 3 · Personalize`;

  return (
    <Screen
      backdrop={<HeaderStrip />}
      top={
        <TopBar
          title={stepLabel}
          backLabel={locale === 'bn' ? 'পিছনে' : 'Back'}
          onBack={handleBack}
          right={<TextLink size={14} label={locale === 'bn' ? 'বাদ দিন' : 'Skip'} onPress={onSkip} />}
        />
      }
      footer={
        step < 3 ? (
          <Button
            label={locale === 'bn' ? 'পরবর্তী' : 'Next'}
            onPress={() => setStep((s) => (s + 1) as 1 | 2 | 3)}
          />
        ) : (
          <Button
            label={
              locale === 'bn'
                ? `আমার কার্ড দেখান (${events.length}টি অনুষ্ঠান)`
                : `Show my cards (${events.length} selected)`
            }
            onPress={() => onComplete({ country, cardLanguage, tradition, events })}
          />
        )
      }
    >
      <StepBar total={3} current={step} caption={stepLabel} />

      {step === 1 && (
        <View style={styles.section}>
          <AppText accessibilityRole="header" size={24} lineHeight={30} weight="700">
            {locale === 'bn' ? 'অনুষ্ঠানটি কোথায় হচ্ছে?' : 'Where is the celebration?'}
          </AppText>
          <View style={styles.list} accessibilityRole="radiogroup">
            {COUNTRIES.map((c) => (
              <ListRow
                key={c.id}
                radioFirst
                selected={country === c.id}
                onPress={() => setCountry(c.id)}
                title={locale === 'bn' ? c.sub : c.title}
                subtitle={locale === 'bn' ? c.title : c.sub}
              />
            ))}
          </View>

          <AppText size={16} weight="700" style={styles.subHeading}>
            {locale === 'bn' ? 'কার্ডের ভাষা' : 'Language on the card'}
          </AppText>
          <View style={styles.chips}>
            {LANGUAGES.map((lang) => (
              <Chip
                key={lang.id}
                label={lang.label}
                selected={cardLanguage === lang.id}
                onPress={() => setCardLanguage(lang.id)}
              />
            ))}
          </View>
        </View>
      )}

      {step === 2 && (
        <View style={styles.section}>
          <AppText accessibilityRole="header" size={24} lineHeight={30} weight="700">
            {locale === 'bn'
              ? 'কার্ড কোন ঐতিহ্য অনুসরণ করবে?'
              : 'Which tradition should the card follow?'}
          </AppText>
          <View style={styles.list} accessibilityRole="radiogroup">
            {TRADITIONS.map((tr) => (
              <ListRow
                key={tr.id}
                radioFirst
                selected={tradition === tr.id}
                onPress={() => setTradition(tr.id)}
                title={locale === 'bn' ? tr.sub : tr.title}
                subtitle={locale === 'bn' ? tr.title : tr.sub}
              />
            ))}
          </View>
        </View>
      )}

      {step === 3 && (
        <View style={styles.section}>
          <View style={styles.summaryRow}>
            <Pill tone="brand" label={locale === 'bn' ? (COUNTRIES.find((c) => c.id === country)?.sub ?? country) : country} />
            <Pill tone="gold" label={locale === 'bn' ? (TRADITIONS.find((tr) => tr.id === tradition)?.sub ?? tradition) : tradition.charAt(0).toUpperCase() + tradition.slice(1)} />
            <Pill tone="neutral" label={cardLanguage === 'bn' ? 'বাংলা' : cardLanguage === 'en' ? 'English' : 'বাংলা + EN'} />
            <Pressable onPress={() => setStep(1)} accessibilityRole="button">
              <AppText size={13} weight="600" color={tokens.colors.brand}>
                {locale === 'bn' ? 'বদলান' : 'Change'}
              </AppText>
            </Pressable>
          </View>

          <AppText accessibilityRole="header" size={24} lineHeight={30} weight="700" style={styles.heading}>
            {locale === 'bn' ? 'আপনি কী উদযাপন করছেন?' : 'What are you celebrating?'}
          </AppText>

          <AppText size={14} weight="700" color={tokens.colors.muted} style={styles.groupLabel}>
            {locale === 'bn' ? 'বিয়ে ও আনুষঙ্গিক' : 'Wedding'}
          </AppText>
          <View style={styles.chips}>
            {WEDDING_EVENTS.map((ev) => (
              <Chip
                key={ev.id}
                label={locale === 'bn' ? ev.labelBn : ev.label}
                selected={events.includes(ev.id)}
                onPress={() => toggleEvent(ev.id)}
              />
            ))}
          </View>

          <AppText size={14} weight="700" color={tokens.colors.muted} style={styles.groupLabel}>
            {locale === 'bn' ? 'পারিবারিক অনুষ্ঠান' : 'Family'}
          </AppText>
          <View style={styles.chips}>
            {FAMILY_EVENTS.map((ev) => (
              <Chip
                key={ev.id}
                label={locale === 'bn' ? ev.labelBn : ev.label}
                selected={events.includes(ev.id)}
                onPress={() => toggleEvent(ev.id)}
              />
            ))}
          </View>

          <View style={styles.infoBox}>
            <Ornament name="info" width={16} height={16} />
            <AppText size={13} lineHeight={18} color={tokens.colors.muted} style={styles.infoText}>
              {locale === 'bn'
                ? `${events.length}টি অনুষ্ঠান নির্বাচিত — আপনার পছন্দ অনুযায়ী সেরা কার্ডগুলো দেখানো হবে।`
                : `${events.length} events selected — we will highlight matching cards first.`}
            </AppText>
          </View>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 18 },
  list: { marginTop: 16, gap: 10 },
  subHeading: { marginTop: 24, marginBottom: 10 },
  heading: { marginTop: 14 },
  groupLabel: { marginTop: 20, marginBottom: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  summaryRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  infoBox: { marginTop: 20, flexDirection: 'row', gap: 8, alignItems: 'center' },
  infoText: { flex: 1 },
});
