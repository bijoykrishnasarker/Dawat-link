import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? 'placeholder-anon-key';

/**
 * Supabase client used strictly for:
 * 1. Host Auth (Google Sign-In, Email/Password)
 * 2. Read-only Realtime subscriptions on PII-free `event_rsvp_stats`
 *
 * All database mutations and private RSVP reads flow through the Fastify API.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    ...(Platform.OS !== 'web' ? { storage: AsyncStorage } : {}),
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: Platform.OS === 'web',
  },
});

const isNonLocalWeb =
  typeof window !== 'undefined' &&
  typeof window.location !== 'undefined' &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1';

export const API_BASE_URL = isNonLocalWeb
  ? window.location.origin
  : (process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000');

export const WEB_SITE_ORIGIN = isNonLocalWeb
  ? window.location.origin
  : (process.env.EXPO_PUBLIC_WEB_URL ?? 'http://localhost:3005');
