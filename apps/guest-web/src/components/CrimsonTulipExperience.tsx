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

function getInitials(groom: string, bride: string): string {
  const g = groom.trim()[0]?.toUpperCase() || 'E';
  const b = bride.trim()[0]?.toUpperCase() || 'J';
  return bride.trim() ? `${g} & ${b}` : g;
}

export function CrimsonTulipExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [opened, setOpened] = useState(false);
  const [dissolving, setDissolving] = useState(false);
  const [revealStep, setRevealStep] = useState(0);

  // RSVP State
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpWish, setRsvpWish] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  useEffect(() => {
    setOpened(false);
    setDissolving(false);
    setRevealStep(0);
    setRsvpSent(false);
    onOpenedChange?.(false);
  }, [resetTrigger, event.id]);

  // Staggered text reveal once envelope opens into the watercolor tulip border
  useEffect(() => {
    if (!opened) {
      setRevealStep(0);
      return;
    }
    const t1 = setTimeout(() => setRevealStep(1), 220);
    const t2 = setTimeout(() => setRevealStep(2), 680);
    const t3 = setTimeout(() => setRevealStep(3), 1180);
    const t4 = setTimeout(() => setRevealStep(4), 1650);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [opened]);

  function handleOpenEnvelope() {
    if (dissolving) return;
    setDissolving(true);
    onOpenedChange?.(true);
    setTimeout(() => {
      setOpened(true);
    }, 650);
  }

  function handleReplay() {
    setOpened(false);
    setDissolving(false);
    setRevealStep(0);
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
  const crimson = '#8B2645';
  const olive = '#4F5E34';
  const mapsDirectUrl = `https://maps.google.com/?q=${encodeURIComponent(
    event.mapsQuery || `${event.venueName} ${event.venueAddress}`
  )}`;

  // =========================================================================
  // SCENE 1: OLIVE EMBROIDERED ENVELOPE COVER (tl_3.png)
  // =========================================================================
  if (!opened) {
    return (
      <button
        type="button"
        onClick={handleOpenEnvelope}
        aria-label="Tap to open olive embroidered envelope"
        className="relative flex h-[660px] w-full flex-col items-center justify-between overflow-hidden px-5 pt-20 pb-10 text-center transition-all duration-700 focus:outline-none"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, #B5C294 0%, #98A776 52%, #7F8E5F 100%)',
          opacity: dissolving ? 0 : 1,
          transform: dissolving ? 'scale(1.04)' : 'scale(1)',
        }}
      >
        {/* Subtle Velvet/Linen Grain Texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 1px, transparent 1px, transparent 4px)',
          }}
        />

        {/* Ornate Scalloped & Embroidered Olive Flap SVG (matching tl_3.png) */}
        <svg
          viewBox="0 0 360 660"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Upper Scalloped V-Flap */}
          <path
            d="M0 190 Q40 245 78 272 Q115 300 148 335 Q180 370 212 335 Q245 300 282 272 Q320 245 360 190 L360 0 L0 0 Z"
            fill="rgba(182, 195, 148, 0.38)"
            stroke="#4B5B32"
            strokeWidth="3.5"
          />
          {/* Beaded inner scallop embroidery */}
          <path
            d="M8 202 Q44 252 82 279 Q118 306 150 340 Q180 374 210 340 Q242 306 278 279 Q316 252 352 202"
            stroke="#3C4B26"
            strokeWidth="2.2"
            strokeDasharray="4 4"
          />
          {/* Lower Diagonal Pocketfold Seams with Vine Filigree */}
          <path
            d="M0 510 L180 356 L360 510"
            stroke="#4B5B32"
            strokeWidth="2.8"
          />
          <path
            d="M12 500 Q60 456 96 428 Q136 396 172 364 M348 500 Q300 456 264 428 Q224 396 188 364"
            stroke="#3C4B26"
            strokeWidth="1.8"
            strokeDasharray="3 5"
          />
          {/* Center olive velvet button clasp */}
          <circle cx="180" cy="356" r="18" fill="#6F7E50" stroke="#3C4B26" strokeWidth="2.5" />
          <circle cx="180" cy="356" r="11" stroke="#B7C496" strokeWidth="1.2" strokeDasharray="2 3" />
        </svg>

        {/* Embossed Script Monogram Initials ("E & J") */}
        <div className="relative z-10 mt-14">
          <p
            className="font-serif text-5xl font-medium italic tracking-wide"
            style={{
              color: '#3B4A25',
              textShadow: '0 2px 3px rgba(255,255,255,0.45), 0 -1px 1px rgba(40,52,22,0.4)',
            }}
          >
            {initials}
          </p>
        </div>

        {/* Bottom "TAP TO OPEN" Prompt */}
        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#F7F9F1] drop-shadow-xs">
            {locale === 'bn' ? 'খুলতে ট্যাপ করুন' : 'TAP TO OPEN'}
          </p>
        </div>
      </button>
    );
  }

  // =========================================================================
  // SCENE 2: WATERCOLOR CRIMSON TULIP & CANDLE BORDER + STAGGERED REVEAL
  // =========================================================================
  return (
    <div className="bg-[#FCF8F4] text-[#3F2A30]">
      {/* Hero Save-the-Date Stage with Real Unwarped Watercolor Tulip & Candle Border */}
      <section
        className="relative flex min-h-[640px] w-full flex-col items-center justify-center bg-cover bg-center px-12 py-16 text-center"
        style={{ backgroundImage: "url('/themes/crimson-tulip-olive/tulip-border-bg.png')" }}
      >
        {/* Subtle Replay Envelope Button */}
        <button
          type="button"
          onClick={handleReplay}
          className="absolute top-12 left-3 z-20 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-bold shadow-xs backdrop-blur-xs transition hover:bg-white"
          style={{ color: olive }}
        >
          <RotateCcw className="h-3 w-3" />
          {locale === 'bn' ? 'খাম' : 'Envelope'}
        </button>

        <div className="relative z-10 max-w-[220px]">
          {/* Step 1: SAVE THE DATE */}
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6E5C61] transition-all duration-700"
            style={{
              opacity: revealStep >= 1 ? 1 : 0,
              transform: revealStep >= 1 ? 'translateY(0)' : 'translateY(10px)',
            }}
          >
            {locale === 'bn' ? 'তারিখটি মনে রাখুন' : 'SAVE THE DATE'}
          </p>

          {/* Step 2: Flowing Calligraphy Couple Names */}
          <div
            className="mt-4 transition-all duration-700"
            style={{
              opacity: revealStep >= 2 ? 1 : 0,
              transform: revealStep >= 2 ? 'translateY(0)' : 'translateY(14px)',
            }}
          >
            <h1
              className="font-serif text-[34px] leading-tight font-normal italic"
              style={{ color: '#4B3A40' }}
            >
              {event.groomName}
            </h1>
            {event.brideName && (
              <>
                <p className="my-1 font-serif text-lg italic" style={{ color: crimson }}>
                  &amp;
                </p>
                <h1
                  className="font-serif text-[34px] leading-tight font-normal italic"
                  style={{ color: '#4B3A40' }}
                >
                  {event.brideName}
                </h1>
              </>
            )}
          </div>

          {/* Step 3: Date & Location */}
          <div
            className="mt-5 transition-all duration-700"
            style={{
              opacity: revealStep >= 3 ? 1 : 0,
              transform: revealStep >= 3 ? 'translateY(0)' : 'translateY(10px)',
            }}
          >
            <p className="font-serif text-sm font-medium text-[#5A474C]">{event.dateDisplay}</p>
            <p className="mt-0.5 font-serif text-xs text-[#6E5A60]">{event.venueName}</p>
          </div>

          {/* Step 4: Formal Invitation to Follow */}
          <p
            className="mt-6 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#7E6B70] transition-all duration-700"
            style={{
              opacity: revealStep >= 4 ? 1 : 0,
              transform: revealStep >= 4 ? 'translateY(0)' : 'translateY(8px)',
            }}
          >
            {locale === 'bn' ? 'বিস্তারিত নিচে দেখুন' : 'FORMAL INVITATION TO FOLLOW'}
          </p>
        </div>
      </section>

      {/* Scrollable Formal Card, Countdown, Venue + Map & Calendar, and RSVP */}
      <div className="bg-gradient-to-b from-[#FCF8F4] to-[#F3EEE4] px-5 pt-6 pb-14 text-center">
        <section className="pb-6">
          <FormalInviteCardBlock
            event={event}
            locale={locale}
            accentColor={crimson}
            inkColor="#3F2A30"
            surfaceClassName="bg-white/85"
            borderColor="#D6CCB9"
          />
        </section>

        {/* Countdown */}
        <section className="pb-6">
          <p
            className="text-[10px] font-bold uppercase tracking-[0.24em]"
            style={{ color: olive }}
          >
            {locale === 'bn' ? 'শুভ দিনের অপেক্ষায়' : 'COUNTING DOWN THE DAYS'}
          </p>
          <CountdownTimer targetIso={event.dateIso} locale={locale} primaryColor={crimson} />
        </section>

        <div className="mx-auto my-2 h-px w-20 bg-[#D6CCB9]" />

        {/* Venue + Map & Calendar */}
        <section className="py-5">
          <p
            className="text-[10px] font-bold uppercase tracking-[0.22em]"
            style={{ color: olive }}
          >
            {locale === 'bn' ? 'অনুষ্ঠানের স্থান ও সময়' : 'VENUE & CELEBRATION'}
          </p>
          <h2 className="mt-2 font-serif text-2xl italic" style={{ color: crimson }}>
            {event.venueName}
          </h2>
          <p className="mt-1 text-xs text-[#625256]">{event.venueAddress}</p>
          <p className="mt-1 text-xs font-semibold" style={{ color: olive }}>
            {event.dateDisplay}
            {event.timeDisplay ? ` · ${event.timeDisplay}` : ''}
          </p>

          <div className="mx-auto mt-5 grid max-w-[270px] grid-cols-2 gap-2.5">
            <a
              href={mapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-full text-[11px] font-bold text-white shadow-sm transition hover:opacity-95"
              style={{ backgroundColor: olive }}
            >
              <MapPin className="h-3.5 w-3.5" />
              {locale === 'bn' ? 'ম্যাপে দেখুন' : 'View on Map'}
            </a>
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#8B2645] bg-white text-[11px] font-bold shadow-2xs transition hover:bg-[#FFF9F6]"
              style={{ color: crimson }}
            >
              <Calendar className="h-3.5 w-3.5" />
              {locale === 'bn' ? 'ক্যালেন্ডার' : 'Add to Calendar'}
            </button>
          </div>
        </section>

        {/* Olive & Crimson RSVP Form */}
        <section className="mt-4 rounded-3xl border border-[#D4CCB9] bg-white/90 p-5 text-left shadow-sm">
          <h3 className="text-center font-serif text-2xl italic" style={{ color: crimson }}>
            {locale === 'bn' ? 'আপনার উপস্থিতি জানান' : 'Kindly Reply · RSVP'}
          </h3>

          {rsvpSent ? (
            <div className="mt-4 rounded-2xl bg-[#F3F6EC] p-4 text-center">
              <Check className="mx-auto mb-1 h-6 w-6" style={{ color: olive }} />
              <p className="text-xs font-bold" style={{ color: olive }}>
                {locale === 'bn'
                  ? 'ধন্যবাদ! আপনার উপস্থিতি নিশ্চিত হয়েছে।'
                  : 'Thank you! Your RSVP has been confirmed.'}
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
                className="w-full rounded-xl border border-[#D8D0C0] bg-[#FCFBF8] px-3.5 py-2.5 text-xs outline-none focus:border-[#4F5E34]"
              />
              <input
                type="number"
                min={1}
                max={12}
                value={rsvpGuests}
                onChange={(e) => setRsvpGuests(e.target.value)}
                placeholder={locale === 'bn' ? 'অতিথির সংখ্যা' : 'Number of guests'}
                className="w-full rounded-xl border border-[#D8D0C0] bg-[#FCFBF8] px-3.5 py-2.5 text-xs outline-none focus:border-[#4F5E34]"
              />
              <textarea
                rows={2}
                value={rsvpWish}
                onChange={(e) => setRsvpWish(e.target.value)}
                placeholder={locale === 'bn' ? 'শুভেচ্ছা বার্তা...' : 'Write a wish for the couple...'}
                className="w-full rounded-xl border border-[#D8D0C0] bg-[#FCFBF8] px-3.5 py-2.5 text-xs outline-none focus:border-[#4F5E34]"
              />
              <button
                type="submit"
                className="min-h-[42px] w-full rounded-xl text-xs font-bold text-white shadow-sm transition hover:opacity-95"
                style={{ backgroundColor: crimson }}
              >
                {locale === 'bn' ? 'নিশ্চিত করুন' : 'Send RSVP'}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
