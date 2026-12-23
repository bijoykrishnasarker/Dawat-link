import React, { useState } from 'react';
import { PersonalizeCountryScreen, type CardLanguage, type Country } from '../screens/PersonalizeCountryScreen';
import { PersonalizeOccasionScreen, type Occasion } from '../screens/PersonalizeOccasionScreen';
import { PersonalizeTraditionScreen, type Tradition } from '../screens/PersonalizeTraditionScreen';
import { AddFamilyScreen } from '../screens/AddFamilyScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { PrintScreen } from '../screens/PrintScreen';
import { AiStudioScreen } from '../screens/AiStudioScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { PlansScreen } from '../screens/PlansScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { SignInForm } from '../screens/auth/SignInForm';
import { Welcome } from '../screens/auth/Welcome';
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
  return <DetailsScreen {...useSampleDraft(locale)} onChangeCategory={nothing} onTranslate={nothing} onChangeCard={nothing} onNext={nothing} />;
}

function Venue({ locale }: { locale: AppLocale }) {
  const [isOn, setIsOn] = useState(true);
  return <VenueScreen {...useSampleDraft(locale)} mapButton={{ isOn, onChange: setIsOn }} onNext={nothing} />;
}

function Preview({ locale }: { locale: AppLocale }) {
  return <PreviewScreen {...useSampleDraft(locale)} onChangeCard={nothing} onEditDetails={nothing} onAnimate={nothing} onPublish={nothing} />;
}

function Share({ locale }: { locale: AppLocale }) {
  return <ShareSheetScreen slug="nusrat-fahim" hostNamesBn="Nusrat & Fahim" locale={locale} familyPlan="Plus plan" cardDate="15 · 01 · 2027" onBack={nothing} onPrint={nothing} />;
}

function Print({ locale }: { locale: AppLocale }) {
  const events = [{ name: 'গায়ে হলুদ', when: '১৪ জানুয়ারি, বিকেল ৫টা' }, { name: 'আকদ', when: '১৫ জানুয়ারি, সন্ধ্যা ৭:৩০' }, { name: 'ওয়ালিমা', when: '১৬ জানুয়ারি, রাত ৮টা' }];
  return <PrintScreen locale={locale} names={['Nusrat', 'Fahim']} date="15 · 01 · 2027" shortLink="dawat.link/nf" events={events} onSendToPress={nothing} onDownload={nothing} onBack={nothing} />;
}

function Guests({ locale }: { locale: AppLocale }) {
  return <DashboardScreen locale={locale} activeSlug="nusrat-fahim" activeTitle="Nusrat & Fahim" eventTabs={['Wedding', 'Gaye Holud', 'Walima']} onAddFamily={nothing} onBack={nothing} />;
}

function Family({ locale }: { locale: AppLocale }) {
  const invites = [{ name: 'Gaye Holud', date: 'Thu 14 January', isInvited: true, seats: 5 }, { name: 'Akd / Nikah', date: 'Fri 15 January', isInvited: true, seats: 5 }, { name: 'Walima', date: 'Sat 16 January', isInvited: true, seats: 3 }];
  return <AddFamilyScreen locale={locale} initialName="Tanvir Ahmed and family" initialPhone="+880 1712 345 678" initialInvites={invites} onContacts={nothing} onSave={nothing} onBack={nothing} />;
}

function WelcomePreview({ locale }: { locale: AppLocale }) {
  return <Welcome locale={locale} error={null} onChangeLocale={nothing} onGoogle={nothing} onFacebook={nothing} onSignUp={nothing} onSignIn={nothing} />;
}

function SignInPreview({ locale }: { locale: AppLocale }) {
  return <SignInForm form={{ mode: 'login', email: 'nusrat@example.com', password: 'password12', fullName: '', locale }} update={nothing} error={null} isLoading={false} onSubmit={nothing} onGoogle={nothing} onFacebook={nothing} onForgot={nothing} onBack={nothing} onChangeLocale={nothing} />;
}

function Home({ locale }: { locale: AppLocale }) {
  const base = { slug: 'nusrat-fahim', ceremoniesCount: 3, rsvpCount: 96, variant: 'crimson' as const };
  const events = [
    { ...base, id: '1', titleEn: 'Nusrat & Fahim', titleBn: 'নুসরাত ও ফাহিম', attendingHeads: 248, declined: 31, waiting: 6, tag: 'Wedding', headline: 'Your wedding is in 12 days', when: 'Friday 15 January · 7:30 pm' },
    { ...base, id: '2', slug: 'holud', titleEn: 'Gaye Holud', titleBn: 'গায়ে হলুদ', attendingHeads: 96, when: 'Thursday 14 January', date: { month: 'JAN', day: '14' } },
    { ...base, id: '3', slug: 'walima', titleEn: 'Walima', titleBn: 'ওয়ালিমা', attendingHeads: 210, when: 'Saturday 16 January', date: { month: 'JAN', day: '16' } },
  ];
  return <HomeScreen hostName="Nusrat" locale={locale} publishedEvents={events} onSeeAll={nothing} onChangeLocale={nothing} onOpenDashboard={nothing} onOpenProfile={nothing} onOpenCreateWizard={nothing} onOpenShareSheet={nothing} />;
}

function Profile({ locale }: { locale: AppLocale }) {
  const account = { id: 'DL-4829-1137', planName: 'Plus plan', credits: 18, onCopyId: nothing, onHelp: nothing, onPrivacy: nothing };
  return <ProfileScreen hostName="Nusrat Rahman" hostEmail="nusrat@example.com" locale={locale} account={account} onChangeLocale={nothing} onOpenCredits={nothing} onSignOut={nothing} />;
}

function Plans({ locale }: { locale: AppLocale }) {
  return <PlansScreen locale={locale} contact={{ onWhatsApp: nothing, onFacebook: nothing }} />;
}

function AiStudio() {
  return <AiStudioScreen onBack={nothing} onAddPhoto={nothing} onCreate={nothing} onUseDesign={nothing} />;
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
  print: Print,
  guests: Guests,
  family: Family,
  welcome: WelcomePreview,
  signin: SignInPreview,
  home: Home,
  profile: Profile,
  plans: Plans,
  ai: AiStudio,
};
