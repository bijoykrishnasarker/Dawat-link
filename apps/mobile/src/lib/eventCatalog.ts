import type { AnimationStyleKey } from '../components/AnimatedCardPreviewModal';
import type { FrameVariant } from '../components/DecorativeCardFrame';

export const CATEGORIES: Array<{ id: string; en: string; bn: string; defaultVariant: FrameVariant }> = [
  { id: 'wedding', en: 'Wedding', bn: 'বিবাহ', defaultVariant: 'emerald' },
  { id: 'holud', en: 'Holud', bn: 'হলুদ', defaultVariant: 'marigold' },
  { id: 'birthday', en: 'Birthday', bn: 'জন্মদিন', defaultVariant: 'blush' },
  { id: 'khatna', en: 'Khatna', bn: 'খতনা', defaultVariant: 'emerald' },
  { id: 'annaprashan', en: 'Annaprashan', bn: 'অন্নপ্রাশন', defaultVariant: 'marigold' },
  { id: 'aqeeqah', en: 'Aqeeqah', bn: 'আকিকা', defaultVariant: 'blush' },
  { id: 'corporate', en: 'Corporate', bn: 'কর্পোরেট', defaultVariant: 'emerald' },
];

export const CEREMONIES_BY_CATEGORY: Record<
  string,
  Array<{ id: string; title: string; desc: string; badge: string; badgeStyle: 'green' | 'gold' | 'gray' }>
> = {
  wedding: [
    { id: 'holud', title: 'Gaye Holud (গায়ে হলুদ)', desc: 'Marigold theme preset · Separate catering headcount', badge: 'All Guests', badgeStyle: 'green' },
    { id: 'nikah', title: 'Biye / Wedding (বিয়ে)', desc: 'Private opaque link option · Separate venue & time', badge: 'Family Only', badgeStyle: 'gold' },
    { id: 'walima', title: 'Walima / Reception (বৌভাত)', desc: 'Main reception hall · Google Maps & dress code', badge: 'All Guests', badgeStyle: 'green' },
    { id: 'mehendi', title: 'Mehendi Night (মেহেদী সন্ধ্যা)', desc: '', badge: 'Optional', badgeStyle: 'gray' },
  ],
  holud: [
    { id: 'holud', title: 'Gaye Holud Ceremony (গায়ে হলুদ)', desc: 'Main Holud stage · Marigold theme & catering count', badge: 'All Guests', badgeStyle: 'green' },
    { id: 'mehendi', title: 'Mehendi & Sangeet (মেহেদী সন্ধ্যা)', desc: 'Evening music & henna ceremony', badge: 'Family Only', badgeStyle: 'gold' },
  ],
  birthday: [
    { id: 'birthday', title: 'Birthday Celebration (জন্মদিনের অনুষ্ঠান)', desc: 'Cake cutting, dinner & kids/adults RSVP count', badge: 'All Guests', badgeStyle: 'green' },
  ],
  khatna: [
    { id: 'khatna', title: 'Sunnat-e-Khatna Dawat (সুন্নতে খতনা)', desc: 'Family lunch/dinner & dua mahfil', badge: 'All Guests', badgeStyle: 'green' },
  ],
  annaprashan: [
    { id: 'annaprashan', title: 'Annaprashan / Mukhe Bhaat (অন্নপ্রাশন)', desc: 'Morning ritual & family feast', badge: 'All Guests', badgeStyle: 'green' },
  ],
  aqeeqah: [
    { id: 'aqeeqah', title: 'Aqeeqah & Dua Mahfil (আকিকা অনুষ্ঠান)', desc: 'Newborn naming ceremony & feast', badge: 'All Guests', badgeStyle: 'green' },
  ],
  engagement: [
    { id: 'engagement', title: 'Engagement (বাগদান)', desc: '', badge: 'All Guests', badgeStyle: 'green' },
  ],
  milad: [
    { id: 'milad', title: 'Milad Mahfil (মিলাদ মাহফিল)', desc: '', badge: 'All Guests', badgeStyle: 'green' },
  ],
  anniversary: [
    { id: 'anniversary', title: 'Anniversary (বিবাহ বার্ষিকী)', desc: '', badge: 'All Guests', badgeStyle: 'green' },
  ],
  ashirbad: [
    { id: 'ashirbad', title: 'Ashirbad (আশীর্বাদ)', desc: '', badge: 'All Guests', badgeStyle: 'green' },
  ],
  upanayan: [
    { id: 'upanayan', title: 'Upanayan (উপনয়ন)', desc: '', badge: 'All Guests', badgeStyle: 'green' },
  ],
  griha_pravesh: [
    { id: 'griha_pravesh', title: 'Griha Pravesh (গৃহপ্রবেশ)', desc: '', badge: 'All Guests', badgeStyle: 'green' },
  ],
  corporate: [
    { id: 'corporate', title: 'Corporate Event / Dinner (কর্পোরেট অনুষ্ঠান)', desc: 'Registration, keynote schedule & seating count', badge: 'All Guests', badgeStyle: 'green' },
  ],
};

/** Animation style and link name that go with each guest template. */
export const TEMPLATE_ANIMATIONS: Record<string, AnimationStyleKey> = {
  'mehrab-premium': 'mehrab_premium',
  'alta-premium': 'alta_premium',
  'shilmohor-premium': 'shilmohor_premium',
  'shubho-bibaho-premium': 'shubho_bibaho_premium',
  'mayurpankhi-premium': 'mayurpankhi_premium',
  'shubhodristi-video': 'shubhodristi_video',
  'shornomohol-video': 'shornomohol_video',
  'porinoy-video': 'porinoy_video',
  'kollyani-video': 'kollyani_video',
  'mehfil-royal-video': 'mehfil_royal_video',
  'pronoy-video': 'pronoy_video',
  'patromohol-video': 'patromohol_video',
  'patralekha-video': 'patralekha_video',
  'engineer-blueprint': 'engineer_blueprint',
  'nakshi-kantha-quilt': 'nakshi_kantha_quilt',
  'potchitro-scroll': 'potchitro_scroll',
  'curzon-hall-video': 'curzon_hall_video',
  'shahi-mahal-palace': 'shahi_mahal_palace',
  'jamdani-royal-scroll': 'jamdani_royal_scroll',
  'mughal-jali-archway': 'mughal_jali_archway',
  'royal-crimson-palace': 'royal_crimson_palace',
  'crimson-tulip-olive': 'crimson_tulip_olive',
  'crimson-satin-curtain': 'crimson_satin_curtain',
  'paper-cut-gazebo': 'paper_cut_gazebo',
  'bangla-illustrated': 'bangla_illustrated',
  'rose-gold-mughal': 'rose_gold',
  'ever-after-burgundy': 'ever_after',
  'pearl-arch-linen': 'pearl_arch',
  'botanical-curtain-olive': 'botanical_curtain',
  'royal-lotus-nikkah': 'royal_lotus',
  'lavender-cloud': 'dreamy_lavender',
};

export const THEME_KEYS: Record<FrameVariant, string> = {
  emerald: 'royal_emerald',
  marigold: 'marigold_holud',
  crimson: 'crimson_walima',
  blush: 'blush_sage',
  midnight: 'midnight_corporate',
  indigo: 'royal_emerald',
  powder: 'blush_sage',
  botanical: 'blush_sage',
};
