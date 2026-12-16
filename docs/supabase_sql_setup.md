# DawatLink — Supabase SQL Setup Guide

Supabase Dashboard-এ গিয়ে **SQL Editor → New Query** খুলুন, নিচের পুরো SQL কোডটি কপি করে পেস্ট করুন, তারপর **Run** বাটনে ক্লিক করুন।

```sql
-- ==============================================================================
-- DawatLink v1.5 â€” Initial PostgreSQL / Supabase Migration
-- 16 Core Tables, Auth Bootstrap Trigger, Partial & Perf Indexes, Strict RLS
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. users (synced from auth.users via handle_new_user trigger)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY,
  full_name TEXT NOT NULL DEFAULT '',
  phone_e164 VARCHAR(20) UNIQUE,
  email TEXT,
  preferred_locale VARCHAR(4) NOT NULL DEFAULT 'bn' CHECK (preferred_locale IN ('bn', 'en')),
  ai_credits_balance INT NOT NULL DEFAULT 0 CHECK (ai_credits_balance >= 0),
  free_watermark_preview_used BOOLEAN NOT NULL DEFAULT false,
  role VARCHAR(16) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'designer', 'admin')),
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. templates
CREATE TABLE IF NOT EXISTS public.templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(64) UNIQUE NOT NULL,
  category VARCHAR(24) NOT NULL CHECK (
    category IN ('wedding', 'holud', 'birthday', 'khatna', 'annaprashan', 'aqeeqah', 'corporate')
  ),
  tier VARCHAR(16) NOT NULL DEFAULT 'free' CHECK (tier IN ('free', 'premium')),
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  bg_image_url TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  theme_tokens JSONB NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. music_tracks
CREATE TABLE IF NOT EXISTS public.music_tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  category VARCHAR(24) NOT NULL,
  audio_url TEXT NOT NULL,
  duration_sec INT NOT NULL DEFAULT 120,
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0
);

-- 4. events
CREATE TABLE IF NOT EXISTS public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  host_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  slug VARCHAR(64) UNIQUE NOT NULL,
  slug_locked BOOLEAN NOT NULL DEFAULT false,
  category VARCHAR(24) NOT NULL CHECK (
    category IN ('wedding', 'holud', 'birthday', 'khatna', 'annaprashan', 'aqeeqah', 'corporate')
  ),
  status VARCHAR(16) NOT NULL DEFAULT 'draft' CHECK (
    status IN ('draft', 'published', 'paused', 'completed', 'archived', 'suspended')
  ),
  tier VARCHAR(16) NOT NULL DEFAULT 'free' CHECK (tier IN ('free', 'standard', 'signature')),
  design_source VARCHAR(16) NOT NULL DEFAULT 'template' CHECK (
    design_source IN ('template', 'ai_custom', 'uploaded_own')
  ),
  template_id UUID REFERENCES public.templates(id) ON DELETE SET NULL,
  custom_bg_url TEXT,
  hide_card_text_overlay BOOLEAN NOT NULL DEFAULT false,
  og_image_url TEXT,
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL DEFAULT '',
  host_names_en TEXT NOT NULL,
  host_names_bn TEXT NOT NULL DEFAULT '',
  message_en TEXT NOT NULL DEFAULT '',
  message_bn TEXT NOT NULL DEFAULT '',
  paused_note_en TEXT,
  paused_note_bn TEXT,
  theme_tokens JSONB NOT NULL,
  music_track_id UUID REFERENCES public.music_tracks(id) ON DELETE SET NULL,
  rsvp_deadline TIMESTAMPTZ,
  show_public_wishes BOOLEAN NOT NULL DEFAULT true,
  public_contact_phone VARCHAR(24),
  guest_limit INT DEFAULT 75,
  version INT NOT NULL DEFAULT 1,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. event_group_tokens
CREATE TABLE IF NOT EXISTS public.event_group_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  visibility_group VARCHAR(16) NOT NULL CHECK (visibility_group IN ('family', 'vip')),
  token VARCHAR(16) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (event_id, visibility_group)
);

-- 6. sub_events
CREATE TABLE IF NOT EXISTS public.sub_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  type VARCHAR(24) NOT NULL CHECK (
    type IN ('holud', 'mehendi', 'nikah', 'walima', 'birthday', 'khatna', 'annaprashan', 'corporate', 'custom')
  ),
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL DEFAULT '',
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ,
  venue_name_en TEXT NOT NULL,
  venue_name_bn TEXT NOT NULL DEFAULT '',
  landmark_note_en TEXT NOT NULL DEFAULT '',
  landmark_note_bn TEXT NOT NULL DEFAULT '',
  google_maps_url TEXT,
  dress_code_en TEXT NOT NULL DEFAULT '',
  dress_code_bn TEXT NOT NULL DEFAULT '',
  visibility_group VARCHAR(16) NOT NULL DEFAULT 'all' CHECK (visibility_group IN ('all', 'family', 'vip')),
  sort_order INT NOT NULL DEFAULT 0,
  is_cancelled BOOLEAN NOT NULL DEFAULT false
);

-- 7. rsvps
CREATE TABLE IF NOT EXISTS public.rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  guest_name VARCHAR(100) NOT NULL,
  guest_phone_e164 VARCHAR(20),
  source VARCHAR(16) NOT NULL DEFAULT 'guest_web' CHECK (source IN ('guest_web', 'host_manual')),
  edit_token_hash VARCHAR(64) NOT NULL,
  wish_message VARCHAR(300),
  is_wish_hidden BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (source = 'host_manual' OR guest_phone_e164 IS NOT NULL)
);

-- 8. rsvp_sub_event_responses
CREATE TABLE IF NOT EXISTS public.rsvp_sub_event_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rsvp_id UUID NOT NULL REFERENCES public.rsvps(id) ON DELETE CASCADE,
  sub_event_id UUID NOT NULL REFERENCES public.sub_events(id) ON DELETE CASCADE,
  status VARCHAR(16) NOT NULL CHECK (status IN ('attending', 'declined')),
  adults_count INT NOT NULL DEFAULT 1 CHECK (adults_count BETWEEN 0 AND 15),
  kids_count INT NOT NULL DEFAULT 0 CHECK (kids_count BETWEEN 0 AND 15),
  UNIQUE (rsvp_id, sub_event_id)
);

-- 9. event_rsvp_stats (PII-Free Realtime Summary Table)
CREATE TABLE IF NOT EXISTS public.event_rsvp_stats (
  event_id UUID PRIMARY KEY REFERENCES public.events(id) ON DELETE CASCADE,
  total_responses INT NOT NULL DEFAULT 0,
  total_attending_heads INT NOT NULL DEFAULT 0,
  total_declined INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 10. ai_generations
CREATE TABLE IF NOT EXISTS public.ai_generations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  event_id UUID REFERENCES public.events(id) ON DELETE SET NULL,
  mode VARCHAR(24) NOT NULL CHECK (mode IN ('text_to_bg', 'inspiration_to_bg', 'copy_assist')),
  prompt_user TEXT NOT NULL,
  prompt_compiled TEXT NOT NULL,
  inspiration_image_key TEXT,
  clean_image_key TEXT,
  output_image_url TEXT,
  is_watermarked BOOLEAN NOT NULL DEFAULT false,
  model_used VARCHAR(64) NOT NULL,
  provider_cost_usd_micros BIGINT NOT NULL DEFAULT 0,
  credits_charged INT NOT NULL DEFAULT 0,
  status VARCHAR(24) NOT NULL DEFAULT 'queued' CHECK (
    status IN ('queued', 'processing', 'succeeded', 'failed', 'refunded_credit')
  ),
  error_code VARCHAR(64),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 11. credit_ledger
CREATE TABLE IF NOT EXISTS public.credit_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  delta INT NOT NULL,
  reason VARCHAR(32) NOT NULL CHECK (
    reason IN (
      'pass_purchase_bonus',
      'topup_pack',
      'ai_generation',
      'ai_preview_unlock',
      'ai_failure_refund',
      'admin_grant'
    )
  ),
  reference_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 12. payments
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  event_id UUID REFERENCES public.events(id) ON DELETE SET NULL,
  product_type VARCHAR(40) NOT NULL CHECK (
    product_type IN (
      'standard_pass',
      'signature_pass',
      'upgrade_standard_to_signature',
      'credits_5_pack',
      'credits_15_pack'
    )
  ),
  amount_paisa INT NOT NULL,
  currency VARCHAR(8) NOT NULL DEFAULT 'BDT' CHECK (currency IN ('BDT', 'USD')),
  gateway VARCHAR(24) NOT NULL CHECK (gateway IN ('sslcommerz', 'bkash', 'apple_iap', 'google_play')),
  gateway_session_id TEXT,
  gateway_trx_id TEXT UNIQUE,
  status VARCHAR(24) NOT NULL DEFAULT 'initiated' CHECK (
    status IN ('initiated', 'pending_gateway', 'paid', 'failed', 'expired', 'refunded')
  ),
  idempotency_key VARCHAR(128) UNIQUE NOT NULL,
  verified_at TIMESTAMPTZ,
  raw_ipn_redacted JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 13. outbox_jobs
CREATE TABLE IF NOT EXISTS public.outbox_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_type VARCHAR(32) NOT NULL CHECK (
    job_type IN (
      'generate_og_image',
      'invalidate_cache',
      'process_ai_image',
      'promote_upload',
      'send_push_notification'
    )
  ),
  payload JSONB NOT NULL,
  dedupe_key VARCHAR(128) UNIQUE NOT NULL,
  status VARCHAR(16) NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'claimed', 'completed', 'dead_letter')
  ),
  attempts INT NOT NULL DEFAULT 0,
  locked_until TIMESTAMPTZ,
  next_run_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 14. system_config
CREATE TABLE IF NOT EXISTS public.system_config (
  key VARCHAR(64) PRIMARY KEY,
  value JSONB NOT NULL,
  updated_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 15. device_push_tokens
CREATE TABLE IF NOT EXISTS public.device_push_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  expo_push_token VARCHAR(255) UNIQUE NOT NULL,
  platform VARCHAR(16) NOT NULL CHECK (platform IN ('android', 'ios')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 16. admin_audit_logs
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  action VARCHAR(64) NOT NULL,
  target_type VARCHAR(32) NOT NULL,
  target_id UUID NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ==============================================================================
-- Auth Bootstrap Trigger (auth.users -> public.users)
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, preferred_locale)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'bn'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'auth' AND table_name = 'users'
  ) THEN
    DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
    CREATE TRIGGER on_auth_user_created
      AFTER INSERT ON auth.users
      FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
  END IF;
END $$;

-- ==============================================================================
-- Partial & Performance Indexes (Section 11.2)
-- ==============================================================================
CREATE UNIQUE INDEX IF NOT EXISTS uq_rsvps_event_phone
  ON public.rsvps (event_id, guest_phone_e164)
  WHERE guest_phone_e164 IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_events_host_created
  ON public.events (host_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_events_status_published
  ON public.events (status, published_at DESC);

CREATE INDEX IF NOT EXISTS idx_sub_events_event_sort
  ON public.sub_events (event_id, sort_order ASC);

CREATE INDEX IF NOT EXISTS idx_rsvps_event_deterministic
  ON public.rsvps (event_id, created_at ASC, id ASC);

CREATE INDEX IF NOT EXISTS idx_outbox_poll
  ON public.outbox_jobs (status, next_run_at)
  WHERE status IN ('pending', 'claimed');

CREATE INDEX IF NOT EXISTS idx_credit_ledger_user
  ON public.credit_ledger (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_payments_user
  ON public.payments (user_id, created_at DESC);

-- ==============================================================================
-- Strict Row-Level Security (RLS) across ALL 16 tables (Section 11.3)
-- ==============================================================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.music_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_group_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sub_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvp_sub_event_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_rsvp_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outbox_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.device_push_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;

-- Public read-only catalog policies
CREATE POLICY templates_select_active ON public.templates
  FOR SELECT TO anon, authenticated
  USING (is_active = true);

CREATE POLICY music_tracks_select_active ON public.music_tracks
  FOR SELECT TO anon, authenticated
  USING (is_active = true);

-- Authenticated host read-only policies (NO client writes anywhere; NO rsvps reads)
CREATE POLICY users_select_self ON public.users
  FOR SELECT TO authenticated
  USING (id = auth.uid());

CREATE POLICY events_select_owner ON public.events
  FOR SELECT TO authenticated
  USING (host_id = auth.uid());

CREATE POLICY sub_events_select_owner ON public.sub_events
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.events e
      WHERE e.id = event_id AND e.host_id = auth.uid()
    )
  );

CREATE POLICY event_group_tokens_select_owner ON public.event_group_tokens
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.events e
      WHERE e.id = event_id AND e.host_id = auth.uid()
    )
  );

CREATE POLICY event_rsvp_stats_select_owner ON public.event_rsvp_stats
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.events e
      WHERE e.id = event_id AND e.host_id = auth.uid()
    )
  );

CREATE POLICY ai_generations_select_owner ON public.ai_generations
  FOR SELECT TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY credit_ledger_select_owner ON public.credit_ledger
  FOR SELECT TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY payments_select_owner ON public.payments
  FOR SELECT TO authenticated
  USING (user_id = auth.uid());

-- NOTE: rsvps, rsvp_sub_event_responses, outbox_jobs, system_config,
-- device_push_tokens, and admin_audit_logs intentionally have ZERO
-- anon/authenticated policies (DENY ALL). All writes and RSVP reads
-- flow exclusively through the Fastify API using service_role.

-- Enable Supabase Realtime strictly on event_rsvp_stats
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.event_rsvp_stats;
  END IF;
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

-- ==============================================================================
-- DawatLink v1.5 â€” Seed Data (Feature Flags, 5 WCAG Palette Presets, Templates, Music)
-- ==============================================================================

-- System Feature Flags
INSERT INTO public.system_config (key, value) VALUES
  ('aiStudioEnabled', 'true'::jsonb),
  ('paymentsEnabled', 'true'::jsonb),
  ('nativeIapEnabled', 'true'::jsonb),
  ('freeWatermarkPreviewEnabled', 'true'::jsonb),
  ('phoneOtpEnabled', 'false'::jsonb),
  ('memoriesGalleryEnabled', 'false'::jsonb),
  ('maintenanceMode', 'false'::jsonb)
ON CONFLICT (key) DO NOTHING;

-- Starter Curated & Free Bangladeshi Templates (5 WCAG-verified palette presets)
INSERT INTO public.templates (slug, category, tier, title_en, title_bn, bg_image_url, thumbnail_url, theme_tokens, is_active, sort_order) VALUES
(
  'royal-emerald-nikah',
  'wedding',
  'free',
  'Royal Emerald & Mughal Gold',
  'à¦°à¦¯à¦¼à§‡à¦² à¦à¦®à¦¾à¦°à§‡à¦²à§à¦¡ à¦“ à¦®à§à¦˜à¦² à¦—à§‹à¦²à§à¦¡',
  'https://media.dawat.link/templates/royal-emerald-nikah.webp',
  'https://media.dawat.link/templates/royal-emerald-nikah-thumb.webp',
  '{
    "canvasAspect": "9:16",
    "layoutPreset": "arch_framed",
    "safeZone": {"topPct": 18, "bottomPct": 16, "leftPct": 12, "rightPct": 12},
    "textTone": "dark",
    "scrimEnabled": true,
    "scrimColor": "rgba(255, 253, 249, 0.86)",
    "palette": {"surface": "#FFFDF9", "primary": "#0F5C44", "primaryText": "#FFFFFF", "accent": "#C59B27", "text": "#18221E"},
    "fonts": {"displayEn": "Cormorant Garamond", "displayBn": "Noto Serif Bengali", "scale": "md"},
    "particleEffect": "rose_petals"
  }'::jsonb,
  true,
  1
),
(
  'marigold-turmeric-holud',
  'holud',
  'free',
  'Marigold & Turmeric Alpana',
  'à¦—à¦¾à¦à¦¦à¦¾ à¦“ à¦¹à¦²à§à¦¦ à¦†à¦²à¦ªà¦¨à¦¾',
  'https://media.dawat.link/templates/marigold-holud.webp',
  'https://media.dawat.link/templates/marigold-holud-thumb.webp',
  '{
    "canvasAspect": "9:16",
    "layoutPreset": "centered_classic",
    "safeZone": {"topPct": 16, "bottomPct": 16, "leftPct": 12, "rightPct": 12},
    "textTone": "dark",
    "scrimEnabled": true,
    "scrimColor": "rgba(255, 251, 235, 0.86)",
    "palette": {"surface": "#FFFBEB", "primary": "#9A3412", "primaryText": "#FFFFFF", "accent": "#D97706", "text": "#291805"},
    "fonts": {"displayEn": "Cormorant Garamond", "displayBn": "Noto Serif Bengali", "scale": "md"},
    "particleEffect": "marigold_petals"
  }'::jsonb,
  true,
  2
),
(
  'crimson-walima-jamdani',
  'wedding',
  'premium',
  'Crimson & Antique Gold Jamdani',
  'à¦²à¦¾à¦² à¦œà¦¾à¦®à¦¦à¦¾à¦¨à¦¿ à¦“ à¦…à§à¦¯à¦¾à¦¨à§à¦Ÿà¦¿à¦• à¦—à§‹à¦²à§à¦¡',
  'https://media.dawat.link/templates/crimson-walima.webp',
  'https://media.dawat.link/templates/crimson-walima-thumb.webp',
  '{
    "canvasAspect": "9:16",
    "layoutPreset": "arch_framed",
    "safeZone": {"topPct": 18, "bottomPct": 16, "leftPct": 12, "rightPct": 12},
    "textTone": "dark",
    "scrimEnabled": true,
    "scrimColor": "rgba(255, 249, 250, 0.86)",
    "palette": {"surface": "#FFF9FA", "primary": "#7A1C33", "primaryText": "#FFFFFF", "accent": "#C59B27", "text": "#260E15"},
    "fonts": {"displayEn": "Cormorant Garamond", "displayBn": "Noto Serif Bengali", "scale": "md"},
    "particleEffect": "rose_petals"
  }'::jsonb,
  true,
  3
),
(
  'blush-ivory-aqeeqah',
  'aqeeqah',
  'free',
  'Blush Ivory & Sage Botanical',
  'à¦¬à§à¦²à¦¾à¦¶ à¦†à¦‡à¦­à¦°à¦¿ à¦“ à¦¸à§‡à¦œ à¦«à§à¦²à§‹à¦°à¦¾à¦²',
  'https://media.dawat.link/templates/blush-sage.webp',
  'https://media.dawat.link/templates/blush-sage-thumb.webp',
  '{
    "canvasAspect": "9:16",
    "layoutPreset": "centered_classic",
    "safeZone": {"topPct": 16, "bottomPct": 16, "leftPct": 12, "rightPct": 12},
    "textTone": "dark",
    "scrimEnabled": true,
    "scrimColor": "rgba(253, 248, 246, 0.86)",
    "palette": {"surface": "#FDF8F6", "primary": "#2D5A4B", "primaryText": "#FFFFFF", "accent": "#B7796B", "text": "#1E2924"},
    "fonts": {"displayEn": "Cormorant Garamond", "displayBn": "Noto Serif Bengali", "scale": "md"},
    "particleEffect": "gold_confetti"
  }'::jsonb,
  true,
  4
),
(
  'midnight-gold-corporate',
  'corporate',
  'premium',
  'Midnight Navy & Luminous Gold',
  'à¦®à¦¿à¦¡à¦¨à¦¾à¦‡à¦Ÿ à¦¨à§‡à¦­à¦¿ à¦“ à¦—à§‹à¦²à§à¦¡ à¦•à¦°à§à¦ªà§‹à¦°à§‡à¦Ÿ',
  'https://media.dawat.link/templates/midnight-corporate.webp',
  'https://media.dawat.link/templates/midnight-corporate-thumb.webp',
  '{
    "canvasAspect": "9:16",
    "layoutPreset": "bottom_aligned",
    "safeZone": {"topPct": 16, "bottomPct": 16, "leftPct": 12, "rightPct": 12},
    "textTone": "light",
    "scrimEnabled": true,
    "scrimColor": "rgba(15, 23, 42, 0.78)",
    "palette": {"surface": "#0F172A", "primary": "#D4AF37", "primaryText": "#0F172A", "accent": "#E2C76B", "text": "#F8FAFC"},
    "fonts": {"displayEn": "Plus Jakarta Sans", "displayBn": "Noto Sans Bengali", "scale": "md"},
    "particleEffect": "none"
  }'::jsonb,
  true,
  5
)
ON CONFLICT (slug) DO NOTHING;

-- Royalty-Free Instrumental Audio Tracks
INSERT INTO public.music_tracks (title_en, title_bn, category, audio_url, duration_sec, is_active, sort_order) VALUES
  ('Soft Sitar Serenade', 'à¦®à§ƒà¦¦à§ à¦¸à§‡à¦¤à¦¾à¦°à§‡à¦° à¦¸à§à¦°', 'wedding', 'https://media.dawat.link/audio/sitar-soft-v1.m4a', 142, true, 1),
  ('Festive Shehnai & Flute', 'à¦‰à§Žà¦¸à¦¬à§‡à¦° à¦¸à¦¾à¦¨à¦¾à¦‡ à¦“ à¦¬à¦¾à¦à¦¶à¦¿', 'holud', 'https://media.dawat.link/audio/shehnai-flute-v1.m4a', 128, true, 2),
  ('Gentle Acoustic Celebration', 'à¦®à§ƒà¦¦à§ à¦…à§à¦¯à¦¾à¦•à§‹à¦¸à§à¦Ÿà¦¿à¦• à¦¸à§à¦°', 'birthday', 'https://media.dawat.link/audio/acoustic-celebration-v1.m4a', 115, true, 3)
ON CONFLICT DO NOTHING;

```
