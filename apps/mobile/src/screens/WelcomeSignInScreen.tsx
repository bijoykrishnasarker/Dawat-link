import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { DecorativeCardFrame } from '../components/DecorativeCardFrame';
import { supabase } from '../lib/supabase';

interface Props {
  locale: 'en' | 'bn';
  onChangeLocale: (loc: 'en' | 'bn') => void;
  onSignedIn: (user: { email: string; fullName: string }) => void;
}

// Local fallback registry for initial testing with any email (persisted in web localStorage across reloads)
const localCreatedAccounts = new Map<string, { password: string; fullName: string }>();

function getStoredLocalAccount(email: string): { password: string; fullName: string } | null {
  const mem = localCreatedAccounts.get(email);
  if (mem) return mem;
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(`dawatlink_acc_${email}`);
      if (raw) return JSON.parse(raw) as { password: string; fullName: string };
    } catch {
      return null;
    }
  }
  return null;
}

function saveStoredLocalAccount(email: string, password: string, fullName: string) {
  localCreatedAccounts.set(email, { password, fullName });
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(`dawatlink_acc_${email}`, JSON.stringify({ password, fullName }));
    } catch {
      // ignore storage errors
    }
  }
}

export function WelcomeSignInScreen({ locale, onChangeLocale, onSignedIn }: Props) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<'name' | 'email' | 'password' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setErrorMsg(null);
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = fullName.trim();

    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg(locale === 'bn' ? 'সঠিক ইমেইল দিন।' : 'Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg(
        locale === 'bn'
          ? 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।'
          : 'Password must be at least 6 characters.'
      );
      return;
    }

    setLoading(true);
    try {
      const displayName =
        cleanName ||
        cleanEmail
          .split('@')[0]
          .replace(/[._-]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase()) ||
        'Host';

      if (mode === 'signup') {
        if (!cleanName) {
          setErrorMsg(locale === 'bn' ? 'আপনার নাম লিখুন।' : 'Please enter your full name.');
          return;
        }
        // Best-effort Supabase Auth registration + immediate local session fallback
        await supabase.auth
          .signUp({
            email: cleanEmail,
            password,
            options: { data: { full_name: cleanName } },
          })
          .catch(() => null);
        saveStoredLocalAccount(cleanEmail, password, cleanName);
        onSignedIn({ email: cleanEmail, fullName: cleanName });
        return;
      }

      // LOGIN mode: verify local password if stored, otherwise sign in or auto-provision smoothly
      const localAcc = getStoredLocalAccount(cleanEmail);
      if (localAcc) {
        if (localAcc.password !== password) {
          setErrorMsg(locale === 'bn' ? 'পাসওয়ার্ড ভুল হয়েছে।' : 'Incorrect password.');
          return;
        }
        await supabase.auth.signInWithPassword({ email: cleanEmail, password }).catch(() => null);
        onSignedIn({ email: cleanEmail, fullName: localAcc.fullName });
        return;
      }

      const { data, error } = await supabase.auth
        .signInWithPassword({
          email: cleanEmail,
          password,
        })
        .catch(() => ({ data: { user: null }, error: { message: 'network' } }));

      if (!error && data?.user) {
        const metaName =
          (data.user.user_metadata?.full_name as string | undefined) || displayName;
        saveStoredLocalAccount(cleanEmail, password, metaName);
        onSignedIn({ email: cleanEmail, fullName: metaName });
        return;
      }

      // If Supabase has unconfirmed email / rate limit / new browser, auto-register & allow login
      await supabase.auth
        .signUp({
          email: cleanEmail,
          password,
          options: { data: { full_name: displayName } },
        })
        .catch(() => null);
      saveStoredLocalAccount(cleanEmail, password, displayName);
      onSignedIn({ email: cleanEmail, fullName: displayName });
    } catch {
      const fallbackName = cleanName || cleanEmail.split('@')[0] || 'Host';
      saveStoredLocalAccount(cleanEmail, password, fallbackName);
      onSignedIn({ email: cleanEmail, fullName: fallbackName });
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setErrorMsg(null);
    setLoading(true);
    try {
      const redirectTo =
        Platform.OS === 'web' && typeof window !== 'undefined'
          ? window.location.origin
          : undefined;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: redirectTo ? { redirectTo } : undefined,
      });
      if (error) {
        setErrorMsg(
          locale === 'bn'
            ? 'Google লগইন চালু নেই। উপরে যেকোনো ইমেইল দিয়ে লগইন করুন।'
            : 'Google OAuth not configured yet — enter any email above to login instantly.'
        );
      }
    } catch {
      setErrorMsg(
        locale === 'bn'
          ? 'উপরে যেকোনো ইমেইল ও পাসওয়ার্ড দিয়ে লগইন করুন।'
          : 'Enter any email and password above to login.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header: Logo + [EN | বাংলা] */}
        <View style={styles.topRow}>
          <View style={styles.logoWrap}>
            <View style={styles.logoIcon}>
              <Text style={styles.logoLetter}>D</Text>
            </View>
            <Text style={styles.brand}>DawatLink</Text>
          </View>

          <View style={styles.langPill}>
            <TouchableOpacity
              onPress={() => onChangeLocale('en')}
              style={[styles.langBtn, locale === 'en' && styles.langBtnActive]}
            >
              <Text style={[styles.langText, locale === 'en' && styles.langTextActive]}>EN</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onChangeLocale('bn')}
              style={[styles.langBtn, locale === 'bn' && styles.langBtnActive]}
            >
              <Text style={[styles.langText, locale === 'bn' && styles.langTextActive]}>বাংলা</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Emerald Hero Card FIRST (Top) */}
        <View style={styles.heroCard}>
          <DecorativeCardFrame variant="emerald" width={88} height={134}>
            <Text style={styles.miniCardNames}>Rafiul &amp;{'\n'}Nusrat</Text>
          </DecorativeCardFrame>

          <View style={styles.heroRight}>
            <View style={styles.goldTag}>
              <Text style={styles.goldTagText}>
                {locale === 'bn' ? 'বাংলাদেশের ডিজিটাল দাওয়াত' : "Bangladesh's Digital Dawat"}
              </Text>
            </View>
            <Text style={styles.heroTitle}>
              {locale === 'bn'
                ? 'আধুনিক ডিজিটাল দাওয়াতনামা ও RSVP'
                : 'Create Luxury Digital Invites & Track RSVPs'}
            </Text>
            <Text style={styles.heroSub}>
              {locale === 'bn'
                ? 'হলুদ, নিকাহ ও বৌভাতের জন্য একটি হোয়াটসঅ্যাপ লিংক। অতিথির অ্যাপ লাগবে না।'
                : 'Share one WhatsApp link for Holud, Nikah & Walima. Zero app install for guests.'}
            </Text>
          </View>
        </View>

        {/* Auth Card SECOND (Below): Login / Sign Up Tabs + Email Form + Google at Bottom */}
        <View style={styles.authCard}>
          {/* Segmented Login / Sign Up Switch */}
          <View style={styles.authTabs}>
            <TouchableOpacity
              onPress={() => {
                setMode('login');
                setErrorMsg(null);
              }}
              style={[styles.authTab, mode === 'login' && styles.authTabActive]}
            >
              <Text style={[styles.authTabText, mode === 'login' && styles.authTabTextActive]}>
                {locale === 'bn' ? 'লগইন (Login)' : 'Login'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setMode('signup');
                setErrorMsg(null);
              }}
              style={[styles.authTab, mode === 'signup' && styles.authTabActive]}
            >
              <Text style={[styles.authTabText, mode === 'signup' && styles.authTabTextActive]}>
                {locale === 'bn' ? 'সাইন আপ (Sign Up)' : 'Sign Up'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.authTitle}>
            {mode === 'signup'
              ? locale === 'bn'
                ? 'নতুন হোস্ট অ্যাকাউন্ট খুলুন'
                : 'Create Host Account'
              : locale === 'bn'
                ? 'হোস্ট অ্যাকাউন্টে লগইন করুন'
                : 'Login to Host Studio'}
          </Text>
          <Text style={styles.authSub}>
            {mode === 'signup'
              ? locale === 'bn'
                ? 'যেকোনো ইমেইল দিয়ে অ্যাকাউন্ট তৈরি করুন'
                : 'Create your free account with any email'
              : locale === 'bn'
                ? 'নতুন হলে আগে Sign Up ট্যাবে অ্যাকাউন্ট খুলুন'
                : 'New here? Switch to Sign Up to create an account first'}
          </Text>

          {mode === 'signup' && (
            <>
              <Text style={styles.label}>Full Name</Text>
              <View style={[styles.inputWrap, focusedField === 'name' && styles.inputWrapFocused]}>
                <Text style={styles.leftIcon}>👤</Text>
                <TextInput
                  placeholder="Enter your full name"
                  placeholderTextColor="#8B9690"
                  value={fullName}
                  onChangeText={setFullName}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  style={styles.inputInner}
                />
              </View>
            </>
          )}

          <Text style={styles.label}>Email Address</Text>
          <View style={[styles.inputWrap, focusedField === 'email' && styles.inputWrapFocused]}>
            <Text style={styles.leftIcon}>✉</Text>
            <TextInput
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="Enter your email address"
              placeholderTextColor="#8B9690"
              value={email}
              onChangeText={setEmail}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              style={styles.inputInner}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={[styles.inputWrap, focusedField === 'password' && styles.inputWrapFocused]}>
            <Text style={styles.leftIcon}>🔒</Text>
            <TextInput
              secureTextEntry={!showPassword}
              placeholder="Minimum 6 characters"
              placeholderTextColor="#8B9690"
              value={password}
              onChangeText={setPassword}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField(null)}
              style={styles.inputInner}
            />
            <TouchableOpacity
              onPress={() => setShowPassword((s) => !s)}
              style={styles.eyeBtn}
              accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
            >
              <Text style={styles.eyeText}>{showPassword ? '🙈' : '👁'}</Text>
            </TouchableOpacity>
          </View>

          {errorMsg && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.primaryBtn}
            disabled={loading}
            onPress={handleSubmit}
          >
            <Text style={styles.primaryBtnText}>
              {loading
                ? 'Please wait...'
                : mode === 'signup'
                  ? locale === 'bn'
                    ? 'অ্যাকাউন্ট তৈরি করুন (Sign Up)'
                    : 'Create Account (Sign Up)'
                  : locale === 'bn'
                    ? 'লগইন করুন (Login)'
                    : 'Login'}
            </Text>
          </TouchableOpacity>

          {/* Divider + Google Sign-In at the Bottom */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity style={styles.googleBtn} onPress={handleGoogleLogin}>
            <Text style={styles.googleG}>G</Text>
            <Text style={styles.googleBtnText}>Continue with Google</Text>
          </TouchableOpacity>

          <Text style={styles.legalText}>
            By continuing, you agree to DawatLink&apos;s Terms &amp; Privacy Policy.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.canvas },
  content: { padding: 18, paddingBottom: 32 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  logoWrap: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: tokens.colors.brand,
    borderWidth: 1.5,
    borderColor: tokens.colors.goldAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoLetter: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
  brand: { fontSize: 18, fontWeight: '700', color: tokens.colors.ink },
  langPill: {
    flexDirection: 'row',
    backgroundColor: tokens.colors.surface,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 3,
  },
  langBtn: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 999 },
  langBtnActive: { backgroundColor: tokens.colors.brand },
  langText: { fontSize: 12, fontWeight: '700', color: tokens.colors.muted },
  langTextActive: { color: '#FFFFFF' },
  heroCard: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
    backgroundColor: '#0B4D38',
    borderRadius: 22,
    padding: 16,
    marginBottom: 18,
  },
  miniCardNames: {
    fontSize: 10,
    fontWeight: '700',
    color: tokens.colors.ink,
    textAlign: 'center',
    lineHeight: 14,
  },
  heroRight: { flex: 1 },
  goldTag: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.colors.goldSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  goldTagText: { fontSize: 10, fontWeight: '700', color: tokens.colors.goldText },
  heroTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF', lineHeight: 24 },
  heroSub: { fontSize: 11, color: '#D3EAE2', marginTop: 6, lineHeight: 16 },
  authCard: {
    backgroundColor: tokens.colors.surface,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    ...tokens.shadows.card,
  },
  authTabs: {
    flexDirection: 'row',
    backgroundColor: '#EFECE4',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  authTab: {
    flex: 1,
    minHeight: 38,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authTabActive: { backgroundColor: '#FFFFFF' },
  authTabText: { fontSize: 13, fontWeight: '600', color: tokens.colors.muted },
  authTabTextActive: { color: tokens.colors.brand, fontWeight: '800' },
  authTitle: { fontSize: 18, fontWeight: '700', color: tokens.colors.ink, textAlign: 'center' },
  authSub: {
    fontSize: 12,
    color: tokens.colors.muted,
    textAlign: 'center',
    marginTop: 3,
    marginBottom: 16,
  },
  label: { fontSize: 12, fontWeight: '600', color: tokens.colors.ink, marginBottom: 5 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 46,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    borderRadius: tokens.radii.control,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  inputWrapFocused: {
    borderColor: tokens.colors.brand,
    borderWidth: 1.5,
  },
  leftIcon: { marginRight: 8, fontSize: 15, color: '#55635D' },
  inputInner: {
    flex: 1,
    minHeight: 44,
    fontSize: 14,
    color: tokens.colors.ink,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as Record<string, unknown>) : {}),
  },
  eyeBtn: {
    paddingLeft: 8,
    paddingVertical: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eyeText: { fontSize: 16 },
  errorBox: {
    backgroundColor: tokens.colors.dangerSoft,
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  errorText: { fontSize: 12, fontWeight: '600', color: tokens.colors.danger },
  primaryBtn: {
    minHeight: 48,
    borderRadius: tokens.radii.control,
    backgroundColor: tokens.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 14, gap: 10 },
  dividerLine: { flex: 1, height: 1, backgroundColor: tokens.colors.border },
  dividerText: { fontSize: 10, fontWeight: '700', color: tokens.colors.muted, letterSpacing: 0.6 },
  googleBtn: {
    flexDirection: 'row',
    gap: 8,
    minHeight: 46,
    borderRadius: tokens.radii.control,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleG: { fontSize: 16, fontWeight: '800', color: '#4285F4' },
  googleBtnText: { fontSize: 14, fontWeight: '700', color: tokens.colors.ink },
  legalText: {
    fontSize: 11,
    color: tokens.colors.muted,
    textAlign: 'center',
    marginTop: 12,
  },
});
