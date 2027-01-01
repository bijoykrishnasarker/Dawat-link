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
  groomPhotoUrl?: string;
  bridePhotoUrl?: string;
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
    id: 'mehrab-premium',
    name: 'Mehrab (মেহরাব)',
    subtitle: 'Sunset Terracotta Mughal Pavilion · Golden Reflection · 3-Day RSVP',
    tier: 'Premium',
    thumbnailUrl: '/themes/mehrab-premium/mehrab-cover.jpg',
    envelopeBgUrl: '/themes/mehrab-premium/mehrab-cover.jpg',
    heroSkyUrl: '/themes/mehrab-premium/mehrab-hero.jpg',
    venueBgUrl: '/themes/mehrab-premium/mehrab-pavilion.jpg',
    primaryColor: '#943123',
    accentColor: '#E6B58A',
    surfaceBg: '#FAF3EB',
    inkColor: '#3A1E18',
    sealBg: '#943123',
    sealInk: '#FFF6EB',
    styleTag: 'Mehrab Premium',
  },
  {
    id: 'alta-premium',
    name: 'Alta (আলতা)',
    subtitle: 'White Marble · Alpana Mandala · Crimson Alta Footprints · 4-Day RSVP',
    tier: 'Premium',
    thumbnailUrl: '/themes/alta-premium/alta-cover.jpg',
    envelopeBgUrl: '/themes/alta-premium/alta-cover.jpg',
    heroSkyUrl: '/themes/alta-premium/alta-marble.jpg',
    venueBgUrl: '/themes/alta-premium/alta-flatlay.jpg',
    primaryColor: '#A61822',
    accentColor: '#C98A5B',
    surfaceBg: '#FCFBF9',
    inkColor: '#3B181A',
    sealBg: '#A61822',
    sealInk: '#FFFFFF',
    styleTag: 'Alta Premium',
  },
  {
    id: 'shilmohor-premium',
    name: 'Shilmohor (সিলমোহর)',
    subtitle: 'Handwritten Vintage Letter · Wax Seal · Mahogany Desk · RSVP',
    tier: 'Premium',
    thumbnailUrl: '/themes/shilmohor-premium/shilmohor-cover.jpg',
    envelopeBgUrl: '/themes/shilmohor-premium/shilmohor-cover.jpg',
    heroSkyUrl: '/themes/shilmohor-premium/shilmohor-letter.jpg',
    venueBgUrl: '/themes/shilmohor-premium/shilmohor-envelope.jpg',
    primaryColor: '#8C1419',
    accentColor: '#D8B480',
    surfaceBg: '#FAF1E1',
    inkColor: '#3A1E18',
    sealBg: '#8C1419',
    sealInk: '#FAF1E1',
    styleTag: 'Shilmohor Premium',
  },
  {
    id: 'shubho-bibaho-premium',
    name: 'Shubho Bibaho (শুভ বিবাহ)',
    subtitle: 'টপর ও মুকুট · ৪ দিনের মঙ্গল উৎসব · শুভ বিবাহ প্রিমিয়াম কার্ড',
    tier: 'Premium',
    thumbnailUrl: '/themes/shubho-bibaho-premium/shubho-bibaho-cover.jpg',
    envelopeBgUrl: '/themes/shubho-bibaho-premium/shubho-bibaho-cover.jpg',
    heroSkyUrl: '/themes/shubho-bibaho-premium/shubho-bibaho-mandap.jpg',
    venueBgUrl: '/themes/shubho-bibaho-premium/shubho-bibaho-ghat.jpg',
    primaryColor: '#9E1B24',
    accentColor: '#E8B662',
    surfaceBg: '#FAF3E7',
    inkColor: '#3D1518',
    sealBg: '#9E1B24',
    sealInk: '#FFF4DC',
    styleTag: 'Shubho Bibaho Premium',
  },
  {
    id: 'mayurpankhi-premium',
    name: 'Mayurpankhi (ময়ূরপঙ্খী)',
    subtitle: 'Moonlit Royal Peacock Boat · 3-Day Celebrations · Moments · RSVP',
    tier: 'Premium',
    thumbnailUrl: '/themes/mayurpankhi-premium/mayurpankhi-cover.jpg',
    envelopeBgUrl: '/themes/mayurpankhi-premium/mayurpankhi-cover.jpg',
    heroSkyUrl: '/themes/mayurpankhi-premium/mayurpankhi-boat.jpg',
    venueBgUrl: '/themes/mayurpankhi-premium/mayurpankhi-boat.jpg',
    primaryColor: '#115E49',
    accentColor: '#DFB76C',
    surfaceBg: '#FAF5EC',
    inkColor: '#23302B',
    sealBg: '#115E49',
    sealInk: '#F5DC9F',
    styleTag: 'Mayurpankhi Premium',
  },
  {
    id: 'shubhodristi-video',
    name: 'Shubhodristi Video (শুভদৃষ্টি)',
    subtitle: 'শ্রী শ্রী প্রজাপতয়ে নমঃ · গাঁটছড়া · ময়ূর মুকুট · Hindu Wedding Video',
    tier: 'Free',
    thumbnailUrl: '/themes/shubhodristi-video/shubhodristi-cover.jpg',
    envelopeBgUrl: '/themes/shubhodristi-video/shubhodristi-cover.jpg',
    heroSkyUrl: '/themes/shubhodristi-video/shubhodristi-courtyard-bg.jpg',
    venueBgUrl: '/themes/shubhodristi-video/shubhodristi-couple-bg.jpg',
    primaryColor: '#8A1B27',
    accentColor: '#C98A3A',
    surfaceBg: '#F3E6D3',
    inkColor: '#5C2018',
    sealBg: '#8A1B27',
    sealInk: '#FFF8EA',
    styleTag: 'Shubhodristi Video',
  },
  {
    id: 'shornomohol-video',
    name: 'Shornomohol Video (স্বর্ণমহল)',
    subtitle: 'Golden Mughal Palace · Royal Doors · Starry Dome · 6-Scene Video',
    tier: 'Free',
    thumbnailUrl: '/themes/shornomohol-video/shornomohol-cover.jpg',
    envelopeBgUrl: '/themes/shornomohol-video/shornomohol-cover.jpg',
    heroSkyUrl: '/themes/shornomohol-video/shornomohol-palace.jpg',
    venueBgUrl: '/themes/shornomohol-video/shornomohol-palace.jpg',
    primaryColor: '#8A1B27',
    accentColor: '#E6C078',
    surfaceBg: '#0A1426',
    inkColor: '#FFF8E8',
    sealBg: '#8A1B27',
    sealInk: '#F5D68E',
    styleTag: 'Shornomohol Video',
  },
  {
    id: 'porinoy-video',
    name: 'Porinoy Video (পরিণয়)',
    subtitle: 'দরজার আড়াল থেকে কনের উঁকি · আলতা পায়ের ছাপ · ৮-সিন বাংলা ভিডিও',
    tier: 'Free',
    thumbnailUrl: '/themes/porinoy-video/porinoy-cover.jpg',
    envelopeBgUrl: '/themes/porinoy-video/porinoy-cover.jpg',
    heroSkyUrl: '/themes/porinoy-video/porinoy-cover.jpg',
    venueBgUrl: '/themes/porinoy-video/porinoy-cover.jpg',
    primaryColor: '#A61C24',
    accentColor: '#D6A756',
    surfaceBg: '#F7EBDA',
    inkColor: '#5A1418',
    sealBg: '#A61C24',
    sealInk: '#FFF8EC',
    styleTag: 'Porinoy Video',
  },
  {
    id: 'kollyani-video',
    name: 'Kollyani Bengali Video (কল্যাণী)',
    subtitle: 'শুভ পরিণয় · গাঁটছড়া · স্মারকলিপি · ৬-সিন বাংলা ভিডিও',
    tier: 'Free',
    thumbnailUrl: '/themes/kollyani-video/kollyani-cover.jpg',
    envelopeBgUrl: '/themes/kollyani-video/kollyani-cover.jpg',
    heroSkyUrl: '/themes/kollyani-video/kollyani-maroon-bg.jpg',
    venueBgUrl: '/themes/kollyani-video/kollyani-maroon-bg.jpg',
    primaryColor: '#8F1620',
    accentColor: '#F4CF7B',
    surfaceBg: '#3C060B',
    inkColor: '#FFF4DC',
    sealBg: '#8F1620',
    sealInk: '#FFF4DC',
    styleTag: 'Kollyani Video',
  },
  {
    id: 'mehfil-royal-video',
    name: 'Mehfil Royal Video',
    subtitle: 'Floral Envelope · Palace Arch · Live Countdown · Royal RSVP Video',
    tier: 'Free',
    thumbnailUrl: '/themes/mehfil-royal-video/mehfil-envelope.jpg',
    envelopeBgUrl: '/themes/mehfil-royal-video/mehfil-envelope.jpg',
    heroSkyUrl: '/themes/mehfil-royal-video/mehfil-palace.jpg',
    venueBgUrl: '/themes/mehfil-royal-video/mehfil-palace.jpg',
    primaryColor: '#8C1D24',
    accentColor: '#D4A95A',
    surfaceBg: '#FAF3E6',
    inkColor: '#5B3A1D',
    sealBg: '#D4A95A',
    sealInk: '#7A1B24',
    styleTag: 'Mehfil Video',
  },
  {
    id: 'pronoy-video',
    name: 'Pronoy Video Invite',
    subtitle: 'Crimson Velvet · Ivory Botanical · Surah 30:21 · 7-Scene Video',
    tier: 'Free',
    thumbnailUrl: '/themes/pronoy-video/pronoy-cover.png',
    envelopeBgUrl: '/themes/pronoy-video/pronoy-cover.png',
    heroSkyUrl: '/themes/pronoy-video/pronoy-cover.png',
    venueBgUrl: '/themes/pronoy-video/pronoy-cover.png',
    primaryColor: '#7B0B0F',
    accentColor: '#C9A15C',
    surfaceBg: '#FAF1DF',
    inkColor: '#6A161C',
    sealBg: '#8C1D24',
    sealInk: '#FFF6E8',
    styleTag: 'Pronoy Video',
  },
  {
    id: 'patromohol-video',
    name: 'Patromohol Video Invite',
    subtitle: 'Champagne Gold Envelope · Silk Curtains · Chandelier Video',
    tier: 'Free',
    thumbnailUrl: '/themes/patromohol-video/patromohol-envelope.jpg',
    envelopeBgUrl: '/themes/patromohol-video/patromohol-envelope.jpg',
    heroSkyUrl: '/themes/patromohol-video/patromohol-bg.jpg',
    venueBgUrl: '/themes/patromohol-video/patromohol-bg.jpg',
    primaryColor: '#8E6130',
    accentColor: '#DFB975',
    surfaceBg: '#EFE0C9',
    inkColor: '#5A3A22',
    sealBg: '#DFB975',
    sealInk: '#5A3316',
    styleTag: 'Patromohol Video',
  },
  {
    id: 'patralekha-video',
    name: 'Patralekha Video Invite',
    subtitle: 'Burgundy Embossed Damask · Wax Seal · 6-Scene Video',
    tier: 'Free',
    thumbnailUrl: '/themes/patralekha-video/patralekha-envelope.jpg',
    envelopeBgUrl: '/themes/patralekha-video/patralekha-envelope.jpg',
    heroSkyUrl: '/themes/patralekha-video/patralekha-damask-bg.jpg',
    venueBgUrl: '/themes/patralekha-video/patralekha-damask-bg.jpg',
    primaryColor: '#4B1218',
    accentColor: '#E8C688',
    surfaceBg: '#3B0D13',
    inkColor: '#FAF0DC',
    sealBg: '#E8C688',
    sealInk: '#4B1218',
    styleTag: 'Patralekha Video',
  },
  {
    id: 'engineer-blueprint',
    name: 'Blueprint Bridge',
    subtitle: 'Two Families, One Bridge · Cyanotype Grid · Gold Gears',
    tier: 'Free',
    thumbnailUrl: '/themes/engineer-blueprint/blueprint-hero.jpg',
    envelopeBgUrl: '/themes/engineer-blueprint/blueprint-hero.jpg',
    heroSkyUrl: '/themes/engineer-blueprint/blueprint-hero.jpg',
    venueBgUrl: '/themes/engineer-blueprint/blueprint-finale.jpg',
    primaryColor: '#113067',
    accentColor: '#F2BE49',
    surfaceBg: '#113067',
    inkColor: '#F4F7FF',
    sealBg: '#F2BE49',
    sealInk: '#0F244D',
    styleTag: 'Blueprint Bridge',
  },
  {
    id: 'nakshi-kantha-quilt',
    name: 'Nakshi Kantha Quilt',
    subtitle: 'Hand-Stitched Bengali Quilt · Couple Portraits · Multi-Day RSVP',
    tier: 'Free',
    thumbnailUrl: '/themes/nakshi-kantha-quilt/nakshi-cover.jpg',
    envelopeBgUrl: '/themes/nakshi-kantha-quilt/nakshi-cover.jpg',
    heroSkyUrl: '/themes/nakshi-kantha-quilt/nakshi-ceremony.jpg',
    venueBgUrl: '/themes/nakshi-kantha-quilt/nakshi-night-boat.jpg',
    primaryColor: '#A3262A',
    accentColor: '#C28D38',
    surfaceBg: '#F6EFE1',
    inkColor: '#36241B',
    sealBg: '#A3262A',
    sealInk: '#FBF6EC',
    styleTag: 'Nakshi Kantha',
  },
  {
    id: 'potchitro-scroll',
    name: 'Potchitro Folk Scroll',
    subtitle: 'Hand-Painted Patua Scroll · Couple Photos · 4 Bengali Ceremonies',
    tier: 'Free',
    thumbnailUrl: '/themes/potchitro-scroll/potchitro-hero-scroll.jpg',
    envelopeBgUrl: '/themes/potchitro-scroll/potchitro-hero-scroll.jpg',
    heroSkyUrl: '/themes/potchitro-scroll/potchitro-ceremony.jpg',
    venueBgUrl: '/themes/potchitro-scroll/potchitro-boat-finale.jpg',
    primaryColor: '#A6241E',
    accentColor: '#C99B49',
    surfaceBg: '#FAF0D7',
    inkColor: '#362015',
    sealBg: '#A6241E',
    sealInk: '#FFF8E8',
    styleTag: 'Potchitro Folk',
  },
  {
    id: 'curzon-hall-video',
    name: 'Curzon Hall Video Invite',
    subtitle: '6-Scene Auto-Play Story · Ribbon Gatefold · Floral Car & Doves',
    tier: 'Free',
    thumbnailUrl: '/themes/curzon-hall-video/curzon-cover.jpg',
    envelopeBgUrl: '/themes/curzon-hall-video/curzon-cover.jpg',
    heroSkyUrl: '/themes/curzon-hall-video/curzon-courtyard-car.jpg',
    venueBgUrl: '/themes/curzon-hall-video/curzon-parchment-couple.jpg',
    primaryColor: '#7A161B',
    accentColor: '#D4AF37',
    surfaceBg: '#F5E6C8',
    inkColor: '#3D2216',
    sealBg: '#7A161B',
    sealInk: '#FFF4D6',
    styleTag: 'Video Invite',
  },
  {
    id: 'shahi-mahal-palace',
    name: 'Shahi Mahal Palace',
    subtitle: 'Starry Marble Mandap · Couple Photos · Celebrations & Maps',
    tier: 'Free',
    thumbnailUrl: '/themes/shahi-mahal-palace/hero-marble-mandap.jpg',
    envelopeBgUrl: '/themes/shahi-mahal-palace/hero-marble-mandap.jpg',
    heroSkyUrl: '/themes/shahi-mahal-palace/hero-marble-mandap.jpg',
    venueBgUrl: '/themes/shahi-mahal-palace/pavilion-holud.jpg',
    primaryColor: '#8B1E24',
    accentColor: '#C5A467',
    surfaceBg: '#F5EAD3',
    inkColor: '#3B261C',
    sealBg: '#8B1E24',
    sealInk: '#FFFDF8',
    styleTag: 'Royal Mandap',
  },
  {
    id: 'jamdani-royal-scroll',
    name: 'Jamdani Royal Scroll',
    subtitle: '3D Maroon Velvet Scroll · Gold Rollers & Wax Seal · Countdown & RSVP',
    tier: 'Free',
    thumbnailUrl: '/themes/jamdani-royal-scroll/cover.jpg',
    envelopeBgUrl: '/themes/jamdani-royal-scroll/cover.jpg',
    heroSkyUrl: '/themes/jamdani-royal-scroll/cover.jpg',
    venueBgUrl: '/themes/jamdani-royal-scroll/cover.jpg',
    primaryColor: '#5B0F1A',
    accentColor: '#D4AF37',
    surfaceBg: '#3D0810',
    inkColor: '#FAF3E0',
    sealBg: '#D4AF37',
    sealInk: '#3D0810',
    styleTag: '3D Royal Scroll',
  },
  {
    id: 'mughal-jali-archway',
    name: 'Mughal Jali Archway',
    subtitle: 'Royal Emerald Jali Doors · Swaying Lanterns · Garlands & RSVP',
    tier: 'Free',
    thumbnailUrl: '/themes/mughal-jali-archway/cover.jpg',
    envelopeBgUrl: '/themes/mughal-jali-archway/cover.jpg',
    heroSkyUrl: '/themes/mughal-jali-archway/cover.jpg',
    venueBgUrl: '/themes/mughal-jali-archway/cover.jpg',
    primaryColor: '#06211A',
    accentColor: '#E6C587',
    surfaceBg: '#06211A',
    inkColor: '#F7E7CE',
    sealBg: '#E6C587',
    sealInk: '#06211A',
    styleTag: 'Mughal Archway',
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
    subtitle: 'Maroon Velvet Pocketfold · Gold Arch · Holud & Biye',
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
    name: 'Royal Lotus Biye',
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
    id: 'custom-wedding-invite',
    templateId: 'royal-lotus-nikkah',
    groomName: 'Groom Name',
    brideName: 'Bride Name',
    hostFamilyLine: 'TOGETHER WITH THEIR FAMILIES INVITE YOU TO CELEBRATE THEIR WEDDING',
    eventTitle: 'Wedding Celebration',
    eventTitleBn: 'শুভ বিবাহ ও সংবর্ধনা',
    dateIso: '2026-12-28T19:00:00+06:00',
    dateDisplay: 'Event Date · Time',
    timeDisplay: '07:00 PM',
    venueName: 'Event Venue',
    venueAddress: 'City, Country',
    mapsQuery: '',
    passcode: '',
    primaryColor: '#8B3A3A',
    accentColor: '#B8925A',
    timeline: [
      { time: '5:30 PM', title: 'Guest Arrival', titleBn: 'অতিথি আগমন', note: 'Main Courtyard' },
      { time: '7:00 PM', title: 'Main Ceremony', titleBn: 'মূল অনুষ্ঠান', note: 'Grand Hall' },
      { time: '8:30 PM', title: 'Dinner & Reception', titleBn: 'নৈশভোজ', note: 'Banquet Hall' },
    ],
    loveStory: [
      {
        date: '2024',
        title: 'A Beautiful Beginning',
        titleBn: 'সুন্দর সূচনা',
        description: 'Two families united in gratitude, blessings, and joy.',
      },
    ],
    faqs: [
      {
        q: 'What is the dress code?',
        qBn: 'ড্রেস কোড কী?',
        a: 'Formal traditional attire.',
        aBn: 'ঐতিহ্যবাহী উৎসবের পোশাক।',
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
