'use client';

import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  MapPin,
  Share2,
} from 'lucide-react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale?: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

const FIREFLIES = [
  { left: '14%', top: '16%', delay: '0s', size: 4 },
  { left: '30%', top: '26%', delay: '0.9s', size: 3 },
  { left: '54%', top: '12%', delay: '1.5s', size: 4 },
  { left: '72%', top: '34%', delay: '0.4s', size: 3 },
  { left: '84%', top: '52%', delay: '1.2s', size: 4 },
  { left: '22%', top: '64%', delay: '1.8s', size: 3 },
  { left: '62%', top: '72%', delay: '0.6s', size: 4 },
];

export function MayurpankhiPremiumExperience({
  event,
  locale = 'en',
  onOpenedChange,
}: Props) {
  const isBn = locale === 'bn';
  const groom = event.groomName?.trim() || (isBn ? 'রাফসান' : 'Rafsaan');
  const bride = event.brideName?.trim() || (isBn ? 'জেফার' : 'Xefer');
  const groomParents =
    event.groomParents?.trim() ||
    (isBn ? 'জনাব ইউসুফ রহমান ও মিসেস আমিনা রহমান' : 'Mr. Yusuf Rahman & Mrs. Amina Rahman');
  const brideParents =
    event.brideParents?.trim() ||
    (isBn ? 'জনাব ইব্রাহিম নূর ও মিসেস আঞ্জুম নূর' : 'Mr. Ibrahim Noor & Mrs. Anjum Noor');
  const dateDisplay = event.dateDisplay?.trim() || (isBn ? '১৬ · ১২ · ২০২৬' : '16 · 12 · 2026');
  const timeDisplay = event.timeDisplay?.trim() || (isBn ? 'সন্ধ্যা ৭:০০ – রাত ১১:০০' : '7:00 PM – 11:00 PM');
  const venueName = event.venueName?.trim() || (isBn ? 'সেনাকুঞ্জ' : 'Senakunja');
  const venueAddress = event.venueAddress?.trim() || (isBn ? 'ঢাকা সেনানিবাস, ঢাকা' : 'Dhaka Cantonment, Dhaka');
  const rawMaps = (event.mapsQuery || '').trim();
  const mapsUrl =
    rawMaps.startsWith('http://') || rawMaps.startsWith('https://')
      ? rawMaps
      : `https://maps.google.com/?q=${encodeURIComponent(rawMaps || `${venueName} ${venueAddress}`)}`;

  const [activeDay, setActiveDay] = useState<'holud' | 'wedding' | 'reception'>('wedding');
  const [photoIdx, setPhotoIdx] = useState(0);
  const [rsvpStatus, setRsvpStatus] = useState<'joining' | 'maybe' | 'no'>('joining');
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [selectedDays, setSelectedDays] = useState<string[]>(['Gaye Holud', 'Wedding']);
  const [rsvpNote, setRsvpNote] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    onOpenedChange?.(true);
  }, [onOpenedChange]);

  const moments = [
    event.couplePhotoUrl || '/themes/mayurpankhi-premium/mayurpankhi-cover.jpg',
    event.groomPhotoUrl || '/themes/mayurpankhi-premium/mayurpankhi-boat.jpg',
    event.bridePhotoUrl || '/themes/shahi-mahal-palace/hero-marble-mandap.jpg',
  ];

  const celebrations = {
    holud: {
      badge: isBn ? 'উৎসবের সন্ধ্যা' : 'FESTIVE EVENING',
      title: isBn ? 'গায়ে হলুদ' : 'Gaye Holud',
      date: isBn ? 'সোমবার, ১৪ ডিসেম্বর' : 'Monday, 14 December',
      time: isBn ? 'সন্ধ্যা ৭:০০ – রাত ১১:০০' : '7:00 PM – 11:00 PM',
      venue: venueName,
      address: venueAddress,
    },
    wedding: {
      badge: isBn ? 'মূল অনুষ্ঠান' : 'MAIN EVENT',
      title: isBn ? 'শুভ বিবাহ ও আকদ' : 'Wedding',
      date: dateDisplay,
      time: timeDisplay,
      venue: venueName,
      address: venueAddress,
    },
    reception: {
      badge: isBn ? 'বৌভাত ও রিসেপশন' : 'GRAND RECEPTION',
      title: isBn ? 'রিসেপশন' : 'Reception',
      date: isBn ? 'শুক্রবার, ১৮ ডিসেম্বর' : 'Friday, 18 December',
      time: isBn ? 'সন্ধ্যা ৭:৩০ থেকে' : '7:30 PM onwards',
      venue: venueName,
      address: venueAddress,
    },
  }[activeDay];

  function toggleDay(day: string) {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  }

  function handleRsvpSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!guestName.trim()) return;
    setRsvpSent(true);
  }

  function handleCopyLink() {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  const waShareHref =
    typeof window !== 'undefined'
      ? `https://wa.me/?text=${encodeURIComponent(
          `You are warmly invited to the wedding of ${groom} & ${bride} (${dateDisplay} · ${venueName}): ${window.location.href}`
        )}`
      : '#';

  return (
    <div
      className="relative w-full overflow-x-hidden"
      style={{
        backgroundColor: '#FAF5EC',
        color: '#23302B',
        fontFamily: isBn
          ? '"Noto Serif Bengali", "Playfair Display", Georgia, serif'
          : '"Playfair Display", Georgia, serif',
      }}
    >
      <style>{`
        @keyframes mpFloat {
          0%, 100% { transform: translateY(0px) scale(0.85); opacity: 0.35; }
          50% { transform: translateY(-12px) scale(1.25); opacity: 0.95; }
        }
        @keyframes mpBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
      `}</style>

      {/* SECTION 1: Moonlit Mayurpankhi River Boat Hero */}
      <section className="relative flex min-h-[590px] w-full flex-col items-center justify-between overflow-hidden bg-[#081628] px-5 pb-7 pt-10 text-center">
        <img
          src="/themes/mayurpankhi-premium/mayurpankhi-boat.jpg"
          alt="Mayurpankhi Moonlit Royal Peacock Boat"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,18,34,0.45) 0%, rgba(6,18,34,0.2) 48%, rgba(6,18,34,0.72) 100%)',
          }}
        />
        {/* Golden filigree border frame */}
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#DFB76C]/55" />

        {/* Shimmering fireflies */}
        <div className="pointer-events-none absolute inset-0">
          {FIREFLIES.map((f, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-[#FFE29A]"
              style={{
                left: f.left,
                top: f.top,
                width: f.size,
                height: f.size,
                boxShadow: '0 0 8px #FFE29A',
                animation: `mpFloat 3.4s ease-in-out ${f.delay} infinite`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 mt-14">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#EBD094]">
            {isBn ? 'শুভ বিবাহ আমন্ত্রণ' : 'THE WEDDING OF'}
          </p>
          <h1
            className="mt-2 text-[34px] font-bold italic leading-tight text-[#FFF8E8]"
            style={{ textShadow: '0 3px 18px rgba(0,0,0,0.85)' }}
          >
            {groom} <span className="text-[#E8C273]">&amp;</span> {bride}
          </h1>
          <div className="mx-auto mt-3 flex items-center justify-center gap-3 text-[12px] font-semibold tracking-[0.24em] text-[#F5DC9F]">
            <span className="h-px w-8 bg-[#DFB76C]/70" />
            <span>{dateDisplay}</span>
            <span className="h-px w-8 bg-[#DFB76C]/70" />
          </div>
          <p className="mt-2.5 text-[13px] font-semibold text-[#FFF4DC]">
            {venueName}
          </p>
          <p className="text-[11px] text-[#DCE6E2]">{venueAddress}</p>
        </div>

        <div
          className="relative z-10 flex flex-col items-center text-[#F5DC9F]"
          style={{ animation: 'mpBounce 2s ease-in-out infinite' }}
        >
          <span className="text-[9.5px] font-bold uppercase tracking-[0.3em]">
            {isBn ? 'নিচে দেখুন' : 'SCROLL'}
          </span>
          <ChevronDown className="mt-0.5 h-4 w-4" />
        </div>
      </section>

      {/* SECTION 2: Bismillah & Formal Family Invitation */}
      <section className="relative border-b border-[#DFC99E]/55 bg-[#FAF5EC] px-6 py-10 text-center">
        <div className="mx-auto max-w-[300px] rounded-2xl border border-[#D4B47B]/65 bg-[#FFFDF8] px-5 py-7 shadow-sm">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#115E49]/10 text-[#115E49]">
            ✦
          </div>
          <p className="text-[16px] font-semibold text-[#115E49]">
            {event.religiousHeader?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'}
          </p>
          <p className="mt-3 text-[11.5px] leading-relaxed text-[#5C6660]">
            {isBn
              ? 'আমাদের পরিবারের দোয়া ও ভালোবাসাসহ আপনাকে সাদর আমন্ত্রণ জানাচ্ছি শুভ বিবাহে'
              : 'With the blessings of our families, we joyfully invite you to celebrate the wedding of'}
          </p>

          <div className="mt-5">
            <h2 className="text-[26px] font-bold italic text-[#115E49]">{groom}</h2>
            <p className="mt-1 text-[11px] text-[#6A736D]">
              {isBn ? `পুত্র: ${groomParents}` : `Son of ${groomParents}`}
            </p>
          </div>

          <div className="my-3.5 flex items-center justify-center gap-2 text-[#C89B4F]">
            <span className="h-px w-10 bg-[#D9BC84]" />
            <span className="text-[16px] italic font-bold">&amp;</span>
            <span className="h-px w-10 bg-[#D9BC84]" />
          </div>

          <div>
            <h2 className="text-[26px] font-bold italic text-[#115E49]">{bride}</h2>
            <p className="mt-1 text-[11px] text-[#6A736D]">
              {isBn ? `কন্যা: ${brideParents}` : `Daughter of ${brideParents}`}
            </p>
          </div>

          <p className="mt-5 text-[11px] italic leading-relaxed text-[#5E6862]">
            {isBn
              ? 'আমাদের নতুন জীবনের সূচনায় আপনার উপস্থিতি ও দোয়া একান্ত কাম্য।'
              : 'We would be honoured to have you celebrate with us as we begin our life together.'}
          </p>

          <div className="mt-6 space-y-4 border-t border-[#E6D6B7] pt-5">
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#9A7535]">
                {isBn ? 'বরপক্ষ' : "THE GROOM'S FAMILY"}
              </p>
              <p className="mt-1 text-[12px] font-semibold text-[#23302B]">{groomParents}</p>
            </div>
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#9A7535]">
                {isBn ? 'কনেপক্ষ' : "THE BRIDE'S FAMILY"}
              </p>
              <p className="mt-1 text-[12px] font-semibold text-[#23302B]">{brideParents}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: The Couple */}
      <section className="border-b border-[#DFC99E]/55 bg-[#F6EFE2] px-6 py-10 text-center">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.25em] text-[#9A7535]">
          {isBn ? 'আমাদের পরিচিতি' : 'GETTING TO KNOW US'}
        </p>
        <h2 className="mt-1 text-[26px] font-bold italic text-[#115E49]">
          {isBn ? 'বর ও কনে' : 'The couple'}
        </h2>

        <div className="mx-auto mt-6 max-w-[290px] space-y-6">
          {/* Groom Card */}
          <div className="overflow-hidden rounded-2xl border border-[#D4B47B]/65 bg-[#FFFDF8] p-4 shadow-sm">
            {event.groomPhotoUrl ? (
              <img
                src={event.groomPhotoUrl}
                alt={groom}
                className="mx-auto h-44 w-full rounded-xl object-cover"
              />
            ) : (
              <div className="mx-auto flex h-36 w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#0F4C3A] to-[#1A7358] text-[42px] font-bold italic text-[#F5DC9F]">
                {groom[0]?.toUpperCase() || 'R'}
              </div>
            )}
            <h3 className="mt-3 text-[22px] font-bold italic text-[#115E49]">{groom}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#5E6862]">
              {isBn
                ? 'শান্ত, আন্তরিক এবং ভালোবাসায় ভরা নতুন পথচলার সঙ্গী।'
                : 'Warm-hearted, thoughtful, and ready to begin a lifetime of shared dreams.'}
            </p>
          </div>

          {/* Bride Card */}
          <div className="overflow-hidden rounded-2xl border border-[#D4B47B]/65 bg-[#FFFDF8] p-4 shadow-sm">
            {event.bridePhotoUrl ? (
              <img
                src={event.bridePhotoUrl}
                alt={bride}
                className="mx-auto h-44 w-full rounded-xl object-cover"
              />
            ) : (
              <div className="mx-auto flex h-36 w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#8A1B27] to-[#B83B48] text-[42px] font-bold italic text-[#FFF4DC]">
                {bride[0]?.toUpperCase() || 'X'}
              </div>
            )}
            <h3 className="mt-3 text-[22px] font-bold italic text-[#115E49]">{bride}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#5E6862]">
              {isBn
                ? 'স্নিগ্ধ, হাসিখুশি এবং জীবনের প্রতিটি মুহূর্তকে সুন্দর করে তোলার প্রেরণা।'
                : 'Graceful, radiant, and bringing joy and warmth to every chapter ahead.'}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: The Celebrations (3-Day Emerald Tabs) */}
      <section className="border-b border-[#DFC99E]/55 bg-[#FAF5EC] px-6 py-10 text-center">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.25em] text-[#9A7535]">
          {isBn ? 'তিন দিনের আনন্দ উৎসব' : 'THREE DAYS, ONE STORY OF LOVE'}
        </p>
        <h2 className="mt-1 text-[26px] font-bold italic text-[#115E49]">
          {isBn ? 'অনুষ্ঠানসূচি' : 'The celebrations'}
        </h2>

        {/* 3 Emerald Pill Tabs */}
        <div className="mx-auto mt-5 flex max-w-[300px] justify-center gap-1.5">
          {(['holud', 'wedding', 'reception'] as const).map((tab) => {
            const label =
              tab === 'holud'
                ? isBn
                  ? 'গায়ে হলুদ'
                  : 'Gaye Holud'
                : tab === 'wedding'
                ? isBn
                  ? 'বিয়ে'
                  : 'Wedding'
                : isBn
                ? 'রিসেপশন'
                : 'Reception';
            const active = activeDay === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveDay(tab)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition ${
                  active
                    ? 'bg-[#115E49] text-white shadow-sm'
                    : 'border border-[#115E49]/30 bg-white text-[#115E49]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Active Celebration Card */}
        <div className="mx-auto mt-5 max-w-[295px] rounded-2xl border border-[#115E49]/35 bg-[#FFFDF8] p-5 shadow-sm">
          <span className="inline-block rounded-full bg-[#115E49] px-3 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#F5DC9F]">
            {celebrations.badge}
          </span>
          <h3 className="mt-3 text-[24px] font-bold italic text-[#115E49]">
            {celebrations.title}
          </h3>
          <p className="mt-1.5 text-[12px] font-bold text-[#9A7535]">{celebrations.date}</p>
          <p className="mt-0.5 text-[12px] font-medium text-[#4A5550]">{celebrations.time}</p>
          <div className="my-3 h-px w-16 mx-auto bg-[#DFC99E]" />
          <p className="text-[13px] font-bold text-[#23302B]">{celebrations.venue}</p>
          <p className="text-[11px] text-[#66706A]">{celebrations.address}</p>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#115E49] px-4 py-2 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#0C4A39]"
          >
            <MapPin className="h-3.5 w-3.5" />
            {isBn ? 'লোকেশন দেখুন' : 'See directions'}
          </a>
        </div>
      </section>

      {/* SECTION 5: Where to Find Us */}
      <section className="border-b border-[#DFC99E]/55 bg-[#F6EFE2] px-6 py-9 text-center">
        <h2 className="text-[24px] font-bold italic text-[#115E49]">
          {isBn ? 'ভেন্যু ও ঠিকানা' : 'Where to find us'}
        </h2>
        <div className="mx-auto mt-4 max-w-[295px] rounded-2xl border border-[#D4B47B]/65 bg-[#FFFDF8] p-5 shadow-sm">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#115E49]/10 text-[#115E49]">
            <MapPin className="h-5 w-5" />
          </div>
          <p className="mt-2.5 text-[15px] font-bold text-[#23302B]">{venueName}</p>
          <p className="mt-1 text-[11.5px] text-[#5E6862]">{venueAddress}</p>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#115E49] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#0C4A39]"
          >
            <MapPin className="h-3.5 w-3.5" />
            {isBn ? 'Google Maps খুলুন' : 'Open in Google Maps'}
          </a>
        </div>
      </section>

      {/* SECTION 6: Moments Carousel */}
      <section className="border-b border-[#DFC99E]/55 bg-[#FAF5EC] px-6 py-9 text-center">
        <h2 className="text-[24px] font-bold italic text-[#115E49]">
          {isBn ? 'স্মৃতিময় মুহূর্ত' : 'Moments'}
        </h2>
        <div className="relative mx-auto mt-4 max-w-[290px] overflow-hidden rounded-2xl border-2 border-[#D4B47B]/75 bg-[#081628] shadow-md">
          <img
            src={moments[photoIdx]}
            alt="Wedding Moment"
            className="h-52 w-full object-cover"
          />
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => setPhotoIdx((i) => (i === 0 ? moments.length - 1 : i - 1))}
            className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => setPhotoIdx((i) => (i + 1) % moments.length)}
            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* SECTION 7: Interactive RSVP ("Will you join us?") */}
      <section className="border-b border-[#DFC99E]/55 bg-[#F6EFE2] px-6 py-10 text-center">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.25em] text-[#9A7535]">
          RSVP
        </p>
        <h2 className="mt-1 text-[24px] font-bold italic text-[#115E49]">
          {isBn ? 'আপনি কি আসছেন?' : 'Will you join us?'}
        </h2>

        <div className="mx-auto mt-5 max-w-[295px] rounded-2xl border border-[#D4B47B]/70 bg-[#FFFDF8] p-5 text-left shadow-sm">
          {rsvpSent ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#115E49] text-white">
                <Check className="h-5 w-5" />
              </div>
              <p className="mt-3 text-[15px] font-bold text-[#115E49]">
                {isBn ? 'ধন্যবাদ! আপনার উপস্থিতি নিশ্চিত হয়েছে।' : 'Thank you! Your RSVP is confirmed.'}
              </p>
              <p className="mt-1 text-[11.5px] text-[#5E6862]">
                {guestName} · {guestCount} {isBn ? 'জন' : 'guest(s)'}
              </p>
              <button
                type="button"
                onClick={() => setRsvpSent(false)}
                className="mt-3 text-[11px] font-bold text-[#115E49] underline"
              >
                {isBn ? 'পরিবর্তন করুন' : 'Edit response'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleRsvpSubmit} className="space-y-3">
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    ['joining', isBn ? 'আসবো' : 'Joining'],
                    ['maybe', isBn ? 'হয়তো' : 'Maybe'],
                    ['no', isBn ? 'পারবো না' : "Can't make it"],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setRsvpStatus(val)}
                    className={`rounded-lg py-1.5 text-[10.5px] font-bold transition ${
                      rsvpStatus === val
                        ? 'bg-[#115E49] text-white'
                        : 'border border-[#115E49]/25 bg-white text-[#115E49]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder={isBn ? 'আপনার নাম' : 'Your full name'}
                className="w-full rounded-lg border border-[#D4B47B] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#115E49]"
              />

              <input
                type="number"
                min="1"
                max="15"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder={isBn ? 'অতিথি সংখ্যা' : 'Number of guests'}
                className="w-full rounded-lg border border-[#D4B47B] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#115E49]"
              />

              <div className="flex flex-wrap gap-1.5">
                {['Gaye Holud', 'Wedding', 'Reception'].map((d) => {
                  const active = selectedDays.includes(d);
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => toggleDay(d)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                        active
                          ? 'bg-[#115E49] text-white'
                          : 'border border-[#115E49]/30 bg-white text-[#115E49]'
                      }`}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>

              <textarea
                rows={2}
                value={rsvpNote}
                onChange={(e) => setRsvpNote(e.target.value)}
                placeholder={isBn ? 'শুভকামনা বা বার্তা (ঐচ্ছিক)' : 'Leave a wish for the couple (optional)'}
                className="w-full rounded-lg border border-[#D4B47B] bg-white px-3 py-2 text-[11.5px] outline-none focus:border-[#115E49]"
              />

              <button
                type="submit"
                className="w-full rounded-full bg-[#115E49] py-2.5 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#0C4A39]"
              >
                {isBn ? 'উপস্থিতি পাঠান ✓' : 'Send RSVP'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* SECTION 8: Moonlit Mayurpankhi River Finale & DawatLink Share Footer */}
      <section className="relative overflow-hidden bg-[#081628] px-6 pb-10 pt-10 text-center text-[#FFF8E8]">
        <img
          src="/themes/mayurpankhi-premium/mayurpankhi-boat.jpg"
          alt="Mayurpankhi River Finale"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,22,40,0.86) 0%, rgba(8,22,40,0.52) 55%, rgba(8,22,40,0.92) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[285px]">
          <p className="text-[12px] italic leading-relaxed text-[#F5E7C8]">
            {isBn
              ? 'আপনার দোয়া, হাসি এবং উপস্থিতিই আমাদের জন্য সবচেয়ে বড় উপহার।'
              : 'Your prayers, your laughter and your presence are the best gifts we could ask for.'}
          </p>
          <h3 className="mt-4 text-[28px] font-bold italic text-[#FFF8E8]">
            {groom} <span className="text-[#E8C273]">&amp;</span> {bride}
          </h3>

          <p className="mt-5 text-[9.5px] font-bold uppercase tracking-[0.24em] text-[#E8C273]">
            {isBn ? 'আমন্ত্রণটি শেয়ার করুন' : 'SHARE THIS INVITATION'}
          </p>

          <div className="mt-3 flex items-center justify-center gap-2">
            <a
              href={waShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#115E49] px-3.5 py-2 text-[11px] font-bold text-white shadow"
            >
              <Share2 className="h-3.5 w-3.5" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8C273]/80 bg-[#081628]/70 px-3.5 py-2 text-[11px] font-bold text-[#F5DC9F]"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied ? (isBn ? 'কপি হয়েছে ✓' : 'Copied ✓') : isBn ? 'লিঙ্ক কপি' : 'Copy link'}
            </button>
          </div>

          <div className="mt-8 inline-flex flex-col items-center rounded-xl border border-[#DFB76C]/50 bg-[#081628]/80 px-5 py-2.5">
            <span className="text-[11px] font-bold tracking-[0.32em] text-[#F5DC9F]">
              DAWATLINK
            </span>
            <span className="mt-0.5 text-[9px] text-[#DCE6E2]/80">
              Digital Wedding Invitation
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
