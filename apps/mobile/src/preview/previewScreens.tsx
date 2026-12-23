import React, { useState } from 'react';
import { PersonalizeCountryScreen, type CardLanguage, type Country } from '../screens/PersonalizeCountryScreen';
import { PersonalizeOccasionScreen, type Occasion } from '../screens/PersonalizeOccasionScreen';
import { PersonalizeTraditionScreen, type Tradition } from '../screens/PersonalizeTraditionScreen';
import { TemplatesScreen } from '../screens/TemplatesScreen';
import type { AppLocale } from '../lib/i18n';

const nothing = () => {};

function Country1({ locale }: { locale: AppLocale }) {
  const [country, setCountry] = useState<Country>('bangladesh');
  const [cardLanguage, setCardLanguage] = useState<CardLanguage>('bn');
  return <PersonalizeCountryScreen locale={locale} country={country} cardLanguage={cardLanguage} onChangeCountry={setCountry} onChangeCardLanguage={setCardLanguage} onBack={nothing} onSkip={nothing} onContinue={nothing} />;
}

function Tradition2({ locale }: { locale: AppLocale }) {
  const [tradition, setTradition] = useState<Tradition>('muslim');
  return <PersonalizeTraditionScreen locale={locale} tradition={tradition} onChangeTradition={setTradition} onBack={nothing} onSkip={nothing} onContinue={nothing} />;
}

function Occasion3({ locale }: { locale: AppLocale }) {
  const [occasions, setOccasions] = useState<Occasion[]>(['holud', 'nikah', 'walima']);
  const toggle = (event: Occasion) => setOccasions((current) => (current.includes(event) ? current.filter((item) => item !== event) : [...current, event]));
  return <PersonalizeOccasionScreen locale={locale} summary={['Bangladesh', 'Muslim', 'বাংলা']} occasions={occasions} onToggleOccasion={toggle} onBack={nothing} onChange={nothing} onContinue={nothing} />;
}

function Cards({ locale }: { locale: AppLocale }) {
  return <TemplatesScreen locale={locale} personalization={{ summary: 'For Bangladesh · Muslim · 3 events', onEdit: nothing }} onOpenAiStudio={nothing} onSelectTemplate={nothing} onUploadOwn={nothing} />;
}

export const PREVIEW_SCREENS: Record<string, (props: { locale: AppLocale }) => React.ReactElement> = {
  personalize1: Country1,
  personalize2: Tradition2,
  personalize3: Occasion3,
  cards: Cards,
};
