import { m, type AppLocale } from '../../lib/i18n';
import type { HomeEventItem } from './useHomeEvents';

const count = (value: number, locale: AppLocale) => (locale === 'bn' ? value.toLocaleString('bn-BD') : String(value));

export function homeText(locale: AppLocale) {
  const isBn = locale === 'bn';
  return {
    title: (event: HomeEventItem) => (isBn ? event.titleBn : event.titleEn),
    count: (value: number) => count(value, locale),
    ceremonies: (total: number) => (isBn ? `${count(total, locale)} অনুষ্ঠান` : `${total} ${total === 1 ? 'ceremony' : 'ceremonies'}`),
    guestsComing: isBn ? 'অতিথি আসছেন' : 'guests coming',
    coming: isBn ? 'আসছেন' : 'coming',
    waiting: (total: number) => (isBn ? `${count(total, locale)} জনের উত্তর বাকি` : `${total} waiting to reply`),
    replies: (total: number) => `${count(total, locale)} ${m('home.rsvps', locale)}`,
    published: m('home.published', locale),
    seeAll: isBn ? 'সব দেখুন' : 'See all',
  };
}
