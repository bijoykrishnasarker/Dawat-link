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

export function AltaPremiumExperience({
  event,
  locale = 'en',
  onOpenedChange,
}: Props) {
  const isBn = locale === 'bn';
  const groom = event.groomName?.trim() || (isBn ? 'রাজ' : 'Raj');
  const bride = event.brideName?.trim() || (isBn ? 'শুভশ্রী' : 'Subhashree');
  const groomParents =
    event.groomParents?.trim() ||
    (isBn
      ? 'শ্রী সুব্রত মুখার্জী ও শ্রীমতী মিতালী মুখার্জী'
      : 'Sree Subrata Mukherjee & Srimati Mitali Mukherjee');
  const brideParents =
    event.brideParents?.trim() ||
    (isBn
      ? 'শ্রী দীপক চ্যাটার্জী ও শ্রীমতী অপর্ণা চ্যাটার্জী'
      : 'Sree Dipak Chatterjee & Srimati Aparna Chatterjee');
  const dateDisplay = event.dateDisplay?.trim() || (isBn ? '১২ · ১২ · ২০২৬' : '12 · 12 · 2026');
  const timeDisplay = event.timeDisplay?.trim() || (isBn ? 'সন্ধ্যা ৭:০০ ঘটিকা' : '7:00 PM onwards');
  const venueName = event.venueName?.trim() || (isBn ? 'রমনা কালী বাড়ি হল' : 'Ramna Kali Bari Hall');
  const venueAddress = event.venueAddress?.trim() || (isBn ? 'রমনা, ঢাকা' : 'Ramna, Dhaka');
  const rawMaps = (event.mapsQuery || '').trim();
  const mapsUrl =
    rawMaps.startsWith('http://') || rawMaps.startsWith('https://')
      ? rawMaps
      : `https://maps.google.com/?q=${encodeURIComponent(rawMaps || `${venueName} ${venueAddress}`)}`;

  const [activeDay, setActiveDay] = useState<'ashirbad' | 'holud' | 'biye' | 'boubhat'>('biye');
  const [photoIdx, setPhotoIdx] = useState(0);
  const [rsvpStatus, setRsvpStatus] = useState<'joining' | 'maybe' | 'no'>('joining');
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['Biye', 'Bou Bhat']);
  const [rsvpNote, setRsvpNote] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    onOpenedChange?.(true);
  }, [onOpenedChange]);

  const moments = [
    event.couplePhotoUrl || '/themes/alta-premium/alta-flatlay.jpg',
    event.groomPhotoUrl || '/themes/alta-premium/alta-cover.jpg',
    event.bridePhotoUrl || '/themes/alta-premium/alta-marble.jpg',
  ];

  const celebrationMap = {
    ashirbad: {
      badge: isBn ? 'শুভ আশীর্বাদ' : 'BLESSING CEREMONY',
      title: isBn ? 'আশীর্বাদ' : 'Ashirbad',
      date: isBn ? 'বৃহস্পতিবার, ১০ ডিসেম্বর ২০২৬' : 'Thursday, 10 December 2026',
      time: isBn ? 'সন্ধ্যা ৭:০০ ঘটিকা' : '7:00 PM',
      venue: isBn ? 'ভট্টাচার্য বাড়ি' : 'Bhattacharya Bari',
      address: venueAddress,
    },
    holud: {
      badge: isBn ? 'গায়ে হলুদ' : 'MORNING RITUAL',
      title: isBn ? 'গায়ে হলুদ' : 'Gaye Holud',
      date: isBn ? 'শুক্রবার, ১১ ডিসেম্বর ২০২৬' : 'Friday, 11 December 2026',
      time: isBn ? 'সকাল ১১:০০ – দুপুর ২:০০' : '11:00 AM – 2:00 PM',
      venue: isBn ? 'ভট্টাচার্য বাড়ি' : 'Bhattacharya Bari',
      address: venueAddress,
    },
    biye: {
      badge: isBn ? 'মূল অনুষ্ঠান' : 'MAIN EVENT',
      title: isBn ? 'বিয়ে' : 'Biye',
      date: dateDisplay,
      time: timeDisplay,
      venue: venueName,
      address: venueAddress,
    },
    boubhat: {
      badge: isBn ? 'বৌভাত' : 'RECEPTION FEAST',
      title: isBn ? 'বৌভাত' : 'Bou Bhat',
      date: isBn ? 'রবিবার, ১৩ ডিসেম্বর ২০২৬' : 'Sunday, 13 December 2026',
      time: isBn ? 'সন্ধ্যা ৭:৩০ – রাত ১১:০০' : '7:30 PM – 11:00 PM',
      venue: isBn ? 'বসুন্ধরা কনভেনশন হল' : 'Bashundhara Convention Hall',
      address: isBn ? 'কুড়িল, ঢাকা' : 'Kuril, Dhaka',
    },
  };
  const currentEvent = celebrationMap[activeDay];

  function toggleEvent(name: string) {
    setSelectedEvents((prev) =>
      prev.includes(name) ? prev.filter((e) => e !== name) : [...prev, name]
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
          `Shubho Bibaho! You are warmly invited to the wedding of ${groom} & ${bride} (${dateDisplay} · ${venueName}): ${window.location.href}`
        )}`
      : '#';

  return (
    <div
      className="relative w-full overflow-x-hidden"
      style={{
        backgroundColor: '#FCFBF9',
        color: '#3B181A',
        fontFamily: isBn
          ? '"Noto Serif Bengali", "Playfair Display", Georgia, serif'
          : '"Playfair Display", Georgia, serif',
      }}
    >
      <style>{`
        @keyframes altaBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
      `}</style>

      {/* SECTION 1: White Marble, Brass Alta Thali & Crimson Footprints Hero */}
      <section className="relative flex min-h-[595px] w-full flex-col items-center justify-between overflow-hidden bg-[#ECEAE6] px-5 pb-6 pt-8 text-center">
        <img
          src="/themes/alta-premium/alta-marble.jpg"
          alt="Alta White Marble and Crimson Footprints"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        <div className="relative z-10 mt-2 max-w-[265px]">
          <p className="text-[9.5px] font-bold uppercase tracking-[0.26em] text-[#9E4A46]">
            {isBn ? 'শুভ বিবাহ আমন্ত্রণ' : 'THE WEDDING OF'}
          </p>
          <h1 className="mt-1.5 text-[32px] font-bold italic leading-tight text-[#A61822]">
            {groom} <span className="text-[#C98A5B]">&amp;</span> {bride}
          </h1>
          <div className="mx-auto mt-2 flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#7A3B38]">
            <span className="h-px w-6 bg-[#C98A5B]/70" />
            <span>{dateDisplay}</span>
            <span className="h-px w-6 bg-[#C98A5B]/70" />
          </div>
          <p className="mt-1.5 text-[11.5px] font-semibold text-[#5E282A]">{venueName}</p>
        </div>

        <div
          className="relative z-10 flex flex-col items-center text-[#A61822]"
          style={{ animation: 'altaBounce 2s ease-in-out infinite' }}
        >
          <ChevronDown className="h-4 w-4" />
        </div>
      </section>

      {/* SECTION 2: শুভ বিবাহ & Formal Hindu Family Invitation */}
      <section className="border-b border-[#EFE3DF] bg-[#FCFBF9] px-6 py-10 text-center">
        <div className="mx-auto max-w-[295px] rounded-2xl border border-[#E6C7C4] bg-white px-5 py-7 shadow-[0_6px_22px_rgba(166,24,34,0.06)]">
          <div className="mx-auto mb-2 flex items-center justify-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A61822]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#A61822]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#A61822]" />
          </div>
          <h2
            className="text-[24px] font-bold text-[#A61822]"
            style={{ fontFamily: '"Noto Serif Bengali", Georgia, serif' }}
          >
            শুভ বিবাহ
          </h2>
          <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.26em] text-[#9E6B68]">
            SHUBHO BIBAHO
          </p>
          <p className="mt-3 text-[11.5px] leading-relaxed text-[#6E4C4A]">
            {isBn
              ? 'ভগবানের আশীর্বাদ ও আমাদের পরিবারের স্নেহসহ শুভ বিবাহে সাদর আমন্ত্রণ'
              : 'With the blessings of Bhagavan and our families'}
          </p>

          <div className="mt-5">
            <h3 className="text-[26px] font-bold italic text-[#A61822]">{groom}</h3>
            <p className="mt-1 text-[11px] text-[#7A5956]">
              {isBn ? `পুত্র: ${groomParents}` : `Son of ${groomParents}`}
            </p>
          </div>

          <div className="my-3.5 flex items-center justify-center gap-2 text-[#C98A5B]">
            <span className="h-px w-10 bg-[#E6C7C4]" />
            <span className="text-[16px] italic font-bold">&amp;</span>
            <span className="h-px w-10 bg-[#E6C7C4]" />
          </div>

          <div>
            <h3 className="text-[26px] font-bold italic text-[#A61822]">{bride}</h3>
            <p className="mt-1 text-[11px] text-[#7A5956]">
              {isBn ? `কন্যা: ${brideParents}` : `Daughter of ${brideParents}`}
            </p>
          </div>

          <p className="mt-5 text-[11px] italic leading-relaxed text-[#6E4C4A]">
            {isBn
              ? 'আমাদের এই শুভ দিনে আপনার সপরিবার উপস্থিতি একান্ত কাম্য।'
              : 'We warmly invite you and your family to share in the joy of our wedding.'}
          </p>

          <div className="mt-6 space-y-4 border-t border-[#F2E2DF] pt-5">
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#A61822]">
                {isBn ? 'বরপক্ষ' : "THE GROOM'S FAMILY"}
              </p>
              <p className="mt-1 text-[12px] font-semibold text-[#3B181A]">{groomParents}</p>
            </div>
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#A61822]">
                {isBn ? 'কনেপক্ষ' : "THE BRIDE'S FAMILY"}
              </p>
              <p className="mt-1 text-[12px] font-semibold text-[#3B181A]">{brideParents}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: The Couple */}
      <section className="border-b border-[#EFE3DF] bg-[#FAF5F2] px-6 py-10 text-center">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.25em] text-[#9E6B68]">
          {isBn ? 'আমাদের পরিচিতি' : 'GETTING TO KNOW US'}
        </p>
        <h2 className="mt-1 text-[26px] font-bold italic text-[#A61822]">
          {isBn ? 'বর ও কনে' : 'The couple'}
        </h2>

        <div className="mx-auto mt-6 max-w-[285px] space-y-6">
          <div className="overflow-hidden rounded-2xl border border-[#E6C7C4] bg-white p-4 shadow-sm">
            {event.groomPhotoUrl ? (
              <img
                src={event.groomPhotoUrl}
                alt={groom}
                className="mx-auto h-44 w-full rounded-xl object-cover"
              />
            ) : (
              <div className="mx-auto flex h-36 w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#A61822] to-[#C93B45] text-[42px] font-bold italic text-white">
                {groom[0]?.toUpperCase() || 'R'}
              </div>
            )}
            <h3 className="mt-3 text-[22px] font-bold italic text-[#A61822]">{groom}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#6E4C4A]">
              {isBn
                ? 'স্নেহশীল, হাসিখুশি ও ভালোবাসায় পূর্ণ নতুন জীবনের সঙ্গী।'
                : 'Kind-hearted, cheerful, and excited to begin a blessed new chapter together.'}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E6C7C4] bg-white p-4 shadow-sm">
            {event.bridePhotoUrl ? (
              <img
                src={event.bridePhotoUrl}
                alt={bride}
                className="mx-auto h-44 w-full rounded-xl object-cover"
              />
            ) : (
              <div className="mx-auto flex h-36 w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#D4555E] to-[#A61822] text-[42px] font-bold italic text-white">
                {bride[0]?.toUpperCase() || 'S'}
              </div>
            )}
            <h3 className="mt-3 text-[22px] font-bold italic text-[#A61822]">{bride}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#6E4C4A]">
              {isBn
                ? 'মায়াবী, প্রাণবন্ত এবং প্রতিটি মুহূর্তকে সুন্দর করে তোলার প্রেরণা।'
                : 'Graceful, radiant, and bringing warmth and light to every celebration.'}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: The Celebrations (4-Day Crimson Tabs) */}
      <section className="border-b border-[#EFE3DF] bg-[#FCFBF9] px-6 py-10 text-center">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.25em] text-[#9E6B68]">
          {isBn ? 'চার দিনের মঙ্গল উৎসব' : 'FOUR DAYS OF SACRED CELEBRATION'}
        </p>
        <h2 className="mt-1 text-[26px] font-bold italic text-[#A61822]">
          {isBn ? 'অনুষ্ঠানসূচি' : 'The celebrations'}
        </h2>

        <div className="mx-auto mt-5 flex max-w-[310px] flex-wrap justify-center gap-1.5">
          {(['ashirbad', 'holud', 'biye', 'boubhat'] as const).map((tab) => {
            const label =
              tab === 'ashirbad'
                ? isBn
                  ? 'আশীর্বাদ'
                  : 'Ashirbad'
                : tab === 'holud'
                ? isBn
                  ? 'গায়ে হলুদ'
                  : 'Gaye Holud'
                : tab === 'biye'
                ? isBn
                  ? 'বিয়ে'
                  : 'Biye'
                : isBn
                ? 'বৌভাত'
                : 'Bou Bhat';
            const active = activeDay === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveDay(tab)}
                className={`rounded-full px-3 py-1.5 text-[10.5px] font-bold transition ${
                  active
                    ? 'bg-[#A61822] text-white shadow-sm'
                    : 'border border-[#A61822]/30 bg-white text-[#A61822]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-5 max-w-[295px] rounded-2xl border border-[#E6C7C4] bg-white p-5 shadow-sm">
          <img
            src="/themes/alta-premium/alta-flatlay.jpg"
            alt={currentEvent.title}
            className="mx-auto h-20 w-20 rounded-full border-2 border-[#A61822]/40 object-cover"
          />
          <span className="mt-3 inline-block rounded-full bg-[#A61822]/10 px-3 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#A61822]">
            {currentEvent.badge}
          </span>
          <h3 className="mt-2 text-[24px] font-bold italic text-[#A61822]">
            {currentEvent.title}
          </h3>
          <p className="mt-1 text-[12px] font-bold text-[#7A3B38]">{currentEvent.date}</p>
          <p className="mt-0.5 text-[12px] font-medium text-[#6E4C4A]">{currentEvent.time}</p>
          <div className="mx-auto my-3 h-px w-16 bg-[#E6C7C4]" />
          <p className="text-[13px] font-bold text-[#3B181A]">{currentEvent.venue}</p>
          <p className="text-[11px] text-[#7A5956]">{currentEvent.address}</p>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#A61822] px-4 py-2 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#821018]"
          >
            <MapPin className="h-3.5 w-3.5" />
            {isBn ? 'লোকেশন দেখুন' : 'See directions'}
          </a>
        </div>
      </section>

      {/* SECTION 5: Where to Find Us */}
      <section className="border-b border-[#EFE3DF] bg-[#FAF5F2] px-6 py-9 text-center">
        <h2 className="text-[24px] font-bold italic text-[#A61822]">
          {isBn ? 'ভেন্যু ও ঠিকানা' : 'Where to find us'}
        </h2>
        <div className="mx-auto mt-4 max-w-[295px] rounded-2xl border border-[#E6C7C4] bg-white p-5 shadow-sm">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#A61822]/10 text-[#A61822]">
            <MapPin className="h-5 w-5" />
          </div>
          <p className="mt-2.5 text-[15px] font-bold text-[#3B181A]">{venueName}</p>
          <p className="mt-1 text-[11.5px] text-[#6E4C4A]">{venueAddress}</p>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#A61822] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#821018]"
          >
            <MapPin className="h-3.5 w-3.5" />
            {isBn ? 'Google Maps খুলুন' : 'Open in Google Maps'}
          </a>
        </div>
      </section>

      {/* SECTION 6: Moments Carousel */}
      <section className="border-b border-[#EFE3DF] bg-[#FCFBF9] px-6 py-9 text-center">
        <h2 className="text-[24px] font-bold italic text-[#A61822]">
          {isBn ? 'স্মৃতিময় মুহূর্ত' : 'Moments'}
        </h2>
        <div className="relative mx-auto mt-4 max-w-[285px] overflow-hidden rounded-2xl border border-[#E6C7C4] bg-white p-2 shadow-sm">
          <img
            src={moments[photoIdx]}
            alt="Alta Wedding Moment"
            className="h-48 w-full rounded-xl object-cover"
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
      <section className="border-b border-[#EFE3DF] bg-[#FAF5F2] px-6 py-10 text-center">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.25em] text-[#9E6B68]">
          RSVP
        </p>
        <h2 className="mt-1 text-[24px] font-bold italic text-[#A61822]">
          {isBn ? 'আপনি কি আসছেন?' : 'Will you join us?'}
        </h2>

        <div className="mx-auto mt-5 max-w-[295px] rounded-2xl border border-[#E6C7C4] bg-white p-5 text-left shadow-sm">
          {rsvpSent ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#A61822] text-white">
                <Check className="h-5 w-5" />
              </div>
              <p className="mt-3 text-[15px] font-bold text-[#A61822]">
                {isBn ? 'ধন্যবাদ! আপনার উপস্থিতি নিশ্চিত হয়েছে।' : 'Thank you! Your RSVP is confirmed.'}
              </p>
              <p className="mt-1 text-[11.5px] text-[#6E4C4A]">
                {guestName} · {guestCount} {isBn ? 'জন' : 'guest(s)'}
              </p>
              <button
                type="button"
                onClick={() => setRsvpSent(false)}
                className="mt-3 text-[11px] font-bold text-[#A61822] underline"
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
                        ? 'bg-[#A61822] text-white'
                        : 'border border-[#A61822]/25 bg-white text-[#A61822]'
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
                className="w-full rounded-lg border border-[#E6C7C4] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#A61822]"
              />

              <input
                type="number"
                min="1"
                max="15"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder={isBn ? 'অতিথি সংখ্যা' : 'Number of guests'}
                className="w-full rounded-lg border border-[#E6C7C4] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#A61822]"
              />

              <div className="flex flex-wrap gap-1.5">
                {['Ashirbad', 'Gaye Holud', 'Biye', 'Bou Bhat'].map((ev) => {
                  const active = selectedEvents.includes(ev);
                  return (
                    <button
                      key={ev}
                      type="button"
                      onClick={() => toggleEvent(ev)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                        active
                          ? 'bg-[#A61822] text-white'
                          : 'border border-[#A61822]/30 bg-white text-[#A61822]'
                      }`}
                    >
                      {ev}
                    </button>
                  );
                })}
              </div>

              <textarea
                rows={2}
                value={rsvpNote}
                onChange={(e) => setRsvpNote(e.target.value)}
                placeholder={isBn ? 'শুভকামনা বা বার্তা (ঐচ্ছিক)' : 'Leave a wish for the couple (optional)'}
                className="w-full rounded-lg border border-[#E6C7C4] bg-white px-3 py-2 text-[11.5px] outline-none focus:border-[#A61822]"
              />

              <button
                type="submit"
                className="w-full rounded-full bg-[#A61822] py-2.5 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#821018]"
              >
                {isBn ? 'উত্তর পাঠান ✓' : 'Send reply'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* SECTION 8: Alta Marble Flatlay Finale & DawatLink Share Footer */}
      <section className="bg-[#FCFBF9] px-6 pb-10 pt-10 text-center">
        <div className="mx-auto max-w-[285px]">
          <p className="text-[12px] italic leading-relaxed text-[#6E4C4A]">
            {isBn
              ? 'আমাদের এই শুভ দিনে অংশ নেওয়ার জন্য অসংখ্য ধন্যবাদ।'
              : 'Thank you for being part of our celebration.'}
          </p>
          <h3 className="mt-3 text-[28px] font-bold italic text-[#A61822]">
            {groom} <span className="text-[#C98A5B]">&amp;</span> {bride}
          </h3>

          <div className="mt-4 flex items-center justify-center gap-2">
            <a
              href={waShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1C8A4B] px-3.5 py-2 text-[11px] font-bold text-white shadow-sm"
            >
              <Share2 className="h-3.5 w-3.5" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#A61822]/45 bg-white px-3.5 py-2 text-[11px] font-bold text-[#A61822]"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied ? (isBn ? 'কপি হয়েছে ✓' : 'Copied ✓') : isBn ? 'লিঙ্ক কপি' : 'Copy link'}
            </button>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-[#E6C7C4] shadow-md">
            <img
              src="/themes/alta-premium/alta-flatlay.jpg"
              alt="Alta Marble Flatlay"
              className="h-44 w-full object-cover"
            />
          </div>

          <div className="mt-6 inline-flex flex-col items-center rounded-xl border border-[#E6C7C4] bg-white px-5 py-2.5 shadow-sm">
            <span className="text-[11px] font-bold tracking-[0.32em] text-[#A61822]">
              DAWATLINK
            </span>
            <span className="mt-0.5 text-[9px] text-[#7A5956]">
              Digital Wedding Invitation
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
