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

export type Go = (name: string) => void;
interface PreviewProps {
  locale: AppLocale;
  go: Go;
}
const to = (go: Go, name: string) => () => go(name);

function Country1({ locale, go }: PreviewProps) {
  const [country, setCountry] = useState<Country>('bangladesh');
  const [cardLanguage, setCardLanguage] = useState<CardLanguage>('bn');
  return <PersonalizeCountryScreen locale={locale} country={country} cardLanguage={cardLanguage} onChangeCountry={setCountry} onChangeCardLanguage={setCardLanguage} onBack={to(go, 'signin')} onSkip={to(go, 'cards')} onContinue={to(go, 'personalize2')} />;
}

function Tradition2({ locale, go }: PreviewProps) {
  const [tradition, setTradition] = useState<Tradition>('muslim');
  return <PersonalizeTraditionScreen locale={locale} tradition={tradition} onChangeTradition={setTradition} onBack={to(go, 'personalize1')} onSkip={to(go, 'cards')} onContinue={to(go, 'personalize3')} />;
}

function Occasion3({ locale, go }: PreviewProps) {
  const [occasions, setOccasions] = useState<Occasion[]>(['holud', 'nikah', 'walima']);
  const toggle = (event: Occasion) => setOccasions((current) => (current.includes(event) ? current.filter((item) => item !== event) : [...current, event]));
  return <PersonalizeOccasionScreen locale={locale} summary={['Bangladesh', 'Muslim', 'বাংলা']} occasions={occasions} onToggleOccasion={toggle} onBack={to(go, 'personalize2')} onChange={to(go, 'personalize1')} onContinue={to(go, 'cards')} />;
}

function Cards({ locale, go }: PreviewProps) {
  return <TemplatesScreen locale={locale} personalization={{ summary: 'For Bangladesh · Muslim · 3 events', onEdit: to(go, 'personalize1') }} onOpenAiStudio={to(go, 'ai')} onSelectTemplate={to(go, 'details')} />;
}

function useSampleDraft(locale: AppLocale, onBack: () => void) {
  const [draft, setDraft] = useState<EventDraft>(() => ({
    ...createDraft('crimson', 'jamdani', locale),
    cardLang: 'bn',
    brideNameEn: 'Nusrat', brideNameBn: 'নুসরাত', groomNameEn: 'Fahim', groomNameBn: 'ফাহিম',
    dateStr: '15 January 2027', timeStr: '7:30 pm', parentsEn: 'Daughter of Mr. and Mrs. Rahman', parentsBn: 'Daughter of Mr. and Mrs. Rahman',
    editLang: 'bn',
    venueStr: 'Rose Garden Convention Hall', landmarkStr: 'Road 11, Dhanmondi, Dhaka', slug: 'nusrat-fahim',
  }));
  return { draft, locale, onBack, update: (changes: Partial<EventDraft>) => setDraft((current) => ({ ...current, ...changes })) };
}

function Details({ locale, go }: PreviewProps) {
  return <DetailsScreen {...useSampleDraft(locale, to(go, 'cards'))} context={{ event: 'Akd / Nikah', details: ['Bangladesh', 'Muslim'] }} onChangeCard={to(go, 'cards')} onNext={to(go, 'venue')} />;
}

function Venue({ locale, go }: PreviewProps) {
  const [isOn, setIsOn] = useState(true);
  return <VenueScreen {...useSampleDraft(locale, to(go, 'details'))} mapButton={{ isOn, onChange: setIsOn }} ceremonyRows={CEREMONIES} onNext={to(go, 'preview')} />;
}

function Preview({ locale, go }: PreviewProps) {
  const sample = useSampleDraft(locale, to(go, 'venue'));
  const draft = { ...sample.draft, dateStr: 'শুক্রবার, ১৫ জানুয়ারি ২০২৭', timeStr: 'সন্ধ্যা ৭:৩০', venueStr: 'রোজ গার্ডেন কনভেনশন হল', landmarkStr: 'রোড ১১, ধানমন্ডি, ঢাকা' };
  return <PreviewScreen {...sample} draft={draft} onChangeCard={to(go, 'cards')} onEditDetails={to(go, 'details')} onPublish={to(go, 'share')} />;
}

function Share({ locale, go }: PreviewProps) {
  return <ShareSheetScreen slug="nusrat-fahim" hostNamesBn="Nusrat & Fahim" locale={locale} familyPlan="Plus plan" cardDate="15 · 01 · 2027" onBack={to(go, 'preview')} onDone={to(go, 'home')} onPrint={to(go, 'print')} />;
}

function Print({ locale, go }: PreviewProps) {
  const events = [{ name: 'গায়ে হলুদ', when: '১৪ জানুয়ারি, বিকেল ৫টা' }, { name: 'আকদ', when: '১৫ জানুয়ারি, সন্ধ্যা ৭:৩০' }, { name: 'ওয়ালিমা', when: '১৬ জানুয়ারি, রাত ৮টা' }];
  return <PrintScreen locale={locale} names={['Nusrat', 'Fahim']} date="15 · 01 · 2027" shortLink="dawat.link/nf" events={events} onSendToPress={nothing} onDownload={nothing} onBack={to(go, 'share')} />;
}

