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

function TerracottaArchTrim() {
  return (
    <div className="mx-auto my-3 flex items-center justify-center gap-1.5 text-[#A84A32]">
      <span className="h-px w-8 bg-[#C98A6B]" />
      <span className="text-[11px]">◈</span>
      <span className="h-px w-8 bg-[#C98A6B]" />
    </div>
  );
}

export function MehrabPremiumExperience({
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
    (isBn ? 'জনাব ইব্রাহিম নূর ও মিসেস খাদিজা নূর' : 'Mr. Ibrahim Noor & Mrs. Khadija Noor');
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
    event.couplePhotoUrl || '/themes/mehrab-premium/mehrab-pavilion.jpg',
    event.groomPhotoUrl || '/themes/mehrab-premium/mehrab-cover.jpg',
    event.bridePhotoUrl || '/themes/mehrab-premium/mehrab-hero.jpg',
  ];

  const celebrations = {
    holud: {
      badge: isBn ? 'গায়ে হলুদ' : 'FESTIVE EVENING',
      title: isBn ? 'গায়ে হলুদ' : 'Gaye Holud',
      date: isBn ? 'সোমবার, ১৪ ডিসেম্বর ২০২৬' : 'Monday, 14 December 2026',
      time: isBn ? 'বিকাল ৪:০০ – রাত ৯:০০' : '4:00 PM – 9:00 PM',
      venue: isBn ? 'রহমান বাড়ি রুফটপ' : 'Rahman Bari Rooftop',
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
      badge: isBn ? 'রিসেপশন' : 'GRAND RECEPTION',
      title: isBn ? 'রিসেপশন' : 'Reception',
      date: isBn ? 'শুক্রবার, ১৮ ডিসেম্বর ২০২৬' : 'Friday, 18 December 2026',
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
        backgroundColor: '#FAF3EB',
        color: '#3A1E18',
        fontFamily: isBn
          ? '"Noto Serif Bengali", "Playfair Display", Georgia, serif'
          : '"Playfair Display", Georgia, serif',
      }}
    >
      <style>{`
        @keyframes mhrBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
      `}</style>

      {/* SECTION 1: Sunset Terracotta Bengal Mughal Pavilion Hero */}
      <section className="relative flex min-h-[595px] w-full flex-col items-center justify-between overflow-hidden bg-[#E5B39B] px-5 pb-6 pt-10 text-center">
        <img
          src="/themes/mehrab-premium/mehrab-hero.jpg"
          alt="Mehrab Sunset Terracotta Mughal Pavilion"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#A84A32]/55" />

        <div className="relative z-10 mt-6 max-w-[270px]">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#7D3624]">
            {isBn ? 'শুভ বিবাহ আমন্ত্রণ' : 'THE WEDDING OF'}
          </p>
          <h1 className="mt-1.5 text-[34px] font-bold italic leading-tight text-[#8C261E]">
            {groom} <span className="text-[#B8683C]">&amp;</span> {bride}
          </h1>
          <div className="mx-auto mt-2.5 flex items-center justify-center gap-2.5 text-[11.5px] font-bold tracking-[0.22em] text-[#7D3624]">
            <span className="h-px w-7 bg-[#A84A32]/65" />
            <span>{dateDisplay}</span>
            <span className="h-px w-7 bg-[#A84A32]/65" />
          </div>
          <p className="mt-2 text-[12px] font-semibold text-[#64251A]">{venueName}</p>
          <p className="text-[10.5px] text-[#7A3D2E]">{venueAddress}</p>
        </div>

        <div
          className="relative z-10 flex flex-col items-center text-[#FFF6EB]"
          style={{
            textShadow: '0 2px 10px rgba(0,0,0,0.65)',
            animation: 'mhrBounce 2s ease-in-out infinite',
          }}
        >
          <span className="text-[9.5px] font-bold uppercase tracking-[0.3em]">
            {isBn ? 'নিচে দেখুন' : 'SCROLL'}
          </span>
          <ChevronDown className="mt-0.5 h-4 w-4" />
        </div>
      </section>

      {/* SECTION 2: Bismillah & Formal Family Invitation */}
      <section className="border-b border-[#E5CEBE] bg-[#FAF3EB] px-6 py-10 text-center">
        <div className="mx-auto max-w-[295px] rounded-2xl border border-[#D4A48A] bg-[#FFFDF9] px-5 py-7 shadow-sm">
          <p className="text-[16px] font-semibold text-[#943123]">
            {event.religiousHeader?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'}
          </p>
          <TerracottaArchTrim />
          <p className="text-[11.5px] leading-relaxed text-[#6E473D]">
            {isBn
              ? 'আমাদের পরিবারের দোয়া ও ভালোবাসাসহ আপনাকে সাদর আমন্ত্রণ জানাচ্ছি শুভ বিবাহে'
              : 'With the blessings of our families, we joyfully invite you to celebrate the wedding of'}
          </p>

          <div className="mt-5">
            <h2 className="text-[26px] font-bold italic text-[#8C261E]">{groom}</h2>
            <p className="mt-1 text-[11px] text-[#7A5147]">
              {isBn ? `পুত্র: ${groomParents}` : `Son of ${groomParents}`}
            </p>
          </div>

          <div className="my-3.5 flex items-center justify-center gap-2 text-[#B8683C]">
            <span className="h-px w-10 bg-[#D9B19A]" />
            <span className="text-[16px] italic font-bold">&amp;</span>
            <span className="h-px w-10 bg-[#D9B19A]" />
          </div>

          <div>
            <h2 className="text-[26px] font-bold italic text-[#8C261E]">{bride}</h2>
            <p className="mt-1 text-[11px] text-[#7A5147]">
              {isBn ? `কন্যা: ${brideParents}` : `Daughter of ${brideParents}`}
            </p>
          </div>

          <p className="mt-5 text-[11px] italic leading-relaxed text-[#6E473D]">
            {isBn
              ? 'আমাদের নতুন জীবনের সূচনায় আপনার উপস্থিতি ও দোয়া একান্ত কাম্য।'
              : 'We would be honoured to have you celebrate with us as we begin our life together.'}
          </p>

          <div className="mt-6 space-y-4 border-t border-[#EAD4C4] pt-5">
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#A84A32]">
                {isBn ? 'বরপক্ষ' : "THE GROOM'S FAMILY"}
              </p>
              <p className="mt-1 text-[12px] font-semibold text-[#3A1E18]">{groomParents}</p>
            </div>
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#A84A32]">
                {isBn ? 'কনেপক্ষ' : "THE BRIDE'S FAMILY"}
              </p>
              <p className="mt-1 text-[12px] font-semibold text-[#3A1E18]">{brideParents}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: The Couple — Arch-Framed Portraits */}
      <section className="border-b border-[#E5CEBE] bg-[#F5E8DC] px-6 py-10 text-center">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.25em] text-[#A84A32]">
          {isBn ? 'আমাদের পরিচিতি' : 'GETTING TO KNOW US'}
        </p>
        <h2 className="mt-1 text-[26px] font-bold italic text-[#8C261E]">
          {isBn ? 'বর ও কনে' : 'The couple'}
        </h2>

        <div className="mx-auto mt-6 max-w-[285px] space-y-6">
          <div className="overflow-hidden rounded-2xl border border-[#D4A48A] bg-[#FFFDF9] p-4 shadow-sm">
            {event.groomPhotoUrl ? (
              <img
                src={event.groomPhotoUrl}
                alt={groom}
                className="mx-auto h-44 w-full rounded-t-[90px] rounded-b-xl object-cover"
              />
            ) : (
              <div className="mx-auto flex h-36 w-full items-center justify-center rounded-t-[90px] rounded-b-xl bg-gradient-to-br from-[#8C261E] to-[#B8523A] text-[42px] font-bold italic text-[#FFF4E8]">
                {groom[0]?.toUpperCase() || 'R'}
              </div>
            )}
            <h3 className="mt-3 text-[22px] font-bold italic text-[#8C261E]">{groom}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#6E473D]">
              {isBn
                ? 'শান্ত, আন্তরিক এবং ভালোবাসায় ভরা নতুন পথচলার সঙ্গী।'
                : 'Warm-hearted, thoughtful, and ready for a lifetime of shared dreams.'}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#D4A48A] bg-[#FFFDF9] p-4 shadow-sm">
            {event.bridePhotoUrl ? (
              <img
                src={event.bridePhotoUrl}
                alt={bride}
                className="mx-auto h-44 w-full rounded-t-[90px] rounded-b-xl object-cover"
              />
            ) : (
              <div className="mx-auto flex h-36 w-full items-center justify-center rounded-t-[90px] rounded-b-xl bg-gradient-to-br from-[#B8683C] to-[#8C261E] text-[42px] font-bold italic text-[#FFF4E8]">
                {bride[0]?.toUpperCase() || 'X'}
              </div>
            )}
            <h3 className="mt-3 text-[22px] font-bold italic text-[#8C261E]">{bride}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#6E473D]">
              {isBn
                ? 'স্নিগ্ধ, হাসিখুশি এবং প্রতিটি দিনকে সুন্দর করে তোলার প্রেরণা।'
                : 'Graceful, radiant, and bringing joy and warmth to every chapter ahead.'}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: The Celebrations (3-Day Terracotta Tabs) */}
      <section className="border-b border-[#E5CEBE] bg-[#FAF3EB] px-6 py-10 text-center">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.25em] text-[#A84A32]">
          {isBn ? 'তিন দিনের আনন্দ উৎসব' : 'THREE DAYS, ONE STORY OF LOVE'}
        </p>
        <h2 className="mt-1 text-[26px] font-bold italic text-[#8C261E]">
          {isBn ? 'অনুষ্ঠানসূচি' : 'The celebrations'}
        </h2>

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
                    ? 'bg-[#943123] text-white shadow-sm'
                    : 'border border-[#943123]/30 bg-white text-[#943123]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-5 max-w-[295px] overflow-hidden rounded-2xl border border-[#D4A48A] bg-[#FFFDF9] shadow-sm">
          <img
            src="/themes/mehrab-premium/mehrab-pavilion.jpg"
            alt={celebrations.title}
            className="h-28 w-full object-cover"
          />
          <div className="p-5">
            <span className="inline-block rounded-full bg-[#943123] px-3 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#FFF4E8]">
              {celebrations.badge}
            </span>
            <h3 className="mt-2.5 text-[24px] font-bold italic text-[#8C261E]">
              {celebrations.title}
            </h3>
            <p className="mt-1 text-[12px] font-bold text-[#A84A32]">{celebrations.date}</p>
            <p className="mt-0.5 text-[12px] font-medium text-[#5E3A30]">{celebrations.time}</p>
            <div className="mx-auto my-3 h-px w-16 bg-[#E5CEBE]" />
            <p className="text-[13px] font-bold text-[#3A1E18]">{celebrations.venue}</p>
            <p className="text-[11px] text-[#7A5147]">{celebrations.address}</p>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#943123] px-4 py-2 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#752318]"
            >
              <MapPin className="h-3.5 w-3.5" />
              {isBn ? 'লোকেশন দেখুন' : 'See directions'}
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5: Where to Find Us */}
      <section className="border-b border-[#E5CEBE] bg-[#F5E8DC] px-6 py-9 text-center">
        <h2 className="text-[24px] font-bold italic text-[#8C261E]">
          {isBn ? 'ভেন্যু ও ঠিকানা' : 'Where to find us'}
        </h2>
        <div className="mx-auto mt-4 max-w-[295px] rounded-2xl border border-[#D4A48A] bg-[#FFFDF9] p-5 shadow-sm">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#943123]/10 text-[#943123]">
            <MapPin className="h-5 w-5" />
          </div>
          <p className="mt-2.5 text-[15px] font-bold text-[#3A1E18]">{venueName}</p>
          <p className="mt-1 text-[11.5px] text-[#6E473D]">{venueAddress}</p>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#943123] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#752318]"
          >
            <MapPin className="h-3.5 w-3.5" />
            {isBn ? 'Google Maps খুলুন' : 'Open in Google Maps'}
          </a>
        </div>
      </section>

      {/* SECTION 6: Moments Arch Carousel */}
      <section className="border-b border-[#E5CEBE] bg-[#FAF3EB] px-6 py-9 text-center">
        <h2 className="text-[24px] font-bold italic text-[#8C261E]">
          {isBn ? 'স্মৃতিময় মুহূর্ত' : 'Moments'}
        </h2>
        <div className="relative mx-auto mt-4 max-w-[285px] overflow-hidden rounded-t-[110px] rounded-b-2xl border-2 border-[#D4A48A] bg-[#FFFDF9] p-2 shadow-sm">
          <img
            src={moments[photoIdx]}
            alt="Mehrab Wedding Moment"
            className="h-52 w-full rounded-t-[100px] rounded-b-xl object-cover"
          />
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => setPhotoIdx((i) => (i === 0 ? moments.length - 1 : i - 1))}
            className="absolute left-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => setPhotoIdx((i) => (i + 1) % moments.length)}
            className="absolute right-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* SECTION 7: Interactive RSVP ("Will you join us?") */}
      <section className="border-b border-[#E5CEBE] bg-[#F5E8DC] px-6 py-10 text-center">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.25em] text-[#A84A32]">
          RSVP
        </p>
        <h2 className="mt-1 text-[24px] font-bold italic text-[#8C261E]">
          {isBn ? 'আপনি কি আসছেন?' : 'Will you join us?'}
        </h2>

        <div className="mx-auto mt-5 max-w-[295px] rounded-2xl border border-[#D4A48A] bg-[#FFFDF9] p-5 text-left shadow-sm">
          {rsvpSent ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#943123] text-white">
                <Check className="h-5 w-5" />
              </div>
              <p className="mt-3 text-[15px] font-bold text-[#8C261E]">
                {isBn ? 'ধন্যবাদ! আপনার উপস্থিতি নিশ্চিত হয়েছে।' : 'Thank you! Your RSVP is confirmed.'}
              </p>
              <p className="mt-1 text-[11.5px] text-[#6E473D]">
                {guestName} · {guestCount} {isBn ? 'জন' : 'guest(s)'}
              </p>
              <button
                type="button"
                onClick={() => setRsvpSent(false)}
                className="mt-3 text-[11px] font-bold text-[#943123] underline"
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
                        ? 'bg-[#943123] text-white'
                        : 'border border-[#943123]/25 bg-white text-[#943123]'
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
                className="w-full rounded-lg border border-[#D4A48A] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#943123]"
              />

              <input
                type="number"
                min="1"
                max="15"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder={isBn ? 'অতিথি সংখ্যা' : 'Number of guests'}
                className="w-full rounded-lg border border-[#D4A48A] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#943123]"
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
                          ? 'bg-[#943123] text-white'
                          : 'border border-[#943123]/30 bg-white text-[#943123]'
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
                className="w-full rounded-lg border border-[#D4A48A] bg-white px-3 py-2 text-[11.5px] outline-none focus:border-[#943123]"
              />

              <button
                type="submit"
                className="w-full rounded-full bg-[#943123] py-2.5 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#752318]"
              >
                {isBn ? 'উত্তর পাঠান ✓' : 'Send reply'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* SECTION 8: Sunset Terracotta Pavilion Finale & DawatLink Share Footer */}
      <section className="relative overflow-hidden bg-[#26120E] px-6 pb-10 pt-10 text-center text-[#FFF6EB]">
        <div className="mx-auto max-w-[285px]">
          <p className="text-[9.5px] font-bold uppercase tracking-[0.26em] text-[#E6B58A]">
            {isBn ? 'শুভ মুহূর্তের অপেক্ষায়' : 'THE CELEBRATION IS NEAR'}
          </p>
          <p className="mt-3 text-[12px] italic leading-relaxed text-[#F2DFCE]">
            {isBn
              ? 'আপনার দোয়া, হাসি এবং উপস্থিতিই আমাদের জন্য সবচেয়ে বড় উপহার।'
              : 'Your prayers, your laughter, and your presence are the best gifts we could ask for.'}
          </p>
          <h3 className="mt-4 text-[28px] font-bold italic text-[#FFF6EB]">
            {groom} <span className="text-[#E6B58A]">&amp;</span> {bride}
          </h3>

          <p className="mt-5 text-[9.5px] font-bold uppercase tracking-[0.24em] text-[#E6B58A]">
            {isBn ? 'আমন্ত্রণটি শেয়ার করুন' : 'SHARE THIS INVITATION'}
          </p>

          <div className="mt-3 flex items-center justify-center gap-2">
            <a
              href={waShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1C8A4B] px-3.5 py-2 text-[11px] font-bold text-white shadow"
            >
              <Share2 className="h-3.5 w-3.5" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E6B58A]/80 bg-[#26120E]/70 px-3.5 py-2 text-[11px] font-bold text-[#F5D6B8]"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied ? (isBn ? 'কপি হয়েছে ✓' : 'Copied ✓') : isBn ? 'লিঙ্ক কপি' : 'Copy link'}
            </button>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-[#E6B58A]/45 shadow-lg">
            <img
              src="/themes/mehrab-premium/mehrab-pavilion.jpg"
              alt="Mehrab Sunset Terracotta Pavilion Reflection"
              className="h-44 w-full object-cover"
            />
          </div>

          <div className="mt-6 inline-flex flex-col items-center rounded-xl border border-[#E6B58A]/55 bg-[#1D0D0A]/85 px-5 py-2.5">
            <span className="text-[11px] font-bold tracking-[0.32em] text-[#F5D6B8]">
              DAWATLINK
            </span>
            <span className="mt-0.5 text-[9px] text-[#F2DFCE]/80">
              Digital Wedding Invitation
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
