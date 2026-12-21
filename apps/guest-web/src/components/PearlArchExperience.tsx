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

const DRESS_SWATCHES = [
  { label: 'Blush', color: '#F2D7DC' },
  { label: 'Sage', color: '#B6C2B1' },
  { label: 'Ivory', color: '#F7F3EC' },
  { label: 'Pearl Blue', color: '#C4D7E8' },
];

export function PearlArchExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [opened, setOpened] = useState(false);
  const [unsealing, setUnsealing] = useState(false);

  // RSVP State
  const [rsvpChoice, setRsvpChoice] = useState<'accept' | 'decline'>('accept');
  const [rsvpSide, setRsvpSide] = useState<'bride' | 'groom'>('bride');
  const [rsvpFunctions, setRsvpFunctions] = useState<string[]>(['Gaye Holud', 'Wedding']);
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpWish, setRsvpWish] = useState('');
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

  function toggleFunc(fn: string) {
    setRsvpFunctions((prev) =>
      prev.includes(fn) ? prev.filter((x) => x !== fn) : [...prev, fn]
    );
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

  const burgundy = event.primaryColor || '#9E3B47';
  const dustyRose = event.accentColor || '#C97A84';
  const ink = '#4A3438';
  const gInitial = event.groomName.trim()[0]?.toUpperCase() || 'A';
  const bInitial = event.brideName.trim()[0]?.toUpperCase() || 'I';
  const dayNum = new Date(event.dateIso).getDate() || 18;
  const mapsQuery = encodeURIComponent(
    event.mapsQuery || `${event.venueName} ${event.venueAddress}`
  );
  const mapsDirectUrl = `https://maps.google.com/?q=${mapsQuery}`;

  if (!opened) {
    return (
      <button
        type="button"
        onClick={handleOpenEnvelope}
        aria-label="Tap pearl medallion seal to open invitation"
        className="relative flex h-[660px] w-full flex-col items-center justify-between overflow-hidden bg-[#F6F1EA] bg-cover bg-center py-12 transition-all duration-500 focus:outline-none"
        style={{
          backgroundImage: "url('/themes/pearl-arch/envelope.jpg')",
          opacity: unsealing ? 0 : 1,
          transform: unsealing ? 'scale(1.05)' : 'scale(1)',
        }}
      >
        <div className="h-10" />

        {/* Dynamic Couple Initials inside the Embroidered Pearl Oval Medallion */}
        <div className="flex flex-col items-center justify-center -mt-4">
          <span
            className="font-display-en text-2xl leading-none font-bold"
            style={{ color: burgundy }}
          >
            {gInitial}
          </span>
          {event.brideName ? (
            <>
              <span className="my-0.5 text-[10px] font-bold text-[#6E7F6B]">&amp;</span>
              <span
                className="font-display-en text-2xl leading-none font-bold"
                style={{ color: burgundy }}
              >
                {bInitial}
              </span>
            </>
          ) : null}
        </div>

        {/* Lower Wedding Invitation Label & Tap Hint */}
        <div className="flex flex-col items-center gap-4">
          <p
            className="font-display-en text-lg font-bold italic"
            style={{ color: burgundy }}
          >
            {locale === 'bn' ? 'শুভ বিবাহের দাওয়াতনামা' : 'Wedding Invitation'}
          </p>
          <span className="rounded-full border border-[#C97A84]/40 bg-[#F6F1EA]/90 px-4 py-1 text-[9.5px] font-bold tracking-[0.22em] text-[#7A585D] uppercase shadow-xs">
            TAP THE SEAL TO OPEN
          </span>
        </div>
      </button>
    );
  }

  return (
    <div className="bg-[#F6F1EA] pb-16" style={{ color: ink }}>
      {/* ================================================================= */}
      {/* STAGE 1: ARCHED HERO (Clouds, Rose-Pearl Arch & Blush Elephants)  */}
      {/* ================================================================= */}
      <section
        className="relative flex min-h-[620px] flex-col items-center justify-center bg-cover bg-center px-10 pt-20 pb-20 text-center"
        style={{ backgroundImage: "url('/themes/pearl-arch/hero-arch.jpg')" }}
      >
        {event.religiousHeader?.trim() ? (
          <p className="reveal-seq-1 text-lg font-bold" style={{ color: '#5A4A4C' }}>
            {event.religiousHeader}
          </p>
        ) : null}
        <p className="reveal-seq-1 mt-2 text-[9px] font-bold tracking-[0.24em] uppercase text-[#7A6668]">
          {locale === 'bn' ? 'আমাদের শুভ বিবাহ' : "WE'RE GETTING MARRIED"}
        </p>

        <h1
          className="reveal-seq-2 font-display-en mt-4 text-4xl font-bold italic"
          style={{ color: burgundy }}
        >
          {event.groomName}
        </h1>
        {event.brideName ? (
          <>
            <span className="reveal-seq-3 my-1 text-base font-bold text-[#6E7F6B]">&amp;</span>
            <h1
              className="reveal-seq-4 font-display-en text-4xl font-bold italic"
              style={{ color: burgundy }}
            >
              {event.brideName}
            </h1>
          </>
        ) : null}

        <p className="reveal-seq-4 mt-4 text-[11px] font-semibold italic text-[#7A6668]">
          {locale === 'bn' ? 'দুটি হৃদয়, এক পথচলা' : 'Two hearts, one forever'}
        </p>
      </section>

      {/* ================================================================= */}
      {/* STAGE 2–5: CONTINUOUS FLORAL LINEN GARLANDS (Side Borders)        */}
      {/* ================================================================= */}
      <div
        className="bg-repeat-y bg-top px-9 py-6"
        style={{
          backgroundImage: "url('/themes/pearl-arch/floral-linen.jpg')",
          backgroundSize: '100% auto',
        }}
      >
        {/* Save the Date + Floral Numeral + Countdown */}
        <section className="py-5 text-center">
          <p className="text-[9.5px] font-bold tracking-[0.24em] uppercase text-[#6E7F6B]">
            {locale === 'bn' ? 'তারিখ মনে রাখুন' : 'SAVE THE DATE'}
          </p>
          <p
            className="font-display-en mt-1 text-6xl font-bold italic"
            style={{ color: burgundy }}
          >
            {dayNum}
          </p>
          <p className="mt-1 text-xs font-bold">{event.dateDisplay}</p>

          <button
            type="button"
            onClick={handleDownloadIcs}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-[10.5px] font-bold"
            style={{ borderColor: dustyRose, color: burgundy }}
          >
            <Calendar className="h-3.5 w-3.5" />
            {locale === 'bn' ? 'ক্যালেন্ডারে সেভ করুন' : 'Keep the date'}
          </button>

          <CountdownTimer targetIso={event.dateIso} locale={locale} primaryColor={burgundy} />
        </section>

        {/* Scalloped Lace "With love" Card */}
        <section className="my-5 rounded-2xl border-2 border-dashed border-[#DFC9CC] bg-[#FAF6F0]/90 p-5 text-center shadow-xs">
          <h3
            className="font-display-en text-2xl font-bold italic"
            style={{ color: burgundy }}
          >
            {locale === 'bn' ? 'ভালোবাসা ও দোয়া' : 'With love'}
          </h3>
          <p className="mt-2 font-serif text-[11.5px] leading-relaxed italic opacity-85">
            {locale === 'bn'
              ? 'একই সুতোয় বাঁধা দুটি জীবনের মতো আমাদের পথচলা শুরু হচ্ছে। আমাদের এই আনন্দঘন দিনে আপনার উপস্থিতি ও দোয়া একান্ত কাম্য।'
              : 'Like two threads that find each other in one cloth, our lives have come together. With grateful hearts we invite you to share the day we begin our forever.'}
          </p>
        </section>

        {/* Bride & Groom Emblems + Family Blessings */}
        <section className="py-5 text-center">
          <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#6E7F6B]">
            {locale === 'bn' ? 'দুই পরিবারের আশীর্বাদে' : 'WITH THE BLESSINGS OF THEIR FAMILIES'}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="py-2 text-center">
              <span className="text-2xl">💐</span>
              <p className="mt-1 text-[9px] font-bold tracking-widest uppercase text-[#6E7F6B]">
                {locale === 'bn' ? 'পাত্র' : 'THE GROOM'}
              </p>
              <p className="font-display-en mt-0.5 text-lg font-bold italic" style={{ color: burgundy }}>
                {event.groomName}
              </p>
            </div>
            <div className="py-2 text-center">
              <span className="text-2xl">👑</span>
              <p className="mt-1 text-[9px] font-bold tracking-widest uppercase text-[#6E7F6B]">
                {locale === 'bn' ? 'পাত্রী' : 'THE BRIDE'}
              </p>
              <p className="font-display-en mt-0.5 text-lg font-bold italic" style={{ color: burgundy }}>
                {event.brideName || 'Bride'}
              </p>
            </div>
          </div>
        </section>

        {/* Celebrations (Gaye Holud & Wedding Reception) */}
        <section className="py-5 text-center">
          <h3
            className="font-display-en text-2xl font-bold italic"
            style={{ color: burgundy }}
          >
            {locale === 'bn' ? 'অনুষ্ঠানসূচি' : 'Celebrations'}
          </h3>
          <div className="mt-4 space-y-3 text-left">
            {event.timeline.map((item) => (
              <div
                key={`${item.time}-${item.title}`}
                className="rounded-2xl border border-[#DFC9CC] bg-[#FAF6F0]/85 p-3.5"
              >
                <span className="text-[10px] font-bold tracking-wider uppercase text-[#6E7F6B]">
                  {item.time}
                </span>
                <p className="font-display-en text-lg font-bold italic" style={{ color: burgundy }}>
                  {locale === 'bn' ? item.titleBn : item.title}
                </p>
                <p className="text-[11px] opacity-80">{item.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-center gap-2">
            <a
              href={mapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-[10.5px] font-bold text-white"
              style={{ backgroundColor: burgundy }}
            >
              <MapPin className="h-3.5 w-3.5" />
              Google Maps
            </a>
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex items-center gap-1 rounded-full border px-4 py-2 text-[10.5px] font-bold"
              style={{ borderColor: burgundy, color: burgundy }}
            >
              <Calendar className="h-3.5 w-3.5" />
              Calendar
            </button>
          </div>
        </section>

        {/* Dress Code Swatches & Ribbon Bow Gift Note (matching p_5.png) */}
        <section className="my-4 rounded-2xl border border-[#DFC9CC] bg-[#FAF6F0]/90 p-5 text-center">
          <p className="text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#6E7F6B]">
            {locale === 'bn' ? 'ড্রেস কোড' : 'DRESS CODE'}
          </p>
          <p className="mt-1.5 font-serif text-xs italic opacity-85">
            {locale === 'bn'
              ? 'সফট প্যাস্টেল: ব্লাশ, সেজ, আইভরি ও মুক্তার ছোঁয়া (লেহেঙ্গা / শেরওয়ানি / জামদানি)।'
              : 'Soft pastels: blush, sage and ivory, with a touch of pearl.'}
          </p>
          <div className="mt-3.5 flex items-center justify-center gap-3">
            {DRESS_SWATCHES.map((sw) => (
              <div key={sw.label} className="flex flex-col items-center gap-1">
                <span
                  className="h-8 w-8 rounded-full border-2 border-white shadow-sm ring-1 ring-[#DFC9CC]"
                  style={{ backgroundColor: sw.color }}
                />
                <span className="text-[9px] font-semibold opacity-70">{sw.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="py-5 text-center">
          <span className="text-3xl">🎀</span>
          <p className="mt-2 text-[9px] font-bold tracking-[0.22em] uppercase text-[#6E7F6B]">
            {locale === 'bn' ? 'উপহার প্রসঙ্গে' : 'A GIFT, IF YOU WISH'}
          </p>
          <p className="mt-1.5 font-serif text-[11.5px] leading-relaxed italic opacity-85">
            {locale === 'bn'
              ? 'আপনার উপস্থিতিই আমাদের সবচেয়ে বড় উপহার। আমাদের জন্য আপনার আন্তরিক দোয়াই যথেষ্ট।'
              : 'Your presence is the greatest gift of all. Your prayers and good wishes are more than enough.'}
          </p>
        </section>

        {/* Interactive RSVP Flow (Side, Functions, Guests, Wish) */}
        <section className="my-4 rounded-2xl border border-[#DFC9CC] bg-[#FAF6F0]/92 p-5">
          <h3
            className="font-display-en text-center text-2xl font-bold italic"
            style={{ color: burgundy }}
          >
            {locale === 'bn' ? 'উপস্থিতি নিশ্চিত করুন (RSVP)' : 'Confirm Your Presence'}
          </h3>

          {rsvpSent ? (
            <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-center text-emerald-900">
              <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white">
                <Check className="h-4 w-4" />
              </div>
              <p className="text-xs font-bold">Thank you, {rsvpName || 'Guest'}!</p>
              <p className="mt-1 text-[11px]">
                {rsvpChoice === 'accept'
                  ? `Confirmed for ${rsvpFunctions.join(' & ')} (${rsvpGuests} guests)`
                  : 'We will miss you — thank you for your wishes!'}
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setRsvpSent(true);
              }}
              className="mt-4 space-y-3.5 text-left text-xs"
            >
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRsvpChoice('accept')}
                  className={`rounded-full border py-1.5 text-[11px] font-bold ${
                    rsvpChoice === 'accept' ? 'text-white' : 'bg-white'
                  }`}
                  style={
                    rsvpChoice === 'accept'
                      ? { backgroundColor: burgundy, borderColor: burgundy }
                      : { borderColor: dustyRose, color: burgundy }
                  }
                >
                  Joyfully Accept
                </button>
                <button
                  type="button"
                  onClick={() => setRsvpChoice('decline')}
                  className={`rounded-full border py-1.5 text-[11px] font-bold ${
                    rsvpChoice === 'decline' ? 'text-white' : 'bg-white'
                  }`}
                  style={
                    rsvpChoice === 'decline'
                      ? { backgroundColor: burgundy, borderColor: burgundy }
                      : { borderColor: dustyRose, color: burgundy }
                  }
                >
                  Decline
                </button>
              </div>

              <div className="flex gap-2">
                {(['bride', 'groom'] as const).map((side) => (
                  <button
                    key={side}
                    type="button"
                    onClick={() => setRsvpSide(side)}
                    className={`flex-1 rounded-xl border py-1.5 text-[10.5px] font-bold ${
                      rsvpSide === side ? 'border-[#6E7F6B] bg-[#E8EFE6] text-[#3A4D37]' : 'border-[#DFC9CC] bg-white'
                    }`}
                  >
                    {side === 'bride' ? "Bride's Side" : "Groom's Side"}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                {['Gaye Holud', 'Wedding'].map((fn) => {
                  const active = rsvpFunctions.includes(fn);
                  return (
                    <button
                      key={fn}
                      type="button"
                      onClick={() => toggleFunc(fn)}
                      className={`flex-1 rounded-xl border py-1.5 text-[10.5px] font-bold ${
                        active ? 'border-[#9E3B47] bg-[#F8E6E8] text-[#9E3B47]' : 'border-[#DFC9CC] bg-white'
                      }`}
                    >
                      {active ? '✓ ' : ''}
                      {fn}
                    </button>
                  );
                })}
              </div>

              <input
                type="text"
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full border-b border-[#C97A84]/50 bg-transparent py-1.5 text-xs outline-none"
              />
              <input
                type="number"
                min={1}
                max={12}
                value={rsvpGuests}
                onChange={(e) => setRsvpGuests(e.target.value)}
                placeholder="Number of Guests"
                className="w-full border-b border-[#C97A84]/50 bg-transparent py-1.5 text-xs outline-none"
              />
              <input
                type="text"
                value={rsvpWish}
                onChange={(e) => setRsvpWish(e.target.value)}
                placeholder="Wishes for the couple..."
                className="w-full border-b border-[#C97A84]/50 bg-transparent py-1.5 text-xs outline-none"
              />

              <button
                type="submit"
                className="w-full rounded-full py-2.5 text-[11px] font-bold tracking-widest text-white uppercase shadow-sm"
                style={{ backgroundColor: burgundy }}
              >
                SEND RSVP
              </button>
            </form>
          )}
        </section>

        <div className="pt-2 text-center">
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC9CC] bg-white/80 px-4 py-1.5 text-[10.5px] font-bold"
            style={{ color: burgundy }}
          >
            <RotateCcw className="h-3 w-3" />
            Return to Envelope
          </button>
        </div>
      </div>
    </div>
  );
}
