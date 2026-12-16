export type Locale = 'en' | 'bn';

export const I18N_DICTIONARY = {
  'invite.tapToOpen': { en: 'Tap to Open Invitation', bn: 'দাওয়াতনামা খুলুন' },
  'invite.scheduleTitle': { en: 'Schedule of Ceremonies', bn: 'অনুষ্ঠানের সময়সূচি' },
  'invite.addToCalendar': { en: 'Add to Calendar', bn: 'ক্যালেন্ডারে যুক্ত করুন' },
  'invite.openMaps': { en: 'Open in Google Maps', bn: 'গুগল ম্যাপে দেখুন' },
  'invite.dressCode': { en: 'Dress Code', bn: 'পোশাকের রঙ / ধরন' },
  'rsvp.heading': { en: 'Confirm Your Presence (RSVP)', bn: 'উপস্থিতি নিশ্চিত করুন' },
  'rsvp.fullName': { en: 'Full Name', bn: 'আপনার পূর্ণ নাম' },
  'rsvp.mobile': { en: 'Mobile Number (+880)', bn: 'মোবাইল নম্বর (+৮৮০)' },
  'rsvp.attending': { en: 'Attending', bn: 'উপস্থিত থাকব' },
  'rsvp.declined': { en: 'Unable to Attend', bn: 'উপস্থিত থাকতে পারছি না' },
  'rsvp.adults': { en: 'Adults', bn: 'প্রাপ্তবয়স্ক' },
  'rsvp.kids': { en: 'Children', bn: 'শিশু' },
  'rsvp.wishPlaceholder': {
    en: 'Leave a blessing or wish (optional)',
    bn: 'দোয়া বা শুভেচ্ছা বার্তা লিখুন (ঐচ্ছিক)',
  },
  'rsvp.submit': { en: 'Confirm RSVP', bn: 'উপস্থিতি জানান' },
  'rsvp.update': { en: 'Update RSVP', bn: 'তথ্য পরিবর্তন করুন' },
  'rsvp.copyEditLink': { en: 'Copy Personal Edit Link', bn: 'এডিট লিংক কপি করুন' },
  'wishes.heading': { en: 'Blessings & Wishes', bn: 'দোয়া ও শুভেচ্ছা বার্তা' },
  'invite.createdWith': {
    en: 'Created with DawatLink • Make Yours Free',
    bn: 'DawatLink দিয়ে তৈরি • বিনামূল্যে আপনারটি তৈরি করুন',
  },
} as const;

export type I18nKey = keyof typeof I18N_DICTIONARY;

export function t(key: I18nKey, locale: Locale = 'bn'): string {
  return I18N_DICTIONARY[key][locale];
}
