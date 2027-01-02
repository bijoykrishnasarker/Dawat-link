import React, { useEffect, useRef, useState } from 'react';
import { Alert, BackHandler, Linking, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { tokens } from '@dawatlink/design-tokens';
import { WelcomeSignInScreen } from './src/screens/WelcomeSignInScreen';
import { HomeScreen, type HomeEventItem } from './src/screens/HomeScreen';
import { TemplatesScreen } from './src/screens/TemplatesScreen';
import { AiStudioScreen } from './src/screens/AiStudioScreen';
import { CardDesignScreen } from './src/screens/CardDesignScreen';
import { CardEditorScreen } from './src/screens/CardEditorScreen';
import { cardContent, SAMPLE_DETAILS, weddingLink } from './src/cards/card-content';
import { savePrintCards } from './src/cards/save-cards';
import type { Tradition } from './src/cards/wording';
import { PRINTED_CARDS, type GuestTemplate, type PrintedCard } from './src/lib/templateCatalog';
import { TEMPLATE_ANIMATIONS } from './src/lib/eventCatalog';
import type { AnimationStyleKey } from './src/components/AnimatedCardPreviewModal';
import type { EventId } from './src/lib/eventKinds';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { PlansScreen } from './src/screens/PlansScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { CreateEventWizard, type PublishedEventDraft, type WizardStep } from './src/screens/CreateEventWizard';
import type { CardDesign } from './src/shared/CardArt';
import { ShareSheetScreen } from './src/screens/ShareSheetScreen';
import { PrintScreen } from './src/screens/PrintScreen';
import { AddFamilyScreen } from './src/screens/AddFamilyScreen';
import { PersonalizeScreen, type PersonalizationConfig } from './src/screens/PersonalizeScreen';
import type { FrameVariant } from './src/components/DecorativeCardFrame';
import { readStoredJson, writeStoredJson } from './src/lib/device-storage';
import { clearAuthSession, restoreAuthSession } from './src/lib/hostAuth';
import { copyTextSafe, openUrl } from './src/lib/shareInvite';
import { API_BASE_URL, WEB_SITE_ORIGIN } from './src/lib/supabase';
import { m, type AppLocale } from './src/lib/i18n';
import { PreviewHost } from './src/preview/PreviewHost';
import { readPreview } from './src/preview/readPreview';
import { TabBar } from './src/shared/TabBar';
import { useAppFonts } from './src/shared/useAppFonts';

type TabKey = 'home' | 'templates' | 'credits' | 'profile';
// 'ai' is design only, so a reload does not restore it.
type StackScreen =
  | 'tabs'
  | 'personalize'
  | 'create_wizard'
  | 'dashboard'
  | 'share_sheet'
  | 'print'
  | 'add_family'
  | 'ai'
  | 'card_design'
  | 'card_editor';
const STACK_SCREENS: readonly StackScreen[] = ['tabs', 'personalize', 'create_wizard', 'dashboard', 'share_sheet', 'print', 'add_family'];

const TABS = [
  { key: 'home', labelKey: 'tab.home', icon: 'tabHome' },
  { key: 'templates', labelKey: 'tab.templates', icon: 'tabCards' },
  { key: 'credits', labelKey: 'tab.credits', icon: 'tabPlans' },
  { key: 'profile', labelKey: 'tab.profile', icon: 'tabProfile' },
] as const;

const SESSION_STORAGE_KEY = 'dawatlink_mobile_session_v1';

interface PersistedSessionState {
  authUser: { email: string; fullName: string } | null;
  locale: AppLocale;
  activeTab: TabKey;
  stackScreen: StackScreen;
  wizardStartStep: WizardStep;
  selectedDesign?: CardDesign;
  selectedTemplateId?: string;
  selectedAnimStyle?: AnimationStyleKey;
  selectedEvents?: EventId[];
  selectedVariant: FrameVariant;
  activeEvent: PublishedEventDraft;
  publishedEvents: HomeEventItem[];
}

function loadPersistedSession(): Partial<PersistedSessionState> {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<PersistedSessionState>;
  } catch {
    return {};
  }
}

export default function App() {
  const areFontsReady = useAppFonts();
  if (!areFontsReady) return null;

  const preview = readPreview();
  if (!preview) return <HostApp />;
  return (
    <SafeAreaProvider>
      <View style={styles.preview}>
        <PreviewHost start={preview.start} locale={preview.locale} />
      </View>
    </SafeAreaProvider>
  );
}

