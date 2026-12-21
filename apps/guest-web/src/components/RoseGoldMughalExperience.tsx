'use client';

import React, { useEffect, useState } from 'react';
import { Calendar, Check, MapPin, MessageCircle, Phone, RotateCcw } from 'lucide-react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

const ROSE_OUTFIT_SWATCHES = [
  { label: 'Blush Rose', color: '#F2C1CB' },
  { label: 'Champagne', color: '#F0D9C8' },
  { label: 'Dusty Mauve', color: '#C96878' },
  { label: 'Ivory Pearl', color: '#FBF3F0' },
];

const JEWELRY_ICONS = ['✨', '📿', '💍', '🎀'];

function useLiveCountdown(targetIso: string) {
  const [left, setLeft] = useState({ d: 23, h: 11, m: 42, s: 18 });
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

function ScallopedTasselMedallion({ initials }: { initials: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#FBF3F0]/80 bg-gradient-to-br from-[#DF8293] to-[#A64255] shadow-[0_12px_28px_rgba(90,22,38,0.35)]">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-[#FBF3F0]/70">
          <span className="font-display-en text-2xl font-bold italic text-[#FBF3F0]">
            {initials}
          </span>
        </div>
      </div>
      {/* Twin Hanging Golden-Rose Silk Tassels */}
      <svg width="64" height="58" viewBox="0 0 64 58" fill="none" className="-mt-1" aria-hidden="true">
        <line x1="29" y1="0" x2="23" y2="20" stroke="#F0C8B8" strokeWidth="2" />
        <line x1="35" y1="0" x2="41" y2="20" stroke="#F0C8B8" strokeWidth="2" />
        <circle cx="24" cy="14" r="3" fill="#F0C8B8" />
        <circle cx="40" cy="14" r="3" fill="#F0C8B8" />
        <path d="M23 20 L13 54 H32 Z" fill="#943245" stroke="#F0C8B8" strokeWidth="1" />
        <path d="M41 20 L32 54 H51 Z" fill="#943245" stroke="#F0C8B8" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function RoseGoldMughalExperience({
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

  const roseGold = '#F0C8B8';
  const ivory = '#FBF3F0';
  const gInitial = event.groomName.trim()[0]?.toUpperCase() || 'Z';
  const bInitial = event.brideName.trim()[0]?.toUpperCase() || 'A';
  const initials = event.brideName ? `${gInitial}&${bInitial}` : gInitial;
  const dayNum = new Date(event.dateIso).getDate() || 23;
  const mapsDirectUrl = `https://maps.google.com/?q=${encodeURIComponent(
    event.mapsQuery || `${event.venueName} ${event.venueAddress}`
  )}`;

  return (
    <div
      className="relative min-h-[660px] bg-gradient-to-b from-[#E38D9C] via-[#C96878] to-[#9E3E50]"
      style={{ color: ivory }}
    >
      {/* Subtle Paper Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'radial-gradient(rgba(251,243,240,0.45) 0.6px, transparent 0)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* ================================================================= */}
      {/* SCENE 1: DUSTY-PINK POCKETFOLD COVER WITH HANGING TASSELS         */}
      {/* ================================================================= */}
      {!opened && (
        <div className="relative h-[660px] w-full overflow-hidden">
          {/* Left Embossed Flap */}
          <div
            className="absolute top-0 bottom-0 left-0 w-1/2 border-r border-[#FBF3F0]/45 bg-gradient-to-br from-[#EA9BA8] to-[#C46274] shadow-[6px_0_24px_rgba(90,22,38,0.28)] transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: openingFlaps ? 'translateX(-102%)' : 'translateX(0%)' }}
          >
            <span className="pointer-events-none absolute top-10 left-6 text-3xl opacity-75">🌸</span>
          </div>

          {/* Right Embossed Flap */}
          <div
            className="absolute top-0 right-0 bottom-0 w-1/2 border-l border-[#FBF3F0]/45 bg-gradient-to-bl from-[#EA9BA8] to-[#C46274] shadow-[-6px_0_24px_rgba(90,22,38,0.28)] transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: openingFlaps ? 'translateX(102%)' : 'translateX(0%)' }}
          >
            <span className="pointer-events-none absolute right-6 bottom-16 text-3xl opacity-75">🌺</span>
          </div>

          {/* Centered Ornate Scalloped Medallion & Tassels Tap Target */}
          <button
            type="button"
            onClick={handleOpenCover}
            aria-label="Tap medallion seal to open"
            className="absolute inset-0 z-20 flex flex-col items-center justify-center transition-all duration-300 focus:outline-none"
            style={{
              opacity: openingFlaps ? 0 : 1,
              transform: openingFlaps ? 'scale(1.12)' : 'scale(1)',
            }}
          >
            <ScallopedTasselMedallion initials={initials} />
            <span className="mt-8 rounded-full border border-[#FBF3F0]/60 bg-[#7A293B]/80 px-4 py-1.5 text-[9.5px] font-bold tracking-[0.24em] text-[#FBF3F0] uppercase shadow-sm">
              • TAP TO OPEN
            </span>
          </button>
        </div>
      )}

      {/* ================================================================= */}
      {/* OPENED ROSE-GOLD MUGHAL INVITATION                                */}
      {/* ================================================================= */}
      {opened && (
        <div className="relative z-10 px-4 pt-14 pb-16">
          {/* 1. Hero Frame with Hanging Tassel Medallion & Bismillah (r_2.png) */}
          <section className="rounded-3xl border border-[#FBF3F0]/40 bg-white/8 px-5 py-8 text-center">
            <ScallopedTasselMedallion initials={initials} />

            {event.religiousHeader?.trim() ? (
              <p className="reveal-seq-1 mt-4 text-xl font-bold" style={{ color: ivory }}>
                {event.religiousHeader}
              </p>
            ) : null}
            <p className="mt-3 text-[9px] font-bold tracking-[0.22em] uppercase opacity-80">
              TOGETHER WITH THEIR FAMILIES
            </p>

            <h1 className="reveal-seq-2 font-display-en mt-4 text-4xl font-bold italic text-[#FBF3F0]">
              {event.groomName}
            </h1>
            {event.brideName ? (
              <>
                <span className="my-1 block text-base font-bold" style={{ color: roseGold }}>
                  &amp;
                </span>
                <h1 className="reveal-seq-3 font-display-en text-4xl font-bold italic text-[#FBF3F0]">
                  {event.brideName}
                </h1>
              </>
            ) : null}

            <p className="reveal-seq-4 mt-4 text-xs font-semibold opacity-90">
              {event.dateDisplay}
            </p>
            <p className="reveal-seq-4 mt-0.5 text-[11px] opacity-80">{event.venueName}</p>
          </section>

          {/* 2. Floral Date Numeral & 4-Box Rose-Gold Countdown */}
          <section className="py-8 text-center">
            <p className="text-[9px] font-bold tracking-[0.24em] uppercase opacity-85">
              SAVE THE DATE
            </p>
            <p className="font-display-en mt-1 text-6xl font-bold italic text-[#FBF3F0]">
              {dayNum}
            </p>
            <p className="mt-1 text-xs font-semibold opacity-90">{event.venueName}</p>

            <div className="mt-4 grid grid-cols-4 gap-2">
              {[
                { label: locale === 'bn' ? 'দিন' : 'DAYS', val: countdown.d },
                { label: locale === 'bn' ? 'ঘণ্টা' : 'HOURS', val: countdown.h },
                { label: locale === 'bn' ? 'মিনিট' : 'MINUTES', val: countdown.m },
                { label: locale === 'bn' ? 'সেকেন্ড' : 'SECONDS', val: countdown.s },
              ].map((u) => (
                <div
                  key={u.label}
                  className="rounded-2xl border border-[#FBF3F0]/45 bg-[#8E3144]/40 py-3 text-center"
                >
                  <p className="font-serif text-lg font-bold">{String(u.val).padStart(2, '0')}</p>
                  <p className="text-[8px] font-bold tracking-widest opacity-80">{u.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Our Story (r_3.png) */}
          <section className="py-6 text-center">
            <p className="text-[9px] font-bold tracking-[0.22em] uppercase opacity-80">
              OUR STORY
            </p>
            <h2 className="font-display-en mt-1 text-3xl font-bold italic">
              {locale === 'bn' ? 'যেভাবে শুরু' : 'How it began'}
            </h2>
            <div className="mt-4 space-y-4">
              {event.loveStory.map((m) => (
                <div key={m.title} className="border-b border-[#FBF3F0]/25 pb-4 last:border-b-0">
                  <span className="text-[9.5px] font-bold tracking-widest uppercase opacity-80">
                    {m.date}
                  </span>
                  <h4 className="font-display-en mt-0.5 text-xl font-bold italic">
                    {locale === 'bn' ? m.titleBn : m.title}
                  </h4>
                  <p className="mt-1 font-serif text-[11.5px] leading-relaxed italic opacity-90">
                    {m.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Bridal Jewelry Vertical Timeline (r_4.png) */}
          <section className="py-7 text-center">
            <p className="text-[9px] font-bold tracking-[0.22em] uppercase opacity-80">
              NIKAH DAY TIMELINE
            </p>
            <h2 className="font-display-en mt-1 text-3xl font-bold italic">
              {locale === 'bn' ? 'অনুষ্ঠানসূচি' : 'Order of the day'}
            </h2>

            <div className="relative mx-auto mt-6 max-w-[290px] space-y-6">
              {/* Glowing Central Rose-Gold Spine */}
              <div className="pointer-events-none absolute top-2 bottom-2 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FBF3F0]/80 to-transparent" />

              {event.timeline.map((item, idx) => (
                <div
                  key={`${item.time}-${item.title}`}
                  className="grid grid-cols-[1fr_36px_1fr] items-center gap-2"
                >
                  <div className="text-right">
                    <span className="text-[10.5px] font-extrabold tracking-wider uppercase">
                      {item.time}
                    </span>
                  </div>
                  <div className="relative z-10 mx-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#FBF3F0]/75 bg-[#B44D60] text-sm shadow-sm">
                    {JEWELRY_ICONS[idx % JEWELRY_ICONS.length]}
                  </div>
                  <div className="text-left">
                    <p className="font-display-en text-base font-bold italic">
                      {locale === 'bn' ? item.titleBn : item.title}
                    </p>
                    <p className="text-[10.5px] opacity-85">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2">
              <a
                href={mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-[#FBF3F0] text-[10px] font-extrabold tracking-wider text-[#9E3E50] uppercase"
              >
                <MapPin className="h-3.5 w-3.5" />
                VIEW ON MAP
              </a>
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-full border border-[#FBF3F0] text-[10px] font-bold tracking-wider uppercase"
              >
                <Calendar className="h-3.5 w-3.5" />
                ADD TO CALENDAR
              </button>
            </div>
          </section>

          {/* 5. Dress Code Swatches (r_4.png) */}
          <section className="py-6 text-center">
            <p className="text-[9px] font-bold tracking-[0.22em] uppercase opacity-80">
              WHAT TO WEAR
            </p>
            <h2 className="font-display-en mt-1 text-3xl font-bold italic">
              {locale === 'bn' ? 'ড্রেস কোড' : 'Dress code'}
            </h2>
            <div className="mt-4 flex items-center justify-center gap-3">
              {ROSE_OUTFIT_SWATCHES.map((sw) => (
                <div key={sw.label} className="flex flex-col items-center gap-1">
                  <span
                    className="h-8 w-8 rounded-full border-2 border-[#FBF3F0] shadow-xs"
                    style={{ backgroundColor: sw.color }}
                  />
                  <span className="text-[9px] font-semibold opacity-85">{sw.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 6. RSVP & Day-of Contacts (Call + WhatsApp) */}
          <section className="mt-3 rounded-3xl border border-[#FBF3F0]/40 bg-[#822B3C]/45 p-5 text-center">
            <h2 className="font-display-en text-3xl font-bold italic">
              {locale === 'bn' ? 'আপনার দোয়া ও RSVP' : 'Words of love'}
            </h2>

            {rsvpSent ? (
              <div className="mt-4 rounded-2xl bg-white/15 p-4 text-center">
                <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF3F0] text-[#9E3E50]">
                  <Check className="h-4 w-4" />
                </div>
                <p className="text-xs font-bold">Thank you, {rsvpName || 'Guest'}!</p>
                <p className="mt-1 text-[11px] opacity-90">Your wish &amp; RSVP are confirmed.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRsvpSent(true);
                }}
                className="mt-4 space-y-3 text-left text-xs"
              >
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRsvpChoice('accept')}
                    className={`rounded-full border py-2 text-[10.5px] font-bold ${
                      rsvpChoice === 'accept'
                        ? 'border-[#FBF3F0] bg-[#FBF3F0] text-[#9E3E50]'
                        : 'border-[#FBF3F0]/55 text-[#FBF3F0]'
                    }`}
                  >
                    Joyfully accepts
                  </button>
                  <button
                    type="button"
                    onClick={() => setRsvpChoice('decline')}
                    className={`rounded-full border py-2 text-[10.5px] font-bold ${
                      rsvpChoice === 'decline'
                        ? 'border-[#FBF3F0] bg-[#FBF3F0] text-[#9E3E50]'
                        : 'border-[#FBF3F0]/55 text-[#FBF3F0]'
                    }`}
                  >
                    Declines
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRsvpFamily('bride')}
                    className={`rounded-full border py-1.5 text-[10.5px] font-bold ${
                      rsvpFamily === 'bride'
                        ? 'border-[#FBF3F0] bg-white/20'
                        : 'border-[#FBF3F0]/40'
                    }`}
                  >
                    Bride&apos;s family
                  </button>
                  <button
                    type="button"
                    onClick={() => setRsvpFamily('groom')}
                    className={`rounded-full border py-1.5 text-[10.5px] font-bold ${
                      rsvpFamily === 'groom'
                        ? 'border-[#FBF3F0] bg-white/20'
                        : 'border-[#FBF3F0]/40'
                    }`}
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
                  className="w-full border-b border-[#FBF3F0]/55 bg-transparent py-2 text-xs text-[#FBF3F0] placeholder:text-[#FBF3F0]/65 outline-none"
                />
                <input
                  type="text"
                  value={rsvpWish}
                  onChange={(e) => setRsvpWish(e.target.value)}
                  placeholder="Write your wish or dua..."
                  className="w-full border-b border-[#FBF3F0]/55 bg-transparent py-2 text-xs text-[#FBF3F0] placeholder:text-[#FBF3F0]/65 outline-none"
                />
                <button
                  type="submit"
                  className="mt-2 w-full rounded-full bg-[#FBF3F0] py-3 text-[11px] font-extrabold tracking-[0.2em] text-[#9E3E50] uppercase shadow-md"
                >
                  SEND YOUR WISH
                </button>
              </form>
            )}
          </section>

          {/* Day-of Contacts (Call + WhatsApp) */}
          <section className="mt-4 grid grid-cols-2 gap-2.5 text-center">
            <div className="rounded-2xl border border-[#FBF3F0]/35 bg-white/10 p-3">
              <p className="text-[9px] font-bold tracking-widest uppercase opacity-80">
                Bride&apos;s Side
              </p>
              <div className="mt-2 flex justify-center gap-2">
                <a
                  href="tel:+8801700000001"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBF3F0] text-[#9E3E50]"
                  aria-label="Call Bride Family"
                >
                  <Phone className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://wa.me/8801700000001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBF3F0] text-[#9E3E50]"
                  aria-label="WhatsApp Bride Family"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-[#FBF3F0]/35 bg-white/10 p-3">
              <p className="text-[9px] font-bold tracking-widest uppercase opacity-80">
                Groom&apos;s Side
              </p>
              <div className="mt-2 flex justify-center gap-2">
                <a
                  href="tel:+8801700000002"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBF3F0] text-[#9E3E50]"
                  aria-label="Call Groom Family"
                >
                  <Phone className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://wa.me/8801700000002"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBF3F0] text-[#9E3E50]"
                  aria-label="WhatsApp Groom Family"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </section>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FBF3F0]/55 px-4 py-1.5 text-[10.5px] font-bold"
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
