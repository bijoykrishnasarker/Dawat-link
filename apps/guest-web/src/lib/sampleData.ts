import { BANGLADESH_THEME_PRESETS, type PublicInviteResponse } from '@dawatlink/contracts';

export const SAMPLE_WEDDING_INVITE: PublicInviteResponse = {
  id: '8f14e45f-ea9a-4b12-9a11-0192837465ab',
  slug: 'rafi-weds-nusrat',
  status: 'published',
  tier: 'signature',
  showWatermark: false,
  allowPersonalizedGreeting: true,
  hideCardTextOverlay: false,
  category: 'wedding',
  title: {
    en: 'Wedding Ceremony of Rafiul & Nusrat',
    bn: 'রাফিউল ও নুসরাতের শুভ বিবাহ',
  },
  hostNames: {
    en: 'Rafiul Islam & Nusrat Jahan',
    bn: 'রাফিউল ইসলাম ও নুসরাত জাহান',
  },
  message: {
    en: 'With the blessings of Almighty Allah, we cordially invite you and your family to grace our wedding celebrations with your presence and prayers.',
    bn: 'পরম করুণাময় আল্লাহর অশেষ রহমতে আমাদের বিবাহ অনুষ্ঠানে আপনার ও আপনার পরিবারের সাদর আমন্ত্রণ রইল।',
  },
  artwork: {
    backgroundUrl: null,
    ogImageUrl: null,
    themeTokens: BANGLADESH_THEME_PRESETS.royal_emerald!,
  },
  musicTrackUrl: null,
  subEvents: [
    {
      id: '11111111-1111-4111-8111-111111111101',
      type: 'holud',
      title: { en: 'Gaye Holud & Mehendi', bn: 'গায়ে হলুদ ও মেহেদী সন্ধ্যা' },
      startsAt: '2026-12-26T13:00:00Z',
      endsAt: '2026-12-26T17:00:00Z',
      venueName: {
        en: 'Dhanmondi Party Center, Dhaka',
        bn: 'ধানমন্ডি পার্টি সেন্টার, ঢাকা',
      },
      landmarkNote: {
        en: 'Opposite LabAid Specialized Hospital',
        bn: 'ল্যাবএইড হাসপাতালের বিপরীতে',
      },
      googleMapsUrl: 'https://maps.google.com/?q=23.7419,90.3827',
      dressCode: {
        en: 'Yellow / Mustard Traditional',
        bn: 'হলুদ / বাসন্তী ঐতিহ্যবাহী পোশাক',
      },
      isCancelled: false,
    },
    {
      id: '11111111-1111-4111-8111-111111111102',
      type: 'walima',
      title: { en: 'Akd & Walima Reception', bn: 'আকদ ও বৌভাত' },
      startsAt: '2026-12-28T07:30:00Z',
      endsAt: '2026-12-28T11:30:00Z',
      venueName: {
        en: 'Sena Malancha, Dhaka Cantonment',
        bn: 'সেনা মালঞ্চ, ঢাকা ক্যান্টনমেন্ট',
      },
      landmarkNote: {
        en: 'Enter via Jahangir Gate',
        bn: 'জাহাঙ্গীর গেট দিয়ে প্রবেশ করুন',
      },
      googleMapsUrl: 'https://maps.google.com/?q=23.7845,90.3912',
      dressCode: { en: 'Festive Formal', bn: 'উৎসবমুখর পোশাক' },
      isCancelled: false,
    },
    {
      id: '11111111-1111-4111-8111-111111111103',
      type: 'mehendi',
      title: { en: 'Pre-Wedding Mehendi', bn: 'প্রি-ওয়েডিং মেহেদী' },
      startsAt: '2026-12-25T13:00:00Z',
      endsAt: '2026-12-25T16:00:00Z',
      venueName: {
        en: 'This ceremony has been merged with Gaye Holud on 26 Dec.',
        bn: 'এই অনুষ্ঠানটি ২৬ ডিসেম্বরের গায়ে হলুদের সাথে একীভূত করা হয়েছে।',
      },
      landmarkNote: { en: '', bn: '' },
      googleMapsUrl: null,
      dressCode: { en: '', bn: '' },
      isCancelled: true,
    },
  ],
  rsvpOpen: true,
  showPublicWishes: true,
  publicContactPhone: '+8801711000000',
  publicWishes: [
    {
      id: 'wish-01',
      guestName: 'Tanvir Ahmed & Family',
      wishMessage: 'Mubarak! Wishing you both a lifetime of happiness and barakah.',
    },
    {
      id: 'wish-02',
      guestName: 'ফারহানা রহমান',
      wishMessage: 'অনেক অনেক শুভকামনা ও দোয়া রইল! তোমাদের নতুন জীবন সুখময় হোক।',
    },
  ],
  version: 1,
  updatedAt: '2026-12-12T12:00:00Z',
};
