import { z } from 'zod';
import { CardLayoutSchema } from './card-layout';
import { GoogleMapsUrlSchema, SlugSchema } from './validation';

export const EventCategorySchema = z.enum([
  'wedding',
  'holud',
  'birthday',
  'khatna',
  'annaprashan',
  'aqeeqah',
  'corporate',
  'engagement',
  'milad',
  'anniversary',
  'ashirbad',
  'upanayan',
  'griha_pravesh',
]);

export const EventTierSchema = z.enum(['free', 'standard', 'signature']);

export const EventStatusSchema = z.enum([
  'draft',
  'published',
  'paused',
  'completed',
  'archived',
  'suspended',
]);

export const SubEventTypeSchema = z.enum([
  'holud',
  'mehendi',
  'nikah',
  'walima',
  'birthday',
  'khatna',
  'annaprashan',
  'corporate',
  'aqeeqah',
  'engagement',
  'milad',
  'anniversary',
  'ashirbad',
  'upanayan',
  'griha_pravesh',
  'custom',
]);

export const VisibilityGroupSchema = z.enum(['all', 'family', 'vip']);

export const CreateEventDto = z.object({
  slug: SlugSchema,
  category: EventCategorySchema,
  templateId: z.string().uuid().nullable().optional(),
  titleEn: z.string().trim().min(2).max(160),
  titleBn: z.string().trim().min(1).max(160).optional().default(''),
  hostNamesEn: z.string().trim().min(2).max(160),
  hostNamesBn: z.string().trim().max(160).optional().default(''),
  messageEn: z.string().trim().max(1000).optional().default(''),
  messageBn: z.string().trim().max(1000).optional().default(''),
  themeTokens: CardLayoutSchema.optional(),
});

export const UpdateEventDto = z.object({
  version: z.number().int().positive(),
  slug: SlugSchema.optional(),
  titleEn: z.string().trim().min(2).max(160).optional(),
  titleBn: z.string().trim().max(160).optional(),
  hostNamesEn: z.string().trim().min(2).max(160).optional(),
  hostNamesBn: z.string().trim().max(160).optional(),
  messageEn: z.string().trim().max(1000).optional(),
  messageBn: z.string().trim().max(1000).optional(),
  pausedNoteEn: z.string().trim().max(400).nullable().optional(),
  pausedNoteBn: z.string().trim().max(400).nullable().optional(),
  designSource: z.enum(['template', 'ai_custom', 'uploaded_own']).optional(),
  templateId: z.string().uuid().nullable().optional(),
  customBgUrl: z.string().url().nullable().optional(),
  hideCardTextOverlay: z.boolean().optional(),
  themeTokens: CardLayoutSchema.optional(),
  musicTrackId: z.string().uuid().nullable().optional(),
  rsvpDeadline: z.string().datetime().nullable().optional(),
  showPublicWishes: z.boolean().optional(),
  publicContactPhone: z.string().max(24).nullable().optional(),
  status: z.enum(['draft', 'published', 'paused']).optional(),
});

export const UpsertSubEventItemDto = z.object({
  id: z.string().uuid().optional(),
  type: SubEventTypeSchema,
  titleEn: z.string().trim().min(2).max(120),
  titleBn: z.string().trim().max(120).optional().default(''),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime().nullable().optional(),
  venueNameEn: z.string().trim().min(2).max(160),
  venueNameBn: z.string().trim().max(160).optional().default(''),
  landmarkNoteEn: z.string().trim().max(200).optional().default(''),
  landmarkNoteBn: z.string().trim().max(200).optional().default(''),
  googleMapsUrl: GoogleMapsUrlSchema.nullable().optional(),
  dressCodeEn: z.string().trim().max(120).optional().default(''),
  dressCodeBn: z.string().trim().max(120).optional().default(''),
  visibilityGroup: VisibilityGroupSchema.default('all'),
  sortOrder: z.number().int().min(0).max(20).default(0),
  isCancelled: z.boolean().default(false),
});

