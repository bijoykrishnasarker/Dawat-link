'use client';

import React, { useEffect, useState } from 'react';
import { Calendar, Check, MapPin, RotateCcw, Share2 } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

function TempleBellsSvg({ className = 'h-24 w-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 120" className={className} fill="none" aria-hidden="true">
      <line x1="28" y1="0" x2="28" y2="48" stroke="#8C6239" strokeWidth="2" strokeDasharray="3 2" />
      <line x1="60" y1="0" x2="60" y2="74" stroke="#8C6239" strokeWidth="2" strokeDasharray="3 2" />
      <path d="M16 66 Q28 42 40 66 Z" fill="#A67442" stroke="#5C3A1E" strokeWidth="1.5" />
      <ellipse cx="28" cy="66" rx="12" ry="3" fill="#7D5229" />
      <circle cx="28" cy="70" r="3" fill="#5C3A1E" />
      <path d="M46 96 Q60 68 74 96 Z" fill="#A67442" stroke="#5C3A1E" strokeWidth="1.5" />
      <ellipse cx="60" cy="96" rx="14" ry="3.5" fill="#7D5229" />
      <circle cx="60" cy="101" r="3.2" fill="#5C3A1E" />
    </svg>
  );
}

function TrishulDamaruSvg({ className = 'h-16 w-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 90" className={className} fill="none" aria-hidden="true">
      <line x1="35" y1="8" x2="35" y2="82" stroke="#7A4922" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M16 18 C14 38, 26 42, 35 42 C44 42, 56 38, 54 18" stroke="#7A4922" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M35 6 L31 16 L39 16 Z" fill="#7A4922" />
      <path d="M22 46 L48 58 L48 46 L22 58 Z" fill="#A66B32" stroke="#5A3214" strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="35" y1="49" x2="35" y2="55" stroke="#8B1E28" strokeWidth="3" />
    </svg>
  );
}

function BrassLampSvg({ className = 'h-20 w-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
      <ellipse cx="50" cy="16" rx="4" ry="8" fill="#F59E0B" />
      <ellipse cx="50" cy="18" rx="2" ry="4" fill="#FFFBEB" />
      <path d="M36 28 Q50 38 64 28 L58 38 L42 38 Z" fill="#A67442" stroke="#5C3A1E" strokeWidth="1.5" />
      <rect x="47" y="38" width="6" height="36" fill="#9A6836" stroke="#5C3A1E" strokeWidth="1.4" />
      <ellipse cx="50" cy="76" rx="18" ry="5" fill="#8C5B2B" stroke="#5C3A1E" strokeWidth="1.5" />
      <circle cx="34" cy="80" r="4.5" fill="#FFFDF8" />
      <circle cx="44" cy="83" r="4" fill="#9E1F2E" />
      <circle cx="56" cy="83" r="4.5" fill="#FFFDF8" />
      <circle cx="66" cy="80" r="4" fill="#9E1F2E" />
    </svg>
  );
}

