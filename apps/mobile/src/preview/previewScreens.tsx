import React, { useState } from 'react';
import { PersonalizeCountryScreen, type CardLanguage, type Country } from '../screens/PersonalizeCountryScreen';
import { PersonalizeOccasionScreen, type Occasion } from '../screens/PersonalizeOccasionScreen';
import { PersonalizeTraditionScreen, type Tradition } from '../screens/PersonalizeTraditionScreen';
import { DetailsScreen } from '../screens/DetailsScreen';
import { PreviewScreen } from '../screens/PreviewScreen';
import { ShareSheetScreen } from '../screens/ShareSheetScreen';
import { TemplatesScreen } from '../screens/TemplatesScreen';
import { VenueScreen } from '../screens/VenueScreen';
import { createDraft, type EventDraft } from '../lib/eventDraft';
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

function useSampleDraft(locale: AppLocale) {
  const [draft, setDraft] = useState<EventDraft>(() => ({
    ...createDraft('crimson', 'jamdani', locale),
    editLang: locale,
    cardLang: 'bn',
    brideNameEn: 'Nusrat', brideNameBn: 'নুসরাত', groomNameEn: 'Fahim', groomNameBn: 'ফাহিম',
    dateStr: '15 January 2027', timeStr: '7:30 pm',
    venueStr: 'Rose Garden Convention Hall', landmarkStr: 'Road 11, Dhanmondi, Dhaka', slug: 'nusrat-fahim',
  }));
  return { draft, locale, onBack: nothing, update: (changes: Partial<EventDraft>) => setDraft((current) => ({ ...current, ...changes })) };
}

function Details({ locale }: { locale: AppLocale }) {
  return <DetailsScreen {...useSampleDraft(locale)} onChangeCategory={nothing} onChangeCard={nothing} onNext={nothing} />;
}

function Venue({ locale }: { locale: AppLocale }) {
  const [isOn, setIsOn] = useState(true);
  return <VenueScreen {...useSampleDraft(locale)} mapButton={{ isOn, onChange: setIsOn }} onNext={nothing} />;
}

function Preview({ locale }: { locale: AppLocale }) {
  return <PreviewScreen {...useSampleDraft(locale)} onChangeCard={nothing} onEditDetails={nothing} onAnimate={nothing} onPublish={nothing} />;
}

function Share({ locale }: { locale: AppLocale }) {
  return <ShareSheetScreen slug="nusrat-fahim" hostNamesBn="Nusrat & Fahim" locale={locale} onBack={nothing} onPrint={nothing} />;
}

export const PREVIEW_SCREENS: Record<string, (props: { locale: AppLocale }) => React.ReactElement> = {
  personalize1: Country1,
  personalize2: Tradition2,
  personalize3: Occasion3,
  cards: Cards,
  details: Details,
  venue: Venue,
  preview: Preview,
  share: Share,
};