export const UpsertSubEventsDto = z.object({
  subEvents: z.array(UpsertSubEventItemDto).min(1).max(6),
});

export const RsvpSubEventResponseDto = z
  .object({
    subEventId: z.string().uuid(),
    status: z.enum(['attending', 'declined']),
    adultsCount: z.number().int().min(0).max(15),
    kidsCount: z.number().int().min(0).max(15),
  })
  .refine(
    (item) =>
      item.status === 'declined'
        ? item.adultsCount === 0 && item.kidsCount === 0
        : item.adultsCount >= 1,
    { message: 'Attending requires at least 1 adult; declined must have 0 adults and 0 kids' }
  );

export const SubmitGuestRsvpDto = z.object({
  guestName: z.string().trim().min(2).max(100),
  guestPhone: z.string().trim().min(10).max(20),
  groupToken: z.string().trim().max(16).nullable().optional(),
  editToken: z.string().trim().max(128).nullable().optional(),
  turnstileToken: z.string().trim().optional(),
  wishMessage: z.string().trim().max(300).nullable().optional(),
  responses: z.array(RsvpSubEventResponseDto).min(1),
});

export const ManualHostRsvpDto = z.object({
  guestName: z.string().trim().min(2).max(100),
  guestPhone: z.string().trim().max(20).nullable().optional(),
  wishMessage: z.string().trim().max(300).nullable().optional(),
  responses: z.array(RsvpSubEventResponseDto).min(1),
});

export const GenerateAiCardDto = z.object({
  eventId: z.string().uuid().nullable().optional(),
  mode: z.enum(['text_to_bg', 'inspiration_to_bg']),
  prompt: z.string().trim().min(10).max(400),
  stylePreset: z.string().trim().max(64).optional().default('mughal_gold'),
  inspirationImageKey: z.string().trim().max(256).nullable().optional(),
});

export const GenerateAiCopyDto = z.object({
  category: EventCategorySchema,
  hostNames: z.string().trim().min(2).max(160),
  tone: z.enum(['traditional', 'modern', 'poetic', 'formal']).default('traditional'),
  sourceText: z.string().trim().max(600).optional(),
});

export const CheckoutRequestDto = z.object({
  productType: z.enum([
    'standard_pass',
    'signature_pass',
    'upgrade_standard_to_signature',
    'credits_5_pack',
    'credits_15_pack',
  ]),
  eventId: z.string().uuid().nullable().optional(),
  gateway: z.enum(['sslcommerz', 'bkash']).default('sslcommerz'),
  idempotencyKey: z.string().trim().min(8).max(128),
});

export interface PublicInviteResponse {
  id: string;
  slug: string;
  status: z.infer<typeof EventStatusSchema>;
  tier: z.infer<typeof EventTierSchema>;
  showWatermark: boolean;
  allowPersonalizedGreeting: boolean;
  hideCardTextOverlay: boolean;
  category: z.infer<typeof EventCategorySchema>;
  title: { en: string; bn: string };
  hostNames: { en: string; bn: string };
  message: { en: string; bn: string };
  pausedNote?: { en: string | null; bn: string | null };
  artwork: {
    backgroundUrl: string | null;
    ogImageUrl: string | null;
    couplePhotoUrl?: string | null;
    groomPhotoUrl?: string | null;
    bridePhotoUrl?: string | null;
    themeTokens: z.infer<typeof CardLayoutSchema>;
  };
  musicTrackUrl: string | null;
  subEvents: Array<{
    id: string;
    type: z.infer<typeof SubEventTypeSchema>;
    title: { en: string; bn: string };
    startsAt: string;
    endsAt: string | null;
    venueName: { en: string; bn: string };
    landmarkNote: { en: string; bn: string };
    googleMapsUrl: string | null;
    dressCode: { en: string; bn: string };
    isCancelled: boolean;
  }>;
  rsvpOpen: boolean;
  showPublicWishes: boolean;
  publicContactPhone: string | null;
  publicWishes: Array<{
    id: string;
    guestName: string;
    wishMessage: string;
  }>;
  version: number;
  updatedAt: string;
}
