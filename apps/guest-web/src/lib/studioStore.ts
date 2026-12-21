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
  groomParents?: string;
  brideParents?: string;
  religiousHeader?: string;
  hostFamilyLine?: string;
  eventTitle: string;
  eventTitleBn: string;
  dateIso: string;
  dateDisplay: string;
  timeDisplay?: string;
  couplePhotoUrl?: string;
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
    id: 'sacred-hands-temple',
    name: 'Sacred Hands & Temple Parchment',
    subtitle: 'Divine Hands Joining · Om & Trishul · Temple Parchment',
    tier: 'Premium',
    thumbnailUrl: '/themes/sacred-hands-temple/cover.png',
    envelopeBgUrl: '/themes/sacred-hands-temple/cover.png',
    heroSkyUrl: '/themes/sacred-hands-temple/cover.png',
    venueBgUrl: '/themes/sacred-hands-temple/cover.png',
    primaryColor: '#6E1420',
    accentColor: '#9A6B3E',
    surfaceBg: '#EDE0CB',
    inkColor: '#4A2C1D',
    sealBg: '#6E1420',
    sealInk: '#F4E9D6',
    styleTag: 'Sacred Hands',
  },
  {
    id: 'royal-crimson-palace',
    name: 'Royal Crimson Palace & Scratch Reveal',
    subtitle: 'Palace Curtains · Interactive Scratch Card · Calendar',
    tier: 'Premium',
    thumbnailUrl: '/themes/royal-crimson-palace/cover.png',
    envelopeBgUrl: '/themes/royal-crimson-palace/cover.png',
    heroSkyUrl: '/themes/royal-crimson-palace/cover.png',
    venueBgUrl: '/themes/royal-crimson-palace/cover.png',
    primaryColor: '#7A0D18',
    accentColor: '#E8C574',
    surfaceBg: '#6B0B14',
    inkColor: '#FAF0E1',
    sealBg: '#E8C574',
    sealInk: '#4A050C',
    styleTag: 'Scratch Reveal',
  },
  {
    id: 'crimson-tulip-olive',
    name: 'Crimson Tulip & Olive Envelope',
    subtitle: 'Olive Embroidered Envelope · Watercolor Tulips & Candles',
    tier: 'Premium',
    thumbnailUrl: '/themes/crimson-tulip-olive/cover.png',
    envelopeBgUrl: '/themes/crimson-tulip-olive/cover.png',
    heroSkyUrl: '/themes/crimson-tulip-olive/tulip-border-bg.png',
    venueBgUrl: '/themes/crimson-tulip-olive/tulip-border-bg.png',
    primaryColor: '#8B2645',
    accentColor: '#4F5E34',
    surfaceBg: '#FCF8F4',
    inkColor: '#3F2A30',
    sealBg: '#4F5E34',
    sealInk: '#F7F9F1',
    styleTag: 'Crimson Tulip',
  },
  {
    id: 'crimson-satin-curtain',
    name: 'Crimson Satin Curtain & Ivory Arch',
    subtitle: 'Parting Satin Curtains · Diamond Crest · Classical Arch',
    tier: 'Premium',
    thumbnailUrl: '/themes/crimson-satin-curtain/cover.png',
    envelopeBgUrl: '/themes/crimson-satin-curtain/cover.png',
    heroSkyUrl: '/themes/crimson-satin-curtain/cover.png',
    venueBgUrl: '/themes/crimson-satin-curtain/cover.png',
    primaryColor: '#6B0C23',
    accentColor: '#D6AE68',
    surfaceBg: '#FAF3E9',
    inkColor: '#3B2328',
    sealBg: '#6B0C23',
    sealInk: '#F3D8A0',
    styleTag: 'Crimson Curtain',
  },
  {
    id: 'paper-cut-gazebo',
    name: 'Paper-Cut Gazebo & Slate Bows',
    subtitle: '3D Layered Arch · Ivory Gazebo · Slate Satin Bows',
    tier: 'Premium',
    thumbnailUrl: '/themes/paper-cut-gazebo/cover.png',
    envelopeBgUrl: '/themes/paper-cut-gazebo/stage-1-arch-lake.png',
    heroSkyUrl: '/themes/paper-cut-gazebo/stage-4-couple-banner.png',
    venueBgUrl: '/themes/paper-cut-gazebo/stage-3-florals-pillars.png',
    primaryColor: '#9D674B',
    accentColor: '#5A6F88',
    surfaceBg: '#EFE5DA',
    inkColor: '#4B382D',
    sealBg: '#5A6F88',
    sealInk: '#FAF5EE',
    styleTag: '3D Paper-Cut',
  },
  {
    id: 'bangla-illustrated',
    name: 'Bangla Illustrated & Wax Seal',
    subtitle: 'একটা দাওয়াত আছে · Crimson Wax Seal · Holud, Wedding & Boubhat',
    tier: 'Free',
    thumbnailUrl: '/themes/bangla-illustrated/cover.png',
    envelopeBgUrl: '/themes/bangla-illustrated/cover.png',
    heroSkyUrl: '/themes/bangla-illustrated/cover.png',
    venueBgUrl: '/themes/bangla-illustrated/cover.png',
    primaryColor: '#7A1F2B',
    accentColor: '#C49A45',
    surfaceBg: '#FBF7F2',
    inkColor: '#3D2629',
    sealBg: '#8B1E28',
    sealInk: '#EBC691',
    styleTag: 'Bangla Illustrated',
  },
  {
    id: 'rose-gold-mughal',
    name: 'Rose Gold Mughal Tassel',
    subtitle: 'Dusty-Pink Pocketfold · Hanging Tassels · Jewelry Timeline',
    tier: 'Premium',
    thumbnailUrl: '/themes/rose-gold-mughal/cover.png',
    envelopeBgUrl: '/themes/rose-gold-mughal/cover.png',
    heroSkyUrl: '/themes/rose-gold-mughal/cover.png',
    venueBgUrl: '/themes/rose-gold-mughal/cover.png',
    primaryColor: '#C96878',
    accentColor: '#F0C8B8',
    surfaceBg: '#C96878',
    inkColor: '#FBF3F0',
    sealBg: '#B85265',
    sealInk: '#FBF3F0',
    styleTag: 'Rose Gold Tassel',
  },
  {
    id: 'ever-after-burgundy',
    name: 'Ever After Burgundy & Gold',
    subtitle: 'Maroon Velvet Pocketfold · Gold Arch · Holud & Nikah',
    tier: 'Premium',
    thumbnailUrl: '/themes/ever-after/cover.png',
    envelopeBgUrl: '/themes/ever-after/cover.png',
    heroSkyUrl: '/themes/ever-after/cover.png',
    venueBgUrl: '/themes/ever-after/cover.png',
    primaryColor: '#4A1C24',
    accentColor: '#D4AF7A',
    surfaceBg: '#3A141B',
    inkColor: '#F4ECE6',
    sealBg: '#D4AF7A',
    sealInk: '#3A141B',
    styleTag: 'Velvet & Gold Couture',
  },
  {
    id: 'pearl-arch-linen',
    name: 'Pearl Arch & Floral Linen',
    subtitle: 'Embroidered Pearl Envelope · Rose Arch · Blush Elephants',
    tier: 'Premium',
    thumbnailUrl: '/themes/pearl-arch/envelope.jpg',
    envelopeBgUrl: '/themes/pearl-arch/envelope.jpg',
    heroSkyUrl: '/themes/pearl-arch/hero-arch.jpg',
    venueBgUrl: '/themes/pearl-arch/floral-linen.jpg',
    primaryColor: '#9E3B47',
    accentColor: '#C97A84',
    surfaceBg: '#F6F1EA',
    inkColor: '#4A3438',
    sealBg: '#F6F1EA',
    sealInk: '#9E3B47',
    styleTag: 'Embroidered Couture',
  },
  {
    id: 'botanical-curtain-olive',
    name: 'Botanical Curtain & Olive Seal',
    subtitle: 'Blush Envelope · Olive Heart Seal · Chandelier & Arch',
    tier: 'Premium',
    thumbnailUrl: '/themes/botanical-curtain/envelope.jpg',
    envelopeBgUrl: '/themes/botanical-curtain/envelope.jpg',
    heroSkyUrl: '/themes/botanical-curtain/hero-curtain.jpg',
    venueBgUrl: '/themes/botanical-curtain/timeline-curtain.jpg',
    primaryColor: '#5B7044',
    accentColor: '#9CAF88',
    surfaceBg: '#F6ECEA',
    inkColor: '#4A3B3D',
    sealBg: '#6E7A4B',
    sealInk: '#FFFFFF',
    styleTag: 'Curtain & Olive Arch',
  },
  {
    id: 'royal-lotus-nikkah',
    name: 'Royal Lotus Nikkah',
    subtitle: 'Watercolor Lotus · Scalloped Gate · Silk Ribbon',
    tier: 'Premium',
    thumbnailUrl: '/themes/royal-lotus/gate-cover.jpg',
    envelopeBgUrl: '/themes/royal-lotus/gate-cover.jpg',
    heroSkyUrl: '/themes/royal-lotus/scene2-bismillah.jpg',
    venueBgUrl: '/themes/royal-lotus/scene4-details.jpg',
    primaryColor: '#8B3A3A',
    accentColor: '#B8925A',
    surfaceBg: '#F5F1EB',
    inkColor: '#8B3A3A',
    sealBg: '#B8925A',
    sealInk: '#FFFDF7',
    styleTag: '4-Scene Cinematic',
  },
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
];

