import { Platform } from 'react-native';
import { readStoredJson, writeStoredJson } from './device-storage';
import type { AppLocale } from './i18n';
import { API_BASE_URL } from './supabase';

export interface AuthForm {
  mode: 'login' | 'signup';
  email: string;
  password: string;
  fullName: string;
  locale: AppLocale;
}

export interface SignedInUser {
  id?: string;
  email: string;
  fullName: string;
}

export interface AuthHandlers {
  setErrorMsg: (message: string | null) => void;
  setLoading: (isLoading: boolean) => void;
  onSignedIn: (user: SignedInUser) => void;
  onNeedsVerification?: (email: string, purpose: 'verify_email' | 'reset_password') => void;
}

const AUTH_TOKEN_KEY = 'dawatlink_auth_session_v2';
const GOOGLE_WEB_CLIENT_ID =
  process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ||
  '523635841444-p4uur8veompungmrg2advemf51c05k79.apps.googleusercontent.com';

interface GoogleGsiWindow {
  google?: {
    accounts?: {
      oauth2?: {
        initTokenClient: (config: {
          client_id: string;
          scope: string;
          prompt?: string;
          callback: (resp: { access_token?: string; error?: string }) => void;
        }) => { requestAccessToken: () => void };
      };
    };
  };
}

function loadGoogleGsiScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      reject(new Error('Browser environment unavailable'));
      return;
    }
    const win = window as unknown as GoogleGsiWindow;
    if (win.google?.accounts?.oauth2) {
      resolve();
      return;
    }
    const existing = document.getElementById('dawatlink-google-gsi');
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Google script failed')), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.id = 'dawatlink-google-gsi';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Google script failed'));
    document.head.appendChild(script);
  });
}

interface StoredAuthSession {
  token: string;
  user: SignedInUser;
}

async function saveAuthSession(token: string, user: SignedInUser): Promise<void> {
  await writeStoredJson(AUTH_TOKEN_KEY, { token, user });
}

export async function getStoredAuthToken(): Promise<string | null> {
  const stored = await readStoredJson<StoredAuthSession>(AUTH_TOKEN_KEY);
  return stored?.token ?? null;
}

export async function clearAuthSession(): Promise<void> {
  await writeStoredJson(AUTH_TOKEN_KEY, null);
}

async function apiRequest<T>(
  path: string,
  options: { method?: string; body?: unknown; token?: string } = {}
): Promise<{ ok: boolean; status: number; data: T & { error?: { code?: string; messageKey?: string } } }> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method ?? 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    ...(options.body !== undefined ? { body: JSON.stringify(options.body) } : {}),
  });
  const data = (await res.json().catch(() => ({}))) as T & {
    error?: { code?: string; messageKey?: string };
  };
  return { ok: res.ok, status: res.status, data };
}

function mapApiError(code: string | undefined, fallbackMsg: string | undefined, locale: AppLocale): string {
  const isBn = locale === 'bn';
  switch (code) {
    case 'EMAIL_EXISTS':
      return isBn ? 'এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট আছে। সাইন ইন করুন।' : 'An account with this email already exists. Please sign in.';
    case 'INVALID_CREDENTIALS':
      return isBn ? 'ইমেইল বা পাসওয়ার্ড ভুল হয়েছে।' : 'Invalid email or password.';
    case 'EMAIL_NOT_VERIFIED':
      return isBn ? 'আগে আপনার Gmail-এ পাঠানো ৬ ডিজিট কোড দিয়ে ভেরিফাই করুন।' : 'Please verify your Gmail with the 6-digit code first.';
    case 'OTP_INVALID':
      return isBn ? 'ভেরিফিকেশন কোডটি সঠিক নয়।' : 'Incorrect 6-digit verification code.';
    case 'OTP_EXPIRED':
      return isBn ? 'কোডের মেয়াদ শেষ হয়ে গেছে। নতুন কোড পাঠান।' : 'Verification code expired. Please resend a new code.';
    case 'OTP_COOLDOWN':
      return isBn ? 'নতুন কোড পাঠানোর আগে ৬০ সেকেন্ড অপেক্ষা করুন।' : 'Please wait 60 seconds before resending a code.';
    case 'OTP_MAX_ATTEMPTS':
      return isBn ? 'অনেকবার ভুল চেষ্টা হয়েছে। নতুন কোড পাঠান।' : 'Too many attempts. Please request a new code.';
    case 'GOOGLE_NOT_CONFIGURED':
      return isBn ? 'সার্ভারে Google Client ID এখনো সেট করা হয়নি।' : 'Google Sign-In is not configured on the server yet.';
    default:
      return fallbackMsg || (isBn ? 'সার্ভারের সাথে সংযোগ করা যায়নি। আবার চেষ্টা করুন।' : 'Could not reach the server. Please try again.');
  }
}

