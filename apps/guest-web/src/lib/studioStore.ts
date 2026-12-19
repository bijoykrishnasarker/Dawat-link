'use client';

export interface InvitationTemplate {
  id: string;
  name: string;
  subtitle: string;
  tier: 'Free' | 'Premium';
  thumbnailUrl: string;
  envelopeBgUrl: string;
  heroSkyUrl: string;
  venueBgUrl: string;
  primaryColor: string;
  accentColor: string;
  surfaceBg: string;
  inkColor: string;
  sealBg: string;
  sealInk: string;
  styleTag: string;
}

export interface TimelineItem {
  time: string;
  title: string;
  titleBn: string;
  note: string;
}

export interface LoveStoryItem {
  date: string;
  title: string;
  titleBn: string;
  description: string;
}

export interface QaItem {
  q: string;
  qBn: string;
  a: string;
  aBn: string;
}

export interface GuestVideoItem {
  id: string;
  eventId: string;
  guestName: string;
  caption: string;
  videoUrl: string;
  posterUrl: string;
  durationLabel: string;
  approved: boolean;
  createdAt: string;
}

export interface StudioEventRecord {
  id: string;
  templateId: string;
  groomName: string;
  brideName: string;
  eventTitle: string;
  eventTitleBn: string;
  dateIso: string;
  dateDisplay: string;
  venueName: string;
  venueAddress: string;
  mapsQuery: string;
  passcode: string;
  primaryColor: string;
  accentColor: string;
  timeline: TimelineItem[];
  loveStory: LoveStoryItem[];
  faqs: QaItem[];
}

