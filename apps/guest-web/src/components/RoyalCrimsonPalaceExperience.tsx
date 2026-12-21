'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, Check, Copy, MapPin, RotateCcw, Sparkles } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';
import { FormalInviteCardBlock } from './FormalInviteCardBlock';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

/**
 * Glowing Golden Candelabra SVG (from screenshots 1, 2, 3, 4).
 */
function GoldenCandelabraSvg({ className = 'h-32 w-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 150" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="flame-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="c-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8DF94" />
          <stop offset="55%" stopColor="#C8963E" />
          <stop offset="100%" stopColor="#855A18" />
        </linearGradient>
      </defs>
      {/* Warm candle glow halos */}
      <circle cx="22" cy="36" r="16" fill="url(#flame-glow)" />
      <circle cx="45" cy="22" r="18" fill="url(#flame-glow)" />
      <circle cx="68" cy="36" r="16" fill="url(#flame-glow)" />
      {/* Glass hurricanes */}
      <path d="M14 28 L30 28 L27 56 L17 56 Z" fill="rgba(255,236,179,0.28)" stroke="#E5B95C" strokeWidth="1.2" />
      <path d="M36 14 L54 14 L51 44 L39 44 Z" fill="rgba(255,236,179,0.28)" stroke="#E5B95C" strokeWidth="1.2" />
      <path d="M60 28 L76 28 L73 56 L63 56 Z" fill="rgba(255,236,179,0.28)" stroke="#E5B95C" strokeWidth="1.2" />
      {/* Flames */}
      <ellipse cx="22" cy="38" rx="2.5" ry="6" fill="#FFF8DC" />
      <ellipse cx="45" cy="24" rx="2.8" ry="6.5" fill="#FFF8DC" />
      <ellipse cx="68" cy="38" rx="2.5" ry="6" fill="#FFF8DC" />
      {/* Ornate gold branches & stand */}
      <path d="M22 56 Q22 80 45 84 Q68 80 68 56" stroke="url(#c-gold)" strokeWidth="3.2" fill="none" />
      <line x1="45" y1="44" x2="45" y2="136" stroke="url(#c-gold)" strokeWidth="4" />
      <path d="M28 144 Q45 132 62 144 Z" fill="url(#c-gold)" />
    </svg>
  );
}

/**
 * Interactive HTML5 Canvas "SCRATCH TO REVEAL" Card (Screenshots 6 & 7).
 */
function ScratchToRevealCard({
  dateDisplay,
  timeDisplay,
  locale,
  onRevealed,
  revealed,
}: {
  dateDisplay: string;
  timeDisplay: string;
  locale: 'en' | 'bn';
  onRevealed: () => void;
  revealed: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    // Rich crimson-gold glittery foil coating
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#9E1422');
    grad.addColorStop(0.5, '#C41E2E');
    grad.addColorStop(1, '#7A0B17');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Shimmering gold dust sparkles on the scratch foil
    for (let i = 0; i < 65; i++) {
      const sx = (i * 47) % w;
      const sy = (i * 29) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(248, 223, 148, 0.55)' : 'rgba(255, 255, 255, 0.3)';
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3) + 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#F7DF9E';
    ctx.font = 'italic 600 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      locale === 'bn' ? 'আঙুল দিয়ে ঘষে তারিখ দেখুন ✦' : 'Scratch here with finger or cursor ✦',
      w / 2,
      h / 2 + 5
    );
    strokesRef.current = 0;
  }, [revealed, locale]);

  function scratchAt(clientX: number, clientY: number) {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    strokesRef.current += 1;
    if (strokesRef.current >= 16) {
      onRevealed();
    }
  }

  return (
    <div className="relative mx-auto mt-5 max-w-[300px] rounded-2xl border-[3px] border-[#D8A84E] bg-[#FAF0E1] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
      {/* Inner Revealed Cream Date Card */}
      <div className="relative flex h-44 flex-col items-center justify-center overflow-hidden rounded-xl border border-[#DFC496] bg-gradient-to-b from-[#FFFDF8] to-[#F6E8D3] px-4 text-center">
        <p className="text-[9px] font-bold uppercase tracking-[0.26em] text-[#8E6224]">
          {locale === 'bn' ? 'আপনি আমন্ত্রিত!' : "YOU'RE INVITED!"}
        </p>
        <p className="mt-2 font-serif text-2xl font-semibold text-[#5A0E17]">{dateDisplay}</p>
        <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8E6224]">
          {timeDisplay || '7:30 PM'}
        </p>

        {/* Interactive Scratch Foil Overlay */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            width={288}
            height={176}
            className="absolute inset-0 h-full w-full cursor-pointer touch-none rounded-xl"
            onPointerDown={(e) => {
              drawingRef.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (drawingRef.current) scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              drawingRef.current = false;
            }}
            onPointerLeave={() => {
              drawingRef.current = false;
            }}
          />
        )}
      </div>

      {/* Quick tap fallback below card */}
      {!revealed && (
        <button
          type="button"
          onClick={onRevealed}
          className="mt-2 w-full rounded-lg bg-[#680A14] py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F7DF9E] transition hover:bg-[#7D0D19]"
        >
          <Sparkles className="mr-1 inline h-3 w-3" />
          {locale === 'bn' ? 'অথবা ট্যাপ করে দেখুন' : 'Or Tap to Reveal'}
        </button>
      )}
    </div>
  );
}

