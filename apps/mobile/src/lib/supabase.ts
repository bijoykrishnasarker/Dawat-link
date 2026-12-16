import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? 'placeholder-anon-key';

/**
 * Supabase client used strictly for:
 * 1. Host Auth (Google Sign-In, Email/Password)
 * 2. Read-only Realtime subscriptions on PII-free `event_rsvp_stats`
 *
 * All database mutations and private RSVP reads flow through the Fastify API.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000';
