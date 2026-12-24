export type Tradition = 'muslim' | 'hindu' | 'christian' | 'buddhist' | 'universal';
export type EventSlot = 'holud' | 'main' | 'after';

export interface Wording {
  label: { en: string; bn: string };
  invocation: string;
  greeting: string;
  events: Record<EventSlot, string>;
}

const HOLUD = 'গায়ে হলুদ';

export const WORDING: Record<Tradition, Wording> = {
  muslim: { label: { en: 'Muslim', bn: 'মুসলিম' }, invocation: 'বিসমিল্লাহির রাহমানির রাহিম', greeting: 'শুভ নিকাহ', events: { holud: HOLUD, main: 'আকদ', after: 'ওয়ালিমা' } },
  hindu: { label: { en: 'Hindu', bn: 'হিন্দু' }, invocation: 'শ্রীশ্রী প্রজাপতয়ে নমঃ', greeting: 'শুভ বিবাহ', events: { holud: HOLUD, main: 'বিবাহ', after: 'বৌভাত' } },
  christian: { label: { en: 'Christian', bn: 'খ্রিস্টান' }, invocation: 'ঈশ্বরের আশীর্বাদে', greeting: 'পবিত্র বিবাহ', events: { holud: HOLUD, main: 'পবিত্র বিবাহ', after: 'রিসেপশন' } },
  buddhist: { label: { en: 'Buddhist', bn: 'বৌদ্ধ' }, invocation: 'নমো বুদ্ধায়', greeting: 'মঙ্গল পরিণয়', events: { holud: HOLUD, main: 'মঙ্গল পরিণয়', after: 'বৌভাত' } },
  universal: { label: { en: 'Universal', bn: 'সর্বজনীন' }, invocation: 'দুই পরিবারের পক্ষ থেকে', greeting: 'শুভ বিবাহ', events: { holud: HOLUD, main: 'বিয়ে', after: 'রিসেপশন' } },
};

export const TRADITIONS = Object.keys(WORDING) as Tradition[];