export const STUDIO_TEMPLATES: InvitationTemplate[] = [
  {
    id: 'lavender-cloud',
    name: 'Lavender Cloud & Wax Seal',
    subtitle: 'Painted Sky · Pink Wax Seal · Animated',
    tier: 'Premium',
    thumbnailUrl: '/themes/dreamy-lavender/sky-clouds-bg.jpg',
    envelopeBgUrl: '/themes/dreamy-lavender/envelope-bg.jpg',
    heroSkyUrl: '/themes/dreamy-lavender/sky-clouds-bg.jpg',
    venueBgUrl: '/themes/dreamy-lavender/garden-trees-bg.jpg',
    primaryColor: '#5E43A6',
    accentColor: '#E5A4BF',
    surfaceBg: '#F4ECFA',
    inkColor: '#2B1F47',
    sealBg: '#F7D3E3',
    sealInk: '#8C4D69',
    styleTag: 'Signature Animated',
  },
  {
    id: 'botanical-arch',
    name: 'Botanical Meadow Arch',
    subtitle: 'Wildflower Wreath · Cream Stationery',
    tier: 'Free',
    thumbnailUrl: '/templates/tpl-07-meadow-wreath.jpg',
    envelopeBgUrl: '/templates/tpl-10-olive-envelope.jpg',
    heroSkyUrl: '/templates/tpl-07-meadow-wreath.jpg',
    venueBgUrl: '/themes/dreamy-lavender/garden-trees-bg.jpg',
    primaryColor: '#3B5E4C',
    accentColor: '#B89B5E',
    surfaceBg: '#FAF8F3',
    inkColor: '#1E2923',
    sealBg: '#DFC78A',
    sealInk: '#2E2421',
    styleTag: 'Floral Classic',
  },
  {
    id: 'ivory-editorial',
    name: 'Ivory & Sage Editorial',
    subtitle: 'Gold Foil Script · Rose Envelope',
    tier: 'Premium',
    thumbnailUrl: '/templates/tpl-08-sage-roses.jpg',
    envelopeBgUrl: '/templates/tpl-10-olive-envelope.jpg',
    heroSkyUrl: '/templates/tpl-08-sage-roses.jpg',
    venueBgUrl: '/themes/dreamy-lavender/garden-trees-bg.jpg',
    primaryColor: '#4A5D49',
    accentColor: '#C59B27',
    surfaceBg: '#FDFBF9',
    inkColor: '#2E2421',
    sealBg: '#D9B14A',
    sealInk: '#2E2421',
    styleTag: 'Minimal Editorial',
  },
  {
    id: 'emerald-floral',
    name: 'Royal Emerald Floral',
    subtitle: 'Nikah · Walima · Gold Crest',
    tier: 'Free',
    thumbnailUrl: '/templates/tpl-01-emerald-floral.jpg',
    envelopeBgUrl: '/templates/tpl-01-emerald-floral.jpg',
    heroSkyUrl: '/templates/tpl-09-pastel-arch.jpg',
    venueBgUrl: '/themes/dreamy-lavender/garden-trees-bg.jpg',
    primaryColor: '#0F5C44',
    accentColor: '#C59B27',
    surfaceBg: '#FFFDF7',
    inkColor: '#18221E',
    sealBg: '#C59B27',
    sealInk: '#18221E',
    styleTag: 'Bangladeshi Royal',
  },
  {
    id: 'midnight-gold',
    name: 'Midnight Navy & Gold',
    subtitle: 'Evening Reception · Gold Wax Seal',
    tier: 'Premium',
    thumbnailUrl: '/templates/tpl-05-midnight-gold.jpg',
    envelopeBgUrl: '/templates/tpl-05-midnight-gold.jpg',
    heroSkyUrl: '/templates/tpl-05-midnight-gold.jpg',
    venueBgUrl: '/themes/dreamy-lavender/garden-trees-bg.jpg',
    primaryColor: '#1E293B',
    accentColor: '#D4AF37',
    surfaceBg: '#F8FAFC',
    inkColor: '#0F172A',
    sealBg: '#D4AF37',
    sealInk: '#0F172A',
    styleTag: 'Black Tie Luxury',
  },
  {
    id: 'powder-blue',
    name: 'Powder Blue & Silver',
    subtitle: 'Soft Floral Envelope · Wax Seal',
    tier: 'Premium',
    thumbnailUrl: '/templates/tpl-06-powder-blue.jpg',
    envelopeBgUrl: '/templates/tpl-06-powder-blue.jpg',
    heroSkyUrl: '/templates/tpl-06-powder-blue.jpg',
    venueBgUrl: '/themes/dreamy-lavender/garden-trees-bg.jpg',
    primaryColor: '#3B6482',
    accentColor: '#94A3B8',
    surfaceBg: '#F4F8FB',
    inkColor: '#1E293B',
    sealBg: '#CBD5E1',
    sealInk: '#1E293B',
    styleTag: 'Pastel Modern',
  },
];

// Publicly accessible, CORS-friendly sample MP4 clips for immediate playback
const SAMPLE_VIDEO_A =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
const SAMPLE_VIDEO_B =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4';

