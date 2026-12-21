'use client';

import React, { useEffect, useState } from 'react';
import { Calendar, Check, ChevronDown, Gift, MapPin, RotateCcw } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';
import { FormalInviteCardBlock } from './FormalInviteCardBlock';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

function getInitials(groom: string, bride: string): string {
  const g = groom.trim()[0]?.toUpperCase() || 'O';
  const b = bride.trim()[0]?.toUpperCase() || 'H';
  return bride.trim() ? `${g} & ${b}` : g;
}

/**
 * Baroque Gold Filigree Crest SVG (used on top of Welcome Card & Curtain).
 */
function GoldFiligreeCrest({ className = 'h-10 w-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 54" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cr-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5DC9B" />
          <stop offset="50%" stopColor="#C89B4F" />
          <stop offset="100%" stopColor="#8C6324" />
        </linearGradient>
      </defs>
      <path
        d="M90 6 C84 18, 72 22, 54 22 C36 22, 24 32, 10 38 C28 36, 44 30, 62 32 C76 34, 84 42, 90 48 C96 42, 104 34, 118 32 C136 30, 152 36, 170 38 C156 32, 144 22, 126 22 C108 22, 96 18, 90 6 Z"
        fill="url(#cr-gold)"
        opacity="0.92"
      />
      <circle cx="90" cy="24" r="5" fill="#FFFDF7" stroke="#9B702C" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Crystal Chandelier SVG for the Ivory Arch Hero & Draped Cream Venue Stage.
 */
function CrystalChandelierSvg({ className = 'h-20 w-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} fill="none" aria-hidden="true">
      <line x1="60" y1="0" x2="60" y2="24" stroke="#C89B4F" strokeWidth="2" />
      <path d="M24 52 Q60 72 96 52" stroke="#C89B4F" strokeWidth="2" fill="none" />
      <path d="M36 38 Q60 54 84 38" stroke="#D8B36A" strokeWidth="1.6" fill="none" />
      <path d="M60 24 L42 52 M60 24 L78 52 M60 24 L60 66" stroke="#D8B36A" strokeWidth="1.4" />
      {[28, 42, 60, 78, 92].map((x, idx) => (
        <g key={x}>
          <rect x={x - 2} y={idx === 2 ? 32 : 42} width="4" height="10" rx="1" fill="#FFF9EC" stroke="#C89B4F" strokeWidth="0.8" />
          <ellipse cx={x} cy={idx === 2 ? 30 : 40} rx="2" ry="3.5" fill="#FDE68A" />
          <path d={`M${x} ${idx === 2 ? 66 : 56} L${x - 2.5} ${idx === 2 ? 78 : 68} L${x} ${idx === 2 ? 84 : 74} L${x + 2.5} ${idx === 2 ? 78 : 68} Z`} fill="#FFFDF8" stroke="#C89B4F" strokeWidth="0.8" opacity="0.9" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Classical Stone Fountain Centerpiece SVG (from cr_3.png).
 */
function ClassicalFountainSvg({ className = 'h-28 w-36' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 120" className={className} fill="none" aria-hidden="true">
      {/* Water arcs */}
      <path d="M80 26 Q64 20 56 44 M80 26 Q96 20 104 44" stroke="#E2E8F0" strokeWidth="1.8" strokeDasharray="3 2" />
      <path d="M56 54 Q40 58 34 86 M104 54 Q120 58 126 86" stroke="#E2E8F0" strokeWidth="1.6" strokeDasharray="3 2" />
      {/* Top tier */}
      <ellipse cx="80" cy="46" rx="22" ry="6" fill="#F5ECE1" stroke="#C8A98E" strokeWidth="1.4" />
      <path d="M62 46 Q80 58 98 46" fill="#E8D8C6" stroke="#C8A98E" strokeWidth="1.2" />
      {/* Middle pedestal & tier */}
      <rect x="74" y="54" width="12" height="28" fill="#EFE4D6" stroke="#C8A98E" strokeWidth="1.2" />
      <ellipse cx="80" cy="84" rx="44" ry="10" fill="#F7EFE6" stroke="#C8A98E" strokeWidth="1.5" />
      <path d="M36 84 L42 104 Q80 114 118 104 L124 84 Z" fill="#E9DAC8" stroke="#C8A98E" strokeWidth="1.5" />
      {/* Small crimson/ivory floral bouquet at base */}
      <circle cx="48" cy="96" r="7" fill="#8B1531" />
      <circle cx="58" cy="98" r="6" fill="#FFF7EE" />
      <circle cx="40" cy="100" r="5.5" fill="#A61C3C" />
    </svg>
  );
}

const FAQ_ITEMS = [
  {
    qEn: 'Are children welcome?',
    qBn: 'শিশুরা কি আসতে পারবে?',
    aEn: 'We love your little ones! Families and children are warmly welcome to celebrate with us.',
    aBn: 'অবশ্যই! পরিবার ও শিশুদের নিয়ে সপরিবারে আমাদের আয়োজনে অংশ নেওয়ার জন্য আন্তরিক আমন্ত্রণ।',
  },
  {
    qEn: 'Is there Parking available?',
    qBn: 'পার্কিংয়ের ব্যবস্থা আছে কি?',
    aEn: 'YES — Complimentary valet and guest parking is available right at the venue entrance.',
    aBn: 'হ্যাঁ — ভেন্যুর সামনেই অতিথিদের জন্য ফ্রি ও নিরাপদ পার্কিংয়ের ব্যবস্থা রয়েছে।',
  },
  {
    qEn: 'Hotel Stay & Travel Info',
    qBn: 'হোটেল ও যাতায়াতের তথ্য',
    aEn: 'Nearby partner hotels are within 5 minutes of the venue. Tap View on Map for directions.',
    aBn: 'ভেন্যুর ৫ মিনিটের মধ্যেই ভালো হোটেল রয়েছে। লোকেশনের জন্য ম্যাপে দেখুন বাটনে ট্যাপ করুন।',
  },
];

const DRESS_SWATCHES = ['#F5F5F4', '#C6D1E0', '#DAC7BC', '#B5B2B8', '#1D4ED8', '#18181B'];

export function CrimsonSatinCurtainExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [opened, setOpened] = useState(false);
  const [parting, setParting] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // RSVP State
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpWish, setRsvpWish] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  useEffect(() => {
    setOpened(false);
    setParting(false);
    setRsvpSent(false);
    onOpenedChange?.(false);
  }, [resetTrigger, event.id]);

  function handleOpenCurtains() {
    if (parting) return;
    setParting(true);
    onOpenedChange?.(true);
    setTimeout(() => {
      setOpened(true);
    }, 900);
  }

  function handleReplay() {
    setOpened(false);
    setParting(false);
    onOpenedChange?.(false);
  }

  function handleDownloadIcs() {
    const start = new Date(event.dateIso);
    const fmt = (d: Date) =>
      d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${event.groomName}${event.brideName ? ` & ${event.brideName}` : ''} - ${event.eventTitle}`,
      `LOCATION:${event.venueName}, ${event.venueAddress}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const initials = getInitials(event.groomName, event.brideName);
  const crimson = '#6B0C23';
  const crimsonDark = '#3B0412';
  const gold = '#D6AE68';
  const mapsDirectUrl = `https://maps.google.com/?q=${encodeURIComponent(
    event.mapsQuery || `${event.venueName} ${event.venueAddress}`
  )}`;

  // =========================================================================
  // SCENE 1: GATHERING CRIMSON SATIN CURTAINS & GOLD DIAMOND CREST (cr_1 -> cr_2)
  // =========================================================================
  if (!opened) {
    return (
      <button
        type="button"
        onClick={handleOpenCurtains}
        aria-label="Tap monogram crest to part crimson satin curtains"
        className="relative flex h-[660px] w-full items-center justify-center overflow-hidden bg-[#FDF8F2] focus:outline-none"
      >
        {/* Radiant Ivory Glow behind the curtains as they part */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFFDF9] via-[#F9EFE3] to-[#EFE0CE] transition-opacity duration-700"
          style={{ opacity: parting ? 1 : 0.2 }}
        />

        {/* LEFT Pleated Crimson Satin Curtain Flap */}
        <div
          className="absolute top-0 bottom-0 left-0 w-1/2 border-r border-[#E8C88A]/60 transition-transform duration-900"
          style={{
            background:
              'repeating-linear-gradient(102deg, #4B0516 0px, #7A0E2A 26px, #9B183A 42px, #5A081C 68px)',
            transform: parting ? 'translateX(-105%)' : 'translateX(0%)',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            boxShadow: 'inset -18px 0 36px rgba(0,0,0,0.45)',
          }}
        >
          {/* Decorative crimson rose & gold branch accent */}
          <div className="absolute top-[38%] left-3 text-3xl opacity-85 drop-shadow-md">🌹</div>
          <div className="absolute bottom-[28%] left-5 text-xl text-[#EBD09B] opacity-75">🌿</div>
        </div>

        {/* RIGHT Pleated Crimson Satin Curtain Flap */}
        <div
          className="absolute top-0 right-0 bottom-0 w-1/2 border-l border-[#E8C88A]/60 transition-transform duration-900"
          style={{
            background:
              'repeating-linear-gradient(-102deg, #4B0516 0px, #7A0E2A 26px, #9B183A 42px, #5A081C 68px)',
            transform: parting ? 'translateX(105%)' : 'translateX(0%)',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            boxShadow: 'inset 18px 0 36px rgba(0,0,0,0.45)',
          }}
        >
          <div className="absolute top-[52%] right-3 text-3xl opacity-85 drop-shadow-md">🌹</div>
          <div className="absolute top-[32%] right-5 text-xl text-[#EBD09B] opacity-75">🌿</div>
        </div>

        {/* Top Gold Filigree Crest */}
        <div
          className="pointer-events-none absolute top-14 right-0 left-0 z-20 flex justify-center transition-opacity duration-500"
          style={{ opacity: parting ? 0 : 1 }}
        >
          <GoldFiligreeCrest className="h-9 w-28" />
        </div>

        {/* Centered Gold-Trimmed Diamond Monogram Crest ("O & H") */}
        <div
          className="relative z-30 flex flex-col items-center transition-all duration-500"
          style={{
            opacity: parting ? 0 : 1,
            transform: parting ? 'scale(1.18)' : 'scale(1)',
          }}
        >
          <div className="relative flex h-28 w-28 rotate-45 items-center justify-center rounded-2xl border-[3px] border-[#E8C88A] bg-gradient-to-br from-[#FFFDF8] to-[#F2E5D3] shadow-[0_14px_38px_rgba(0,0,0,0.55)] ring-4 ring-[#6B0C23]/70">
            <div className="-rotate-45 text-center">
              <span className="font-serif text-2xl font-medium italic" style={{ color: crimson }}>
                {initials}
              </span>
            </div>
          </div>

          <p className="mt-10 rounded-full border border-[#E8C88A]/60 bg-[#3B0412]/80 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F7E3BA] shadow-md backdrop-blur-xs">
            {locale === 'bn' ? 'পর্দা সরাতে ট্যাপ করুন ✦' : 'TAP CREST TO OPEN ✦'}
          </p>
        </div>
      </button>
    );
  }

  // =========================================================================
  // OPENED CRIMSON SATIN CURTAIN & IVORY ARCH INVITATION (cr_3 -> cr_8)
  // =========================================================================
  return (
    <div className="bg-[#56081D] text-[#3B2328]">
      {/* 1. ARCHED CLASSICAL IVORY HERO (cr_3.png top) */}
      <section className="relative px-3.5 pt-14 pb-6">
        <div className="relative overflow-hidden rounded-t-[170px] rounded-b-3xl border-[3px] border-[#D6AE68] bg-gradient-to-b from-[#FFFDF9] via-[#FAF3E9] to-[#EFE2D2] px-5 pt-6 pb-8 text-center shadow-2xl">
          {/* Crystal Chandelier */}
          <div className="flex justify-center">
            <CrystalChandelierSvg className="h-20 w-24" />
          </div>

          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.26em] text-[#8B5A3C]">
            {locale === 'bn' ? 'শুভ বিবাহের আমন্ত্রণ' : 'TOGETHER WITH THEIR FAMILIES'}
          </p>

          <h1
            className="mt-2 font-serif text-3xl leading-tight font-medium italic"
            style={{ color: crimson }}
          >
            {event.groomName}
            {event.brideName ? ` & ${event.brideName}` : ''}
          </h1>
          <p className="mt-1 text-xs font-semibold tracking-widest text-[#7A4952]">
            {event.dateDisplay}
          </p>

          {/* Classical Stone Fountain Centerpiece */}
          <div className="mt-3 flex justify-center">
            <ClassicalFountainSvg className="h-28 w-36" />
          </div>
        </div>
      </section>

      {/* 2. FRAMED GOLD FILIGREE "WELCOME" & "JOIN US" CARD (cr_3 bottom & cr_4 top) */}
      <section className="px-4 py-4">
        <div className="relative rounded-3xl border-2 border-[#D6AE68] bg-gradient-to-b from-[#FFFDF9] to-[#F7EEE2] px-6 py-7 text-center shadow-xl">
          <div className="flex justify-center">
            <GoldFiligreeCrest className="h-9 w-28" />
          </div>

          <h2 className="mt-1 font-serif text-3xl italic" style={{ color: crimson }}>
            {locale === 'bn' ? 'স্বাগতম' : 'Welcome'}
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#5E4147]">
            {locale === 'bn'
              ? 'আনন্দ ও কৃতজ্ঞতা ভরা হৃদয়ে আমাদের জীবনের সবচেয়ে বিশেষ দিনটিতে আপনাকে স্বাগত জানাচ্ছি। প্রিয়জনদের পাশে পেলেই এই উদযাপন পূর্ণতা পাবে।'
              : 'With hearts full of happiness and gratitude, we welcome you to share in one of the most special days of our lives. Having our favourite people by our side makes this celebration even more meaningful.'}
          </p>

          <div className="mx-auto my-5 h-px w-20 bg-[#D6AE68]/70" />

          <FormalInviteCardBlock
            event={event}
            locale={locale}
            accentColor={crimson}
            inkColor="#3B2328"
            surfaceClassName="bg-[#FFFDF9]/80"
            borderColor="#D6AE68"
          />
        </div>
      </section>

      {/* 3. COUPLE PORTRAIT & CRIMSON VELVET COUNTDOWN STAGE (cr_4 & cr_5) */}
      <section
        className="relative overflow-hidden px-5 py-8 text-center text-[#FAF3EA]"
        style={{
          background: `radial-gradient(circle at 50% 30%, #7C102B 0%, ${crimsonDark} 80%)`,
        }}
      >
        {/* Framed Couple Portrait (shows uploaded photo if present, or romantic crest portrait) */}
        <div className="mx-auto h-52 w-44 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#D6AE68] bg-[#460617] shadow-2xl">
          {event.couplePhotoUrl ? (
            <img
              src={event.couplePhotoUrl}
              alt={`${event.groomName} & ${event.brideName}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#6E0D26] to-[#3B0412] p-4">
              <span className="font-serif text-4xl italic text-[#F3D8A0]">{initials}</span>
              <span className="mt-2 text-[10px] uppercase tracking-[0.22em] text-[#E6C999]/80">
                {event.dateDisplay}
              </span>
            </div>
          )}
        </div>

        <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.26em] text-[#E8C88A]">
          {locale === 'bn' ? 'শুভ মুহূর্তের অপেক্ষায়' : 'COUNTING DOWN TO FOREVER'}
        </p>
        <div className="mt-1">
          <CountdownTimer targetIso={event.dateIso} locale={locale} primaryColor="#F3D8A0" />
        </div>
      </section>

      {/* 4. "THE VENUE" — DRAPED CREAM SILK CURTAINS & CHANDELIER (cr_6.png) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF4EC] to-[#F2E6D7] px-5 pt-2 pb-8 text-center">
        {/* Draped Cream Curtain Swags at top */}
        <svg viewBox="0 0 360 72" className="mx-auto -mt-2 w-full" fill="none" aria-hidden="true">
          <path d="M0 0 H360 V14 Q270 68 180 28 Q90 68 0 14 Z" fill="#EFE2D1" stroke="#D8C2A8" strokeWidth="1.5" />
          <path d="M0 0 Q90 54 180 22 Q270 54 360 0" stroke="#DFCCB4" strokeWidth="2" fill="none" />
        </svg>

        <div className="-mt-4 flex justify-center">
          <CrystalChandelierSvg className="h-16 w-20" />
        </div>

        <h3 className="mt-1 font-serif text-3xl italic" style={{ color: crimson }}>
          {locale === 'bn' ? 'অনুষ্ঠানের স্থান' : 'The Venue'}
        </h3>
        <p className="mt-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#4B2D33]">
          {event.venueName}
        </p>
        <p className="mt-1 text-xs text-[#6B4A50]">{event.venueAddress}</p>

        <div className="mx-auto mt-5 grid max-w-[270px] grid-cols-2 gap-2.5">
          <a
            href={mapsDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-full text-[11px] font-bold text-white shadow-md transition hover:opacity-95"
            style={{ backgroundColor: crimson }}
          >
            <MapPin className="h-3.5 w-3.5" />
            {locale === 'bn' ? 'গুগল ম্যাপ' : 'Google Maps'}
          </a>
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#6B0C23] bg-white text-[11px] font-bold shadow-2xs transition hover:bg-[#FFF9F2]"
            style={{ color: crimson }}
          >
            <Calendar className="h-3.5 w-3.5" />
            {locale === 'bn' ? 'ক্যালেন্ডার' : 'Calendar'}
          </button>
        </div>
      </section>

      {/* 5. "THE DETAILS" — FAQ ACCORDIONS + "A LITTLE SOMETHING EXTRA" (cr_7.png) */}
      <section className="bg-[#FFFDF9] px-5 py-8 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#8C6324]">
          {locale === 'bn' ? 'গুরুত্বপূর্ণ তথ্য' : 'THE DETAILS'}
        </p>

        <div className="mt-4 space-y-2 text-left">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.qEn}
                className="overflow-hidden rounded-2xl border border-[#E5D5C0] bg-[#FAF5EE]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-4 py-3 text-xs font-bold text-[#4B262D]"
                >
                  <span>{locale === 'bn' ? item.qBn : item.qEn}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    style={{ color: crimson }}
                  />
                </button>
                {isOpen && (
                  <p className="border-t border-[#E5D5C0]/70 px-4 py-2.5 text-[11px] leading-relaxed text-[#6B4A50]">
                    {locale === 'bn' ? item.aBn : item.aEn}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Gift Note — "A Little Something Extra" */}
        <div className="mt-7 border-t border-[#E5D5C0] pt-6">
          <Gift className="mx-auto h-6 w-6" style={{ color: crimson }} />
          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#6B4A50]">
            {locale === 'bn' ? 'উপহার প্রসঙ্গে' : 'A LITTLE SOMETHING'}
          </p>
          <p className="font-serif text-3xl italic" style={{ color: crimson }}>
            {locale === 'bn' ? 'ভালোবাসাই সেরা উপহার' : 'Extra'}
          </p>
          <p className="mx-auto mt-2 max-w-[260px] text-xs leading-relaxed text-[#5E4147]">
            {locale === 'bn'
              ? 'আপনার উপস্থিতিই আমাদের কাছে সবচেয়ে বড় উপহার।'
              : 'Your presence is the greatest gift we could ask for. If you wish to give something extra, your blessings or a gift card will be warmly appreciated.'}
          </p>
        </div>
      </section>

      {/* 6. "DRESS CODE" ON DEEP CRIMSON VELVET (cr_8.png top) */}
      <section
        className="px-5 py-8 text-center text-[#FAF3EA]"
        style={{
          background: `radial-gradient(circle at 50% 0%, #8A1332 0%, ${crimsonDark} 75%)`,
        }}
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#E8C88A]">
          {locale === 'bn' ? 'পোশাকের রঙ' : 'DRESS CODE'}
        </p>
        <div className="mt-4 flex items-center justify-center gap-2">
          {DRESS_SWATCHES.map((hex) => (
            <span
              key={hex}
              className="h-8 w-8 rounded-full border-2 border-white/60 shadow-md"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
        <p className="mt-4 text-xs font-medium text-[#F5E6D3]">
          {locale === 'bn'
            ? 'পুরুষ: কালো বা বেইজ স্যুট / পাঞ্জাবি · নারী: বেইজ, আইভরি বা উৎসবমুখর শাড়ি'
            : 'Men: Black or Beige Suits · Ladies: Shades of Beige & Formal'}
        </p>
      </section>

      {/* 7. GOLD-FRAMED ENVELOPE "CONFIRM YOUR ATTENDANCE" RSVP (cr_8.png bottom) */}
      <section className="px-4 pt-6 pb-12">
        <div className="rounded-3xl border-2 border-[#D6AE68] bg-gradient-to-b from-[#FFFDF9] to-[#F6ECE0] p-5 text-left shadow-2xl">
          <div className="flex justify-center">
            <GoldFiligreeCrest className="h-8 w-24" />
          </div>
          <h3 className="text-center font-serif text-2xl italic" style={{ color: crimson }}>
            {locale === 'bn' ? 'উপস্থিতি নিশ্চিত করুন' : 'Confirm Your Attendance'}
          </h3>

          {rsvpSent ? (
            <div className="mt-4 rounded-2xl bg-[#EFE4D6] p-4 text-center">
              <Check className="mx-auto mb-1 h-6 w-6" style={{ color: crimson }} />
              <p className="text-xs font-bold" style={{ color: crimson }}>
                {locale === 'bn'
                  ? 'ধন্যবাদ! আপনার RSVP গ্রহণ করা হয়েছে।'
                  : 'Thank you! Your attendance is confirmed.'}
              </p>
            </div>
          ) : (
            <form
              className="mt-4 space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (!rsvpName.trim()) return;
                setRsvpSent(true);
              }}
            >
              <input
                type="text"
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder={locale === 'bn' ? 'আপনার নাম' : 'Your full name'}
                className="w-full rounded-xl border border-[#D8C2A8] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#6B0C23]"
              />
              <input
                type="number"
                min={1}
                max={12}
                value={rsvpGuests}
                onChange={(e) => setRsvpGuests(e.target.value)}
                placeholder={locale === 'bn' ? 'অতিথির সংখ্যা' : 'Number of guests'}
                className="w-full rounded-xl border border-[#D8C2A8] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#6B0C23]"
              />
              <textarea
                rows={2}
                value={rsvpWish}
                onChange={(e) => setRsvpWish(e.target.value)}
                placeholder={locale === 'bn' ? 'শুভেচ্ছা বার্তা...' : 'Write a wish for the couple...'}
                className="w-full rounded-xl border border-[#D8C2A8] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#6B0C23]"
              />
              <button
                type="submit"
                className="min-h-[42px] w-full rounded-xl text-xs font-bold text-white shadow-md transition hover:opacity-95"
                style={{ backgroundColor: crimson }}
              >
                {locale === 'bn' ? 'নিশ্চিত করুন' : 'Send RSVP'}
              </button>
            </form>
          )}
        </div>

        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D6AE68]/70 bg-[#3B0412] px-4 py-1.5 text-[11px] font-bold text-[#F3D8A0]"
          >
            <RotateCcw className="h-3 w-3" />
            {locale === 'bn' ? 'আবার পর্দা খুলুন' : 'Replay Satin Curtains'}
          </button>
        </div>
      </section>
    </div>
  );
}