const ROYAL_EVENTS = [
  {
    id: 'mehendi',
    script: 'مہندی',
    titleEn: 'Mehendi',
    titleBn: 'মেহেদি সন্ধ্যা',
    timeEn: '5:00 PM',
    timeBn: 'বিকেল ৫টা',
    icon: '🌿',
  },
  {
    id: 'qawwali',
    script: 'قوالی',
    titleEn: 'Qawwali Evening',
    titleBn: 'সংগীত ও কাওয়ালি',
    timeEn: '7:00 PM',
    timeBn: 'সন্ধ্যা ৭টা',
    icon: '✨',
  },
  {
    id: 'nikah',
    script: 'نکاح',
    titleEn: 'Nikah',
    titleBn: 'শুভ নিকাহ',
    subtitleEn: 'THE WEDDING CEREMONY',
    timeEn: '7:30 PM',
    timeBn: 'সন্ধ্যা ৭:৩০টা',
    icon: '☪',
  },
  {
    id: 'walima',
    script: 'ولیمہ',
    titleEn: 'Walima',
    titleBn: 'বৌভাত / ওয়ালিমা',
    timeEn: '7:30 PM',
    timeBn: 'সন্ধ্যা ৭:৩০টা',
    icon: '🕯️',
  },
];

export function RoyalCrimsonPalaceExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [opened, setOpened] = useState(false);
  const [parting, setParting] = useState(false);
  const [scratched, setScratched] = useState(false);
  const [copiedAddr, setCopiedAddr] = useState(false);

  // RSVP State
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpWish, setRsvpWish] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  useEffect(() => {
    setOpened(false);
    setParting(false);
    setScratched(false);
    setRsvpSent(false);
    onOpenedChange?.(false);
  }, [resetTrigger, event.id]);

  // Dynamic monthly calendar data from event.dateIso
  const calendarInfo = useMemo(() => {
    const parsed = new Date(event.dateIso);
    const d = Number.isNaN(parsed.getTime()) ? new Date(2027, 2, 12) : parsed;
    const year = d.getFullYear();
    const month = d.getMonth();
    const highlightDay = d.getDate();
    const monthName = d.toLocaleString('en-US', { month: 'long' }).toUpperCase();
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<number | null> = [];
    for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
    for (let day = 1; day <= daysInMonth; day++) cells.push(day);
    return { year, monthName, highlightDay, cells };
  }, [event.dateIso]);

  function handleOpenPalace() {
    if (parting) return;
    setParting(true);
    onOpenedChange?.(true);
    setTimeout(() => {
      setOpened(true);
    }, 950);
  }

  function handleReplay() {
    setOpened(false);
    setParting(false);
    setScratched(false);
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

  function handleCopyAddress() {
    const full = `${event.venueName}, ${event.venueAddress}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(full).catch(() => {});
    }
    setCopiedAddr(true);
    setTimeout(() => setCopiedAddr(false), 2000);
  }

  const gold = '#E8C574';
  const mapsDirectUrl = `https://maps.google.com/?q=${encodeURIComponent(
    event.mapsQuery || `${event.venueName} ${event.venueAddress}`
  )}`;
  const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${event.groomName}${event.brideName ? ` & ${event.brideName}` : ''} Wedding`
  )}&location=${encodeURIComponent(`${event.venueName}, ${event.venueAddress}`)}`;

  // =========================================================================
  // STAGE 1 & 2: ROYAL CRIMSON VELVET COVER & PARTING PALACE CURTAINS
  // =========================================================================
  if (!opened) {
    return (
      <button
        type="button"
        onClick={handleOpenPalace}
        aria-label="Tap to open Royal Crimson Palace invitation"
        className="relative flex h-[660px] w-full items-center justify-center overflow-hidden bg-[#42050B] focus:outline-none"
      >
        {/* Inner glowing royal red sanctuary visible as curtains part */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 50% 45%, #B81826 0%, #680912 65%, #380308 100%)',
          }}
        />

        {/* LEFT Royal Crimson Theater Curtain */}
        <div
          className="absolute top-0 bottom-0 left-0 w-1/2 border-r border-[#E8C574]/40 transition-transform duration-1000"
          style={{
            background:
              'repeating-linear-gradient(108deg, #3D0409 0px, #7A0C16 28px, #A51624 44px, #4D060D 72px)',
            transform: parting ? 'translateX(-105%)' : 'translateX(0%)',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            boxShadow: 'inset -18px 0 36px rgba(0,0,0,0.55)',
          }}
        />

        {/* RIGHT Royal Crimson Theater Curtain */}
        <div
          className="absolute top-0 right-0 bottom-0 w-1/2 border-l border-[#E8C574]/40 transition-transform duration-1000"
          style={{
            background:
              'repeating-linear-gradient(-108deg, #3D0409 0px, #7A0C16 28px, #A51624 44px, #4D060D 72px)',
            transform: parting ? 'translateX(105%)' : 'translateX(0%)',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            boxShadow: 'inset 18px 0 36px rgba(0,0,0,0.55)',
          }}
        />

        {/* Ornate Golden Arch Frame Overlay */}
        <div
          className="pointer-events-none absolute inset-4 rounded-t-[170px] rounded-b-3xl border-2 border-[#E8C574]/55 transition-opacity duration-500"
          style={{ opacity: parting ? 0 : 1 }}
        />

        {/* Glowing Golden Candelabra on Left & Red Roses */}
        <div
          className="pointer-events-none absolute bottom-16 left-2 z-20 transition-opacity duration-500"
          style={{ opacity: parting ? 0 : 1 }}
        >
          <GoldenCandelabraSvg className="h-44 w-24" />
        </div>
        <div
          className="pointer-events-none absolute bottom-6 left-4 z-20 flex gap-1 text-3xl drop-shadow-lg transition-opacity duration-500"
          style={{ opacity: parting ? 0 : 1 }}
        >
          <span>🌹🌹🌹</span>
        </div>

        {/* Center "tap to open" Golden Serif Prompt */}
        <div
          className="relative z-30 flex flex-col items-center px-6 text-center transition-all duration-500"
          style={{
            opacity: parting ? 0 : 1,
            transform: parting ? 'scale(1.1)' : 'scale(1)',
          }}
        >
          <p className="text-sm tracking-[0.3em]" style={{ color: gold }}>
            ✦ ❦ ✦
          </p>
          <p
            className="mt-2 font-serif text-3xl font-normal tracking-wide"
            style={{
              color: '#F3D89A',
              textShadow: '0 4px 16px rgba(0,0,0,0.65)',
            }}
          >
            {locale === 'bn' ? 'খুলতে ট্যাপ করুন' : 'tap to open'}
          </p>
          <div className="mt-2.5 h-px w-28 bg-gradient-to-r from-transparent via-[#E8C574] to-transparent" />
        </div>
      </button>
    );
  }

  // =========================================================================
  // OPENED ROYAL CRIMSON PALACE EXPERIENCE (STAGES 3 -> 9)
  // =========================================================================
  return (
    <div className="bg-[#6B0B14] text-[#FAF0E1]">
      {/* STAGE 3: ROYAL VELVET HERO WITH CHANDELIER & CANDELABRAS (Screenshot 4) */}
      <section
        className="relative overflow-hidden px-5 pt-14 pb-12 text-center"
        style={{
          background: 'radial-gradient(circle at 50% 40%, #A91523 0%, #680912 68%, #44040A 100%)',
        }}
      >
        <div className="relative rounded-t-[160px] rounded-b-3xl border border-[#E8C574]/60 px-5 pt-10 pb-12 shadow-2xl">
          {event.religiousHeader?.trim() ? (
            <p className="mb-2 text-lg" style={{ color: gold }}>
              {event.religiousHeader}
            </p>
          ) : null}
          <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.26em] text-[#F5D999]/90">
            {locale === 'bn'
              ? 'শুভ বিবাহ অনুষ্ঠানে আপনাকে সাদর আমন্ত্রণ'
              : 'WE REQUEST THE HONOUR OF YOUR PRESENCE AT THE WEDDING OF'}
          </p>

          <h1
            className="mt-5 font-serif text-4xl font-normal italic"
            style={{ color: '#FFF5E1', textShadow: '0 3px 12px rgba(0,0,0,0.45)' }}
          >
            {event.groomName}
          </h1>
          {event.brideName && (
            <>
              <p className="my-2 font-serif text-2xl italic" style={{ color: gold }}>
                &amp;
              </p>
              <h1
                className="font-serif text-4xl font-normal italic"
                style={{ color: '#FFF5E1', textShadow: '0 3px 12px rgba(0,0,0,0.45)' }}
              >
                {event.brideName}
              </h1>
            </>
          )}

          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F3D89A]/85">
            {locale === 'bn'
              ? 'ভালোবাসা ও বিশ্বাসে নতুন জীবনের শুরু'
              : 'AS THEY BEGIN THEIR FOREVER IN FAITH AND LOVE'}
          </p>

          {/* Left & Right Glowing Candelabras */}
          <div className="pointer-events-none absolute bottom-3 left-1 opacity-85">
            <GoldenCandelabraSvg className="h-28 w-16" />
          </div>
          <div className="pointer-events-none absolute right-1 bottom-3 opacity-85">
            <GoldenCandelabraSvg className="h-28 w-16" />
          </div>
        </div>
      </section>

      {/* STAGE 4: "A BLESSED BEGINNING" PARCHMENT CARD (Formal Inside Format) */}
      <section className="px-4 py-6">
        <div className="rounded-2xl border-2 border-[#D8A84E]/75 bg-gradient-to-b from-[#FAF0E1] to-[#F1DFC6] px-4 py-7 text-center text-[#3D161A] shadow-xl">
          <h2 className="font-serif text-2xl font-semibold uppercase tracking-[0.14em] text-[#5C0E16]">
            {locale === 'bn' ? 'একটি শুভ সূচনা' : 'A BLESSED BEGINNING'}
          </h2>
          <p className="my-2 text-xs" style={{ color: '#A67622' }}>
            ── ☪ ──
          </p>
          <FormalInviteCardBlock
            event={event}
            locale={locale}
            accentColor="#8A1420"
            inkColor="#3D161A"
            surfaceClassName="bg-[#FFFDF8]/75"
            borderColor="#D8A84E"
          />
        </div>
      </section>

      {/* STAGES 5 & 6: INTERACTIVE "SCRATCH TO REVEAL" -> "OUR FOREVER BEGINS" (Screenshots 6 & 7) */}
      <section
        className="px-4 py-8 text-center"
        style={{
          background: 'linear-gradient(180deg, #7A0D18 0%, #590710 100%)',
        }}
      >
        <p className="text-[9px] font-bold uppercase tracking-[0.26em] text-[#F2D38F]">
          {locale === 'bn' ? 'মনে রাখার মতো একটি দিন' : 'A DATE TO HOLD CLOSE'}
        </p>
        <h3 className="mt-1.5 font-serif text-2xl font-medium uppercase tracking-[0.12em] text-[#F9E3AE]">
          {scratched
            ? locale === 'bn'
              ? 'আমাদের চিরন্তন যাত্রা শুরু'
              : 'OUR FOREVER BEGINS'
            : locale === 'bn'
            ? 'ঘষে তারিখ দেখুন'
            : 'SCRATCH TO REVEAL'}
        </h3>

        <ScratchToRevealCard
          dateDisplay={event.dateDisplay}
          timeDisplay={event.timeDisplay || '7:30 PM'}
          locale={locale}
          revealed={scratched}
          onRevealed={() => setScratched(true)}
        />

        <p className="mt-4 text-[11px] italic text-[#F4D9A2]/85">
          {locale === 'bn'
            ? 'তারিখটি মনে রাখবেন — আপনার উপস্থিতি আমাদের গর্বিত করবে।'
            : 'Save the date — we would be honoured to have you with us.'}
        </p>
      </section>

      {/* STAGE 7: MONTHLY CALENDAR WITH GOLD CIRCLE + "COUNTING EVERY HEARTBEAT" (Screenshot 8) */}
      <section className="px-5 py-8 text-center">
        <div className="mx-auto max-w-[290px] rounded-2xl border border-[#E8C574]/55 bg-[#53060E] p-4 shadow-lg">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em]" style={{ color: gold }}>
            {calendarInfo.monthName} {calendarInfo.year}
          </p>
          <div className="mt-3 grid grid-cols-7 gap-1 text-[10px] font-bold text-[#F3D89A]/70">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <span key={`${d}-${i}`}>{d}</span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-1 text-[11px]">
            {calendarInfo.cells.map((day, idx) => {
              const isWeddingDay = day === calendarInfo.highlightDay;
              return (
                <div key={idx} className="flex h-7 items-center justify-center">
                  {day ? (
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full font-semibold ${
                        isWeddingDay
                          ? 'bg-[#E8C574] font-bold text-[#4A050C] shadow-[0_0_12px_rgba(232,197,116,0.9)]'
                          : 'text-[#FAF0E1]/85'
                      }`}
                    >
                      {day}
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>
          <p className="mt-3 border-t border-[#E8C574]/25 pt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F3D89A]">
            {event.dateDisplay} · {event.timeDisplay || '7:30 PM'}
          </p>
        </div>

        {/* Gold ADD TO CALENDAR + Outlined GOOGLE CALENDAR */}
        <div className="mx-auto mt-4 grid max-w-[290px] grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="min-h-[38px] rounded-md bg-[#E8C574] px-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#4A050C] shadow-sm transition hover:opacity-95"
          >
            {locale === 'bn' ? 'ক্যালেন্ডারে রাখুন' : 'ADD TO CALENDAR'}
          </button>
          <a
            href={googleCalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[38px] items-center justify-center rounded-md border border-[#E8C574]/70 bg-transparent px-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F8E2AF] transition hover:bg-white/10"
          >
            {locale === 'bn' ? 'গুগল ক্যালেন্ডার' : 'GOOGLE CALENDAR'}
          </a>
        </div>

        {/* COUNTING EVERY HEARTBEAT */}
        <div className="mt-9">
          <p className="text-[9px] font-bold uppercase tracking-[0.26em] text-[#F2D38F]/85">
            {locale === 'bn' ? 'শুভ ক্ষণের অপেক্ষায়' : 'UNTIL FOREVER BEGINS'}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-medium uppercase tracking-[0.12em] text-[#FFF4DC]">
            {locale === 'bn' ? 'প্রতিটি হৃদস্পন্দন গণনা' : 'COUNTING EVERY HEARTBEAT'}
          </h3>
          <div className="mt-2">
            <CountdownTimer targetIso={event.dateIso} locale={locale} primaryColor="#F3D89A" />
          </div>
        </div>
      </section>

      {/* STAGE 8: 2x2 ROYAL GRID OF 4 CEREMONIES (Screenshot 9) */}
      <section className="px-4 py-4">
        <div className="grid grid-cols-2 gap-2.5">
          {ROYAL_EVENTS.map((cer) => (
            <div
              key={cer.id}
              className="flex flex-col items-center rounded-xl border border-[#E8C574]/45 bg-gradient-to-b from-[#7E0E1A] to-[#560710] px-3 py-5 text-center shadow-md"
            >
              <div className="flex h-9 w-9 rotate-45 items-center justify-center border border-[#E8C574]/70 bg-[#9E1625]">
                <span className="-rotate-45 text-sm">{cer.icon}</span>
              </div>
              <p className="mt-3 text-xs text-[#E8C574]">{cer.script}</p>
              <h4 className="mt-0.5 font-serif text-lg font-medium text-[#FFF6E5]">
                {locale === 'bn' ? cer.titleBn : cer.titleEn}
              </h4>
              <p className="mt-2 text-[10px] font-semibold text-[#F4D9A2]">{event.dateDisplay}</p>
              <p className="text-[11px] font-bold text-white">
                {locale === 'bn' ? cer.timeBn : cer.timeEn}
              </p>
              <p className="mt-1 line-clamp-1 text-[10px] text-[#FAF0E1]/75">{event.venueName}</p>
              <a
                href={mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 rounded-full border border-[#E8C574]/60 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#F7DF9E] transition hover:bg-[#E8C574] hover:text-[#4A050C]"
              >
                {locale === 'bn' ? 'ম্যাপ' : 'VIEW ON MAP'}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* STAGE 9: "THE VENUE" + OPEN IN GOOGLE MAPS + COPY ADDRESS + RSVP (Screenshot 10) */}
      <section className="px-5 pt-8 pb-12 text-center">
        <MapPin className="mx-auto h-7 w-7" style={{ color: gold }} />
        <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.26em] text-[#F2D38F]">
          {locale === 'bn' ? 'অনুষ্ঠানের স্থান' : 'THE VENUE'}
        </p>
        <h3 className="mt-2 font-serif text-3xl font-medium uppercase tracking-[0.08em] text-[#FFF4DC]">
          {event.venueName}
        </h3>
        <p className="mt-1.5 text-xs text-[#FAF0E1]/80">{event.venueAddress}</p>

        <div className="mx-auto mt-5 grid max-w-[290px] grid-cols-2 gap-2">
          <a
            href={mapsDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[40px] items-center justify-center rounded-md bg-[#E8C574] px-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#4A050C] shadow-sm transition hover:opacity-95"
          >
            {locale === 'bn' ? 'গুগল ম্যাপে খুলুন' : 'OPEN IN GOOGLE MAPS'}
          </a>
          <button
            type="button"
            onClick={handleCopyAddress}
            className="flex min-h-[40px] items-center justify-center gap-1 rounded-md border border-[#E8C574]/70 px-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F8E2AF] transition hover:bg-white/10"
          >
            <Copy className="h-3 w-3" />
            {copiedAddr
              ? locale === 'bn'
                ? 'কপি হয়েছে ✓'
                : 'COPIED ✓'
              : locale === 'bn'
              ? 'ঠিকানা কপি'
              : 'COPY ADDRESS'}
          </button>
        </div>

        {/* Royal RSVP Card */}
        <div className="mt-8 rounded-2xl border border-[#E8C574]/55 bg-[#53060E] p-5 text-left shadow-xl">
          <h4 className="text-center font-serif text-xl uppercase tracking-[0.14em] text-[#F7DF9E]">
            {locale === 'bn' ? 'আপনার উপস্থিতি জানান' : 'CONFIRM ATTENDANCE'}
          </h4>

          {rsvpSent ? (
            <div className="mt-4 rounded-xl bg-[#6B0B14] p-4 text-center">
              <Check className="mx-auto mb-1 h-6 w-6" style={{ color: gold }} />
              <p className="text-xs font-bold text-[#F7DF9E]">
                {locale === 'bn'
                  ? 'ধন্যবাদ! আপনার RSVP নিশ্চিত হয়েছে।'
                  : 'Thank you! Your RSVP has been recorded.'}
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
                className="w-full rounded-lg border border-[#E8C574]/40 bg-[#42040A] px-3 py-2.5 text-xs text-white placeholder-[#F3D89A]/50 outline-none focus:border-[#E8C574]"
              />
              <input
                type="number"
                min={1}
                max={12}
                value={rsvpGuests}
                onChange={(e) => setRsvpGuests(e.target.value)}
                placeholder={locale === 'bn' ? 'অতিথির সংখ্যা' : 'Number of guests'}
                className="w-full rounded-lg border border-[#E8C574]/40 bg-[#42040A] px-3 py-2.5 text-xs text-white placeholder-[#F3D89A]/50 outline-none focus:border-[#E8C574]"
              />
              <textarea
                rows={2}
                value={rsvpWish}
                onChange={(e) => setRsvpWish(e.target.value)}
                placeholder={locale === 'bn' ? 'বর-কনের জন্য শুভেচ্ছা...' : 'Write a blessing for the couple...'}
                className="w-full rounded-lg border border-[#E8C574]/40 bg-[#42040A] px-3 py-2.5 text-xs text-white placeholder-[#F3D89A]/50 outline-none focus:border-[#E8C574]"
              />
              <button
                type="submit"
                className="min-h-[42px] w-full rounded-lg bg-[#E8C574] text-xs font-extrabold uppercase tracking-[0.14em] text-[#4A050C] shadow-md transition hover:opacity-95"
              >
                {locale === 'bn' ? 'নিশ্চিত করুন' : 'SEND RSVP'}
              </button>
            </form>
          )}
        </div>

        {/* Replay Curtains */}
        <div className="mt-6">
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8C574]/60 bg-[#4A050C] px-4 py-1.5 text-[11px] font-bold text-[#F3D89A]"
          >
            <RotateCcw className="h-3 w-3" />
            {locale === 'bn' ? 'আবার পর্দা খুলুন' : 'Replay Palace Curtains'}
          </button>
        </div>
      </section>
    </div>
  );
}