function HostApp() {
  const [saved] = useState<Partial<PersistedSessionState>>(() => loadPersistedSession());
  // Restore signed-in user & current page across reloads; first-time visitors start on Welcome / Sign-In.
  const [authUser, setAuthUser] = useState<{ email: string; fullName: string } | null>(saved.authUser ?? null);
  const [locale, setLocale] = useState<AppLocale>(saved.locale ?? 'en');
  const [activeTab, setActiveTab] = useState<TabKey>(saved.activeTab ?? 'home');
  const [stackScreen, setStackScreen] = useState<StackScreen>(
    saved.stackScreen && STACK_SCREENS.includes(saved.stackScreen) ? saved.stackScreen : 'tabs'
  );
  const [wizardStartStep, setWizardStartStep] = useState<WizardStep>(saved.wizardStartStep ?? 'details');
  const [tradition, setTradition] = useState<Tradition>('universal');
  const [selectedCardDesignId, setSelectedCardDesignId] = useState<string>('mughal-bagh');
  const [aiCredits, setAiCredits] = useState<number>(18);
  const [personalize, setPersonalize] = useState<PersonalizationConfig>({
    country: 'Bangladesh',
    cardLanguage: locale === 'bn' ? 'bn' : 'both',
    tradition: 'universal',
    events: ['holud', 'nikah', 'walima'],
  });
  const [selectedDesign, setSelectedDesign] = useState<CardDesign | undefined>(saved.selectedDesign);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | undefined>(saved.selectedTemplateId);
  const [selectedAnimStyle, setSelectedAnimStyle] = useState<AnimationStyleKey | undefined>(saved.selectedAnimStyle);
  const [selectedEvents, setSelectedEvents] = useState<EventId[] | undefined>(saved.selectedEvents);
  const [selectedVariant, setSelectedVariant] = useState<FrameVariant>(
    saved.selectedVariant ?? 'emerald'
  );
  const [activeEvent, setActiveEvent] = useState<PublishedEventDraft>(
    saved.activeEvent ?? {
      slug: '',
      category: 'wedding',
      titleEn: '',
      titleBn: '',
      hostNamesEn: '',
      hostNamesBn: '',
      subEventCount: 1,
      variant: 'emerald',
    }
  );
  const [publishedEvents, setPublishedEvents] = useState<HomeEventItem[]>(
    saved.publishedEvents ?? []
  );
  const hasHydratedSession = useRef(Platform.OS === 'web');

  useEffect(() => {
    if (Platform.OS === 'web') return;
    let active = true;
    void readStoredJson<Partial<PersistedSessionState>>(SESSION_STORAGE_KEY).then((stored) => {
      if (!active) return;
      hasHydratedSession.current = true;
      if (!stored) return;
      if (stored.authUser) setAuthUser(stored.authUser);
      if (stored.locale) setLocale(stored.locale);
      if (stored.activeTab) setActiveTab(stored.activeTab);
      if (stored.stackScreen && STACK_SCREENS.includes(stored.stackScreen)) {
        setStackScreen(stored.stackScreen);
      }
      if (stored.wizardStartStep) setWizardStartStep(stored.wizardStartStep);
      if (stored.selectedDesign) setSelectedDesign(stored.selectedDesign);
      if (stored.selectedTemplateId) setSelectedTemplateId(stored.selectedTemplateId);
      if (stored.selectedAnimStyle) setSelectedAnimStyle(stored.selectedAnimStyle);
      if (stored.selectedEvents) setSelectedEvents(stored.selectedEvents);
      if (stored.selectedVariant) setSelectedVariant(stored.selectedVariant);
      if (stored.activeEvent) setActiveEvent(stored.activeEvent);
      if (stored.publishedEvents) setPublishedEvents(stored.publishedEvents);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    void restoreAuthSession().then((restored) => {
      if (active && restored) {
        setAuthUser({ email: restored.email, fullName: restored.fullName });
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hasHydratedSession.current && Platform.OS !== 'web') return;
    const payload: PersistedSessionState = {
      authUser,
      locale,
      activeTab,
      stackScreen,
      wizardStartStep,
      selectedDesign,
      selectedTemplateId,
      selectedAnimStyle,
      selectedEvents,
      selectedVariant,
      activeEvent,
      publishedEvents,
    };
    void writeStoredJson(SESSION_STORAGE_KEY, payload);
  }, [
    authUser,
    locale,
    activeTab,
    stackScreen,
    wizardStartStep,
    selectedDesign,
    selectedTemplateId,
    selectedAnimStyle,
    selectedEvents,
    selectedVariant,
    activeEvent,
    publishedEvents,
  ]);

  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!authUser) return false;
      if (stackScreen === 'card_editor') {
        setStackScreen('card_design');
        return true;
      }
      if (stackScreen === 'print') {
        setStackScreen('share_sheet');
        return true;
      }
      if (stackScreen !== 'tabs') {
        setStackScreen('tabs');
        return true;
      }
      if (activeTab !== 'home') {
        setActiveTab('home');
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [authUser, stackScreen, activeTab]);

  const startCard = (card: PrintedCard, events: EventId[]) => {
    setSelectedTemplateId(undefined);
    setSelectedAnimStyle(undefined);
    setSelectedVariant(card.variant);
    setSelectedDesign(card.design);
    setSelectedEvents(events.length > 0 ? events : [card.events[0]!]);
    setWizardStartStep('details');
    setStackScreen('create_wizard');
  };

  const startGuestTemplate = (tpl: GuestTemplate, events: EventId[]) => {
    setSelectedTemplateId(tpl.templateId);
    setSelectedAnimStyle(TEMPLATE_ANIMATIONS[tpl.id]);
    setSelectedVariant(tpl.variant);
    setSelectedDesign(undefined);
    setSelectedEvents(events.length > 0 ? events : ['biye']);
    setWizardStartStep('details');
    setStackScreen('create_wizard');
  };

  return (
    <SafeAreaProvider>
      <View style={styles.safeArea}>
        {/* Every screen draws its own maroon header, so status bar text is light. */}
        <StatusBar style="light" />

        {!authUser ? (
          <WelcomeSignInScreen
            locale={locale}
            onChangeLocale={setLocale}
            onSignedIn={(user) => {
              setAuthUser(user);
              setStackScreen('tabs');
              setActiveTab('home');
            }}
          />
        ) : stackScreen === 'personalize' ? (
          <PersonalizeScreen
            locale={locale}
            initial={personalize}
            onSkip={() => {
              setActiveTab('templates');
              setStackScreen('tabs');
            }}
            onComplete={(next) => {
              setPersonalize(next);
              setTradition(next.tradition);
              if (next.cardLanguage === 'bn' || next.cardLanguage === 'en') {
                setLocale(next.cardLanguage);
              }
              setSelectedEvents(next.events);
              setActiveTab('templates');
              setStackScreen('tabs');
            }}
          />
        ) : stackScreen === 'create_wizard' ? (
          <CreateEventWizard
            initialStep={wizardStartStep}
            initialVariant={selectedVariant}
            initialDesign={selectedDesign}
            initialTemplateId={selectedTemplateId}
            initialAnimStyle={selectedAnimStyle}
            initialEvents={selectedEvents}
            locale={locale}
            onStepChange={(s) => setWizardStartStep(s)}
            onCancel={() => {
              setWizardStartStep('details');
              setStackScreen('tabs');
            }}
            onPublished={(evt) => {
              setActiveEvent(evt);
              setPublishedEvents((prev) => [
                {
                  id: evt.slug,
                  slug: evt.slug,
                  titleEn: evt.titleEn,
                  titleBn: evt.titleBn,
                  ceremoniesCount: evt.subEventCount,
                  rsvpCount: 0,
                  attendingHeads: 0,
                  variant: evt.variant,
                },
                ...prev.filter((p) => p.slug !== evt.slug),
              ]);
              setStackScreen('share_sheet');
            }}
          />
        ) : stackScreen === 'card_design' ? (
          <CardDesignScreen
            locale={locale}
            designId={selectedCardDesignId}
            tradition={tradition}
            onChangeTradition={setTradition}
            onStart={() => setStackScreen('card_editor')}
            onBack={() => setStackScreen('tabs')}
          />
        ) : stackScreen === 'card_editor' ? (
          <CardEditorScreen
            locale={locale}
            designId={selectedCardDesignId}
            tradition={tradition}
            slug={activeEvent.slug}
            onChangeTradition={setTradition}
            onBack={() => setStackScreen('card_design')}
          />
        ) : stackScreen === 'ai' ? (
          <AiStudioScreen
            locale={locale}
            credits={aiCredits}
            onCreditsChange={setAiCredits}
            onBack={() => setStackScreen('tabs')}
            onUseDesign={(design) => {
              const card = PRINTED_CARDS.find((item) => item.design === design) ?? PRINTED_CARDS[0]!;
              startCard(card, []);
            }}
          />
        ) : stackScreen === 'dashboard' ? (
          <DashboardScreen
            activeSlug={activeEvent.slug || 'my-wedding-invite'}
            locale={locale}
            eventTabs={locale === 'bn' ? ['বিয়ে', 'গায়ে হলুদ', 'ওয়ালিমা'] : ['Wedding', 'Gaye Holud', 'Walima']}
            onAddFamily={() => setStackScreen('add_family')}
            onBack={() => setStackScreen('tabs')}
          />
        ) : stackScreen === 'add_family' ? (
          <AddFamilyScreen
            locale={locale}
            initialName=""
            initialPhone="+880 "
            initialInvites={
              locale === 'bn'
                ? [
                    { name: 'গায়ে হলুদ', date: 'দিন ১ · বিকাল ৫:০০', isInvited: true, seats: 4 },
                    { name: 'বিয়ে ও সংবর্ধনা', date: 'দিন ২ · সন্ধ্যা ৭:৩০', isInvited: true, seats: 4 },
                    { name: 'ওয়ালিমা', date: 'দিন ৩ · রাত ৮:০০', isInvited: false, seats: 2 },
                  ]
                : [
                    { name: 'Gaye Holud', date: 'Day 1 · 5:00 PM', isInvited: true, seats: 4 },
                    { name: 'Biye / Wedding', date: 'Day 2 · 7:30 PM', isInvited: true, seats: 4 },
                    { name: 'Walima', date: 'Day 3 · 8:00 PM', isInvited: false, seats: 2 },
                  ]
            }
            onContacts={() =>
              Alert.alert(
                locale === 'bn' ? 'ফোন কনট্যাক্টস' : 'Phone Contacts',
                locale === 'bn'
                  ? 'পরিবারের নাম ও নম্বর নিচের বক্সে লিখে সেভ করুন।'
                  : 'Enter the family name and phone number below to save.'
              )
            }
            onSave={async (payload) => {
              const slugTarget = activeEvent.slug || 'my-wedding-invite';
              const totalSeats = payload?.invites
                .filter((i) => i.isInvited)
                .reduce((sum, i) => sum + i.seats, 0) || 2;
              if (payload?.name.trim()) {
                try {
                  await fetch(`${API_BASE_URL}/api/v1/public/demo-events/${slugTarget}/rsvps`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      guestName: payload.name.trim(),
                      guestPhone: payload.phone.trim() || null,
                      adultsCount: totalSeats,
                      kidsCount: 0,
                    }),
                  });
                } catch {
                  // non-blocking
                }
              }
              setStackScreen('dashboard');
            }}
            onBack={() => setStackScreen('dashboard')}
          />
        ) : stackScreen === 'share_sheet' ? (
          <ShareSheetScreen
            slug={activeEvent.slug || 'my-wedding-invite'}
            hostNamesBn={activeEvent.hostNamesBn || activeEvent.hostNamesEn}
            shareUrl={activeEvent.shareUrl}
            locale={locale}
            design={selectedDesign}
            onPrint={() => setStackScreen('print')}
            onBack={() => setStackScreen('tabs')}
          />
        ) : stackScreen === 'print' ? (
          <PrintScreen
            locale={locale}
            names={(activeEvent.hostNamesEn || 'Groom & Bride').split(/ & | ও /)}
            date={locale === 'bn' ? '১৫ জানুয়ারি ২০২৭' : '15 January 2027'}
            shortLink={`dawat.link/i/${activeEvent.slug || 'my-invite'}`}
            events={
              locale === 'bn'
                ? [
                    { name: 'গায়ে হলুদ', when: 'দিন ১ · বিকাল ৫:০০' },
                    { name: 'বিয়ে ও সংবর্ধনা', when: 'দিন ২ · সন্ধ্যা ৭:৩০' },
                    { name: 'ওয়ালিমা', when: 'দিন ৩ · রাত ৮:০০' },
                  ]
                : [
                    { name: 'Gaye Holud', when: 'Day 1 · 5:00 PM' },
                    { name: 'Biye Reception', when: 'Day 2 · 7:30 PM' },
                    { name: 'Walima', when: 'Day 3 · 8:00 PM' },
                  ]
            }
            onSendToPress={() => {
              const msg = encodeURIComponent(
                `Print order for ${activeEvent.hostNamesEn || 'DawatLink'} (${WEB_SITE_ORIGIN}/i/${activeEvent.slug || 'my-invite'})`
              );
              openUrl(`https://wa.me/?text=${msg}`);
            }}
            onDownload={() => {
              if (Platform.OS === 'web' && typeof window !== 'undefined') {
                window.print();
              } else {
                const slug = activeEvent.slug || 'dawatlink-invite';
                const link = weddingLink(WEB_SITE_ORIGIN, slug);
                const content = cardContent(SAMPLE_DETAILS, tradition, link);
                void savePrintCards(content, selectedCardDesignId).catch((err: Error) => {
                  Alert.alert(
                    locale === 'bn' ? 'ডাউনলোড ব্যর্থ' : 'Download Failed',
                    err.message,
                  );
                });
              }
            }}
            onBack={() => setStackScreen('share_sheet')}
          />
        ) : (
          <>
            <View style={styles.body}>
              {activeTab === 'home' && (
                <HomeScreen
                  hostName={authUser.fullName}
                  publishedEvents={publishedEvents}
                  locale={locale}
                  onChangeLocale={setLocale}
                  onOpenDashboard={(evt) => {
                    setActiveEvent((prev) => ({
                      ...prev,
                      slug: evt.slug,
                      titleEn: evt.titleEn,
                      titleBn: evt.titleBn,
                    }));
                    setStackScreen('dashboard');
                  }}
                  onOpenProfile={() => setActiveTab('profile')}
                  // The host picks the event and card first.
                  onOpenCreateWizard={() => setActiveTab('templates')}
                  onOpenShareSheet={(evt) => {
                    setActiveEvent((prev) => ({
                      ...prev,
                      slug: evt.slug,
                      titleEn: evt.titleEn,
                      titleBn: evt.titleBn,
                    }));
                    setStackScreen('share_sheet');
                  }}
                  onSeeAll={() => setActiveTab('templates')}
                />
              )}
              {activeTab === 'templates' && (
                <TemplatesScreen
                  locale={locale}
                  initialEvents={selectedEvents ?? personalize.events}
                  personalizeSummary={
                    locale === 'bn'
                      ? `${personalize.country === 'Bangladesh' ? 'বাংলাদেশ' : personalize.country === 'India' ? 'ভারত' : 'আন্তর্জাতিক'} · ${personalize.events.length}টি অনুষ্ঠান`
                      : `For ${personalize.country} · ${personalize.events.length} events`
                  }
                  onEditPersonalize={() => setStackScreen('personalize')}
                  onOpenAiStudio={() => setStackScreen('ai')}
                  onSelectTemplate={startCard}
                  onSelectGuestTemplate={startGuestTemplate}
                  onOpenDesign={(designId) => {
                    setSelectedCardDesignId(designId);
                    setStackScreen('card_design');
                  }}
                />
              )}
              {activeTab === 'credits' && (
                <PlansScreen
                  locale={locale}
                  contact={{
                    onWhatsApp: (plan) =>
                      Linking.openURL(
                        `https://wa.me/?text=${encodeURIComponent(`Hi DawatLink! I want to activate the ${plan} plan for ${authUser.email}.`)}`
                      ),
                    onFacebook: () => Linking.openURL('https://m.me/'),
                  }}
                />
              )}
              {activeTab === 'profile' && (
                <ProfileScreen
                  hostName={authUser.fullName}
                  hostEmail={authUser.email}
                  locale={locale}
                  onChangeLocale={() => setLocale(locale === 'en' ? 'bn' : 'en')}
                  onOpenCredits={() => setActiveTab('credits')}
                  account={{
                    id: 'DL-4829-1137',
                    planName: locale === 'bn' ? 'প্লাস প্ল্যান' : 'Plus plan',
                    credits: aiCredits,
                    onCopyId: () => {
                      copyTextSafe('DL-4829-1137');
                      Alert.alert(
                        locale === 'bn' ? 'কপি হয়েছে' : 'Copied',
                        'Account ID: DL-4829-1137'
                      );
                    },
                    onHelp: () =>
                      Linking.openURL(
                        `https://wa.me/?text=${encodeURIComponent('Hi DawatLink Support, I need help with my invitation.')}`
                      ),
                    onPrivacy: () =>
                      Alert.alert(
                        locale === 'bn' ? 'প্রাইভেসি পলিসি' : 'Privacy Policy',
                        locale === 'bn'
                          ? 'আপনার ইভেন্ট, অতিথি তালিকা ও ফোন নম্বর সম্পূর্ণ সুরক্ষিত ও প্রাইভেট থাকে।'
                          : 'Your events, guest list, and phone numbers remain private and encrypted.'
                      ),
                  }}
                  onSignOut={() => {
                    void clearAuthSession();
                    setAuthUser(null);
                    setStackScreen('tabs');
                    setActiveTab('home');
                    setWizardStartStep('details');
                  }}
                />
              )}
            </View>

            <TabBar
              items={TABS.map((tab) => ({ key: tab.key, icon: tab.icon, label: m(tab.labelKey, locale) }))}
              active={activeTab}
              onChange={setActiveTab}
            />
          </>
        )}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  preview: { flex: 1, width: '100%', maxWidth: 430, alignSelf: 'center' },
  safeArea: {
    flex: 1,
    backgroundColor: tokens.colors.canvas,
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  body: { flex: 1, minHeight: 0, overflow: 'hidden' },
});
