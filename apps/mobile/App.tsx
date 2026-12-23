import React, { useEffect, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { tokens } from '@dawatlink/design-tokens';
import { WelcomeSignInScreen } from './src/screens/WelcomeSignInScreen';
import { HomeScreen, type HomeEventItem } from './src/screens/HomeScreen';
import { TemplatesScreen } from './src/screens/TemplatesScreen';
import { AiStudioScreen } from './src/screens/AiStudioScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { CreditsScreen } from './src/screens/CreditsScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { CreateEventWizard, type PublishedEventDraft, type WizardStep } from './src/screens/CreateEventWizard';
import type { CardDesign } from './src/shared/CardArt';
import { ShareSheetScreen } from './src/screens/ShareSheetScreen';
import type { FrameVariant } from './src/components/DecorativeCardFrame';
import { m, type AppLocale } from './src/lib/i18n';
import { readPreview } from './src/preview/readPreview';
import { TabBar } from './src/shared/TabBar';
import { useAppFonts } from './src/shared/useAppFonts';

type TabKey = 'home' | 'templates' | 'credits' | 'profile';
type StackScreen = 'tabs' | 'create_wizard' | 'ai_studio' | 'dashboard' | 'share_sheet';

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
  darkMode: boolean;
  activeTab: TabKey;
  stackScreen: StackScreen;
  wizardStartStep: WizardStep;
  selectedDesign?: CardDesign;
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
        <preview.Component locale={preview.locale} />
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
  const [darkMode, setDarkMode] = useState(saved.darkMode ?? false);
  const [activeTab, setActiveTab] = useState<TabKey>(saved.activeTab ?? 'home');
  const [stackScreen, setStackScreen] = useState<StackScreen>(saved.stackScreen ?? 'tabs');
  // Sessions saved before the redesign stored a step number.
  const [wizardStartStep, setWizardStartStep] = useState<WizardStep>(
    typeof saved.wizardStartStep === 'string' ? saved.wizardStartStep : 'details'
  );
  const [selectedDesign, setSelectedDesign] = useState<CardDesign | undefined>(saved.selectedDesign);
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
        darkMode,
        activeTab,
        stackScreen,
        wizardStartStep,
        selectedDesign,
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
    darkMode,
    activeTab,
    stackScreen,
    wizardStartStep,
    selectedDesign,
    selectedVariant,
    activeEvent,
    publishedEvents,
  ]);

  const drawsOwnHeader =
    Boolean(authUser) &&
    (['create_wizard', 'share_sheet', 'dashboard'].includes(stackScreen) || (stackScreen === 'tabs' && activeTab === 'templates'));

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={[
          styles.safeArea,
          darkMode && { backgroundColor: '#0D1713' },
        ]}
        edges={drawsOwnHeader ? [] : ['top', 'bottom']}
      >
        {/* Every redesigned header is maroon, so status bar text is light there. */}
        <StatusBar style={darkMode || drawsOwnHeader ? 'light' : 'dark'} />

        {!authUser ? (
          <WelcomeSignInScreen
            locale={locale}
            onChangeLocale={setLocale}
            onSignedIn={(user) => setAuthUser(user)}
          />
        ) : stackScreen === 'create_wizard' ? (
          <CreateEventWizard
            initialStep={wizardStartStep}
            initialVariant={selectedVariant}
            initialDesign={selectedDesign}
            locale={locale}
            onChangeLocale={setLocale}
            onStepChange={(s) => setWizardStartStep(s)}
            onCancel={() => {
              setWizardStartStep('details');
              setStackScreen('tabs');
            }}
            onOpenAiStudio={() => setStackScreen('ai_studio')}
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
        ) : stackScreen === 'ai_studio' ? (
          <AiStudioScreen
            onBack={() => setStackScreen('tabs')}
            onUseFrame={(variant) => {
              setSelectedVariant(variant);
              setSelectedDesign(undefined);
              setWizardStartStep('details');
              setStackScreen('create_wizard');
            }}
          />
        ) : stackScreen === 'dashboard' ? (
          <DashboardScreen
            activeSlug={activeEvent.slug}
            activeTitle={activeEvent.hostNamesEn || activeEvent.titleEn}
            locale={locale}
            onBack={() => setStackScreen('tabs')}
            onUnlockAll={() => {
              setStackScreen('tabs');
              setActiveTab('credits');
            }}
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
                  darkMode={darkMode}
                  onToggleDarkMode={() => setDarkMode((d) => !d)}
                  onOpenDashboard={(evt) => {
                    setActiveEvent((prev) => ({
                      ...prev,
                      slug: evt.slug,
                      titleEn: evt.titleEn,
                      titleBn: evt.titleBn,
                    }));
                    setStackScreen('dashboard');
                  }}
                  onOpenCredits={() => setActiveTab('credits')}
                  onOpenProfile={() => setActiveTab('profile')}
                  onOpenCreateWizard={() => {
                    setSelectedDesign(undefined);
                    setWizardStartStep('details');
                    setStackScreen('create_wizard');
                  }}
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
                  onOpenAiStudio={() => setStackScreen('ai_studio')}
                  onUploadOwn={() => {
                    setSelectedDesign(undefined);
                    setWizardStartStep('design');
                    setStackScreen('create_wizard');
                  }}
                  onSelectTemplate={(variant, design) => {
                    setSelectedVariant(variant);
                    setSelectedDesign(design);
                    setWizardStartStep('details');
                    setStackScreen('create_wizard');
                  }}
                />
              )}
              {activeTab === 'credits' && <CreditsScreen locale={locale} darkMode={darkMode} />}
              {activeTab === 'profile' && (
                <ProfileScreen
                  hostName={authUser.fullName}
                  hostEmail={authUser.email}
                  locale={locale}
                  darkMode={darkMode}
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
      </SafeAreaView>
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
