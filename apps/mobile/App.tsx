import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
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
import { CreateEventWizard, type PublishedEventDraft } from './src/screens/CreateEventWizard';
import { ShareSheetScreen } from './src/screens/ShareSheetScreen';
import type { FrameVariant } from './src/components/DecorativeCardFrame';
import { m, type AppLocale } from './src/lib/i18n';

type TabKey = 'home' | 'templates' | 'credits' | 'profile';
type StackScreen = 'tabs' | 'create_wizard' | 'ai_studio' | 'dashboard' | 'share_sheet';

const TABS: Array<{ key: TabKey; labelKey: 'tab.home' | 'tab.templates' | 'tab.credits' | 'tab.profile'; icon: string }> = [
  { key: 'home', labelKey: 'tab.home', icon: '⌂' },
  { key: 'templates', labelKey: 'tab.templates', icon: '⊞' },
  { key: 'credits', labelKey: 'tab.credits', icon: '☆' },
  { key: 'profile', labelKey: 'tab.profile', icon: '○' },
];

export default function App() {
  const [authUser, setAuthUser] = useState<{ email: string; fullName: string } | null>(null);
  const [locale, setLocale] = useState<AppLocale>('en');
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [stackScreen, setStackScreen] = useState<StackScreen>('tabs');
  const [wizardStartStep, setWizardStartStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedVariant, setSelectedVariant] = useState<FrameVariant>('emerald');
  const [activeEvent, setActiveEvent] = useState<PublishedEventDraft>({
    slug: '',
    category: 'wedding',
    titleEn: '',
    titleBn: '',
    hostNamesEn: '',
    hostNamesBn: '',
    subEventCount: 1,
    variant: 'emerald',
  });
  const [publishedEvents, setPublishedEvents] = useState<HomeEventItem[]>([]);

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={[
          styles.safeArea,
          darkMode && { backgroundColor: '#0D1713' },
        ]}
        edges={['top', 'bottom']}
      >
        <StatusBar style={darkMode ? 'light' : 'dark'} />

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
            onCancel={() => setStackScreen('tabs')}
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
              setWizardStartStep(3);
              setStackScreen('create_wizard');
            }}
          />
        ) : stackScreen === 'dashboard' ? (
          <DashboardScreen
            activeSlug={activeEvent.slug}
            activeTitle={activeEvent.hostNamesEn || activeEvent.titleEn}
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
                    setWizardStartStep(1);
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
                  darkMode={darkMode}
                  onOpenAiStudio={() => setStackScreen('ai_studio')}
                  onUploadOwn={() => {
                    setWizardStartStep(3);
                    setStackScreen('create_wizard');
                  }}
                  onSelectTemplate={(variant) => {
                    setSelectedVariant(variant);
                    setWizardStartStep(1);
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
                  onSignOut={() => setAuthUser(null)}
                />
              )}
            </View>

            {/* Exact 4-Tab Bottom Navigation Bar matching Screens 2, 3, 11 */}
            <View
              style={[
                styles.tabBar,
                darkMode && { backgroundColor: '#14261F', borderTopColor: '#223A31' },
              ]}
            >
              {TABS.map((tab) => {
                const active = activeTab === tab.key;
                return (
                  <TouchableOpacity
                    key={tab.key}
                    style={styles.tabItem}
                    onPress={() => setActiveTab(tab.key)}
                  >
                    <Text
                      style={[
                        styles.tabIcon,
                        darkMode && { color: '#A6BBB2' },
                        active && (darkMode ? { color: '#7BE0B8' } : styles.tabIconActive),
                      ]}
                    >
                      {tab.icon}
                    </Text>
                    <Text
                      style={[
                        styles.tabLabel,
                        darkMode && { color: '#A6BBB2' },
                        active && (darkMode ? { color: '#7BE0B8', fontWeight: '700' } : styles.tabLabelActive),
                      ]}
                    >
                      {m(tab.labelKey, locale)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: tokens.colors.canvas,
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
  },
  body: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: tokens.colors.surface,
    borderTopWidth: 1,
    borderTopColor: tokens.colors.border,
    paddingVertical: 8,
  },
  tabItem: {
    flex: 1,
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: { fontSize: 18, color: tokens.colors.muted, marginBottom: 2 },
  tabIconActive: { color: tokens.colors.brand },
  tabLabel: { fontSize: 11, fontWeight: '600', color: tokens.colors.muted },
  tabLabelActive: { color: tokens.colors.brand, fontWeight: '700' },
});
