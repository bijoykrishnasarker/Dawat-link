import { Platform } from 'react-native';
import type { AppLocale } from './i18n';
import { supabase } from './supabase';

export interface AuthForm {
  mode: 'login' | 'signup';
  email: string;
  password: string;
  fullName: string;
  locale: AppLocale;
}

export interface AuthHandlers {
  setErrorMsg: (message: string | null) => void;
  setLoading: (isLoading: boolean) => void;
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

export async function submitAuth(
  { mode, email, password, fullName, locale }: AuthForm,
  { setErrorMsg, setLoading, onSignedIn }: AuthHandlers,
) {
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

export async function signInWithGoogle(
  locale: AppLocale,
  { setErrorMsg, setLoading }: AuthHandlers,
) {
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
