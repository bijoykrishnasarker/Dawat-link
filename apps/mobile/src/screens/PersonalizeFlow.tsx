import React, { useState } from 'react';
import type { AppLocale } from '../lib/i18n';
import { PersonalizeCountryScreen, type CardLanguage, type Country } from './PersonalizeCountryScreen';
import { PersonalizeOccasionScreen, type Occasion } from './PersonalizeOccasionScreen';
import { PersonalizeTraditionScreen, type Tradition } from './PersonalizeTraditionScreen';

interface Props {
  locale: AppLocale;
  onDone: () => void;
}

/** Opened from "Edit" on Cards. The choices are not saved yet (spec 012, criterion 5). */
export function PersonalizeFlow({ locale, onDone }: Props) {
  const [step, setStep] = useState(1);
  const [country, setCountry] = useState<Country>('bangladesh');
  const [cardLanguage, setCardLanguage] = useState<CardLanguage>('bn');
  const [tradition, setTradition] = useState<Tradition>('muslim');
  const [occasions, setOccasions] = useState<Occasion[]>(['holud', 'nikah', 'walima']);
  const toggle = (event: Occasion) => setOccasions((current) => (current.includes(event) ? current.filter((item) => item !== event) : [...current, event]));

  if (step === 1) {
    return <PersonalizeCountryScreen locale={locale} country={country} cardLanguage={cardLanguage} onChangeCountry={setCountry} onChangeCardLanguage={setCardLanguage} onBack={onDone} onSkip={onDone} onContinue={() => setStep(2)} />;
  }
  if (step === 2) {
    return <PersonalizeTraditionScreen locale={locale} tradition={tradition} onChangeTradition={setTradition} onBack={() => setStep(1)} onSkip={onDone} onContinue={() => setStep(3)} />;
  }
  return <PersonalizeOccasionScreen locale={locale} summary={['Bangladesh', 'Muslim', 'বাংলা']} occasions={occasions} onToggleOccasion={toggle} onBack={() => setStep(2)} onChange={() => setStep(1)} onContinue={onDone} />;
}
