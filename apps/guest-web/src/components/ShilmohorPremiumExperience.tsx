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

function WaxSealBadge({ initials }: { initials: string }) {
  return (
    <div
      className="mx-auto -mt-10 mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#D48A8A]/70 text-[13px] font-bold italic text-[#FCE8D8] shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
      style={{
        background:
          'radial-gradient(circle at 35% 30%, #B8262B 0%, #8C1419 55%, #5A090D 100%)',
      }}
    >
      {initials}
    </div>
  );
}

export function ShilmohorPremiumExperience({
  event,
  locale = 'en',
  onOpenedChange,
}: Props) {
  const isBn = locale === 'bn';
  const groom = event.groomName?.trim() || (isBn ? 'জাহিদ' : 'Zahid');
  const bride = event.brideName?.trim() || (isBn ? 'মীরা' : 'Mira');
  const initials = `${(groom[0] || 'Z').toUpperCase()}&${(bride[0] || 'M').toUpperCase()}`;
  const groomParents =
    event.groomParents?.trim() ||
    (isBn ? 'জনাব কামাল আহমেদ ও মিসেস সালমা আহমেদ' : 'Mr. Kamal Ahmed & Mrs. Salma Ahmed');
  const brideParents =
    event.brideParents?.trim() ||
    (isBn ? 'জনাব ফজলুল জাহান ও মিসেস হাসিনা জাহান' : 'Mr. Fazlul Jahan & Mrs. Hasina Jahan');
  const dateDisplay = event.dateDisplay?.trim() || (isBn ? '১৪ · ১২ · ২০২৬' : '14 · 12 · 2026');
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
    event.couplePhotoUrl || '/themes/shilmohor-premium/shilmohor-cover.jpg',
    event.groomPhotoUrl || '/themes/shilmohor-premium/shilmohor-envelope.jpg',
    event.bridePhotoUrl || '/themes/shilmohor-premium/shilmohor-letter.jpg',
  ];

  const celebrations = {
    holud: {
      badge: isBn ? 'গায়ে হলুদ' : 'FESTIVE EVENING',
      title: isBn ? 'গায়ে হলুদ' : 'Gaye Holud',
      date: isBn ? 'শনিবার, ১২ ডিসেম্বর ২০২৬' : 'Saturday, 12 December 2026',
      time: isBn ? 'সন্ধ্যা ৭:০০ – রাত ১১:০০' : '7:00 PM – 11:00 PM',
      venue: isBn ? 'আহমেদ বাড়ি রুফটপ' : 'Ahmed Bari Rooftop',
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
      date: isBn ? 'বুধবার, ১৬ ডিসেম্বর ২০২৬' : 'Wednesday, 16 December 2026',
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
          `Dear Guest, you are warmly invited to the wedding of ${groom} & ${bride} (${dateDisplay} · ${venueName}): ${window.location.href}`
        )}`
      : '#';

  const woodBgStyle = {
    backgroundColor: '#2B140E',
    backgroundImage:
      'repeating-linear-gradient(180deg, rgba(255,220,180,0.03) 0px, rgba(255,220,180,0.03) 2px, transparent 2px, transparent 14px), linear-gradient(180deg, #331912 0%, #24100B 100%)',
  };

  return (
    <div
      className="relative w-full overflow-x-hidden"
      style={{
        ...woodBgStyle,
        color: '#3A1E18',
        fontFamily: isBn
          ? '"Noto Serif Bengali", "Playfair Display", Georgia, serif'
          : '"Playfair Display", Georgia, serif',
      }}
    >
      <style>{`
        @keyframes smrBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
      `}</style>

      {/* SECTION 1: Handwritten Vintage Parchment Letter with Pressed Flowers & Wax Seal */}
      <section className="relative flex min-h-[595px] w-full flex-col items-center justify-center overflow-hidden bg-[#E5D3B3] px-5 py-10 text-center">
        <img
          src="/themes/shilmohor-premium/shilmohor-letter.jpg"
          alt="Shilmohor Vintage Parchment Letter"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        <div className="relative z-10 -mt-10 max-w-[270px] px-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#8E5C3E]">
            {isBn ? 'শুভ বিবাহ আমন্ত্রণ' : 'THE WEDDING OF'}
          </p>
          <h1 className="mt-2 text-[33px] font-bold italic leading-tight text-[#761C1E]">
            {groom} <span className="text-[#A87948]">&amp;</span> {bride}
          </h1>
          <div className="mx-auto mt-3 flex items-center justify-center gap-2.5 text-[11.5px] font-bold tracking-[0.22em] text-[#7A5138]">
            <span className="h-px w-7 bg-[#A87948]/70" />
            <span>{dateDisplay}</span>
            <span className="h-px w-7 bg-[#A87948]/70" />
          </div>
          <p className="mt-2 text-[12px] font-semibold text-[#5E3A26]">{venueName}</p>
          <p className="text-[10.5px] text-[#7A5840]">{venueAddress}</p>
        </div>

        <div
          className="absolute bottom-3.5 left-0 right-0 z-10 flex flex-col items-center text-[#7A5138]"
          style={{ animation: 'smrBounce 2s ease-in-out infinite' }}
        >
          <ChevronDown className="h-4 w-4" />
        </div>
      </section>

      {/* SECTION 2: Mahogany Wood Desk + Wax-Sealed Ivory Letter (Bismillah & Families) */}
      <section className="px-5 pb-10 pt-14 text-center" style={woodBgStyle}>
        <div className="mx-auto max-w-[300px] rounded-xl border border-[#D4B891] bg-[#FAF1E1] px-5 pb-7 pt-4 shadow-[0_14px_32px_rgba(0,0,0,0.45)]">
          <WaxSealBadge initials={initials} />
          <p className="text-[16px] font-semibold text-[#7E1B1E]">
            {event.religiousHeader?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'}
          </p>
          <p className="mt-2 text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#9A6F46]">
            {isBn ? 'আমাদের পরিবারের দোয়া ও ভালোবাসাসহ' : 'WITH THE BLESSINGS OF OUR FAMILIES'}
          </p>

          <div className="mt-5">
            <h2 className="text-[26px] font-bold italic text-[#761C1E]">{groom}</h2>
            <p className="mt-1 text-[11px] text-[#6E4D3B]">
              {isBn ? `পুত্র: ${groomParents}` : `Son of ${groomParents}`}
            </p>
          </div>

          <div className="my-3.5 flex items-center justify-center gap-2 text-[#B2814B]">
            <span className="h-px w-10 bg-[#CEAE82]" />
            <span className="text-[16px] italic font-bold">&amp;</span>
            <span className="h-px w-10 bg-[#CEAE82]" />
          </div>

          <div>
            <h2 className="text-[26px] font-bold italic text-[#761C1E]">{bride}</h2>
            <p className="mt-1 text-[11px] text-[#6E4D3B]">
              {isBn ? `কন্যা: ${brideParents}` : `Daughter of ${brideParents}`}
            </p>
          </div>

          <p className="mt-5 text-[11px] italic leading-relaxed text-[#6E4D3B]">
            {isBn
              ? 'আমাদের নতুন জীবনের সূচনায় আপনার উপস্থিতি ও দোয়া একান্ত কাম্য।'
              : 'We would be honoured to have you celebrate with us as we begin our life together.'}
          </p>

          <div className="mt-6 space-y-4 border-t border-[#DFC7A2] pt-5">
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#9A6F46]">
                {isBn ? 'বরপক্ষ' : "THE GROOM'S FAMILY"}
              </p>
              <p className="mt-1 text-[12px] font-semibold text-[#3A1E18]">{groomParents}</p>
            </div>
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#9A6F46]">
                {isBn ? 'কনেপক্ষ' : "THE BRIDE'S FAMILY"}
              </p>
              <p className="mt-1 text-[12px] font-semibold text-[#3A1E18]">{brideParents}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: The Couple — Vintage Polaroid Frames on Mahogany Wood */}
      <section className="px-5 py-9 text-center" style={woodBgStyle}>
        <p className="text-[9.5px] font-bold uppercase tracking-[0.26em] text-[#D8B480]">
          {isBn ? 'আমাদের পরিচিতি' : 'TOGETHER WITH THEIR FAMILIES'}
        </p>
        <h2 className="mt-1 text-[26px] font-bold italic text-[#FAF1E1]">
          {isBn ? 'বর ও কনে' : 'The couple'}
        </h2>

        <div className="mx-auto mt-6 max-w-[285px] space-y-6">
          <div className="rounded-lg bg-[#FAF1E1] p-3.5 pb-5 shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
            {event.groomPhotoUrl ? (
              <img
                src={event.groomPhotoUrl}
                alt={groom}
                className="h-44 w-full rounded object-cover"
              />
            ) : (
              <div className="flex h-36 w-full items-center justify-center rounded bg-gradient-to-br from-[#6B171B] to-[#9E262B] text-[42px] font-bold italic text-[#FAF1E1]">
                {groom[0]?.toUpperCase() || 'Z'}
              </div>
            )}
            <h3 className="mt-3 text-[22px] font-bold italic text-[#761C1E]">{groom}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#6E4D3B]">
              {isBn
                ? 'শান্ত, আন্তরিক এবং ভালোবাসায় ভরা নতুন জীবনের সঙ্গী।'
                : 'Warm-hearted, thoughtful, and ready for a lifetime of shared memories.'}
            </p>
          </div>

          <div className="rounded-lg bg-[#FAF1E1] p-3.5 pb-5 shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
            {event.bridePhotoUrl ? (
              <img
                src={event.bridePhotoUrl}
                alt={bride}
                className="h-44 w-full rounded object-cover"
              />
            ) : (
              <div className="flex h-36 w-full items-center justify-center rounded bg-gradient-to-br from-[#8B5E34] to-[#B58250] text-[42px] font-bold italic text-[#FAF1E1]">
                {bride[0]?.toUpperCase() || 'M'}
              </div>
            )}
            <h3 className="mt-3 text-[22px] font-bold italic text-[#761C1E]">{bride}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#6E4D3B]">
              {isBn
                ? 'স্নিগ্ধ, হাসিখুশি এবং প্রতিটি দিনকে সুন্দর করে তোলার প্রেরণা।'
                : 'Graceful, kind, and bringing warmth and joy to every chapter ahead.'}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: The Celebrations (3-Day Crimson Tabs on Mahogany Desk) */}
      <section className="px-5 py-9 text-center" style={woodBgStyle}>
        <p className="text-[9.5px] font-bold uppercase tracking-[0.24em] text-[#D8B480]">
          {isBn ? 'তিন দিনের আনন্দ উৎসব' : 'THREE DAYS WE WOULD LOVE TO SHARE'}
        </p>
        <h2 className="mt-1 text-[26px] font-bold italic text-[#FAF1E1]">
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
                    ? 'bg-[#8C1419] text-[#FFF8EA] shadow'
                    : 'border border-[#D8B480]/45 bg-[#3D1E16] text-[#F2DFC4]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-5 max-w-[295px] rounded-xl border border-[#D4B891] bg-[#FAF1E1] p-5 shadow-[0_12px_28px_rgba(0,0,0,0.4)]">
          <span className="inline-block rounded-full bg-[#8C1419] px-3 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#FAF1E1]">
            {celebrations.badge}
          </span>
          <h3 className="mt-3 text-[24px] font-bold italic text-[#761C1E]">
            {celebrations.title}
          </h3>
          <p className="mt-1.5 text-[12px] font-bold text-[#9A6F46]">{celebrations.date}</p>
          <p className="mt-0.5 text-[12px] font-medium text-[#5E3A26]">{celebrations.time}</p>
          <div className="mx-auto my-3 h-px w-16 bg-[#D4B891]" />
          <p className="text-[13px] font-bold text-[#3A1E18]">{celebrations.venue}</p>
          <p className="text-[11px] text-[#6E4D3B]">{celebrations.address}</p>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#8C1419] px-4 py-2 text-[11px] font-bold text-white shadow transition hover:bg-[#6E0E12]"
          >
            <MapPin className="h-3.5 w-3.5" />
            {isBn ? 'লোকেশন দেখুন' : 'See directions'}
          </a>
        </div>
      </section>

      {/* SECTION 5: Where to Find Us */}
      <section className="px-5 py-9 text-center" style={woodBgStyle}>
        <p className="text-[9.5px] font-bold uppercase tracking-[0.24em] text-[#D8B480]">
          {isBn ? 'লোকেশন ও ঠিকানা' : 'TAP FOR DIRECTIONS'}
        </p>
        <h2 className="mt-1 text-[24px] font-bold italic text-[#FAF1E1]">
          {isBn ? 'ভেন্যু ও ঠিকানা' : 'Where to find us'}
        </h2>
        <div className="mx-auto mt-4 max-w-[295px] rounded-xl border border-[#D4B891] bg-[#FAF1E1] p-5 shadow-lg">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#8C1419]/10 text-[#8C1419]">
            <MapPin className="h-5 w-5" />
          </div>
          <p className="mt-2.5 text-[15px] font-bold text-[#3A1E18]">{venueName}</p>
          <p className="mt-1 text-[11.5px] text-[#6E4D3B]">{venueAddress}</p>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#8C1419] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#6E0E12]"
          >
            <MapPin className="h-3.5 w-3.5" />
            {isBn ? 'Google Maps খুলুন' : 'Open in Google Maps'}
          </a>
        </div>
      </section>

      {/* SECTION 6: Moments Polaroid Carousel */}
      <section className="px-5 py-9 text-center" style={woodBgStyle}>
        <h2 className="text-[24px] font-bold italic text-[#FAF1E1]">
          {isBn ? 'স্মৃতিময় মুহূর্ত' : 'Moments'}
        </h2>
        <div className="relative mx-auto mt-4 max-w-[285px] rounded-lg bg-[#FAF1E1] p-3 pb-5 shadow-xl">
          <img
            src={moments[photoIdx]}
            alt="Shilmohor Wedding Moment"
            className="h-48 w-full rounded object-cover"
          />
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => setPhotoIdx((i) => (i === 0 ? moments.length - 1 : i - 1))}
            className="absolute left-5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => setPhotoIdx((i) => (i + 1) % moments.length)}
            className="absolute right-5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* SECTION 7: Wax-Sealed Interactive RSVP ("Will you join us?") */}
      <section className="px-5 pb-10 pt-14 text-center" style={woodBgStyle}>
        <div className="mx-auto max-w-[295px] rounded-xl border border-[#D4B891] bg-[#FAF1E1] px-5 pb-6 pt-4 text-left shadow-xl">
          <WaxSealBadge initials={initials} />
          <h2 className="text-center text-[23px] font-bold italic text-[#761C1E]">
            {isBn ? 'আপনি কি আসছেন?' : 'Will you join us?'}
          </h2>

          {rsvpSent ? (
            <div className="py-5 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#8C1419] text-white">
                <Check className="h-5 w-5" />
              </div>
              <p className="mt-3 text-[15px] font-bold text-[#761C1E]">
                {isBn ? 'ধন্যবাদ! আপনার উপস্থিতি নিশ্চিত হয়েছে।' : 'Thank you! Your RSVP is sealed.'}
              </p>
              <p className="mt-1 text-[11.5px] text-[#6E4D3B]">
                {guestName} · {guestCount} {isBn ? 'জন' : 'guest(s)'}
              </p>
              <button
                type="button"
                onClick={() => setRsvpSent(false)}
                className="mt-3 text-[11px] font-bold text-[#8C1419] underline"
              >
                {isBn ? 'পরিবর্তন করুন' : 'Edit response'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleRsvpSubmit} className="mt-4 space-y-3">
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
                        ? 'bg-[#8C1419] text-white'
                        : 'border border-[#8C1419]/30 bg-white text-[#8C1419]'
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
                className="w-full rounded-lg border border-[#CEAE82] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#8C1419]"
              />

              <input
                type="number"
                min="1"
                max="15"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder={isBn ? 'অতিথি সংখ্যা' : 'Number of guests'}
                className="w-full rounded-lg border border-[#CEAE82] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#8C1419]"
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
                          ? 'bg-[#8C1419] text-white'
                          : 'border border-[#8C1419]/30 bg-white text-[#8C1419]'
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
                placeholder={isBn ? 'শুভকামনা বা বার্তা (ঐচ্ছিক)' : 'Leave a note for the couple (optional)'}
                className="w-full rounded-lg border border-[#CEAE82] bg-white px-3 py-2 text-[11.5px] outline-none focus:border-[#8C1419]"
              />

              <button
                type="submit"
                className="w-full rounded-full bg-[#8C1419] py-2.5 text-[12px] font-bold text-white shadow transition hover:bg-[#6E0E12]"
              >
                {isBn ? 'উপস্থিতি পাঠান ✓' : 'Send RSVP'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* SECTION 8: Candlelit Wax-Sealed Envelope Finale & DawatLink Badge */}
      <section className="relative overflow-hidden px-5 pb-10 pt-8 text-center text-[#FAF1E1]" style={woodBgStyle}>
        <div className="mx-auto max-w-[285px]">
          <p className="text-[12px] italic leading-relaxed text-[#EED9BD]">
            {isBn
              ? 'আপনার দোয়া, হাসি এবং উপস্থিতিই আমাদের জন্য সবচেয়ে বড় উপহার।'
              : 'Your prayers, your laughter and your presence are the best gifts we could ask for.'}
          </p>
          <h3 className="mt-4 text-[28px] font-bold italic text-[#FFF8EA]">
            {groom} <span className="text-[#D8B480]">&amp;</span> {bride}
          </h3>

          <p className="mt-5 text-[9.5px] font-bold uppercase tracking-[0.24em] text-[#D8B480]">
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
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B480]/80 bg-[#24100B]/70 px-3.5 py-2 text-[11px] font-bold text-[#F2DFC4]"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied ? (isBn ? 'কপি হয়েছে ✓' : 'Copied ✓') : isBn ? 'লিঙ্ক কপি' : 'Copy link'}
            </button>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-[#D8B480]/40 shadow-lg">
            <img
              src="/themes/shilmohor-premium/shilmohor-envelope.jpg"
              alt="Shilmohor Wax Sealed Envelope"
              className="h-36 w-full object-cover"
            />
          </div>

          <div className="mt-6 inline-flex flex-col items-center rounded-xl border border-[#D8B480]/55 bg-[#1F0E09]/85 px-5 py-2.5">
            <span className="text-[11px] font-bold tracking-[0.32em] text-[#F2DFC4]">
              DAWATLINK
            </span>
            <span className="mt-0.5 text-[9px] text-[#EED9BD]/80">
              Digital Wedding Invitation
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
