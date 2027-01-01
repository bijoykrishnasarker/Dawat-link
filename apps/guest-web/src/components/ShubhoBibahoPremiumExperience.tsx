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

const SPARKS = [
  { left: '16%', top: '20%', delay: '0s', size: 4 },
  { left: '34%', top: '28%', delay: '0.7s', size: 3 },
  { left: '66%', top: '22%', delay: '1.2s', size: 4 },
  { left: '82%', top: '36%', delay: '0.4s', size: 3 },
  { left: '24%', top: '58%', delay: '1.5s', size: 3 },
  { left: '76%', top: '60%', delay: '0.9s', size: 4 },
];

export function ShubhoBibahoPremiumExperience({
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
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['Biye', 'Boubhat']);
  const [rsvpNote, setRsvpNote] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    onOpenedChange?.(true);
  }, [onOpenedChange]);

  const moments = [
    event.couplePhotoUrl || '/themes/shubho-bibaho-premium/shubho-bibaho-cover.jpg',
    event.groomPhotoUrl || '/themes/shubho-bibaho-premium/shubho-bibaho-mandap.jpg',
    event.bridePhotoUrl || '/themes/shubho-bibaho-premium/shubho-bibaho-ghat.jpg',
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
      badge: isBn ? 'মঙ্গল অনুষ্ঠান' : 'MORNING RITUAL',
      title: isBn ? 'গায়ে হলুদ' : 'Gaye Holud',
      date: isBn ? 'শুক্রবার, ১১ ডিসেম্বর ২০২৬' : 'Friday, 11 December 2026',
      time: isBn ? 'সকাল ১১:০০ – দুপুর ২:০০' : '11:00 AM – 2:00 PM',
      venue: isBn ? 'ভট্টাচার্য বাড়ি' : 'Bhattacharya Bari',
      address: venueAddress,
    },
    biye: {
      badge: isBn ? 'মূল অনুষ্ঠান' : 'MAIN EVENT',
      title: isBn ? 'শুভ বিবাহ' : 'Biye',
      date: dateDisplay,
      time: timeDisplay,
      venue: venueName,
      address: venueAddress,
    },
    boubhat: {
      badge: isBn ? 'প্রীতিভোজ' : 'RECEPTION FEAST',
      title: isBn ? 'বৌভাত' : 'Boubhat',
      date: isBn ? 'রবিবার, ১৩ ডিসেম্বর ২০২৬' : 'Sunday, 13 December 2026',
      time: isBn ? 'সন্ধ্যা ৭:৩০ ঘটিকা' : '7:30 PM onwards',
      venue: isBn ? 'বসুন্ধরা কনভেনশন হল' : 'Bashundhara Convention Hall',
      address: isBn ? 'ঢাকা' : 'Dhaka',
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
        backgroundColor: '#FAF3E7',
        color: '#3D1518',
        fontFamily: isBn
          ? '"Noto Serif Bengali", "Playfair Display", Georgia, serif'
          : '"Playfair Display", Georgia, serif',
      }}
    >
      <style>{`
        @keyframes sbFloat {
          0%, 100% { transform: translateY(0px) scale(0.85); opacity: 0.3; }
          50% { transform: translateY(-12px) scale(1.25); opacity: 0.9; }
        }
        @keyframes sbBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
      `}</style>

      {/* SECTION 1: Crimson Drapery, Topor-Mukut, Kalash & Glowing Diyas Hero */}
      <section className="relative flex min-h-[595px] w-full flex-col items-center justify-between overflow-hidden bg-[#3B090D] px-5 pb-7 pt-10 text-center">
        <img
          src="/themes/shubho-bibaho-premium/shubho-bibaho-mandap.jpg"
          alt="Shubho Bibaho Topor Mukut and Glowing Diyas"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(54,8,12,0.35) 0%, rgba(54,8,12,0.18) 45%, rgba(44,6,10,0.68) 100%)',
          }}
        />
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#E8B662]/60" />

        <div className="pointer-events-none absolute inset-0">
          {SPARKS.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-[#FFE29A]"
              style={{
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                boxShadow: '0 0 8px #FFE29A',
                animation: `sbFloat 3.2s ease-in-out ${s.delay} infinite`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 mt-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#F2CE82]">
            {isBn ? 'শুভ বিবাহ আমন্ত্রণ' : 'THE WEDDING OF'}
          </p>
          <h1
            className="mt-2 text-[34px] font-bold italic leading-tight text-[#FFF8E8]"
            style={{ textShadow: '0 3px 18px rgba(0,0,0,0.85)' }}
          >
            {groom} <span className="text-[#F2CE82]">&amp;</span> {bride}
          </h1>
          <div className="mx-auto mt-3 flex items-center justify-center gap-3 text-[12px] font-semibold tracking-[0.24em] text-[#F7DC9F]">
            <span className="h-px w-8 bg-[#E8B662]/70" />
            <span>{dateDisplay}</span>
            <span className="h-px w-8 bg-[#E8B662]/70" />
          </div>
          <p className="mt-2.5 text-[13px] font-semibold text-[#FFF4DC]">{venueName}</p>
          <p className="text-[11px] text-[#F5D9C4]">{venueAddress}</p>
        </div>

        <div
          className="relative z-10 flex flex-col items-center text-[#F7DC9F]"
          style={{ animation: 'sbBounce 2s ease-in-out infinite' }}
        >
          <span className="text-[9.5px] font-bold uppercase tracking-[0.3em]">
            {isBn ? 'নিচে দেখুন' : 'SCROLL'}
          </span>
          <ChevronDown className="mt-0.5 h-4 w-4" />
        </div>
      </section>

      {/* SECTION 2: শুভ বিবাহ & Formal Hindu Family Invitation */}
      <section className="border-b border-[#E3C7A2]/60 bg-[#FAF3E7] px-6 py-10 text-center">
        <div className="mx-auto max-w-[300px] rounded-2xl border border-[#D49F59]/70 bg-[#FFFDF8] px-5 py-7 shadow-sm">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#9E1B24]/10 text-[18px] text-[#9E1B24]">
            🪷
          </div>
          <h2
            className="text-[24px] font-bold text-[#9E1B24]"
            style={{ fontFamily: '"Noto Serif Bengali", Georgia, serif' }}
          >
            শুভ বিবাহ
          </h2>
          <p className="mt-2.5 text-[11.5px] leading-relaxed text-[#6E4440]">
            {isBn
              ? 'ভগবানের আশীর্বাদ ও আমাদের পরিবারের স্নেহসহ শুভ বিবাহ অনুষ্ঠানে আপনি সাদরে আমন্ত্রিত'
              : 'With the blessings of Bhagavan and our families, we joyfully invite you to celebrate the wedding of'}
          </p>

          <div className="mt-5">
            <h3 className="text-[26px] font-bold italic text-[#8A141E]">{groom}</h3>
            <p className="mt-1 text-[11px] text-[#7A514C]">
              {isBn ? `পুত্র: ${groomParents}` : `Son of ${groomParents}`}
            </p>
          </div>

          <div className="my-3.5 flex items-center justify-center gap-2 text-[#C98A3A]">
            <span className="h-px w-10 bg-[#D9B174]" />
            <span className="text-[16px] italic font-bold">&amp;</span>
            <span className="h-px w-10 bg-[#D9B174]" />
          </div>

          <div>
            <h3 className="text-[26px] font-bold italic text-[#8A141E]">{bride}</h3>
            <p className="mt-1 text-[11px] text-[#7A514C]">
              {isBn ? `কন্যা: ${brideParents}` : `Daughter of ${brideParents}`}
            </p>
          </div>

          <p className="mt-5 text-[11px] italic leading-relaxed text-[#6E4440]">
            {isBn
              ? 'আমাদের এই শুভ আনন্দে আপনার সপরিবার উপস্থিতি একান্ত কাম্য।'
              : 'We warmly invite you and your family to share in the joy of our wedding.'}
          </p>

          <div className="mt-6 space-y-4 border-t border-[#EAD3B3] pt-5">
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#B37328]">
                {isBn ? 'বরপক্ষ' : "THE GROOM'S FAMILY"}
              </p>
              <p className="mt-1 text-[12px] font-semibold text-[#3D1518]">{groomParents}</p>
            </div>
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#B37328]">
                {isBn ? 'কনেপক্ষ' : "THE BRIDE'S FAMILY"}
              </p>
              <p className="mt-1 text-[12px] font-semibold text-[#3D1518]">{brideParents}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: The Couple */}
      <section className="border-b border-[#E3C7A2]/60 bg-[#F5EAD9] px-6 py-10 text-center">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.25em] text-[#B37328]">
          {isBn ? 'আমাদের পরিচিতি' : 'GETTING TO KNOW US'}
        </p>
        <h2 className="mt-1 text-[26px] font-bold italic text-[#8A141E]">
          {isBn ? 'বর ও কনে' : 'The couple'}
        </h2>

        <div className="mx-auto mt-6 max-w-[290px] space-y-6">
          <div className="overflow-hidden rounded-2xl border border-[#D49F59]/70 bg-[#FFFDF8] p-4 shadow-sm">
            {event.groomPhotoUrl ? (
              <img
                src={event.groomPhotoUrl}
                alt={groom}
                className="mx-auto h-44 w-full rounded-xl object-cover"
              />
            ) : (
              <div className="mx-auto flex h-36 w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#8A141E] to-[#B8323C] text-[42px] font-bold italic text-[#FFF4DC]">
                {groom[0]?.toUpperCase() || 'R'}
              </div>
            )}
            <h3 className="mt-3 text-[22px] font-bold italic text-[#8A141E]">{groom}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#6E4440]">
              {isBn
                ? 'স্নেহশীল, হাসিখুশি ও ভালোবাসায় পূর্ণ নতুন জীবনের সঙ্গী।'
                : 'Kind-hearted, cheerful, and excited to begin a blessed new chapter together.'}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#D49F59]/70 bg-[#FFFDF8] p-4 shadow-sm">
            {event.bridePhotoUrl ? (
              <img
                src={event.bridePhotoUrl}
                alt={bride}
                className="mx-auto h-44 w-full rounded-xl object-cover"
              />
            ) : (
              <div className="mx-auto flex h-36 w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#B86E1D] to-[#D99B38] text-[42px] font-bold italic text-[#FFFDF5]">
                {bride[0]?.toUpperCase() || 'S'}
              </div>
            )}
            <h3 className="mt-3 text-[22px] font-bold italic text-[#8A141E]">{bride}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#6E4440]">
              {isBn
                ? 'মায়াবী, প্রাণবন্ত এবং প্রতিটি মুহূর্তকে আনন্দে ভরিয়ে তোলার প্রেরণা।'
                : 'Graceful, vibrant, and bringing warmth and light to every celebration.'}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: The Celebrations (4-Day Crimson Tabs) */}
      <section className="border-b border-[#E3C7A2]/60 bg-[#FAF3E7] px-6 py-10 text-center">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.25em] text-[#B37328]">
          {isBn ? 'চার দিনের মঙ্গল উৎসব' : 'FOUR DAYS OF SACRED CELEBRATION'}
        </p>
        <h2 className="mt-1 text-[26px] font-bold italic text-[#8A141E]">
          {isBn ? 'অনুষ্ঠানসূচি' : 'The celebrations'}
        </h2>

        {/* 4 Crimson Pill Tabs */}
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
                : 'Boubhat';
            const active = activeDay === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveDay(tab)}
                className={`rounded-full px-3 py-1.5 text-[10.5px] font-bold transition ${
                  active
                    ? 'bg-[#9E1B24] text-white shadow-sm'
                    : 'border border-[#9E1B24]/30 bg-white text-[#9E1B24]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Active Celebration Card */}
        <div className="mx-auto mt-5 max-w-[295px] overflow-hidden rounded-2xl border border-[#9E1B24]/35 bg-[#FFFDF8] shadow-sm">
          <img
            src="/themes/shubho-bibaho-premium/shubho-bibaho-mandap.jpg"
            alt={currentEvent.title}
            className="h-28 w-full object-cover object-bottom"
          />
          <div className="p-5">
            <span className="inline-block rounded-full bg-[#9E1B24] px-3 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#FFF4DC]">
              {currentEvent.badge}
            </span>
            <h3 className="mt-2.5 text-[24px] font-bold italic text-[#8A141E]">
              {currentEvent.title}
            </h3>
            <p className="mt-1 text-[12px] font-bold text-[#B37328]">{currentEvent.date}</p>
            <p className="mt-0.5 text-[12px] font-medium text-[#5A3230]">{currentEvent.time}</p>
            <div className="mx-auto my-3 h-px w-16 bg-[#E3C7A2]" />
            <p className="text-[13px] font-bold text-[#3D1518]">{currentEvent.venue}</p>
            <p className="text-[11px] text-[#7A514C]">{currentEvent.address}</p>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#9E1B24] px-4 py-2 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#7D121A]"
            >
              <MapPin className="h-3.5 w-3.5" />
              {isBn ? 'লোকেশন দেখুন' : 'See directions'}
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5: Where to Find Us */}
      <section className="border-b border-[#E3C7A2]/60 bg-[#F5EAD9] px-6 py-9 text-center">
        <h2 className="text-[24px] font-bold italic text-[#8A141E]">
          {isBn ? 'ভেন্যু ও ঠিকানা' : 'Where to find us'}
        </h2>
        <div className="mx-auto mt-4 max-w-[295px] rounded-2xl border border-[#D49F59]/70 bg-[#FFFDF8] p-5 shadow-sm">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#9E1B24]/10 text-[#9E1B24]">
            <MapPin className="h-5 w-5" />
          </div>
          <p className="mt-2.5 text-[15px] font-bold text-[#3D1518]">{venueName}</p>
          <p className="mt-1 text-[11.5px] text-[#6E4440]">{venueAddress}</p>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#9E1B24] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#7D121A]"
          >
            <MapPin className="h-3.5 w-3.5" />
            {isBn ? 'Google Maps খুলুন' : 'Open in Google Maps'}
          </a>
        </div>
      </section>

      {/* SECTION 6: Moments Carousel */}
      <section className="border-b border-[#E3C7A2]/60 bg-[#FAF3E7] px-6 py-9 text-center">
        <h2 className="text-[24px] font-bold italic text-[#8A141E]">
          {isBn ? 'স্মৃতিময় মুহূর্ত' : 'Moments'}
        </h2>
        <div className="relative mx-auto mt-4 max-w-[290px] overflow-hidden rounded-2xl border-2 border-[#D49F59]/75 bg-[#3B090D] shadow-md">
          <img
            src={moments[photoIdx]}
            alt="Shubho Bibaho Moment"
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
      <section className="border-b border-[#E3C7A2]/60 bg-[#F5EAD9] px-6 py-10 text-center">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.25em] text-[#B37328]">
          RSVP
        </p>
        <h2 className="mt-1 text-[24px] font-bold italic text-[#8A141E]">
          {isBn ? 'আপনি কি আসছেন?' : 'Will you join us?'}
        </h2>

        <div className="mx-auto mt-5 max-w-[295px] rounded-2xl border border-[#D49F59]/70 bg-[#FFFDF8] p-5 text-left shadow-sm">
          {rsvpSent ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#9E1B24] text-white">
                <Check className="h-5 w-5" />
              </div>
              <p className="mt-3 text-[15px] font-bold text-[#8A141E]">
                {isBn ? 'ধন্যবাদ! আপনার উপস্থিতি নিশ্চিত হয়েছে।' : 'Thank you! Your RSVP is confirmed.'}
              </p>
              <p className="mt-1 text-[11.5px] text-[#6E4440]">
                {guestName} · {guestCount} {isBn ? 'জন' : 'guest(s)'}
              </p>
              <button
                type="button"
                onClick={() => setRsvpSent(false)}
                className="mt-3 text-[11px] font-bold text-[#9E1B24] underline"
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
                        ? 'bg-[#9E1B24] text-white'
                        : 'border border-[#9E1B24]/25 bg-white text-[#9E1B24]'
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
                className="w-full rounded-lg border border-[#D49F59] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#9E1B24]"
              />

              <input
                type="number"
                min="1"
                max="15"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder={isBn ? 'অতিথি সংখ্যা' : 'Number of guests'}
                className="w-full rounded-lg border border-[#D49F59] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#9E1B24]"
              />

              <div className="flex flex-wrap gap-1.5">
                {['Ashirbad', 'Gaye Holud', 'Biye', 'Boubhat'].map((ev) => {
                  const active = selectedEvents.includes(ev);
                  return (
                    <button
                      key={ev}
                      type="button"
                      onClick={() => toggleEvent(ev)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                        active
                          ? 'bg-[#9E1B24] text-white'
                          : 'border border-[#9E1B24]/30 bg-white text-[#9E1B24]'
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
                className="w-full rounded-lg border border-[#D49F59] bg-white px-3 py-2 text-[11.5px] outline-none focus:border-[#9E1B24]"
              />

              <button
                type="submit"
                className="w-full rounded-full bg-[#9E1B24] py-2.5 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#7D121A]"
              >
                {isBn ? 'উপস্থিতি পাঠান ✓' : 'Send RSVP'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* SECTION 8: Moonlit Temple Ghat River Finale & DawatLink Share Footer */}
      <section className="relative overflow-hidden bg-[#1D070B] px-6 pb-10 pt-10 text-center text-[#FFF8E8]">
        <img
          src="/themes/shubho-bibaho-premium/shubho-bibaho-ghat.jpg"
          alt="Moonlit Temple Ghat with Floating Diyas"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-56 w-full object-cover opacity-70"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(29,7,11,0.96) 0%, rgba(29,7,11,0.72) 55%, rgba(29,7,11,0.88) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[285px]">
          <p className="text-[9.5px] font-bold uppercase tracking-[0.26em] text-[#F2CE82]">
            {isBn ? 'শুভ মুহূর্তের অপেক্ষায়' : 'THE CELEBRATION IS NEAR'}
          </p>
          <p className="mt-3 text-[12px] italic leading-relaxed text-[#F5E7C8]">
            {isBn
              ? 'আপনার আশীর্বাদই আমাদের নতুন সংসারের আলো। আমাদের এই শুভ দিনে অংশ নেওয়ার জন্য ধন্যবাদ।'
              : 'Your blessings are the light of our new home. Thank you for being part of our story.'}
          </p>
          <h3 className="mt-4 text-[28px] font-bold italic text-[#FFF8E8]">
            {groom} <span className="text-[#F2CE82]">&amp;</span> {bride}
          </h3>

          <p className="mt-5 text-[9.5px] font-bold uppercase tracking-[0.24em] text-[#F2CE82]">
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
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F2CE82]/80 bg-[#1D070B]/70 px-3.5 py-2 text-[11px] font-bold text-[#F7DC9F]"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied ? (isBn ? 'কপি হয়েছে ✓' : 'Copied ✓') : isBn ? 'লিঙ্ক কপি' : 'Copy link'}
            </button>
          </div>

          <div className="mt-8 inline-flex flex-col items-center rounded-xl border border-[#E8B662]/55 bg-[#1D070B]/80 px-5 py-2.5">
            <span className="text-[11px] font-bold tracking-[0.32em] text-[#F7DC9F]">
              DAWATLINK
            </span>
            <span className="mt-0.5 text-[9px] text-[#F5D9C4]/80">
              Digital Wedding Invitation
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
