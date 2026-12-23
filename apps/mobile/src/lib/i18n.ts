export type AppLocale = 'en' | 'bn';

export const MOBILE_STRINGS = {
  // Bottom Tabs
  'tab.home': { en: 'Home', bn: 'হোম' },
  'tab.templates': { en: 'Cards', bn: 'কার্ড' },
  'tab.credits': { en: 'Plans', bn: 'প্ল্যান' },
  'tab.profile': { en: 'Profile', bn: 'প্রোফাইল' },

  // Home Screen
  'home.greeting': { en: 'Assalamu alaikum,', bn: 'আসসালামু আলাইকুম,' },
  'home.plates': { en: 'Attending Plates', bn: 'অতিথি প্লেট' },
  'home.activeEvents': { en: 'Active Events', bn: 'চলমান ইভেন্ট' },
  'home.createCta': { en: 'Create invitation', bn: 'দাওয়াতনামা তৈরি করুন' },
  'home.yourEvents': { en: 'Your events', bn: 'আপনার ইভেন্টসমূহ' },
  'home.published': { en: 'Published', bn: 'প্রকাশিত' },
  'home.dashboard': { en: 'Guests', bn: 'অতিথি' },
  'home.share': { en: 'Share card', bn: 'কার্ড শেয়ার' },
  'home.attending': { en: 'Attending', bn: 'আসবেন' },
  'home.rsvps': { en: 'RSVPs', bn: 'উপস্থিতি' },

  // Templates Screen
  'tpl.heading': { en: 'Invitation Templates', bn: 'দাওয়াতনামা টেমপ্লেট' },
  'tpl.uploadOwn': { en: '↑ Upload Own', bn: '↑ নিজের কার্ড' },
  'tpl.aiTitle': { en: 'Create Your Own Unique Card', bn: 'নিজের পছন্দমতো কার্ড তৈরি করুন' },
  'tpl.aiSub': {
    en: 'Prompt or upload Pinterest photo · 1 free preview',
    bn: 'প্রম্পট বা রেফারেন্স ছবি দিন · ১টি ফ্রি প্রিভিউ',
  },
  'tpl.tryAi': { en: 'Try AI →', bn: 'AI দেখুন →' },

  // Profile Screen
  'profile.heading': { en: 'Profile', bn: 'প্রোফাইল' },
  'profile.signOut': { en: 'Sign out', bn: 'সাইন আউট করুন' },
  'profile.deleteAcc': { en: 'Delete account', bn: 'অ্যাকাউন্ট ডিলিট করুন' },

  // Dashboard
  'dash.sync': { en: '• Live Catering Sync', bn: '• লাইভ ক্যাটারিং সিঙ্ক' },
  'dash.rsvps': { en: 'RSVPs', bn: 'মোট রেসপন্স' },
  'dash.totalPlates': { en: 'Total Plates', bn: 'মোট প্লেট' },
  'dash.declined': { en: 'Declined', bn: 'আসবেন না' },
  'dash.breakdown': { en: 'Catering Breakdown by Ceremony', bn: 'অনুষ্ঠানভিত্তিক খাবারের হিসাব' },
  'dash.manualBtn': { en: '+ Manual', bn: '+ ম্যানুয়াল' },

  // Share Sheet
  'share.title': { en: 'Share Invitation', bn: 'দাওয়াতনামা শেয়ার করুন' },
  'share.liveTag': { en: '✓ YOUR INVITATION LINK IS LIVE', bn: '✓ আপনার দাওয়াতনামা লিংক তৈরি' },
  'share.openLive': { en: 'Open Live Invitation Card ↗', bn: 'লাইভ কার্ড দেখুন ↗' },
  'share.copy': { en: 'Copy', bn: 'কপি' },
} as const;

export type MobileStringKey = keyof typeof MOBILE_STRINGS;

export function m(key: MobileStringKey, locale: AppLocale): string {
  return MOBILE_STRINGS[key][locale];
}

export type Strings = Record<string, Record<AppLocale, string>>;

export function translate<Table extends Strings>(table: Table, locale: AppLocale) {
  return (key: keyof Table): string => table[key][locale];
}
