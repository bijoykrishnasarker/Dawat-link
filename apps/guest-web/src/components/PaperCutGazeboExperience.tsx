'use client';

import React, { useEffect, useState } from 'react';
import { Calendar, Check, MapPin, RotateCcw } from 'lucide-react';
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
 * Silky 3D-shaded Slate-Blue Satin Bow pinned to each upper corner of the hanging cream banner.
 */
function SlateSatinBow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 90 95"
      className={`h-16 w-16 drop-shadow-md ${flip ? '-scale-x-100' : ''}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="slate-ribbon" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9FB2C6" />
          <stop offset="48%" stopColor="#6D8299" />
          <stop offset="100%" stopColor="#46596E" />
        </linearGradient>
        <linearGradient id="slate-light" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B8C8D8" />
          <stop offset="100%" stopColor="#5D728A" />
        </linearGradient>
      </defs>
      {/* Hanging satin tails */}
      <path
        d="M42 36 L20 84 L32 78 L38 88 L46 42 Z"
        fill="url(#slate-ribbon)"
        stroke="#3C4E62"
        strokeWidth="1.2"
      />
      <path
        d="M48 36 L66 86 L56 79 L48 88 L44 42 Z"
        fill="url(#slate-ribbon)"
        stroke="#3C4E62"
        strokeWidth="1.2"
      />
      {/* Left & Right satin loops */}
      <path
        d="M44 32 C22 10, 6 22, 12 36 C17 47, 34 42, 44 35 Z"
        fill="url(#slate-light)"
        stroke="#3C4E62"
        strokeWidth="1.3"
      />
      <path
        d="M46 32 C68 10, 84 22, 78 36 C73 47, 56 42, 46 35 Z"
        fill="url(#slate-light)"
        stroke="#3C4E62"
        strokeWidth="1.3"
      />
      {/* Inner shadow folds */}
      <path d="M22 30 Q32 34 40 34" stroke="#3C4E62" strokeWidth="1.4" opacity="0.55" />
      <path d="M68 30 Q58 34 50 34" stroke="#3C4E62" strokeWidth="1.4" opacity="0.55" />
      {/* Center satin knot */}
      <rect
        x="39"
        y="27"
        width="12"
        height="12"
        rx="5"
        fill="url(#slate-ribbon)"
        stroke="#3C4E62"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function PaperCutGazeboExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  // Staggered 5-stage 3D paper-cut assembly (1 -> 2 -> 3 -> 4 -> 5)
  const [stage, setStage] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [replayKey, setReplayKey] = useState(0);

  // RSVP State
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpWish, setRsvpWish] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  useEffect(() => {
    setStage(1);
    onOpenedChange?.(true);
    const t2 = setTimeout(() => setStage(2), 1100);
    const t3 = setTimeout(() => setStage(3), 2200);
    const t4 = setTimeout(() => setStage(4), 3300);
    const t5 = setTimeout(() => setStage(5), 4250);
    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [resetTrigger, replayKey, event.id]);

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

  const eventYear = (() => {
    const parsed = new Date(event.dateIso);
    return Number.isNaN(parsed.getTime()) ? '2027' : String(parsed.getFullYear());
  })();

  const terracotta = '#9D674B';
  const slateBlue = '#5A6F88';
  const mapsDirectUrl = `https://maps.google.com/?q=${encodeURIComponent(
    event.mapsQuery || `${event.venueName} ${event.venueAddress}`
  )}`;

  return (
    <div className="bg-gradient-to-b from-[#E5D7C9] via-[#EFE5DA] to-[#E6D9CB] text-[#4B382D]">
      {/* ================================================================= */}
      {/* 3D LAYERED PAPER-CUT GAZEBO DIORAMA STAGE (5-STAGE ASSEMBLY)      */}
      {/* ================================================================= */}
      <section className="relative h-[610px] w-full overflow-hidden bg-[#DDD0C3]">
        {/* Stage 1: Base Sandstone Arch + Peach Sky + Weeping Willows + Lake + Podium */}
        <img
          src="/themes/paper-cut-gazebo/stage-1-arch-lake.png"
          alt="3D sandstone paper-cut arch over lake and circular stage"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Stage 1 Hook Badge (fades out cleanly once Stage 2 trees & gazebo arrive) */}
        <div
          className="pointer-events-none absolute top-[21%] right-0 left-0 z-20 flex justify-center px-8 transition-all duration-700"
          style={{
            opacity: stage === 1 ? 1 : 0,
            transform: stage === 1 ? 'translateY(0px)' : 'translateY(-10px)',
          }}
        >
          <div className="bg-white/95 px-4 py-2 text-center shadow-sm">
            <p className="font-serif text-base font-medium tracking-tight text-[#2D241E]">
              {locale === 'bn'
                ? `${eventYear}-এ বিয়ে হচ্ছে?`
                : `Getting married in ${eventYear}?`}
            </p>
          </div>
        </div>

        {/* Stage 2: Sage-Green Paper-Cut Trees & Classical Ivory Gazebo Columns + Dome */}
        <img
          src="/themes/paper-cut-gazebo/stage-2-trees-gazebo.png"
          alt="Layered sage trees and classical ivory paper-cut gazebo"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-1000"
          style={{
            opacity: stage >= 2 ? 1 : 0,
            transform: stage >= 2 ? 'scale(1) translateY(0px)' : 'scale(0.96) translateY(14px)',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Stage 3: Foreground White Floral Pillars + Draped Ivory Rose Garland */}
        <img
          src="/themes/paper-cut-gazebo/stage-3-florals-pillars.png"
          alt="White floral pillars and draped rose garland"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-1000"
          style={{
            opacity: stage >= 3 ? 1 : 0,
            transform: stage >= 3 ? 'scale(1)' : 'scale(1.02)',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Stage 4: Bride & Groom Paper-Cut Standing at Center of Gazebo */}
        <img
          src="/themes/paper-cut-gazebo/stage-4-couple-banner.png"
          alt="Paper-cut bride and groom holding hands inside gazebo"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-1000"
          style={{
            opacity: stage >= 4 ? 1 : 0,
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Stage 5: Hanging Cream Parchment Banner with Two Slate-Blue Satin Bows & Dynamic Text */}
        <div
          className="pointer-events-none absolute top-[18%] right-0 left-0 z-30 flex justify-center px-10 transition-all duration-1000"
          style={{
            opacity: stage >= 5 ? 1 : 0,
            transform: stage >= 5 ? 'translateY(0px)' : 'translateY(-48px)',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div className="relative w-full max-w-[235px]">
            {/* Left & Right Slate-Blue Satin Bows */}
            <div className="absolute -top-5 -left-6 z-20">
              <SlateSatinBow />
            </div>
            <div className="absolute -top-5 -right-6 z-20">
              <SlateSatinBow flip />
            </div>

            {/* Curved Cream Parchment Hanging Banner */}
            <div
              className="relative z-10 rounded-b-2xl border border-[#DFD2C3] bg-gradient-to-b from-[#FAF5EE] via-[#F4ECE1] to-[#E8DCCD] px-4 py-5 text-center shadow-xl"
              style={{
                boxShadow:
                  '0 14px 28px rgba(75, 52, 36, 0.28), inset 0 2px 6px rgba(255,255,255,0.7)',
              }}
            >
              <h1
                className="font-serif text-[23px] leading-tight font-medium italic"
                style={{ color: terracotta }}
              >
                {event.groomName}
                {event.brideName ? ` & ${event.brideName}` : ''}
              </h1>
              <p
                className="mt-1 font-serif text-sm tracking-widest italic"
                style={{ color: terracotta }}
              >
                {event.dateDisplay}
              </p>
              <p
                className="mt-2 font-serif text-[22px] leading-none italic"
                style={{ color: terracotta }}
              >
                {locale === 'bn' ? 'তারিখটি মনে রাখুন' : 'Save the date'}
              </p>
            </div>
          </div>
        </div>

        {/* Subtle Replay 3D Assembly Button */}
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="absolute top-12 left-3 z-40 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-bold text-[#5A4538] shadow-xs backdrop-blur-xs transition hover:bg-white"
        >
          <RotateCcw className="h-3 w-3" />
          {locale === 'bn' ? 'আবার দেখুন' : 'Replay'}
        </button>
      </section>

      {/* ================================================================= */}
      {/* SCROLLABLE EVENT DETAILS, COUNTDOWN, MAP & RSVP                   */}
      {/* ================================================================= */}
      <div className="px-5 pt-8 pb-14 text-center">
        <section className="pb-6">
          <FormalInviteCardBlock
            event={event}
            locale={locale}
            accentColor={terracotta}
            inkColor="#4B382D"
            surfaceClassName="bg-[#FAF5EE]"
            borderColor="#D4C3B0"
          />
        </section>

        {/* Countdown */}
        <section className="pb-6">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.22em]"
            style={{ color: slateBlue }}
          >
            {locale === 'bn' ? 'শুভ দিনের অপেক্ষায়' : 'COUNTING DOWN TO OUR DAY'}
          </p>
          <CountdownTimer targetIso={event.dateIso} locale={locale} primaryColor={terracotta} />
        </section>

        <div className="mx-auto my-2 h-px w-24 bg-[#CBB9A6]" />

        {/* Venue + Map & Calendar */}
        <section className="py-5">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.2em]"
            style={{ color: slateBlue }}
          >
            {locale === 'bn' ? 'অনুষ্ঠানের স্থান ও সময়' : 'VENUE & CELEBRATION'}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-medium" style={{ color: '#4B382D' }}>
            {event.venueName}
          </h2>
          <p className="mt-1 text-xs text-[#6E594C]">{event.venueAddress}</p>
          <p className="mt-1 text-xs font-semibold" style={{ color: terracotta }}>
            {event.dateDisplay}
            {event.timeDisplay ? ` · ${event.timeDisplay}` : ''}
          </p>

          <div className="mx-auto mt-5 grid max-w-[270px] grid-cols-2 gap-2.5">
            <a
              href={mapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#C6B39E] bg-[#FAF5EE] text-[11px] font-bold shadow-2xs transition hover:bg-white"
              style={{ color: '#4B382D' }}
            >
              <MapPin className="h-3.5 w-3.5" style={{ color: slateBlue }} />
              {locale === 'bn' ? 'ম্যাপে দেখুন' : 'View on Map'}
            </a>
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#C6B39E] bg-[#FAF5EE] text-[11px] font-bold shadow-2xs transition hover:bg-white"
              style={{ color: '#4B382D' }}
            >
              <Calendar className="h-3.5 w-3.5" style={{ color: slateBlue }} />
              {locale === 'bn' ? 'ক্যালেন্ডারে রাখুন' : 'Add to Calendar'}
            </button>
          </div>
        </section>

        <div className="mx-auto my-2 h-px w-24 bg-[#CBB9A6]" />

        {/* Warm Sandstone RSVP Section */}
        <section className="mt-5 rounded-3xl border border-[#D4C3B0] bg-[#FAF5EE] p-5 text-left shadow-sm">
          <h3 className="text-center font-serif text-xl font-medium" style={{ color: terracotta }}>
            {locale === 'bn' ? 'আপনার উপস্থিতি জানান' : 'Kindly Reply · RSVP'}
          </h3>

          {rsvpSent ? (
            <div className="mt-4 rounded-2xl bg-[#EFE5DA] p-4 text-center">
              <Check className="mx-auto mb-1 h-6 w-6" style={{ color: slateBlue }} />
              <p className="text-xs font-bold text-[#4B382D]">
                {locale === 'bn'
                  ? 'ধন্যবাদ! আপনার উপস্থিতি নিশ্চিত হয়েছে।'
                  : 'Thank you! We look forward to celebrating with you.'}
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
                className="w-full rounded-xl border border-[#D4C3B0] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#5A6F88]"
              />
              <input
                type="number"
                min={1}
                max={12}
                value={rsvpGuests}
                onChange={(e) => setRsvpGuests(e.target.value)}
                placeholder={locale === 'bn' ? 'অতিথির সংখ্যা' : 'Number of guests'}
                className="w-full rounded-xl border border-[#D4C3B0] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#5A6F88]"
              />
              <textarea
                rows={2}
                value={rsvpWish}
                onChange={(e) => setRsvpWish(e.target.value)}
                placeholder={locale === 'bn' ? 'শুভেচ্ছা বার্তা...' : 'Leave a wish for the couple...'}
                className="w-full rounded-xl border border-[#D4C3B0] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#5A6F88]"
              />
              <button
                type="submit"
                className="min-h-[42px] w-full rounded-xl text-xs font-bold text-white shadow-sm transition hover:opacity-95"
                style={{ backgroundColor: slateBlue }}
              >
                {locale === 'bn' ? 'নিশ্চিত করুন' : 'Confirm Attendance'}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
