export type AppLocale = 'en' | 'bn';

export const MOBILE_STRINGS = {
  // Bottom Tabs
  'tab.home': { en: 'Home', bn: 'হোম' },
  'tab.templates': { en: 'Templates', bn: 'টেমপ্লেট' },
  'tab.credits': { en: 'Credits', bn: 'ক্রেডিট' },
  'tab.profile': { en: 'Profile', bn: 'প্রোফাইল' },

  // Home Screen
  'home.greeting': { en: 'Assalamu Alaikum,', bn: 'আসসালামু আলাইকুম,' },
  'home.plates': { en: 'Attending Plates', bn: 'অতিথি প্লেট' },
  'home.activeEvents': { en: 'Active Events', bn: 'চলমান ইভেন্ট' },
  'home.createCta': { en: '+ Create New Invitation', bn: '+ নতুন দাওয়াতনামা তৈরি করুন' },
  'home.yourEvents': { en: 'Your Events', bn: 'আপনার ইভেন্টসমূহ' },
  'home.viewAll': { en: 'View All', bn: 'সব দেখুন' },
  'home.published': { en: '• Published', bn: '• প্রকাশিত' },
  'home.draft': { en: 'Draft', bn: 'খসড়া' },
  'home.dashboard': { en: 'Dashboard', bn: 'ড্যাশবোর্ড' },
  'home.share': { en: 'Share', bn: 'শেয়ার' },
  'home.continueEditing': { en: 'Continue Editing →', bn: 'এডিট চালিয়ে যান →' },
  'home.attending': { en: 'Attending', bn: 'আসবেন' },
  'home.rsvps': { en: 'RSVPs', bn: 'উপস্থিতি' },
  'home.dark': { en: '🌙 Dark', bn: '🌙 ডার্ক' },
  'home.light': { en: '☀ Light', bn: '☀ লাইট' },

  // Templates Screen
  'tpl.heading': { en: 'Invitation Templates', bn: 'দাওয়াতনামা টেমপ্লেট' },
  'tpl.uploadOwn': { en: '↑ Upload Own', bn: '↑ নিজের কার্ড' },
  'tpl.aiTitle': { en: 'Create Your Own Unique Card', bn: 'নিজের পছন্দমতো কার্ড তৈরি করুন' },
  'tpl.aiSub': {
    en: 'Prompt or upload Pinterest photo · 1 free preview',
    bn: 'প্রম্পট বা রেফারেন্স ছবি দিন · ১টি ফ্রি প্রিভিউ',
  },
  'tpl.tryAi': { en: 'Try AI →', bn: 'AI দেখুন →' },

  // Credits Screen
  'credits.heading': { en: 'Event Passes & AI Credits', bn: 'ইভেন্ট পাস ও AI ক্রেডিট' },
  'credits.sub': {
    en: 'One-time Event Passes · No monthly subscriptions ever.',
    bn: 'এককালীন ইভেন্ট পাস · কোনো মাসিক সাবস্ক্রিপশন নেই।',
  },
  'credits.purchaseStore': { en: 'Purchase via Play / App Store', bn: 'প্লে / অ্যাপ স্টোর থেকে কিনুন' },
  'credits.upgradeSig': {
    en: 'Upgrade to Signature (+12 Credits)',
    bn: 'সিগনেচারে আপগ্রেড (+১২ ক্রেডিট)',
  },
  'credits.addPack': { en: 'Add Pack', bn: 'প্যাক কিনুন' },

  // Profile Screen
  'profile.heading': { en: 'Host Profile & Passes', bn: 'হোস্ট প্রোফাইল ও পাস' },
  'profile.creditsLabel': { en: 'AI Design Credits', bn: 'AI ডিজাইন ক্রেডিট' },
  'profile.passesTitle': { en: 'Event Passes & AI Credit Packs', bn: 'ইভেন্ট পাস ও AI ক্রেডিট প্যাক' },
  'profile.openCredits': { en: 'Open Credits & IAP Passes', bn: 'ক্রেডিট ও পাস দেখুন' },
  'profile.signOut': { en: 'Sign Out (View Welcome Screen)', bn: 'সাইন আউট করুন' },
  'profile.deleteAcc': { en: 'Delete Account', bn: 'অ্যাকাউন্ট ডিলিট করুন' },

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