export async function restoreAuthSession(): Promise<SignedInUser | null> {
  const token = await getStoredAuthToken();
  if (!token) return null;
  try {
    const res = await apiRequest<{ user?: SignedInUser }>('/api/v1/auth/me', {
      method: 'GET',
      token,
    });
    if (res.ok && res.data.user) {
      await saveAuthSession(token, res.data.user);
      return res.data.user;
    }
    if (res.status === 401) {
      await clearAuthSession();
    }
    return null;
  } catch {
    return null;
  }
}

export async function submitAuth(
  { mode, email, password, fullName, locale }: AuthForm,
  { setErrorMsg, setLoading, onSignedIn, onNeedsVerification }: AuthHandlers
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
  if (mode === 'signup' && cleanName.length < 2) {
    setErrorMsg(locale === 'bn' ? 'আপনার পুরো নাম লিখুন।' : 'Please enter your full name.');
    return;
  }

  setLoading(true);
  try {
    if (mode === 'signup') {
      const res = await apiRequest<{ requiresVerification?: boolean; email?: string }>(
        '/api/v1/auth/signup',
        { body: { fullName: cleanName, email: cleanEmail, password } }
      );
      if (!res.ok) {
        setErrorMsg(mapApiError(res.data.error?.code, res.data.error?.messageKey, locale));
        return;
      }
      onNeedsVerification?.(cleanEmail, 'verify_email');
      return;
    }

    const res = await apiRequest<{ token?: string; user?: SignedInUser }>('/api/v1/auth/login', {
      body: { email: cleanEmail, password },
    });
    if (!res.ok) {
      if (res.status === 403 && res.data.error?.code === 'EMAIL_NOT_VERIFIED') {
        onNeedsVerification?.(cleanEmail, 'verify_email');
        return;
      }
      setErrorMsg(mapApiError(res.data.error?.code, res.data.error?.messageKey, locale));
      return;
    }
    if (res.data.token && res.data.user) {
      await saveAuthSession(res.data.token, res.data.user);
      onSignedIn(res.data.user);
    }
  } catch {
    setErrorMsg(
      locale === 'bn'
        ? 'সার্ভারের সাথে সংযোগ করা যায়নি। ইন্টারনেট চেক করে আবার চেষ্টা করুন।'
        : 'Could not connect to the auth server. Please check your connection.'
    );
  } finally {
    setLoading(false);
  }
}