function Guests({ locale, go }: PreviewProps) {
  return <DashboardScreen locale={locale} activeSlug="nusrat-fahim" eventTabs={['Wedding', 'Gaye Holud', 'Walima']} sample={GUESTS} onAddFamily={to(go, 'family')} onBack={to(go, 'home')} />;
}

function Family({ locale, go }: PreviewProps) {
  const invites = [{ name: 'Gaye Holud', date: 'Thu 14 January', isInvited: true, seats: 5 }, { name: 'Akd / Nikah', date: 'Fri 15 January', isInvited: true, seats: 5 }, { name: 'Walima', date: 'Sat 16 January', isInvited: true, seats: 3 }];
  return <AddFamilyScreen locale={locale} initialName="Tanvir Ahmed and family" initialPhone="+880 1712 345 678" initialInvites={invites} onContacts={nothing} onSave={to(go, 'guests')} onBack={to(go, 'guests')} />;
}

function WelcomePreview({ locale, go }: PreviewProps) {
  return <Welcome locale={locale} error={null} onGoogle={to(go, 'home')} onFacebook={to(go, 'home')} onSignUp={to(go, 'signin')} onSignIn={to(go, 'signin')} />;
}

function SignInPreview({ locale, go }: PreviewProps) {
  return <SignInForm form={{ mode: 'login', email: 'nusrat@example.com', password: 'password12', fullName: '', locale }} update={nothing} error={null} isLoading={false} onSubmit={to(go, 'home')} onGoogle={to(go, 'home')} onFacebook={to(go, 'home')} onForgot={nothing} onBack={to(go, 'welcome')} />;
}

function Home({ locale, go }: PreviewProps) {
  const base = { slug: 'nusrat-fahim', ceremoniesCount: 3, rsvpCount: 96, variant: 'crimson' as const };
  const events = [
    { ...base, id: '1', titleEn: 'Nusrat & Fahim', titleBn: 'নুসরাত ও ফাহিম', attendingHeads: 248, declined: 31, waiting: 6, tag: 'Wedding', headline: 'Your wedding is in 12 days', when: 'Friday 15 January · 7:30 pm' },
    { ...base, id: '2', slug: 'holud', titleEn: 'Gaye Holud', titleBn: 'গায়ে হলুদ', attendingHeads: 96, when: 'Thursday 14 January', date: { month: 'JAN', day: '14' } },
    { ...base, id: '3', slug: 'walima', titleEn: 'Walima', titleBn: 'ওয়ালিমা', attendingHeads: 210, when: 'Saturday 16 January', date: { month: 'JAN', day: '16' } },
  ];
  return <HomeScreen hostName="Nusrat" locale={locale} publishedEvents={events} onSeeAll={to(go, 'guests')} onChangeLocale={nothing} onOpenDashboard={to(go, 'guests')} onOpenProfile={to(go, 'profile')} onOpenCreateWizard={to(go, 'personalize1')} onOpenShareSheet={to(go, 'share')} />;
}

function Profile({ locale, go }: PreviewProps) {
  const account = { id: 'DL-4829-1137', planName: 'Plus plan', credits: 18, onCopyId: nothing, onHelp: nothing, onPrivacy: nothing };
  return <ProfileScreen hostName="Nusrat Rahman" hostEmail="nusrat@example.com" locale={locale} account={account} onChangeLocale={nothing} onOpenCredits={to(go, 'plans')} onSignOut={to(go, 'welcome')} />;
}

function Plans({ locale, go }: PreviewProps) {
  return <PlansScreen locale={locale} contact={{ onWhatsApp: nothing, onFacebook: nothing }} />;
}

function AiStudio({ go }: PreviewProps) {
  return <AiStudioScreen onBack={to(go, 'cards')} onAddPhoto={nothing} onCreate={nothing} onUseDesign={to(go, 'details')} />;
}

const CEREMONIES = [
  { title: 'Gaye Holud', when: '14 January, 5:00 pm', month: 'JAN', day: '14' },
  { title: 'Wedding', when: '15 January, 7:30 pm', month: 'JAN', day: '15' },
  { title: 'Walima', when: '16 January, 8:00 pm', month: 'JAN', day: '16' },
];

const GUESTS = {
  coming: 248,
  declined: 31,
  waiting: 6,
  guests: [
    { id: '1', guestName: 'Tanvir Ahmed and family', meta: '5 of 5 seats · replied by QR', badge: 'Attending' as const, wish: 'অভিনন্দন! দোয়া রইল।', plates: 5 },
    { id: '2', guestName: 'Sadia Islam', meta: '1 of 2 seats · replied by link', badge: 'Attending' as const, plates: 1 },
    { id: '3', guestName: 'Rafiul Karim', meta: '0 of 2 seats', badge: 'Declined' as const, plates: 0 },
    { id: '4', guestName: 'Mahmuda Khatun', meta: '3 of 4 seats · replied by QR', badge: 'Attending' as const, plates: 3 },
  ],
};

export const PREVIEW_SCREENS: Record<string, (props: PreviewProps) => React.ReactElement> = {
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
