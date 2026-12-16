import { z } from 'zod';

const HexColor = z.string().regex(/^#[0-9A-Fa-f]{6}$/);

export const CardLayoutSchema = z.object({
  canvasAspect: z.enum(['9:16', '4:5']).default('9:16'),
  layoutPreset: z
    .enum(['centered_classic', 'arch_framed', 'bottom_aligned'])
    .default('centered_classic'),
  safeZone: z
    .object({
      topPct: z.number().min(8).max(40).default(16),
      bottomPct: z.number().min(8).max(40).default(16),
      leftPct: z.number().min(6).max(25).default(12),
      rightPct: z.number().min(6).max(25).default(12),
    })
    .default({ topPct: 16, bottomPct: 16, leftPct: 12, rightPct: 12 }),
  textTone: z.enum(['dark', 'light']).default('dark'),
  scrimEnabled: z.boolean().default(true),
  scrimColor: z.string().default('rgba(255, 253, 249, 0.84)'),
  palette: z.object({
    surface: HexColor,
    primary: HexColor,
    primaryText: HexColor.default('#FFFFFF'),
    accent: HexColor,
    text: HexColor,
  }),
  fonts: z
    .object({
      displayEn: z
        .enum(['Cormorant Garamond', 'Plus Jakarta Sans'])
        .default('Cormorant Garamond'),
      displayBn: z
        .enum(['Noto Serif Bengali', 'Noto Sans Bengali'])
        .default('Noto Serif Bengali'),
      scale: z.enum(['sm', 'md', 'lg']).default('md'),
    })
    .default({
      displayEn: 'Cormorant Garamond',
      displayBn: 'Noto Serif Bengali',
      scale: 'md',
    }),
  particleEffect: z
    .enum(['none', 'rose_petals', 'marigold_petals', 'gold_confetti'])
    .default('rose_petals'),
});

export type CardLayout = z.infer<typeof CardLayoutSchema>;

export const BANGLADESH_THEME_PRESETS: Record<string, CardLayout> = {
  royal_emerald: CardLayoutSchema.parse({
    canvasAspect: '9:16',
    layoutPreset: 'arch_framed',
    safeZone: { topPct: 18, bottomPct: 16, leftPct: 12, rightPct: 12 },
    textTone: 'dark',
    scrimEnabled: true,
    scrimColor: 'rgba(255, 253, 249, 0.86)',
    palette: {
      surface: '#FFFDF9',
      primary: '#0F5C44',
      primaryText: '#FFFFFF',
      accent: '#C59B27',
      text: '#18221E',
    },
    fonts: { displayEn: 'Cormorant Garamond', displayBn: 'Noto Serif Bengali', scale: 'md' },
    particleEffect: 'rose_petals',
  }),
  marigold_holud: CardLayoutSchema.parse({
    canvasAspect: '9:16',
    layoutPreset: 'centered_classic',
    safeZone: { topPct: 16, bottomPct: 16, leftPct: 12, rightPct: 12 },
    textTone: 'dark',
    scrimEnabled: true,
    scrimColor: 'rgba(255, 251, 235, 0.86)',
    palette: {
      surface: '#FFFBEB',
      primary: '#9A3412',
      primaryText: '#FFFFFF',
      accent: '#D97706',
      text: '#291805',
    },
    fonts: { displayEn: 'Cormorant Garamond', displayBn: 'Noto Serif Bengali', scale: 'md' },
    particleEffect: 'marigold_petals',
  }),
  crimson_walima: CardLayoutSchema.parse({
    canvasAspect: '9:16',
    layoutPreset: 'arch_framed',
    safeZone: { topPct: 18, bottomPct: 16, leftPct: 12, rightPct: 12 },
    textTone: 'dark',
    scrimEnabled: true,
    scrimColor: 'rgba(255, 249, 250, 0.86)',
    palette: {
      surface: '#FFF9FA',
      primary: '#7A1C33',
      primaryText: '#FFFFFF',
      accent: '#C59B27',
      text: '#260E15',
    },
    fonts: { displayEn: 'Cormorant Garamond', displayBn: 'Noto Serif Bengali', scale: 'md' },
    particleEffect: 'rose_petals',
  }),
  blush_sage: CardLayoutSchema.parse({
    canvasAspect: '9:16',
    layoutPreset: 'centered_classic',
    safeZone: { topPct: 16, bottomPct: 16, leftPct: 12, rightPct: 12 },
    textTone: 'dark',
    scrimEnabled: true,
    scrimColor: 'rgba(253, 248, 246, 0.86)',
    palette: {
      surface: '#FDF8F6',
      primary: '#2D5A4B',
      primaryText: '#FFFFFF',
      accent: '#B7796B',
      text: '#1E2924',
    },
    fonts: { displayEn: 'Cormorant Garamond', displayBn: 'Noto Serif Bengali', scale: 'md' },
    particleEffect: 'gold_confetti',
  }),
  midnight_corporate: CardLayoutSchema.parse({
    canvasAspect: '9:16',
    layoutPreset: 'bottom_aligned',
    safeZone: { topPct: 16, bottomPct: 16, leftPct: 12, rightPct: 12 },
    textTone: 'light',
    scrimEnabled: true,
    scrimColor: 'rgba(15, 23, 42, 0.78)',
    palette: {
      surface: '#0F172A',
      primary: '#D4AF37',
      primaryText: '#0F172A',
      accent: '#E2C76B',
      text: '#F8FAFC',
    },
    fonts: { displayEn: 'Plus Jakarta Sans', displayBn: 'Noto Sans Bengali', scale: 'md' },
    particleEffect: 'none',
  }),
};