export const SEEDED_EVENTS: StudioEventRecord[] = [
  {
    id: 'rafi-weds-nusrat',
    templateId: 'lavender-cloud',
    groomName: 'Rafiul',
    brideName: 'Nusrat',
    eventTitle: 'Wedding Celebration',
    eventTitleBn: 'শুভ বিবাহ ও ওয়ালিমা',
    dateIso: '2026-12-18T19:00:00+06:00',
    dateDisplay: 'Friday, 18 December 2026 · 7:00 PM',
    venueName: 'Radisson Blu Water Garden',
    venueAddress: 'Airport Road, Dhaka Cantonment, Dhaka 1206',
    mapsQuery: 'Radisson Blu Dhaka Water Garden',
    passcode: 'RN2026',
    primaryColor: '#5E43A6',
    accentColor: '#E5A4BF',
    timeline: [
      { time: '5:30 PM', title: 'Welcome & Tea', titleBn: 'অতিথি বরণ', note: 'Garden Lawn Entrance' },
      { time: '7:00 PM', title: 'Ceremony & Nikah', titleBn: 'আকদ ও দোয়া', note: 'Grand Ballroom' },
      { time: '8:30 PM', title: 'Royal Dinner', titleBn: 'নৈশভোজ', note: 'Banquet Dining Hall' },
      { time: '10:00 PM', title: 'Music & Send-off', titleBn: 'সঙ্গীত ও বিদায়', note: 'Poolside Terrace' },
    ],
    loveStory: [
      {
        date: 'March 2023',
        title: 'The Day We Met',
        titleBn: 'প্রথম দেখা',
        description: 'A quiet rainy afternoon in Dhanmondi, two cups of cha, and a conversation that lasted three hours.',
      },
      {
        date: 'January 2025',
        title: 'Families Met & Blessed',
        titleBn: 'পারিবারিক আশীর্বাদ',
        description: 'Both families came together with warmth, laughter, and prayers for our new journey.',
      },
      {
        date: 'December 2026',
        title: 'Our Forever Begins',
        titleBn: 'নতুন পথচলা',
        description: 'We cannot wait to celebrate this joyous day with everyone we love.',
      },
    ],
    faqs: [
      {
        q: 'What is the dress code?',
        qBn: 'ড্রেস কোড কী?',
        a: 'Traditional Bangladeshi festive attire — pastel Jamdani, Panjabi, or Emerald/Ivory accents.',
        aBn: 'ঐতিহ্যবাহী উৎসবের পোশাক — প্যাস্টেল জামদানি বা পাঞ্জাবি।',
      },
      {
        q: 'Is parking available at the venue?',
        qBn: 'ভেন্যুতে পার্কিং সুবিধা আছে কি?',
        a: 'Yes, complimentary valet parking is available at the main hotel porch.',
        aBn: 'হ্যাঁ, ভেন্যুর মেইন গেটে ফ্রি ভ্যালেট পার্কিং রয়েছে।',
      },
      {
        q: 'Can I bring my children?',
        qBn: 'বাচ্চাদের নিয়ে আসা যাবে কি?',
        a: 'Of course! Please include your kids count in the RSVP form below.',
        aBn: 'অবশ্যই! নিচের RSVP ফর্মে বাচ্চাদের সংখ্যা উল্লেখ করে দেবেন।',
      },
    ],
  },
  {
    id: 'ana-and-luka',
    templateId: 'lavender-cloud',
    groomName: 'Luka',
    brideName: 'Ana',
    eventTitle: 'Wedding Reception',
    eventTitleBn: 'বিবাহোত্তর সংবর্ধনা',
    dateIso: '2027-03-14T18:00:00+06:00',
    dateDisplay: 'Sunday, 14 March 2027 · 6:00 PM',
    venueName: 'Villa San Giacomo',
    venueAddress: 'Via Santa Croce 16, Positano, Italy',
    mapsQuery: 'Villa San Giacomo Positano',
    passcode: 'AL2027',
    primaryColor: '#5E43A6',
    accentColor: '#E5A4BF',
    timeline: [
      { time: '5:00 PM', title: 'Ceremony', titleBn: 'অনুষ্ঠান শুরু', note: 'Cliffside Terrace' },
      { time: '7:00 PM', title: 'Sunset Dinner', titleBn: 'নৈশভোজ', note: 'Lemon Grove Courtyard' },
      { time: '9:30 PM', title: 'After Party', titleBn: 'উদযাপন', note: 'Starlight Lounge' },
    ],
    loveStory: [
      {
        date: 'June 2022',
        title: 'First Coffee',
        titleBn: 'প্রথম পরিচয়',
        description: 'One free seat in a cozy cafe turned into the best chapter of our lives.',
      },
      {
        date: 'August 2025',
        title: 'Saying Yes',
        titleBn: 'আংটি বদল',
        description: 'Under a lavender sunset sky, we promised forever.',
      },
    ],
    faqs: [
      {
        q: 'Kindly respond by when?',
        qBn: 'কবে নাগাদ RSVP করব?',
        a: 'Please confirm your attendance by February 20, 2027.',
        aBn: 'অনুগ্রহ করে ২০ ফেব্রুয়ারি ২০২৭-এর মধ্যে নিশ্চিত করুন।',
      },
    ],
  },
  {
    id: 'farhan-and-tasnim',
    templateId: 'botanical-arch',
    groomName: 'Farhan',
    brideName: 'Tasnim',
    eventTitle: 'Gaye Holud & Walima',
    eventTitleBn: 'গায়ে হলুদ ও ওয়ালিমা',
    dateIso: '2026-12-26T18:30:00+06:00',
    dateDisplay: 'Saturday, 26 December 2026 · 6:30 PM',
    venueName: "Officer's Club Dhaka",
    venueAddress: '26 Baily Road, Ramna, Dhaka 1000',
    mapsQuery: 'Officers Club Dhaka Baily Road',
    passcode: 'FT2026',
    primaryColor: '#3B5E4C',
    accentColor: '#B89B5E',
    timeline: [
      { time: '6:30 PM', title: 'Guest Arrival', titleBn: 'অতিথি আগমন', note: 'Main Garden Hall' },
      { time: '8:00 PM', title: 'Walima Dinner', titleBn: 'ওয়ালিমা ভোজ', note: 'Grand Banquet' },
    ],
    loveStory: [
      {
        date: 'November 2024',
        title: 'Family Introduction',
        titleBn: 'পারিবারিক পরিচিতি',
        description: 'An instant bond between two Dhaka families.',
      },
    ],
    faqs: [
      {
        q: 'Are gifts expected?',
        qBn: 'উপহার আনতে হবে কি?',
        a: 'Your presence and heartfelt prayers are the greatest gift — Blessings Only.',
        aBn: 'আপনার উপস্থিতি ও দোয়াই আমাদের সবচেয়ে বড় উপহার।',
      },
    ],
  },
];