export async function verifyEmailOtp(
  email: string,
  code: string,
  locale: AppLocale,
  { setErrorMsg, setLoading, onSignedIn }: AuthHandlers
) {
  const cleanCode = code.trim();
  if (!/^\d{6}$/.test(cleanCode)) {
    setErrorMsg(locale === 'bn' ? '৬ সংখ্যার কোড দিন।' : 'Enter the 6-digit verification code.');
    return;
  }
  setErrorMsg(null);
  setLoading(true);
  try {
    const res = await apiRequest<{ token?: string; user?: SignedInUser }>(
      '/api/v1/auth/verify-email',
      { body: { email: email.trim().toLowerCase(), code: cleanCode } }
    );
    if (!res.ok) {
      setErrorMsg(mapApiError(res.data.error?.code, res.data.error?.messageKey, locale));
      return;
    }
    if (res.data.token && res.data.user) {
      await saveAuthSession(res.data.token, res.data.user);
      onSignedIn(res.data.user);
    }
  } catch {
    setErrorMsg(locale === 'bn' ? 'ভেরিফিকেশন ব্যর্থ হয়েছে। আবার চেষ্টা করুন।' : 'Verification failed. Please try again.');
  } finally {
    setLoading(false);
  }
}

export async function resendOtpCode(
  email: string,
  purpose: 'verify_email' | 'reset_password',
  locale: AppLocale,
  { setErrorMsg, setLoading }: Pick<AuthHandlers, 'setErrorMsg' | 'setLoading'>
): Promise<boolean> {
  setErrorMsg(null);
  setLoading(true);
  try {
    const res = await apiRequest<{ sent?: boolean }>('/api/v1/auth/resend-otp', {
      body: { email: email.trim().toLowerCase(), purpose },
    });
    if (!res.ok) {
      setErrorMsg(mapApiError(res.data.error?.code, res.data.error?.messageKey, locale));
      return false;
    }
    return true;
  } catch {
    setErrorMsg(locale === 'bn' ? 'কোড পাঠানো যায়নি। আবার চেষ্টা করুন।' : 'Could not resend code. Please try again.');
    return false;
  } finally {
    setLoading(false);
  }
}

export async function requestPasswordReset(
  email: string,
  locale: AppLocale,
  { setErrorMsg, setLoading, onNeedsVerification }: Pick<AuthHandlers, 'setErrorMsg' | 'setLoading' | 'onNeedsVerification'>
): Promise<void> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@')) {
    setErrorMsg(
      locale === 'bn'
        ? 'পাসওয়ার্ড রিসেট করতে আগে আপনার ইমেইল লিখুন।'
        : 'Enter your email address above first to reset your password.'
    );
    return;
  }
  setErrorMsg(null);
  setLoading(true);
  try {
    const res = await apiRequest<{ sent?: boolean }>('/api/v1/auth/forgot-password', {
      body: { email: cleanEmail },
    });
    if (!res.ok) {
      setErrorMsg(mapApiError(res.data.error?.code, res.data.error?.messageKey, locale));
      return;
    }
    onNeedsVerification?.(cleanEmail, 'reset_password');
  } catch {
    setErrorMsg(locale === 'bn' ? 'রিসেট কোড পাঠানো যায়নি।' : 'Could not send reset code.');
  } finally {
    setLoading(false);
  }
}

export async function confirmPasswordReset(
  email: string,
  code: string,
  newPassword: string,
  locale: AppLocale,
  { setErrorMsg, setLoading, onSignedIn }: AuthHandlers
) {
  if (!/^\d{6}$/.test(code.trim())) {
    setErrorMsg(locale === 'bn' ? '৬ সংখ্যার কোড দিন।' : 'Enter the 6-digit reset code.');
    return;
  }
  if (newPassword.length < 6) {
    setErrorMsg(locale === 'bn' ? 'নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।' : 'New password must be at least 6 characters.');
    return;
  }
  setErrorMsg(null);
  setLoading(true);
  try {
    const res = await apiRequest<{ token?: string; user?: SignedInUser }>(
      '/api/v1/auth/reset-password',
      { body: { email: email.trim().toLowerCase(), code: code.trim(), newPassword } }
    );
    if (!res.ok) {
      setErrorMsg(mapApiError(res.data.error?.code, res.data.error?.messageKey, locale));
      return;
    }
    if (res.data.token && res.data.user) {
      await saveAuthSession(res.data.token, res.data.user);
      onSignedIn(res.data.user);
    }
  } catch {
    setErrorMsg(locale === 'bn' ? 'পাসওয়ার্ড পরিবর্তন ব্যর্থ হয়েছে।' : 'Password reset failed.');
  } finally {
    setLoading(false);
  }
}

