'use client';

import React, { useEffect, useState } from 'react';
import { Calendar, Check, MapPin, RotateCcw } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

export function BotanicalCurtainExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [opened, setOpened] = useState(false);
  const [unsealing, setUnsealing] = useState(false);

  // RSVP state
  const [rsvpChoice, setRsvpChoice] = useState<'accept' | 'decline'>('accept');
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpDietary, setRsvpDietary] = useState('');
  const [rsvpMessage, setRsvpMessage] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  useEffect(() => {
    setOpened(false);
    setUnsealing(false);
    setRsvpSent(false);
    onOpenedChange?.(false);
  }, [resetTrigger, event.id]);

  function handleOpenEnvelope() {
    if (unsealing) return;
    setUnsealing(true);
    onOpenedChange?.(true);
    setTimeout(() => {
      setOpened(true);
    }, 550);
  }

  function handleReplay() {
    setOpened(false);
    setUnsealing(false);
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
      `SUMMARY:${event.groomName} & ${event.brideName} - ${event.eventTitle}`,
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

  const olive = event.primaryColor || '#5B7044';
  const ink = '#4A3B3D';
  const mapsQuery = encodeURIComponent(
    event.mapsQuery || `${event.venueName} ${event.venueAddress}`
  );
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${mapsQuery}&output=embed`;
  const mapsDirectUrl = `https://maps.google.com/?q=${mapsQuery}`;

  if (!opened) {
    return (
      <button
        type="button"
        onClick={handleOpenEnvelope}
        aria-label="Tap the olive heart wax seal to open"
        className="relative flex h-[660px] w-full flex-col items-center justify-end overflow-hidden bg-[#F4E7E9] bg-cover bg-center pb-14 transition-all duration-500 focus:outline-none"
        style={{
          backgroundImage: "url('/themes/botanical-curtain/envelope.jpg')",
          opacity: unsealing ? 0 : 1,
          transform: unsealing ? 'scale(1.06)' : 'scale(1)',
        }}
      >
        <span className="rounded-full bg-white/75 px-4 py-1.5 text-[10px] font-bold tracking-[0.22em] text-[#5B7044] uppercase shadow-xs backdrop-blur-xs">
          TAP THE SEAL TO OPEN
        </span>
      </button>
    );
  }

  return (
    <div className="bg-[#F6ECEA] pb-16" style={{ color: ink }}>
      {/* ================================================================= */}
      {/* STAGE 1: HERO WITH DRAPED CURTAINS, CHANDELIER & EUCALYPTUS       */}
      {/* ================================================================= */}
      <section className="relative flex min-h-[600px] flex-col items-center justify-center overflow-hidden px-8 pt-20 pb-16 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/themes/botanical-curtain/hero-curtain.jpg')" }}
        />

        <div className="relative z-10 w-full">
          <p className="reveal-seq-1 text-[9.5px] font-bold tracking-[0.22em] uppercase opacity-75">
            {locale === 'bn'
              ? 'সাদর আমন্ত্রণ আমাদের শুভ বিবাহে'
              : 'WE JOYFULLY INVITE YOU TO OUR WEDDING'}
          </p>
          <h1
            className="reveal-seq-2 font-display-en mt-5 text-5xl font-bold italic"
            style={{ color: olive }}
          >
            {event.groomName}
          </h1>
          {event.brideName ? (
            <>
              <p className="reveal-seq-3 my-1.5 font-serif text-lg font-semibold opacity-75">&amp;</p>
              <h1
                className="reveal-seq-4 font-display-en text-5xl font-bold italic"
                style={{ color: olive }}
              >
                {event.brideName}
              </h1>
            </>
          ) : null}
          <p className="reveal-seq-4 mt-5 text-xs font-bold tracking-wide opacity-85">
            {event.dateDisplay}
          </p>
          <p className="reveal-seq-4 mt-1 text-[11px] font-semibold opacity-75">
            {event.venueName}
          </p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* STAGE 2: COUNTDOWN + RISING OLIVE-GREEN ARCH VENUE CARD           */}
      {/* ================================================================= */}
      <section className="px-5 pt-6 pb-4 text-center">
        <h2
          className="font-display-en text-3xl font-bold italic"
          style={{ color: olive }}
        >
          {locale === 'bn' ? 'কাউন্টডাউন' : 'Countdown'}
        </h2>
        <p className="mt-1 text-[9px] font-bold tracking-[0.2em] uppercase opacity-70">
          {locale === 'bn'
            ? 'আমাদের বিশেষ দিনের অপেক্ষায়'
            : 'TO THE MOST SPECIAL DAY OF OUR LIVES'}
        </p>
        <CountdownTimer targetIso={event.dateIso} locale={locale} primaryColor={olive} />
      </section>

      {/* Rising Rounded Olive/Forest-Green Arch Card (matching c_4.png) */}
      <section className="mx-3 mt-4 overflow-hidden rounded-t-[165px] rounded-b-3xl bg-gradient-to-b from-[#697E4F] via-[#5B7044] to-[#4B5E37] px-5 pt-14 pb-6 text-center text-white shadow-lg">
        <h3 className="font-display-en text-3xl font-bold italic text-[#F8F5EE]">
          {locale === 'bn' ? 'অনুষ্ঠানস্থল' : 'The Venue'}
        </h3>
        <p className="mt-1 text-[9px] font-bold tracking-[0.2em] uppercase text-white/80">
          {locale === 'bn' ? 'যেখানে আমাদের উদযাপন' : "WHERE WE'LL CELEBRATE OUR LOVE"}
        </p>

        <h4 className="font-display-en mt-4 text-2xl font-bold italic text-white">
          {event.venueName}
        </h4>
        <p className="mt-1 text-[11px] text-white/85">{event.venueAddress}</p>

        {/* Embedded Map with Pin */}
        <div className="mt-4 h-40 w-full overflow-hidden rounded-2xl border border-white/25 bg-[#E6ECE1] shadow-inner">
          <iframe
            title="Venue Location Map"
            src={mapsEmbedUrl}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <a
            href={mapsDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#F6ECEA] text-[11px] font-bold tracking-wider text-[#4B5E37] uppercase shadow-xs"
          >
            <MapPin className="h-3.5 w-3.5" />
            {locale === 'bn' ? 'গুগল ম্যাপস ডিরেকশন' : 'GET DIRECTIONS'}
          </a>
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-white/70 bg-transparent text-[11px] font-bold tracking-wider text-white uppercase"
          >
            <Calendar className="h-3.5 w-3.5" />
            {locale === 'bn' ? 'ক্যালেন্ডারে সেভ করুন' : 'ADD TO CALENDAR'}
          </button>
        </div>
      </section>

      {/* ================================================================= */}
      {/* STAGE 3: DRAPED CURTAIN VERTICAL TIMELINE & HORIZONTAL GARLAND    */}
      {/* ================================================================= */}
      <section
        className="relative mt-4 bg-cover bg-bottom px-6 pt-10 pb-24 text-center"
        style={{ backgroundImage: "url('/themes/botanical-curtain/timeline-curtain.jpg')" }}
      >
        <h2
          className="font-display-en text-3xl font-bold italic"
          style={{ color: olive }}
        >
          {locale === 'bn' ? 'অনুষ্ঠানসূচি' : 'Wedding Day'}
        </h2>

        {/* Centered Split Vertical Timeline (matching c_5.png) */}
        <div className="mx-auto mt-6 max-w-[280px] space-y-5">
          {event.timeline.map((item) => (
            <div key={`${item.time}-${item.title}`} className="grid grid-cols-[76px_16px_1fr] items-start text-left">
              <span className="pt-0.5 text-right text-[11px] font-bold tracking-wider opacity-80">
                {item.time}
              </span>
              <div className="flex flex-col items-center">
                <span
                  className="mt-1.5 h-2 w-2 rounded-full"
                  style={{ backgroundColor: olive }}
                />
                <span className="mt-1 h-10 w-px bg-black/15" />
              </div>
              <div className="pl-2">
                <p
                  className="text-[11px] font-extrabold tracking-[0.14em] uppercase"
                  style={{ color: olive }}
                >
                  {locale === 'bn' ? item.titleBn : item.title}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed opacity-80">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* STAGE 4: OUR LOVE STORY + MINIMALIST RSVP                         */}
      {/* ================================================================= */}
      <section className="px-6 py-6 text-center">
        <h2
          className="font-display-en text-3xl font-bold italic"
          style={{ color: olive }}
        >
          {locale === 'bn' ? 'আমাদের গল্প' : 'Our Love Story'}
        </h2>
        <div className="mt-5 space-y-5 text-left">
          {event.loveStory.map((m) => (
            <div key={m.title} className="border-b border-dashed border-black/15 pb-4 last:border-b-0">
              <span className="text-[10px] font-bold tracking-[0.16em] uppercase" style={{ color: olive }}>
                {m.date}
              </span>
              <h4 className="font-display-en mt-0.5 text-xl font-bold italic" style={{ color: olive }}>
                {locale === 'bn' ? m.titleBn : m.title}
              </h4>
              <p className="mt-1 text-[11.5px] leading-relaxed opacity-85">{m.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-6">
        <h2
          className="font-display-en text-center text-3xl font-bold italic"
          style={{ color: olive }}
        >
          {locale === 'bn' ? 'উপস্থিতি নিশ্চিত করুন' : 'Confirm Your Presence'}
        </h2>

        {rsvpSent ? (
          <div className="mt-4 rounded-2xl bg-emerald-50/90 p-4 text-center text-emerald-900">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#5B7044] text-white">
              <Check className="h-4 w-4" />
            </div>
            <p className="text-sm font-bold">Thank you, {rsvpName || 'Guest'}!</p>
            <p className="mt-1 text-xs">Your RSVP has been recorded.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setRsvpSent(true);
            }}
            className="mt-4 space-y-4 text-left"
          >
            <div className="flex gap-4 text-xs font-semibold">
              <label className="flex cursor-pointer items-center gap-1.5">
                <input
                  type="radio"
                  checked={rsvpChoice === 'accept'}
                  onChange={() => setRsvpChoice('accept')}
                />
                Joyfully Accept
              </label>
              <label className="flex cursor-pointer items-center gap-1.5">
                <input
                  type="radio"
                  checked={rsvpChoice === 'decline'}
                  onChange={() => setRsvpChoice('decline')}
                />
                Regretfully Decline
              </label>
            </div>
            <input
              type="text"
              required
              value={rsvpName}
              onChange={(e) => setRsvpName(e.target.value)}
              placeholder="Your Full Name"
              className="w-full border-b border-black/25 bg-transparent py-1.5 text-xs outline-none"
            />
            <input
              type="number"
              min={1}
              max={12}
              value={rsvpGuests}
              onChange={(e) => setRsvpGuests(e.target.value)}
              placeholder="Number of Guests"
              className="w-full border-b border-black/25 bg-transparent py-1.5 text-xs outline-none"
            />
            <input
              type="text"
              value={rsvpDietary}
              onChange={(e) => setRsvpDietary(e.target.value)}
              placeholder="Dietary notes (optional)"
              className="w-full border-b border-black/25 bg-transparent py-1.5 text-xs outline-none"
            />
            <input
              type="text"
              value={rsvpMessage}
              onChange={(e) => setRsvpMessage(e.target.value)}
              placeholder="Message or blessings (optional)"
              className="w-full border-b border-black/25 bg-transparent py-1.5 text-xs outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-full py-3 text-xs font-bold tracking-widest text-white uppercase shadow-md"
              style={{ backgroundColor: olive }}
            >
              SEND RSVP
            </button>
          </form>
        )}

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white/60 px-4 py-1.5 text-[10.5px] font-bold"
            style={{ color: olive }}
          >
            <RotateCcw className="h-3 w-3" />
            Return to Envelope
          </button>
        </div>
      </section>
    </div>
  );
}