export function SacredHandsTempleExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  // Smooth continuous intro phases:
  // 0: hands apart -> 1: hands glide toward center -> 2: hands join together -> 3: seamless crossfade into invitation
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0);
  const [replayTick, setReplayTick] = useState(0);
  const [sharedCopied, setSharedCopied] = useState(false);

  // RSVP State
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpWish, setRsvpWish] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  useEffect(() => {
    setPhase(0);
    onOpenedChange?.(false);
    const t1 = setTimeout(() => setPhase(1), 160);
    const t2 = setTimeout(() => setPhase(2), 1650);
    const t3 = setTimeout(() => {
      setPhase(3);
      onOpenedChange?.(true);
    }, 3150);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [resetTrigger, replayTick, event.id]);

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

  function handleShare() {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setSharedCopied(true);
    setTimeout(() => setSharedCopied(false), 2000);
  }

  const parsedDate = (() => {
    const d = new Date(event.dateIso);
    if (Number.isNaN(d.getTime())) {
      return { day: '24', monthYear: 'DECEMBER 2026', weekday: 'Thursday' };
    }
    return {
      day: String(d.getDate()),
      monthYear: `${d.toLocaleString('en-US', { month: 'long' }).toUpperCase()} ${d.getFullYear()}`,
      weekday: d.toLocaleString('en-US', { weekday: 'long' }),
    };
  })();

  // Only show parents if explicitly set (never leak default Nikkah placeholder text into Temple card)
  const rawHostLine = event.hostFamilyLine?.trim() || '';
  const safeGroomParents =
    event.groomParents?.trim() ||
    (rawHostLine && !/nikkah/i.test(rawHostLine) ? rawHostLine : '');
  const safeBrideParents = event.brideParents?.trim() || '';

  const maroon = '#6E1420';
  const sandalInk = '#4A2C1D';
  const accentBrown = '#8E4E1E';
  const mapsDirectUrl = `https://maps.google.com/?q=${encodeURIComponent(
    event.mapsQuery || `${event.venueName} ${event.venueAddress}`
  )}`;
  const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${event.groomName}${event.brideName ? ` & ${event.brideName}` : ''} Wedding`
  )}&location=${encodeURIComponent(`${event.venueName}, ${event.venueAddress}`)}`;

  return (
    <div
      className="relative min-h-[660px] overflow-hidden text-center"
      style={{
        background:
          'linear-gradient(180deg, #EFE3CE 0%, #E7D5B6 38%, #DFC9A4 72%, #D7BE94 100%)',
        color: sandalInk,
      }}
    >
      {/* ================================================================= */}
      {/* SMOOTH CROSSFADE INTRO OVERLAY (Hands Glide & Join Above Couple)  */}
      {/* ================================================================= */}
      <button
        type="button"
        onClick={() => {
          setPhase(3);
          onOpenedChange?.(true);
        }}
        aria-label="Tap to open invitation"
        className="absolute inset-0 z-30 flex h-[660px] w-full flex-col justify-between overflow-hidden text-center transition-opacity duration-900 focus:outline-none"
        style={{
          background: 'radial-gradient(circle at 50% 35%, #F2E7D5 0%, #E3D0AF 65%, #D2B88F 100%)',
          opacity: phase < 3 ? 1 : 0,
          pointerEvents: phase < 3 ? 'auto' : 'none',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Phase 0 -> 1: Reaching Hands gliding smoothly toward center */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: phase < 2 ? 1 : 0,
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <img
            src="/themes/sacred-hands-temple/intro-hand-left.png"
            alt="Groom hand reaching from top left"
            className="absolute top-6 left-0 w-[62%] object-contain mix-blend-multiply transition-transform duration-[1450ms]"
            style={{
              transform:
                phase === 0
                  ? 'translate(-22%, -16%) scale(0.94)'
                  : 'translate(4%, 8%) scale(1)',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
          <img
            src="/themes/sacred-hands-temple/intro-hand-right.png"
            alt="Bride henna hand reaching from right"
            className="absolute top-[22%] right-0 w-[56%] object-contain mix-blend-multiply transition-transform duration-[1450ms]"
            style={{
              transform:
                phase === 0
                  ? 'translate(26%, 10%) scale(0.94)'
                  : 'translate(-4%, -2%) scale(1)',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </div>

        {/* Phase 2: Joined Hands Climax at Center */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[14%] flex justify-center transition-all duration-700"
          style={{
            opacity: phase === 2 ? 1 : 0,
            transform: phase === 2 ? 'scale(1)' : 'scale(0.97)',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <img
            src="/themes/sacred-hands-temple/intro-hands-climax.png"
            alt="Sacred hands joined together"
            className="w-[92%] max-w-[330px] object-contain mix-blend-multiply"
          />
        </div>

        {/* Bottom Couple Standing in Courtyard */}
        <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-10">
          <img
            src="/themes/sacred-hands-temple/intro-couple-bottom.png"
            alt="Couple standing together"
            className="w-full object-contain object-bottom mix-blend-multiply"
          />
        </div>
      </button>

      {/* ================================================================= */}
      {/* SINGLE CONTINUOUS PARCHMENT SCROLL (NO SPLIT CARD BOXES!)         */}
      {/* ================================================================= */}
      <div
        className="transition-all duration-900"
        style={{
          opacity: phase === 3 ? 1 : 0,
          transform: phase === 3 ? 'translateY(0px) scale(1)' : 'translateY(10px) scale(0.985)',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* 1. HERO SECTION: Om + THE WEDDING OF + Couple Names + Bells + Blended Joined Hands */}
        <section className="relative pt-14">
          <div className="pointer-events-none absolute top-10 right-2 opacity-90">
            <TempleBellsSvg className="h-24 w-20" />
          </div>

          <div className="relative z-10 px-6">
            {event.religiousHeader?.trim() ? (
              <p className="text-2xl font-bold" style={{ color: '#7A421D' }}>
                {event.religiousHeader}
              </p>
            ) : null}
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.26em] text-[#6B462B]">
              {locale === 'bn' ? 'শুভ বিবাহ' : 'THE WEDDING OF'}
            </p>
            <p className="my-1 text-xs text-[#9A6B3E]">── 🪷 ──</p>

            <h1 className="mt-2 font-serif text-4xl leading-tight italic" style={{ color: maroon }}>
              {event.groomName}
            </h1>
            {event.brideName && (
              <>
                <p className="my-1 font-serif text-xl italic text-[#7A4922]">&amp;</p>
                <h1 className="font-serif text-4xl leading-tight italic" style={{ color: maroon }}>
                  {event.brideName}
                </h1>
              </>
            )}
            <p className="mt-2 text-xs text-[#9A6B3E]">── 🪷 ──</p>
          </div>

          {/* Seamless Joined Hands blended into parchment */}
          <div className="mt-3 w-full">
            <img
              src="/themes/sacred-hands-temple/hero-hands-joined.png"
              alt="Sacred joined hands with rudraksha and henna"
              className="w-full object-contain object-bottom mix-blend-multiply"
            />
          </div>
        </section>

        {/* 2. FORMAL INVITE FORMAT (Flowing seamlessly on parchment) */}
        <section className="px-6 py-8">
          <p className="my-2 text-xs text-[#9A6B3E]">── ✦ ──</p>

          {safeGroomParents ? (
            <p className="mt-2 text-xs font-semibold opacity-90">{safeGroomParents}</p>
          ) : null}

          <p
            className="mt-2 text-[10px] font-bold uppercase tracking-[0.22em]"
            style={{ color: accentBrown }}
          >
            {locale === 'bn' ? 'আন্তরিকভাবে আমন্ত্রণ জানাচ্ছি' : 'CORDIALLY INVITE YOU TO'}
          </p>

          <p
            className="mt-2 text-xs font-extrabold uppercase tracking-[0.2em]"
            style={{ color: accentBrown }}
          >
            {locale === 'bn'
              ? event.eventTitleBn || event.eventTitle || 'শুভ বিবাহ'
              : event.eventTitle || 'WEDDING'}
          </p>

          <h2 className="mt-3 font-serif text-3xl font-semibold italic" style={{ color: maroon }}>
            {event.groomName}
          </h2>

          {event.brideName ? (
            <>
              <p
                className="my-1 text-[10px] font-bold uppercase tracking-[0.24em]"
                style={{ color: accentBrown }}
              >
                {locale === 'bn' ? 'এবং' : 'WITH'}
              </p>
              <h2 className="font-serif text-3xl font-semibold italic" style={{ color: maroon }}>
                {event.brideName}
              </h2>
            </>
          ) : null}

          {safeBrideParents ? (
            <p className="mt-2 text-xs font-semibold opacity-90">{safeBrideParents}</p>
          ) : null}

          <div className="mx-auto mt-4 max-w-[230px] border-y border-[#9A6B3E]/45 py-1.5 text-xs font-bold">
            <span>{event.dateDisplay}</span>
            {event.timeDisplay ? (
              <>
                <span className="mx-2 opacity-60">|</span>
                <span>{event.timeDisplay}</span>
              </>
            ) : null}
          </div>

          <p className="mt-2.5 text-xs font-bold" style={{ color: accentBrown }}>
            {event.venueName}
          </p>
        </section>

        <p className="text-xs text-[#9A6B3E]">── 🪷 ──</p>

        {/* 3. TRISHUL & DAMARU + SAVE THE DATE + COUNTDOWN */}
        <section className="relative px-6 py-8">
          <div className="pointer-events-none absolute top-2 right-1 opacity-80">
            <TempleBellsSvg className="h-20 w-16" />
          </div>

          <div className="flex justify-center">
            <TrishulDamaruSvg className="h-16 w-14" />
          </div>

          <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#5C3B24]">
            {locale === 'bn' ? 'তারিখটি মনে রাখুন' : 'SAVE THE DATE'}
          </p>
          <p className="my-1.5 text-xs text-[#9A6B3E]">── 🪷 ──</p>

          <p className="font-serif text-5xl font-bold" style={{ color: maroon }}>
            {parsedDate.day}
          </p>
          <p className="mt-1 text-sm font-bold tracking-[0.2em] text-[#5A3420]">
            {parsedDate.monthYear}
          </p>
          <p className="mt-1 text-xs text-[#6B462B]">
            {parsedDate.weekday} | {event.timeDisplay || '11:00 AM - 2:00 PM'}
          </p>

          <p className="mt-5 font-serif text-sm italic text-[#6B462B]">
            {locale === 'bn' ? 'শুভ বিবাহ শুরু হতে বাকি' : 'Wedding in'}
          </p>
          <CountdownTimer targetIso={event.dateIso} locale={locale} primaryColor={maroon} />

          <div className="mx-auto mt-5 flex max-w-[240px] flex-col gap-2.5">
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-full text-xs font-bold text-white shadow-md transition hover:opacity-95"
              style={{ backgroundColor: maroon }}
            >
              <Calendar className="h-3.5 w-3.5" />
              {locale === 'bn' ? 'অ্যাপল ক্যালেন্ডারে রাখুন' : 'Add to Apple Calendar'}
            </button>
            <a
              href={googleCalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#8C6239] bg-white/45 text-xs font-bold transition hover:bg-white/75"
              style={{ color: sandalInk }}
            >
              <Calendar className="h-3.5 w-3.5" />
              {locale === 'bn' ? 'গুগল ক্যালেন্ডারে রাখুন' : 'Add to Google Calendar'}
            </a>
          </div>
        </section>

        <p className="text-xs text-[#9A6B3E]">── 🪷 ──</p>

        {/* 4. WEDDING CELEBRATIONS TIMELINE + BRASS LAMP */}
        <section className="px-6 py-8">
          <h3 className="font-serif text-3xl italic" style={{ color: sandalInk }}>
            {locale === 'bn' ? 'বিবাহের অনুষ্ঠানসূচি' : 'Wedding Celebrations'}
          </h3>

          <div className="mt-6 space-y-6 text-left">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#A67442] bg-[#FAF1E2]/80 text-xl">
                🪷
              </div>
              <div className="flex-1">
                <h4 className="font-serif text-xl italic" style={{ color: maroon }}>
                  {locale === 'bn' ? 'শুভ বিবাহ' : 'Wedding'}
                </h4>
                <p className="mt-0.5 text-[11px] font-semibold text-[#5C3B24]">
                  {event.dateDisplay} · {event.timeDisplay || '11:00 AM'}
                </p>
                <p className="mt-0.5 text-[11px] text-[#6B462B]">{event.venueName}</p>
                <a
                  href={mapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#9A6B3E] bg-white/60 px-3 py-1 text-[10px] font-bold text-[#4A2C1D] transition hover:bg-white"
                >
                  <MapPin className="h-3 w-3" style={{ color: maroon }} />
                  {locale === 'bn' ? 'ম্যাপে পথ দেখুন ›' : 'Get Directions ›'}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#A67442] bg-[#FAF1E2]/80 text-xl">
                🪔
              </div>
              <div className="flex-1">
                <h4 className="font-serif text-xl italic" style={{ color: maroon }}>
                  {locale === 'bn' ? 'প্রীতিভোজ ও রিসেপশন' : 'Wedding Reception & Dinner'}
                </h4>
                <p className="mt-0.5 text-[11px] font-semibold text-[#5C3B24]">
                  {event.dateDisplay} · 6:30 PM
                </p>
                <p className="mt-0.5 text-[11px] text-[#6B462B]">{event.venueName}</p>
                <a
                  href={mapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#9A6B3E] bg-white/60 px-3 py-1 text-[10px] font-bold text-[#4A2C1D] transition hover:bg-white"
                >
                  <MapPin className="h-3 w-3" style={{ color: maroon }} />
                  {locale === 'bn' ? 'ম্যাপে পথ দেখুন ›' : 'Get Directions ›'}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <BrassLampSvg className="h-20 w-20" />
          </div>
        </section>

        <p className="text-xs text-[#9A6B3E]">── 🪷 ──</p>

        {/* 5. THANK YOU + REPLAY / SHARE + RSVP + REAL ELEPHANT & CARVED TABLE ARTWORK */}
        <section className="relative pt-8 pb-4">
          <div className="px-6">
            <h3 className="font-serif text-4xl italic" style={{ color: maroon }}>
              {locale === 'bn' ? 'ধন্যবাদ' : 'Thank You'}
            </h3>
            <p className="my-2 text-xs text-[#9A6B3E]">── 🪷 ──</p>
            <p className="mx-auto max-w-[260px] text-xs leading-relaxed text-[#5C3B24]">
              {locale === 'bn'
                ? 'আমাদের এই বিশেষ আনন্দঘন মুহূর্তের অংশ হওয়ার জন্য এবং আমাদের নতুন যাত্রাকে আরও সুন্দর করার জন্য আন্তরিক ধন্যবাদ।'
                : 'Thank you for being part of our special celebration and making our beginning even more beautiful.'}
            </p>

            <div className="mt-5 flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setReplayTick((t) => t + 1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#9A6B3E] bg-white/65 px-4 py-1.5 text-xs font-bold text-[#4A2C1D] transition hover:bg-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {locale === 'bn' ? 'আবার দেখুন' : 'Replay'}
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#9A6B3E] bg-white/65 px-4 py-1.5 text-xs font-bold text-[#4A2C1D] transition hover:bg-white"
              >
                <Share2 className="h-3.5 w-3.5" />
                {sharedCopied
                  ? locale === 'bn'
                    ? 'কপি হয়েছে ✓'
                    : 'Copied ✓'
                  : locale === 'bn'
                  ? 'শেয়ার'
                  : 'Share'}
              </button>
            </div>

            {/* Clean Seamless RSVP Form */}
            <div className="mt-6 text-left">
              <p className="text-center font-serif text-lg italic" style={{ color: maroon }}>
                {locale === 'bn' ? 'আপনার উপস্থিতি জানান' : 'Confirm Your Presence'}
              </p>
              {rsvpSent ? (
                <div className="mt-3 rounded-xl bg-white/50 p-3 text-center">
                  <Check className="mx-auto mb-1 h-5 w-5" style={{ color: maroon }} />
                  <p className="text-xs font-bold" style={{ color: maroon }}>
                    {locale === 'bn'
                      ? 'ধন্যবাদ! আপনার উপস্থিতি নিশ্চিত হয়েছে।'
                      : 'Thank you! Your RSVP is confirmed.'}
                  </p>
                </div>
              ) : (
                <form
                  className="mt-3 space-y-2.5"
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
                    className="w-full rounded-xl border border-[#B8986B] bg-white/80 px-3 py-2 text-xs outline-none focus:border-[#6E1420]"
                  />
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={rsvpGuests}
                    onChange={(e) => setRsvpGuests(e.target.value)}
                    placeholder={locale === 'bn' ? 'অতিথির সংখ্যা' : 'Number of guests'}
                    className="w-full rounded-xl border border-[#B8986B] bg-white/80 px-3 py-2 text-xs outline-none focus:border-[#6E1420]"
                  />
                  <textarea
                    rows={2}
                    value={rsvpWish}
                    onChange={(e) => setRsvpWish(e.target.value)}
                    placeholder={locale === 'bn' ? 'শুভেচ্ছা ও আশীর্বাদ...' : 'Write your blessings...'}
                    className="w-full rounded-xl border border-[#B8986B] bg-white/80 px-3 py-2 text-xs outline-none focus:border-[#6E1420]"
                  />
                  <button
                    type="submit"
                    className="min-h-[40px] w-full rounded-xl text-xs font-bold text-white shadow-sm transition hover:opacity-95"
                    style={{ backgroundColor: maroon }}
                  >
                    {locale === 'bn' ? 'নিশ্চিত করুন' : 'Send RSVP'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Last Page Signature Design: Carved Wooden Table + Elephant + Brass Uruli & Jasmine */}
          <div className="mt-4 flex justify-start">
            <img
              src="/themes/sacred-hands-temple/thankyou-elephant.png"
              alt="Carved wooden table with elephant and temple flowers"
              className="w-[78%] max-w-[280px] object-contain object-bottom mix-blend-multiply"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