export async function signInWithGoogle(
  locale: AppLocale,
  { setErrorMsg, setLoading, onSignedIn }: AuthHandlers
) {
  setErrorMsg(null);
  if (!GOOGLE_WEB_CLIENT_ID) {
    setErrorMsg(
      locale === 'bn'
        ? 'Google Client ID কনফিগার করা হয়নি। ইমেইল দিয়ে লগইন করুন।'
        : 'Google Sign-In is not configured yet. Please sign in with email.'
    );
    return;
  }

  if (Platform.OS === 'web') {
    setLoading(true);
    try {
      await loadGoogleGsiScript();
      const win = window as unknown as GoogleGsiWindow;
      const oauth2 = win.google?.accounts?.oauth2;
      if (!oauth2) {
        setErrorMsg(locale === 'bn' ? 'Google লগইন লোড করা যায়নি।' : 'Could not load Google Sign-In.');
        setLoading(false);
        return;
      }
      const tokenClient = oauth2.initTokenClient({
        client_id: GOOGLE_WEB_CLIENT_ID,
        scope: 'openid email profile',
        prompt: 'select_account',
        callback: async (resp) => {
          try {
            if (resp.error || !resp.access_token) {
              setErrorMsg(locale === 'bn' ? 'Google লগইন বাতিল করা হয়েছে।' : 'Google sign-in was cancelled.');
              return;
            }
            const res = await apiRequest<{ token?: string; user?: SignedInUser }>(
              '/api/v1/auth/google',
              { body: { accessToken: resp.access_token } }
            );
            if (!res.ok) {
              setErrorMsg(mapApiError(res.data.error?.code, res.data.error?.messageKey, locale));
              return;
            }
            if (res.data.token && res.data.user) {
              await saveAuthSession(res.data.token, res.data.user);
              onSignedIn(res.data.user);
            }
          } catch {
            setErrorMsg(
              locale === 'bn'
                ? 'সার্ভারের সাথে সংযোগ করা যায়নি। আবার চেষ্টা করুন।'
                : 'Could not reach auth server. Please try again.'
            );
          } finally {
            setLoading(false);
          }
        },
      });
      tokenClient.requestAccessToken();
    } catch {
      setErrorMsg(locale === 'bn' ? 'Google লগইন চালু করা যায়নি।' : 'Could not start Google Sign-In.');
      setLoading(false);
    }
    return;
  }

  setLoading(true);
  try {
    const { GoogleSignin } = await import('@react-native-google-signin/google-signin');
    GoogleSignin.configure({
      webClientId: GOOGLE_WEB_CLIENT_ID,
      offlineAccess: false,
    });
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const response = await GoogleSignin.signIn();
    const idToken = response?.data?.idToken ?? (response as { idToken?: string })?.idToken;
    if (!idToken) {
      setErrorMsg(locale === 'bn' ? 'Google লগইন বাতিল করা হয়েছে।' : 'Google sign-in was cancelled.');
      return;
    }

    const res = await apiRequest<{ token?: string; user?: SignedInUser }>('/api/v1/auth/google', {
      body: { idToken },
    });
    if (!res.ok) {
      setErrorMsg(mapApiError(res.data.error?.code, res.data.error?.messageKey, locale));
      return;
    }
    if (res.data.token && res.data.user) {
      await saveAuthSession(res.data.token, res.data.user);
      onSignedIn(res.data.user);
    }
  } catch {
    setErrorMsg(
      locale === 'bn'
        ? 'Google লগইন করা যায়নি। আবার চেষ্টা করুন অথবা ইমেইল দিয়ে লগইন করুন।'
        : 'Google sign-in failed. Please try again or sign in with email.'
    );
  } finally {
    setLoading(false);
  }
}
