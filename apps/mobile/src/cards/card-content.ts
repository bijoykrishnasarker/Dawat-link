import type { TextKey } from './design-types';
import { WORDING, type EventSlot, type Tradition } from './wording';

export interface CardEvent {
  slot: EventSlot;
  isShown: boolean;
  /** Empty means the tradition's own name. */
  name: string;
  /** YYYY-MM-DD */
  date: string;
  /** HH:MM, 24 hour */
  time: string;
}

export interface CardDetails {
  bride: string;
  groom: string;
  venueName: string;
  venueArea: string;
  replyBy: string;
  /** The `main` event is the date on the front of the card. */
  events: CardEvent[];
}

export interface CardLink {
  url: string;
  label: string;
}

export interface CardContent {
  text: Record<TextKey, string[]>;
  events: { name: string; when: string }[];
  link: CardLink | null;
}

const event = (slot: EventSlot, date: string, time: string): CardEvent => ({ slot, isShown: true, name: '', date, time });

export const SAMPLE_DETAILS: CardDetails = {
  bride: 'নুসরাত',
  groom: 'ফাহিম',
  venueName: 'রোজ গার্ডেন কনভেনশন হল',
  venueArea: 'ধানমন্ডি, ঢাকা',
  replyBy: '2027-01-05',
  events: [event('holud', '2027-01-14', '17:00'), event('main', '2027-01-15', '19:30'), event('after', '2027-01-16', '20:00')],
};

export const EMPTY_DETAILS: CardDetails = {
  bride: '', groom: '', venueName: '', venueArea: '', replyBy: '',
  events: [event('holud', '', ''), event('main', '', ''), event('after', '', '')],
};

const BANGLA_MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const BANGLA_MONTHS_OF = ['জানুয়ারির', 'ফেব্রুয়ারির', 'মার্চের', 'এপ্রিলের', 'মের', 'জুনের', 'জুলাইয়ের', 'আগস্টের', 'সেপ্টেম্বরের', 'অক্টোবরের', 'নভেম্বরের', 'ডিসেম্বরের'];
const ENGLISH_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const BANGLA_DAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
/** The hour from which each part of the day starts. */
const DAY_PARTS: [number, string][] = [[20, 'রাত'], [18, 'সন্ধ্যা'], [15, 'বিকেল'], [12, 'দুপুর'], [4, 'সকাল'], [0, 'রাত']];

const toBanglaDigits = (value: number | string) => String(value).replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[Number(digit)]!);

export function parseDate(value: string): { year: number; month: number; day: number; weekday: number } | null {
  const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(value.trim());
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]) - 1, Number(match[3])];
  const date = new Date(Date.UTC(year, month, day));
  if (date.getUTCMonth() !== month || date.getUTCDate() !== day) return null;
  return { year, month, day, weekday: date.getUTCDay() };
}

export function banglaTime(value: string): string | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const [hour, minute] = [Number(match[1]), Number(match[2])];
  if (hour > 23 || minute > 59) return null;
  const part = DAY_PARTS.find(([from]) => hour >= from)![1];
  const clock = hour % 12 || 12;
  const shown = minute === 0 ? `${toBanglaDigits(clock)}টা` : `${toBanglaDigits(clock)}:${toBanglaDigits(match[2]!)}`;
  return `${part} ${shown}`;
}

function frontDate(value: string): string {
  const date = parseDate(value);
  if (!date) return '';
  return `${BANGLA_DAYS[date.weekday]}, ${toBanglaDigits(date.day)} ${BANGLA_MONTHS[date.month]} ${toBanglaDigits(date.year)}`;
}

function eventWhen(item: CardEvent): string {
  const date = parseDate(item.date);
  const day = date ? `${toBanglaDigits(date.day)} ${BANGLA_MONTHS[date.month]}` : '';
  return [day, banglaTime(item.time) ?? ''].filter(Boolean).join(', ');
}

function replyLines(value: string) {
  const date = parseDate(value);
  if (!date) return { replyEnglish: [], replyBy: ['উত্তর জানান'] };
  return {
    replyEnglish: [`Kindly reply by ${date.day} ${ENGLISH_MONTHS[date.month]} ${date.year}`],
    replyBy: ['উত্তর জানান', `${toBanglaDigits(date.day)} ${BANGLA_MONTHS_OF[date.month]} মধ্যে`],
  };
}

const filled = (...lines: string[]) => lines.map((line) => line.trim()).filter(Boolean);

export function cardContent(details: CardDetails, tradition: Tradition, link: CardLink | null): CardContent {
  const words = WORDING[tradition];
  const main = details.events.find((item) => item.slot === 'main')!;
  return {
    link,
    events: details.events.filter((item) => item.isShown).map((item) => ({ name: item.name.trim() || words.events[item.slot], when: eventWhen(item) })),
    text: {
      invocation: [words.invocation],
      greeting: [words.greeting],
      bride: filled(details.bride),
      joiner: ['ও'],
      groom: filled(details.groom),
      dateTime: filled(frontDate(main.date), banglaTime(main.time) ?? ''),
      venue: filled(details.venueName, details.venueArea),
      venueOneLine: filled(filled(details.venueName, details.venueArea).join(', ')),
      replyHeading: ['আপনি আসছেন তো?'],
      scanHelp: ['স্ক্যান করে ফোন নম্বর দিন,', 'পরিবারের সবার উত্তর একসাথে জানান'],
      ...replyLines(details.replyBy),
      link: link ? [link.label] : [],
    },
  };
}

/** What the preview draws: the host's details, with sample values where a field is still empty. */
export function withSamples(details: CardDetails): CardDetails {
  const pick = (value: string, sample: string) => (value.trim() ? value : sample);
  return {
    bride: pick(details.bride, SAMPLE_DETAILS.bride),
    groom: pick(details.groom, SAMPLE_DETAILS.groom),
    venueName: pick(details.venueName, SAMPLE_DETAILS.venueName),
    venueArea: details.venueName.trim() ? details.venueArea : SAMPLE_DETAILS.venueArea,
    replyBy: parseDate(details.replyBy) ? details.replyBy : SAMPLE_DETAILS.replyBy,
    events: details.events.map((item, index) => ({
      ...item,
      date: parseDate(item.date) ? item.date : SAMPLE_DETAILS.events[index]!.date,
      time: banglaTime(item.time) ? item.time : SAMPLE_DETAILS.events[index]!.time,
    })),
  };
}

/** One link per wedding, or none until it is published. */
export function weddingLink(siteOrigin: string, slug: string): CardLink | null {
  if (!slug) return null;
  const url = `${siteOrigin}/e/${slug}`;
  return { url, label: url.replace(/^https?:\/\//, '') };
}

/** Why the host cannot download yet, or null when they can. */
export function downloadBlock(details: CardDetails, link: CardLink | null): 'link' | 'details' | null {
  if (!link) return 'link';
  const hasText = [details.bride, details.groom, details.venueName].every((value) => value.trim());
  const hasDates = details.events.filter((item) => item.isShown || item.slot === 'main').every((item) => parseDate(item.date) && banglaTime(item.time));
  return hasText && hasDates && parseDate(details.replyBy) ? null : 'details';
}