export const SEEDED_VIDEOS: GuestVideoItem[] = [
  {
    id: 'vid-rn-1',
    eventId: 'rafi-weds-nusrat',
    guestName: 'Tanvir Bhai & Family',
    caption: 'May Allah bless Rafiul & Nusrat with endless barakah and joy! 💐',
    videoUrl: SAMPLE_VIDEO_A,
    posterUrl: '/themes/dreamy-lavender/sky-clouds-bg.jpg',
    durationLabel: '0:08',
    approved: true,
    createdAt: '2026-12-10T10:00:00Z',
  },
  {
    id: 'vid-rn-2',
    eventId: 'rafi-weds-nusrat',
    guestName: 'Maliha & University Friends',
    caption: 'Counting down the days to the Holud dance! See you in Dhaka ✨',
    videoUrl: SAMPLE_VIDEO_B,
    posterUrl: '/templates/tpl-09-pastel-arch.jpg',
    durationLabel: '0:12',
    approved: true,
    createdAt: '2026-12-12T15:30:00Z',
  },
  {
    id: 'vid-rn-3',
    eventId: 'rafi-weds-nusrat',
    guestName: 'Uncle Kamal (Chattogram)',
    caption: 'Sending our warmest duas from Chattogram! Waiting for approval.',
    videoUrl: SAMPLE_VIDEO_A,
    posterUrl: '/templates/tpl-01-emerald-floral.jpg',
    durationLabel: '0:06',
    approved: false,
    createdAt: '2026-12-15T09:15:00Z',
  },
  {
    id: 'vid-al-1',
    eventId: 'ana-and-luka',
    guestName: 'Sofia & Marco',
    caption: 'Cannot wait for Positano! Congratulations Ana & Luka 🥂',
    videoUrl: SAMPLE_VIDEO_A,
    posterUrl: '/themes/dreamy-lavender/garden-trees-bg.jpg',
    durationLabel: '0:09',
    approved: true,
    createdAt: '2026-12-11T11:00:00Z',
  },
  {
    id: 'vid-ft-1',
    eventId: 'farhan-and-tasnim',
    guestName: 'Nadia Apu',
    caption: 'Wishing Farhan & Tasnim a lifetime of happiness and peace 🌿',
    videoUrl: SAMPLE_VIDEO_B,
    posterUrl: '/templates/tpl-07-meadow-wreath.jpg',
    durationLabel: '0:10',
    approved: true,
    createdAt: '2026-12-14T18:00:00Z',
  },
];

