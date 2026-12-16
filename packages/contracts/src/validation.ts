import { z } from 'zod';

export const RESERVED_SLUGS = new Set([
  'admin',
  'api',
  'app',
  'auth',
  'checkout',
  'i',
  'login',
  'policies',
  'sample',
  'static',
  'assets',
  'support',
  'help',
  'billing',
  'webhooks',
]);

export const SLUG_REGEX = /^[a-z0-9](?:[a-z0-9-]{1,62}[a-z0-9])?$/;

export const GOOGLE_MAPS_URL_REGEX =
  /^https:\/\/(maps\.google\.com\/|www\.google\.com\/maps\/|maps\.app\.goo\.gl\/).+/i;

export const SlugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3)
  .max(64)
  .regex(SLUG_REGEX, 'Slug must contain only lowercase letters, numbers, and hyphens')
  .refine((val) => !RESERVED_SLUGS.has(val), { message: 'This slug is reserved' });

export const GoogleMapsUrlSchema = z
  .string()
  .trim()
  .url()
  .regex(GOOGLE_MAPS_URL_REGEX, 'URL must be a valid Google Maps link');

export const TIER_SUB_EVENT_LIMITS = {
  free: 1,
  standard: 4,
  signature: 6,
} as const;

export const FREE_TIER_GUEST_HEAD_LIMIT = 75;

export const PRODUCT_CATALOG = {
  standard_pass: { amountPaisa: 49900, currency: 'BDT', aiCredits: 6, targetTier: 'standard' },
  signature_pass: { amountPaisa: 149900, currency: 'BDT', aiCredits: 18, targetTier: 'signature' },
  upgrade_standard_to_signature: {
    amountPaisa: 100000,
    currency: 'BDT',
    aiCredits: 12,
    targetTier: 'signature',
  },
  credits_5_pack: { amountPaisa: 9900, currency: 'BDT', aiCredits: 5, targetTier: null },
  credits_15_pack: { amountPaisa: 24900, currency: 'BDT', aiCredits: 15, targetTier: null },
} as const;

export type ProductType = keyof typeof PRODUCT_CATALOG;

export function normalizeBdPhone(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  if (/^\+8801[3-9]\d{8}$/.test(cleaned)) return cleaned;
  if (/^8801[3-9]\d{8}$/.test(cleaned)) return `+${cleaned}`;
  if (/^01[3-9]\d{8}$/.test(cleaned)) return `+88${cleaned}`;
  return null;
}

export function sanitizePersonalizedGreeting(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const stripped = raw
    .replace(/<[^>]*>/g, '')
    .replace(/https?:\/\/\S+/gi, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, 40);
  return stripped.length > 0 ? stripped : null;
}

export function sanitizeCsvCell(val: string | number | null | undefined): string {
  if (val === null || val === undefined) return '';
  const str = String(val);
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}
