-- ==============================================================================
-- DawatLink v1.5 — Seed Data (Feature Flags, 5 WCAG Palette Presets, Templates, Music)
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
  'রয়েল এমারেল্ড ও মুঘল গোল্ড',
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
  'গাঁদা ও হলুদ আলপনা',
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
  'লাল জামদানি ও অ্যান্টিক গোল্ড',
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
  'ব্লাশ আইভরি ও সেজ ফ্লোরাল',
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
  'মিডনাইট নেভি ও গোল্ড কর্পোরেট',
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
  ('Soft Sitar Serenade', 'মৃদু সেতারের সুর', 'wedding', 'https://media.dawat.link/audio/sitar-soft-v1.m4a', 142, true, 1),
  ('Festive Shehnai & Flute', 'উৎসবের সানাই ও বাঁশি', 'holud', 'https://media.dawat.link/audio/shehnai-flute-v1.m4a', 128, true, 2),
  ('Gentle Acoustic Celebration', 'মৃদু অ্যাকোস্টিক সুর', 'birthday', 'https://media.dawat.link/audio/acoustic-celebration-v1.m4a', 115, true, 3)
ON CONFLICT DO NOTHING;