export const SEEDED_VIDEOS: GuestVideoItem[] = [];

export const SEEDED_EVENTS: StudioEventRecord[] = [
  {
    id: 'hilal-weds-lubna',
    templateId: 'royal-lotus-nikkah',
    groomName: 'Hilal Ahmed',
    brideName: 'Lubna Javeed',
    hostFamilyLine: 'MR. & MRS. AHMED WAQAS INVITE YOU TO JOIN US FOR THE NIKKAH CEREMONY OF OUR BELOVED SON',
    eventTitle: 'Nikkah Ceremony',
    eventTitleBn: 'শুভ আকদ ও নিকাহ',
    dateIso: '2026-09-26T18:00:00+06:00',
    dateDisplay: 'Sun | 26th | September',
    timeDisplay: '06:00 PM',
    venueName: 'Ballymagarvey Village',
    venueAddress: 'Balrath, Navan, Co. Meath, Ireland',
    mapsQuery: 'Ballymagarvey Village Ireland',
    passcode: 'HL2026',
    primaryColor: '#8B3A3A',
    accentColor: '#B8925A',
    timeline: [
      { time: '5:30 PM', title: 'Guest Arrival', titleBn: 'অতিথি আগমন', note: 'Manor Courtyard' },
      { time: '6:00 PM', title: 'Nikkah Ceremony', titleBn: 'আকদ ও দোয়া', note: 'Banquet Hall' },
      { time: '7:30 PM', title: 'Dinner & Reception', titleBn: 'নৈশভোজ', note: 'Grand Dining Room' },
    ],
    loveStory: [
      {
        date: '2024',
        title: 'A Beautiful Beginning',
        titleBn: 'সুন্দর সূচনা',
        description: 'Two families united in gratitude, prayers, and joy.',
      },
    ],
    faqs: [
      {
        q: 'What is the dress code?',
        qBn: 'ড্রেস কোড কী?',
        a: 'Formal traditional attire in cream, blush, sage, or burgundy tones.',
        aBn: 'ক্রিম, ব্লাশ, সেজ বা বারগান্ডি রঙের ঐতিহ্যবাহী পোশাক।',
      },
    ],
  },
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
