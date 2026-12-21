'use client';

import React, { useEffect, useState } from 'react';
import { Calendar, Check, MapPin, RotateCcw } from 'lucide-react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

const HOLUD_SWATCHES = ['#E6B84C', '#D97706', '#2D5A4B', '#F4ECE6'];
const NIKAH_SWATCHES = ['#6B1D2C', '#D4AF7A', '#E8BDC4', '#F4ECE6'];

function useLiveCountdown(targetIso: string) {
  const [left, setLeft] = useState({ d: 41, h: 7, m: 26, s: 12 });
  useEffect(() => {
    const calc = () => {
      const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      setLeft({ d, h, m, s });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetIso]);
  return left;
}

export function EverAfterBurgundyExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [opened, setOpened] = useState(false);
  const [openingFlaps, setOpeningFlaps] = useState(false);

  // RSVP State
  const [rsvpChoice, setRsvpChoice] = useState<'accept' | 'decline'>('accept');
  const [rsvpFamily, setRsvpFamily] = useState<'bride' | 'groom'>('bride');
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpWish, setRsvpWish] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  const countdown = useLiveCountdown(event.dateIso);

  useEffect(() => {
    setOpened(false);
    setOpeningFlaps(false);
    setRsvpSent(false);
    onOpenedChange?.(false);
  }, [resetTrigger, event.id]);

  function handleOpenCover() {
    if (openingFlaps) return;
    setOpeningFlaps(true);
    onOpenedChange?.(true);
    setTimeout(() => {
      setOpened(true);
    }, 950);
  }

  function handleReplay() {
    setOpened(false);
    setOpeningFlaps(false);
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

  const gold = event.accentColor || '#D4AF7A';
  const ivory = '#F4ECE6';
  const gInitial = event.groomName.trim()[0]?.toUpperCase() || 'A';
  const bInitial = event.brideName.trim()[0]?.toUpperCase() || 'I';
  const dayNum = new Date(event.dateIso).getDate() || 23;
  const mapsDirectUrl = `https://maps.google.com/?q=${encodeURIComponent(
    event.mapsQuery || `${event.venueName} ${event.venueAddress}`
  )}`;

  return (
    <div
      className="relative min-h-[660px] bg-gradient-to-b from-[#4A1C24] via-[#3A141B] to-[#2B0E14] text-[#F4ECE6]"
      style={{ color: ivory }}
    >
      {/* Subtle Velvet Paper Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'radial-gradient(rgba(212,175,122,0.35) 0.6px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* ================================================================= */}
      {/* SCENE 1: BURGUNDY POCKETFOLD COVER (Sliding Vertical Flaps)       */}
      {/* ================================================================= */}
      {!opened && (
        <div className="relative h-[660px] w-full overflow-hidden">
          {/* Left Maroon Flap */}
          <div
            className="absolute top-0 bottom-0 left-0 w-1/2 border-r border-[#D4AF7A]/50 bg-gradient-to-br from-[#521F28] to-[#341118] shadow-[6px_0_24px_rgba(0,0,0,0.45)] transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: openingFlaps ? 'translateX(-102%)' : 'translateX(0%)' }}
          >
            {/* Top-left dusty blush rose cluster */}
            <div className="pointer-events-none absolute top-7 left-5 h-20 w-20 rounded-full bg-[#E8BDC4]/20 blur-md" />
            <span className="pointer-events-none absolute top-9 left-7 text-3xl opacity-75">🌹</span>
          </div>

          {/* Right Maroon Flap */}
          <div
            className="absolute top-0 right-0 bottom-0 w-1/2 border-l border-[#D4AF7A]/50 bg-gradient-to-bl from-[#521F28] to-[#341118] shadow-[-6px_0_24px_rgba(0,0,0,0.45)] transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: openingFlaps ? 'translateX(102%)' : 'translateX(0%)' }}
          >
            <div className="pointer-events-none absolute right-5 bottom-12 h-20 w-20 rounded-full bg-[#E8BDC4]/20 blur-md" />
            <span className="pointer-events-none absolute right-7 bottom-14 text-3xl opacity-75">🥀</span>
          </div>

          {/* Vertical Gold-Edged Ribbon + Centered Embossed Gold Seal */}
          <button
            type="button"
            onClick={handleOpenCover}
            aria-label="Tap embossed gold seal to open"
            className="absolute inset-0 z-20 flex flex-col items-center justify-center transition-all duration-300 focus:outline-none"
            style={{
              opacity: openingFlaps ? 0 : 1,
              transform: openingFlaps ? 'scale(1.15)' : 'scale(1)',
            }}
          >
            <div
              className="pointer-events-none absolute top-0 bottom-0 w-10 border-r border-l bg-[#2D0D13]/90"
              style={{ borderColor: gold }}
            />
            <div
              className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#F4ECE6]/60 bg-gradient-to-br from-[#EAD2A5] via-[#D4AF7A] to-[#9E7944] shadow-[0_14px_34px_rgba(0,0,0,0.5)]"
            >
              <span className="font-display-en text-2xl font-bold italic text-[#3A141B]">
                {event.brideName ? `${gInitial}&${bInitial}` : gInitial}
              </span>
            </div>
            <span
              className="relative z-10 mt-6 rounded-full border px-4 py-1 text-[9.5px] font-bold tracking-[0.24em] uppercase"
              style={{
                borderColor: `${gold}99`,
                backgroundColor: 'rgba(42, 13, 19, 0.85)',
                color: gold,
              }}
            >
              TAP TO OPEN
            </span>
          </button>
        </div>
      )}

      {/* ================================================================= */}
      {/* OPENED FULL LUXURY BURGUNDY & GOLD INVITATION                     */}
      {/* ================================================================= */}
      {opened && (
        <div className="relative z-10 px-4 pt-14 pb-16">
          {/* 1. Golden Arch Hero & Bismillah (matching b_2.png) */}
          <section
            className="rounded-t-[160px] rounded-b-3xl border px-5 pt-14 pb-10 text-center"
            style={{ borderColor: `${gold}66`, backgroundColor: 'rgba(42,13,19,0.45)' }}
          >
            {event.religiousHeader?.trim() ? (
              <p className="reveal-seq-1 text-xl font-bold" style={{ color: gold }}>
                {event.religiousHeader}
              </p>
            ) : null}
            <p className="reveal-seq-2 mt-3 font-serif text-[11px] italic text-[#E8D5C4]/85">
              &ldquo;And We created you in pairs.&rdquo;
            </p>
            <p className="text-[8.5px] tracking-[0.2em] uppercase opacity-65">
              SURAH AN-NABA 78:8
            </p>

            <div className="my-5 flex items-center justify-center gap-2 opacity-60">
              <span className="h-px w-10 bg-[#D4AF7A]" />
              <span className="text-[10px]" style={{ color: gold }}>✦</span>
              <span className="h-px w-10 bg-[#D4AF7A]" />
            </div>

            <p className="text-[8.5px] tracking-[0.22em] uppercase opacity-75">
              WITH THE BLESSINGS OF OUR PARENTS
            </p>
            <p className="font-display-en mt-1 text-lg italic" style={{ color: gold }}>
              Together with their families
            </p>

            <h1 className="reveal-seq-3 font-display-en mt-4 text-4xl font-bold italic text-[#F4ECE6]">
              {event.groomName}
            </h1>
            {event.brideName ? (
              <>
                <span className="my-1 block text-base font-bold" style={{ color: gold }}>
                  &amp;
                </span>
                <h1 className="reveal-seq-4 font-display-en text-4xl font-bold italic text-[#F4ECE6]">
                  {event.brideName}
                </h1>
              </>
            ) : null}

            <p className="mt-4 text-xs font-semibold text-[#E8D5C4]">{event.dateDisplay}</p>
            <p className="mt-0.5 text-[11px] opacity-75">{event.venueName}</p>
          </section>

          {/* 2. Floral Date Numeral & 4-Unit Arched Gold Countdown (matching b_3.png) */}
          <section className="py-8 text-center">
            <p className="text-[9px] font-bold tracking-[0.24em] uppercase" style={{ color: gold }}>
              COUNTING DOWN TO OUR BIG DAY
            </p>
            <p className="font-display-en mt-1 text-5xl font-bold italic" style={{ color: gold }}>
              {dayNum}
            </p>

            <div className="mt-4 grid grid-cols-4 gap-2">
              {[
                { label: locale === 'bn' ? 'দিন' : 'DAYS', val: countdown.d },
                { label: locale === 'bn' ? 'ঘণ্টা' : 'HOURS', val: countdown.h },
                { label: locale === 'bn' ? 'মিনিট' : 'MINUTES', val: countdown.m },
                { label: locale === 'bn' ? 'সেকেন্ড' : 'SECONDS', val: countdown.s },
              ].map((u) => (
                <div
                  key={u.label}
                  className="rounded-t-full rounded-b-xl border py-3 text-center"
                  style={{
                    borderColor: `${gold}66`,
                    backgroundColor: 'rgba(212, 175, 122, 0.08)',
                  }}
                >
                  <p className="font-serif text-lg font-bold text-[#F4ECE6]">
                    {String(u.val).padStart(2, '0')}
                  </p>
                  <p className="text-[8px] font-bold tracking-widest opacity-70">{u.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Our Story */}
          <section className="py-6 text-center">
            <p className="text-[9px] font-bold tracking-[0.22em] uppercase opacity-70">
              HOW IT BEGAN
            </p>
            <h2 className="font-display-en mt-1 text-3xl font-bold italic" style={{ color: gold }}>
              {locale === 'bn' ? 'আমাদের গল্প' : 'Our story'}
            </h2>
            <div className="mt-4 space-y-3 text-left">
              {event.loveStory.map((m) => (
                <div
                  key={m.title}
                  className="rounded-2xl border p-4"
                  style={{ borderColor: `${gold}44`, backgroundColor: 'rgba(255,255,255,0.03)' }}
                >
                  <span className="text-[9.5px] font-bold tracking-widest uppercase" style={{ color: gold }}>
                    {m.date}
                  </span>
                  <h4 className="font-display-en mt-0.5 text-lg font-bold italic">
                    {locale === 'bn' ? m.titleBn : m.title}
                  </h4>
                  <p className="mt-1 text-[11px] leading-relaxed opacity-80">{m.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Gold-Outlined Celebrations (Holud, Nikah, Walima) */}
          <section className="py-6 text-center">
            <p className="text-[9px] font-bold tracking-[0.22em] uppercase opacity-70">
              ORDER OF THE DAY
            </p>
            <h2 className="font-display-en mt-1 text-3xl font-bold italic" style={{ color: gold }}>
              {locale === 'bn' ? 'অনুষ্ঠানসূচি' : 'Celebrations'}
            </h2>

            <div className="mt-4 space-y-3">
              {event.timeline.map((item) => (
                <div
                  key={`${item.time}-${item.title}`}
                  className="rounded-2xl border p-4 text-center"
                  style={{ borderColor: `${gold}66`, backgroundColor: 'rgba(42,13,19,0.55)' }}
                >
                  <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: gold }}>
                    {item.time}
                  </span>
                  <h4 className="font-display-en mt-1 text-xl font-bold italic">
                    {locale === 'bn' ? item.titleBn : item.title}
                  </h4>
                  <p className="mt-0.5 text-[11px] opacity-80">{item.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-full text-[10px] font-bold tracking-wider text-[#2B0E14] uppercase"
                style={{ backgroundColor: gold }}
              >
                <MapPin className="h-3.5 w-3.5" />
                VIEW ON MAP
              </a>
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-full border text-[10px] font-bold tracking-wider uppercase"
                style={{ borderColor: gold, color: gold }}
              >
                <Calendar className="h-3.5 w-3.5" />
                ADD TO CALENDAR
              </button>
            </div>
          </section>

          {/* 5. Dress Code Swatches (Holud & Nikah) */}
          <section className="py-6 text-center">
            <h2 className="font-display-en text-2xl font-bold italic" style={{ color: gold }}>
              {locale === 'bn' ? 'ড্রেস কোড' : 'Dress Code'}
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div
                className="rounded-2xl border p-3.5"
                style={{ borderColor: `${gold}44`, backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <p className="font-display-en text-base italic" style={{ color: gold }}>
                  Holud
                </p>
                <div className="mt-2.5 flex justify-center gap-1.5">
                  {HOLUD_SWATCHES.map((c) => (
                    <span
                      key={c}
                      className="h-5 w-5 rounded-full border border-white/40"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
              <div
                className="rounded-2xl border p-3.5"
                style={{ borderColor: `${gold}44`, backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <p className="font-display-en text-base italic" style={{ color: gold }}>
                  Nikah
                </p>
                <div className="mt-2.5 flex justify-center gap-1.5">
                  {NIKAH_SWATCHES.map((c) => (
                    <span
                      key={c}
                      className="h-5 w-5 rounded-full border border-white/40"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 6. Gift Note & Wishes / RSVP (matching b_5.png) */}
          <section className="py-4 text-center">
            <p className="font-serif text-[11.5px] leading-relaxed italic opacity-85">
              Your presence is the only gift we ask for. Should you still wish to bless us, we will
              treasure it always.
            </p>
          </section>

          <section
            className="mt-4 rounded-3xl border p-5 text-center"
            style={{ borderColor: `${gold}55`, backgroundColor: 'rgba(30,9,14,0.55)' }}
          >
            <h2 className="font-display-en text-3xl font-bold italic" style={{ color: gold }}>
              {locale === 'bn' ? 'আপনার দোয়া ও RSVP' : 'Wishes for us'}
            </h2>
            <p className="mt-1 font-serif text-[11px] italic opacity-80">
              Tell us if you can come, and leave a few words or a dua.
            </p>

            {rsvpSent ? (
              <div className="mt-4 rounded-2xl border border-[#D4AF7A]/40 bg-[#D4AF7A]/15 p-4 text-center">
                <div
                  className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full text-[#2B0E14]"
                  style={{ backgroundColor: gold }}
                >
                  <Check className="h-4 w-4" />
                </div>
                <p className="text-xs font-bold">Thank you, {rsvpName || 'Guest'}!</p>
                <p className="mt-1 text-[11px] opacity-85">
                  Your RSVP &amp; wishes have been saved.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRsvpSent(true);
                }}
                className="mt-4 space-y-3 text-left text-xs"
              >
                <p className="text-[9px] font-bold tracking-[0.2em] uppercase opacity-70">
                  WILL YOU BE JOINING US?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRsvpChoice('accept')}
                    className="rounded-full border py-2 text-[10.5px] font-bold transition"
                    style={
                      rsvpChoice === 'accept'
                        ? { backgroundColor: gold, borderColor: gold, color: '#2B0E14' }
                        : { borderColor: `${gold}66`, color: ivory }
                    }
                  >
                    Joyfully accepts
                  </button>
                  <button
                    type="button"
                    onClick={() => setRsvpChoice('decline')}
                    className="rounded-full border py-2 text-[10.5px] font-bold transition"
                    style={
                      rsvpChoice === 'decline'
                        ? { backgroundColor: gold, borderColor: gold, color: '#2B0E14' }
                        : { borderColor: `${gold}66`, color: ivory }
                    }
                  >
                    Regretfully declines
                  </button>
                </div>

                <p className="pt-1 text-[9px] font-bold tracking-[0.2em] uppercase opacity-70">
                  REPLYING TO
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRsvpFamily('bride')}
                    className="rounded-full border py-1.5 text-[10.5px] font-bold"
                    style={
                      rsvpFamily === 'bride'
                        ? { borderColor: gold, backgroundColor: 'rgba(212,175,122,0.2)', color: gold }
                        : { borderColor: `${gold}44`, color: ivory }
                    }
                  >
                    Bride&apos;s family
                  </button>
                  <button
                    type="button"
                    onClick={() => setRsvpFamily('groom')}
                    className="rounded-full border py-1.5 text-[10.5px] font-bold"
                    style={
                      rsvpFamily === 'groom'
                        ? { borderColor: gold, backgroundColor: 'rgba(212,175,122,0.2)', color: gold }
                        : { borderColor: `${gold}44`, color: ivory }
                    }
                  >
                    Groom&apos;s family
                  </button>
                </div>

                <input
                  type="text"
                  required
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder="YOUR NAME"
                  className="w-full border-b border-[#D4AF7A]/50 bg-transparent py-2 text-xs text-[#F4ECE6] placeholder:text-[#F4ECE6]/50 outline-none"
                />
                <input
                  type="text"
                  value={rsvpWish}
                  onChange={(e) => setRsvpWish(e.target.value)}
                  placeholder="Write a few words or a dua..."
                  className="w-full border-b border-[#D4AF7A]/50 bg-transparent py-2 text-xs text-[#F4ECE6] placeholder:text-[#F4ECE6]/50 outline-none"
                />

                <button
                  type="submit"
                  className="mt-2 w-full rounded-full py-3 text-[11px] font-extrabold tracking-[0.2em] text-[#2B0E14] uppercase shadow-md"
                  style={{ backgroundColor: gold }}
                >
                  SEND YOUR WISH
                </button>
              </form>
            )}
          </section>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-[10.5px] font-bold"
              style={{ borderColor: `${gold}66`, color: gold }}
            >
              <RotateCcw className="h-3 w-3" />
              Return to Cover
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