const EVENTS_KEY = 'dawatlink_studio_events_v1';
const VIDEOS_KEY = 'dawatlink_studio_videos_v1';

export function getTemplateById(id: string): InvitationTemplate {
  return STUDIO_TEMPLATES.find((t) => t.id === id) ?? STUDIO_TEMPLATES[0];
}

export function loadStudioEvents(): StudioEventRecord[] {
  if (typeof window === 'undefined') return SEEDED_EVENTS;
  try {
    const raw = localStorage.getItem(EVENTS_KEY);
    if (!raw) return SEEDED_EVENTS;
    const parsed = JSON.parse(raw) as StudioEventRecord[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEEDED_EVENTS;
  } catch {
    return SEEDED_EVENTS;
  }
}

export function saveStudioEvent(record: StudioEventRecord): StudioEventRecord[] {
  const current = loadStudioEvents();
  const idx = current.findIndex((e) => e.id === record.id);
  const next =
    idx >= 0
      ? current.map((e, i) => (i === idx ? record : e))
      : [record, ...current];
  if (typeof window !== 'undefined') {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(next));
  }
  return next;
}

export function getStudioEventById(eventId: string): StudioEventRecord | null {
  const all = loadStudioEvents();
  return all.find((e) => e.id === eventId) ?? null;
}

export function loadEventVideos(eventId: string, includePending = false): GuestVideoItem[] {
  let all = SEEDED_VIDEOS;
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(VIDEOS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GuestVideoItem[];
        if (Array.isArray(parsed) && parsed.length > 0) all = parsed;
      }
    } catch {
      all = SEEDED_VIDEOS;
    }
  }
  return all.filter(
    (v) => v.eventId === eventId && (includePending || v.approved)
  );
}

export function addEventVideo(video: GuestVideoItem): GuestVideoItem[] {
  let all = SEEDED_VIDEOS;
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(VIDEOS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GuestVideoItem[];
        if (Array.isArray(parsed) && parsed.length > 0) all = parsed;
      }
    } catch {
      all = SEEDED_VIDEOS;
    }
  }
  const next = [video, ...all];
  if (typeof window !== 'undefined') {
    localStorage.setItem(VIDEOS_KEY, JSON.stringify(next));
  }
  return next.filter((v) => v.eventId === video.eventId);
}

export function toggleVideoApproval(
  eventId: string,
  videoId: string
): GuestVideoItem[] {
  let all = SEEDED_VIDEOS;
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(VIDEOS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GuestVideoItem[];
        if (Array.isArray(parsed) && parsed.length > 0) all = parsed;
      }
    } catch {
      all = SEEDED_VIDEOS;
    }
  }
  const next = all.map((v) =>
    v.id === videoId && v.eventId === eventId ? { ...v, approved: !v.approved } : v
  );
  if (typeof window !== 'undefined') {
    localStorage.setItem(VIDEOS_KEY, JSON.stringify(next));
  }
  return next.filter((v) => v.eventId === eventId);
}

export function deleteEventVideo(eventId: string, videoId: string): GuestVideoItem[] {
  let all = SEEDED_VIDEOS;
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(VIDEOS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GuestVideoItem[];
        if (Array.isArray(parsed) && parsed.length > 0) all = parsed;
      }
    } catch {
      all = SEEDED_VIDEOS;
    }
  }
  const next = all.filter((v) => !(v.id === videoId && v.eventId === eventId));
  if (typeof window !== 'undefined') {
    localStorage.setItem(VIDEOS_KEY, JSON.stringify(next));
  }
  return next.filter((v) => v.eventId === eventId);
}
