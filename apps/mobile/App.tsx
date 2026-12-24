import React, { useEffect, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { tokens } from '@dawatlink/design-tokens';
import { WelcomeSignInScreen } from './src/screens/WelcomeSignInScreen';
import { HomeScreen, type HomeEventItem } from './src/screens/HomeScreen';
import { TemplatesScreen } from './src/screens/TemplatesScreen';
import { AiStudioScreen } from './src/screens/AiStudioScreen';
import { CardDesignScreen } from './src/screens/CardDesignScreen';
import { CardEditorScreen } from './src/screens/CardEditorScreen';
import type { Tradition } from './src/cards/wording';
import { PRINTED_CARDS, type PrintedCard } from './src/lib/templateCatalog';
import type { EventId } from './src/lib/eventKinds';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { PlansScreen } from './src/screens/PlansScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { CreateEventWizard, type PublishedEventDraft, type WizardStep } from './src/screens/CreateEventWizard';
import type { CardDesign } from './src/shared/CardArt';
import { ShareSheetScreen } from './src/screens/ShareSheetScreen';
import type { FrameVariant } from './src/components/DecorativeCardFrame';
import { m, type AppLocale } from './src/lib/i18n';
import { PreviewHost } from './src/preview/PreviewHost';
import { readPreview } from './src/preview/readPreview';
import { TabBar } from './src/shared/TabBar';
import { useAppFonts } from './src/shared/useAppFonts';

type TabKey = 'home' | 'templates' | 'credits' | 'profile';
// 'ai' is design only, so a reload does not restore it.
type StackScreen = 'tabs' | 'create_wizard' | 'dashboard' | 'share_sheet' | 'ai' | 'card_design' | 'card_editor';
const STACK_SCREENS: readonly StackScreen[] = ['tabs', 'create_wizard', 'dashboard', 'share_sheet'];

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
  const [authUser, setAuthUser] = useState<{ email: string; fullName: string } | null>(
    saved.authUser ?? null
  );
  const [locale, setLocale] = useState<AppLocale>(saved.locale ?? 'en');
  const [activeTab, setActiveTab] = useState<TabKey>(saved.activeTab ?? 'home');
  const [stackScreen, setStackScreen] = useState<StackScreen>(
    saved.stackScreen && STACK_SCREENS.includes(saved.stackScreen) ? saved.stackScreen : 'tabs'
  );
  // Sessions saved before the redesign stored a step number.
  const [wizardStartStep, setWizardStartStep] = useState<WizardStep>(
    typeof saved.wizardStartStep === 'string' ? saved.wizardStartStep : 'details'
  );
  const [tradition, setTradition] = useState<Tradition>('muslim');
  const [selectedDesign, setSelectedDesign] = useState<CardDesign | undefined>(saved.selectedDesign);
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

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    try {
      const payload: PersistedSessionState = {
        authUser,
        locale,
        activeTab,
        stackScreen,
        wizardStartStep,
        selectedDesign,
        selectedEvents,
        selectedVariant,
        activeEvent,
        publishedEvents,
      };
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
  }, [
    authUser,
    locale,
    activeTab,
    stackScreen,
    wizardStartStep,
    selectedDesign,
    selectedEvents,
    selectedVariant,
    activeEvent,
    publishedEvents,
  ]);

  const startCard = (card: PrintedCard, events: EventId[]) => {
    setSelectedVariant(card.variant);
    setSelectedDesign(card.design);
    setSelectedEvents(events.length > 0 ? events : [card.events[0]!]);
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
            onSignedIn={(user) => setAuthUser(user)}
          />
        ) : stackScreen === 'create_wizard' ? (
          <CreateEventWizard
            initialStep={wizardStartStep}
            initialVariant={selectedVariant}
            initialDesign={selectedDesign}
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
            tradition={tradition}
            onChangeTradition={setTradition}
            onStart={() => setStackScreen('card_editor')}
            onBack={() => setStackScreen('tabs')}
          />
        ) : stackScreen === 'card_editor' ? (
          <CardEditorScreen
            locale={locale}
            tradition={tradition}
            slug={activeEvent.slug}
            onChangeTradition={setTradition}
            onBack={() => setStackScreen('card_design')}
          />
        ) : stackScreen === 'ai' ? (
          <AiStudioScreen
            onBack={() => setStackScreen('tabs')}
            onAddPhoto={() => {}}
            onCreate={() => {}}
            onUseDesign={(design) => {
              const card = PRINTED_CARDS.find((item) => item.design === design)!;
              startCard(card, []);
            }}
          />
        ) : stackScreen === 'dashboard' ? (
          <DashboardScreen
            activeSlug={activeEvent.slug}
            locale={locale}
            onBack={() => setStackScreen('tabs')}
          />
        ) : stackScreen === 'share_sheet' ? (
          <ShareSheetScreen
            slug={activeEvent.slug}
            hostNamesBn={activeEvent.hostNamesBn || activeEvent.hostNamesEn}
            locale={locale}
            design={selectedDesign}
            onBack={() => setStackScreen('tabs')}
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
                />
              )}
              {activeTab === 'templates' && (
                <TemplatesScreen
                  locale={locale}
                  onOpenAiStudio={() => setStackScreen('ai')}
                  onSelectTemplate={startCard}
                  onOpenDesign={() => setStackScreen('card_design')}
                />
              )}
              {activeTab === 'credits' && <PlansScreen locale={locale} />}
              {activeTab === 'profile' && (
                <ProfileScreen
                  hostName={authUser.fullName}
                  hostEmail={authUser.email}
                  locale={locale}
                  onChangeLocale={() => setLocale(locale === 'en' ? 'bn' : 'en')}
                  onOpenCredits={() => setActiveTab('credits')}
                  onSignOut={() => {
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
  },
  body: { flex: 1 },
});
