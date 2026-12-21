'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Check, MapPin, RotateCcw } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';
import { FormalInviteCardBlock } from './FormalInviteCardBlock';
import type { StudioEventRecord } from '../lib/studioStore';

/**
 * Smooth scroll-triggered reveal wrapper (Framer-style cubic-bezier entrance on scroll).
 */
function ScrollReveal({
  children,
  delayMs = 0,
  className = '',
}: {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px) scale(1)' : 'translateY(26px) scale(0.97)',
        transition: `opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

function HeartbeatThreadDivider() {
  return (
    <svg
      viewBox="0 0 320 40"
      className="mx-auto my-5 h-9 w-full max-w-[300px]"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 22 H102 L112 14 L120 22 H130 L139 4 L149 36 L159 10 L168 22 H178 L186 15 L194 22 H316"
        stroke="#8B2230"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
      />
    </svg>
  );
}

const BANGLA_CEREMONIES = [
  {
    id: 'holud',
    img: '/themes/bangla-illustrated/scene-5-holud.png',
    titleBn: 'গায়ে হলুদ',
    titleEn: 'Gaye Holud',
    quipBn: 'সাদা পাঞ্জাবি পরে আসার সাহস থাকলে আসবেন',
    quipEn: 'Come if you dare to wear white Panjabi!',
    timeBn: 'বিকেল ৪টা',
    timeEn: '4:00 PM',
    cardClass: 'from-[#FFFDF4] to-[#FEF2CC] border-[#E5B95C]',
    badgeBg: '#FDE8B0',
    badgeInk: '#8C5A00',
  },
  {
    id: 'mehendi',
    img: '/themes/bangla-illustrated/scene-6-mehendi.png',
    titleBn: 'মেহেদি',
    titleEn: 'Mehendi Night',
    quipBn: 'ওর দুই হাত আজ ব্যস্ত, তাই খাওয়ানোর দায়িত্ব আমার',
    quipEn: 'Her hands are full of henna, so dinner is on us!',
    timeBn: 'সন্ধ্যা ৬টা',
    timeEn: '6:00 PM',
    cardClass: 'from-[#FAFDF5] to-[#EBF3DC] border-[#A7B97E]',
    badgeBg: '#DFECC7',
    badgeInk: '#3D521D',
  },
  {
    id: 'wedding',
    img: '/themes/bangla-illustrated/scene-7-akd.png',
    titleBn: 'শুভ বিবাহ',
    titleEn: 'Wedding Ceremony',
    quipBn: 'একটি নতুন জীবনের অঙ্গীকার আর আপনাদের আশীর্বাদ ও ভালোবাসা',
    quipEn: 'A lifetime promise, blessed by your love and wishes',
    timeBn: 'সন্ধ্যা ৭টা',
    timeEn: '7:00 PM',
    cardClass: 'from-[#FFF8F7] to-[#FCE6E8] border-[#DFA2AB]',
    badgeBg: '#F9D6DC',
    badgeInk: '#7A1F2B',
  },
  {
    id: 'reception',
    img: '/themes/bangla-illustrated/scene-8-reception.png',
    titleBn: 'রিসেপশন',
    titleEn: 'Wedding Reception',
    quipBn: 'আপনি শুধু চলে আসুন, বাকিটুকু সামলানোর লোক আছে',
    quipEn: 'Just bring your smile — we handle the rest!',
    timeBn: 'সন্ধ্যা ৭:৩০টা',
    timeEn: '7:30 PM',
    cardClass: 'from-[#FFF9F5] to-[#F9E6DA] border-[#DDB096]',
    badgeBg: '#F4D8C6',
    badgeInk: '#7A2E1D',
  },
  {
    id: 'boubhat',
    img: '/themes/bangla-illustrated/scene-9-boubhat.png',
    titleBn: 'বউভাত / প্রীতিভোজ',
    titleEn: 'Boubhat / Grand Feast',
    quipBn: 'পেট খালি রেখে আসবেন, না বললেও প্লেট ভরবে',
    quipEn: 'Come hungry — your plate will stay full even if you say no!',
    timeBn: 'দুপুর ১টা',
    timeEn: '1:00 PM',
    cardClass: 'from-[#FFF9F2] to-[#FCE9D4] border-[#E0B382]',
    badgeBg: '#F7D8B5',
    badgeInk: '#8A3E14',
  },
];

export function BanglaIllustratedExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [opened, setOpened] = useState(false);
  const [unsealing, setUnsealing] = useState(false);

  // RSVP State
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpGuests, setRsvpGuests] = useState('2');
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
    }, 680);
  }

  function handleReplay() {
    setOpened(false);
    setUnsealing(false);
    onOpenedChange?.(false);
  }

  function handleDownloadIcs(ceremonyLabel?: string) {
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
      `SUMMARY:${event.groomName}${event.brideName ? ` & ${event.brideName}` : ''} - ${ceremonyLabel || event.eventTitle}`,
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

  const maroon = '#7A1B2A';
  const gold = '#B68A3E';
  const mapsDirectUrl = `https://maps.google.com/?q=${encodeURIComponent(
    event.mapsQuery || `${event.venueName} ${event.venueAddress}`
  )}`;

  // =========================================================================
  // SCENE 1: BANGLA ILLUSTRATED ENVELOPE & LOVE-BURST UNSEAL
  // =========================================================================
  if (!opened) {
    return (
      <button
        type="button"
        onClick={handleOpenEnvelope}
        aria-label="সিলটা ছুঁয়ে খুলুন"
        className="relative flex h-[660px] w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#FFF3EC] via-[#FDEBE2] to-[#F7DFD3] px-5 pt-14 pb-8 text-center transition-all duration-700 focus:outline-none"
        style={{
          opacity: unsealing ? 0 : 1,
          transform: unsealing ? 'scale(1.06)' : 'scale(1)',
        }}
      >
        {/* Floating Love / Heart Burst when unsealing */}
        {unsealing && (
          <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
            <span className="animate-ping text-6xl text-[#B91C1C]">❤️</span>
          </div>
        )}

        <div className="w-full">
          <p className="font-bangla text-lg font-extrabold tracking-wide" style={{ color: maroon }}>
            {locale === 'bn' ? 'একটা দাওয়াত আছে' : 'You Have an Invitation'}
          </p>
          {/* HD Transparent Peeking Bengali Bride & Groom */}
          <div className="relative z-10 mt-2 -mb-2 flex justify-center">
            <img
              src="/themes/bangla-illustrated/scene-1-peeking.png"
              alt="Bengali Bride and Groom peeking over wedding envelope"
              className="h-32 w-auto object-contain drop-shadow-sm"
            />
          </div>
        </div>

        {/* Stitched-Border Luxury Champagne-Blush Envelope with Crimson Twine & Wax Seal */}
        <div className="relative flex w-full flex-1 flex-col items-center justify-between overflow-hidden rounded-3xl border-2 border-dashed border-[#C79B63] bg-gradient-to-b from-[#FFFBF5] to-[#F8EBDD] px-5 py-7 shadow-lg">
          {/* Top V-Flap Outline */}
          <div
            className="pointer-events-none absolute top-0 right-0 left-0 h-36 border-b border-dashed border-[#C79B63] bg-[#FFFDF9]"
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          />

          <div className="relative z-10 mt-3">
            <h2 className="font-bangla text-2xl font-extrabold" style={{ color: maroon }}>
              {event.groomName}
              {event.brideName
                ? locale === 'bn'
                  ? ` ও ${event.brideName}`
                  : ` & ${event.brideName}`
                : ''}
            </h2>
          </div>

          {/* Crimson Twine & Wax Seal */}
          <div className="relative z-10 flex w-full items-center justify-center py-4">
            <div className="absolute right-0 left-0 h-1 -rotate-2 bg-[#8B1E28]/85" />
            <div className="absolute right-0 left-0 h-0.5 rotate-2 bg-[#8B1E28]/65" />
            <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#69121A] bg-gradient-to-br from-[#B82836] to-[#72141E] shadow-xl transition-transform duration-300 hover:scale-105">
              <span className="text-2xl text-[#F3D19C]">✿</span>
            </div>
          </div>

          <p className="font-bangla relative z-10 text-sm font-bold" style={{ color: maroon }}>
            {locale === 'bn' ? 'সিলটা ছুঁয়ে খুলুন' : 'Tap the seal to open'}
          </p>
        </div>
      </button>
    );
  }

  // =========================================================================
  // OPENED 9-SCENE BANGLA ILLUSTRATED WEDDING INVITATION (RICH BLUSH-GOLD)
  // =========================================================================
  return (
    <div className="bg-gradient-to-b from-[#FFF4EE] via-[#FDEEE5] to-[#F8E2D6] px-4 pt-14 pb-16 text-center text-[#3D2227]">
      {/* SCENE 2: HERO — "আমরা বিয়ে করছি!" (Calm, still, crisp illustration) */}
      <ScrollReveal>
        <section className="flex flex-col items-center pt-4 pb-8">
          <img
            src="/themes/bangla-illustrated/scene-2-hero.png"
            alt="Bride playfully pulling groom by his red shawl"
            className="h-44 w-auto object-contain drop-shadow-sm"
          />
          <h1 className="font-bangla mt-4 text-3xl font-extrabold" style={{ color: maroon }}>
            {locale === 'bn' ? 'আমরা বিয়ে করছি!' : 'We Are Getting Married!'}
          </h1>
          <p className="font-bangla mt-1.5 text-lg font-bold" style={{ color: maroon }}>
            {event.groomName}
            {event.brideName
              ? locale === 'bn'
                ? ` ও ${event.brideName}`
                : ` & ${event.brideName}`
              : ''}
          </p>
          <p className="mt-1.5 inline-block rounded-full bg-white/75 px-4 py-1 text-xs font-semibold text-[#6C2E36] shadow-2xs">
            {event.dateDisplay} · {event.venueName}
          </p>
        </section>
      </ScrollReveal>

      {/* SCENE 3: STITCHED FAMILY BLESSINGS CARD */}
      <ScrollReveal delayMs={60}>
        <section className="relative pt-24">
          <div className="pointer-events-none absolute top-0 right-0 left-0 z-10 flex justify-center">
            <img
              src="/themes/bangla-illustrated/scene-3-sitting.png"
              alt="Bride and Groom sitting together on top of invitation card"
              className="h-48 w-auto object-contain drop-shadow-sm"
            />
          </div>
        <div className="rounded-3xl border-2 border-dashed border-[#C79B63] bg-gradient-to-b from-[#FFFDF9] to-[#FDF2E6] px-4 pt-24 pb-7 shadow-md">
          <p className="mb-3 font-bangla text-sm font-extrabold tracking-wide" style={{ color: maroon }}>
            {locale === 'bn' ? 'দুই পরিবারের পক্ষ থেকে' : 'From Both Families'}
          </p>

          <FormalInviteCardBlock
            event={event}
            locale={locale}
            accentColor={maroon}
            inkColor="#3D2227"
            surfaceClassName="bg-[#FFFDF9]/90"
            borderColor="#C79B63"
          />
        </div>
        </section>
      </ScrollReveal>

      {/* SCENE 4: ECG HEARTBEAT + COUNTDOWN ("আর মাত্র") — Seamless on the single page */}
      <ScrollReveal delayMs={60}>
        <section className="py-4">
          <HeartbeatThreadDivider />
          <div className="flex justify-center">
            <img
              src="/themes/bangla-illustrated/scene-4-countdown.png"
              alt="Groom checking watch impatiently while bride smiles"
              className="h-52 w-auto object-contain drop-shadow-sm"
            />
          </div>
          <h3 className="font-bangla mt-3 text-2xl font-extrabold" style={{ color: maroon }}>
            {locale === 'bn' ? 'আর মাত্র' : 'ONLY'}
          </h3>
          <CountdownTimer targetIso={event.dateIso} locale={locale} primaryColor={maroon} />
          <p className="font-bangla mt-2 text-xs italic text-[#6E3D44]">
            {locale === 'bn' ? 'এর আর তর সইছে না' : 'He can hardly wait!'}
          </p>
        </section>
      </ScrollReveal>

      <HeartbeatThreadDivider />

      {/* SCENES 5–9: "কবে, কোথায়" — ALL 5 CEREMONIES FLOWING SEAMLESSLY ON ONE PAGE (NO SEPARATE BOXES) */}
      <section className="space-y-12 py-3">
        <div>
          <h3 className="font-bangla text-2xl font-extrabold" style={{ color: maroon }}>
            {locale === 'bn' ? 'কবে, কোথায়' : 'When & Where'}
          </h3>
          <p className="font-bangla mt-1 text-xs font-medium text-[#6C3A41]">
            {locale === 'bn'
              ? 'আপনি ৫টা আয়োজনে আমন্ত্রিত'
              : 'You are invited to 5 joyful celebrations'}
          </p>
        </div>

        {BANGLA_CEREMONIES.map((cer, idx) => (
          <ScrollReveal key={cer.id} delayMs={idx * 40}>
            <div className="px-2 py-2">
              <div className="mx-auto mb-3 flex justify-center">
                <img
                  src={cer.img}
                  alt={cer.titleEn}
                  className="h-52 w-auto object-contain drop-shadow-sm"
                />
              </div>
              <h4 className="font-bangla text-2xl font-extrabold" style={{ color: maroon }}>
                {locale === 'bn' ? cer.titleBn : cer.titleEn}
              </h4>
              <p className="font-bangla mt-1 text-xs italic text-[#5E3A40]">
                {locale === 'bn' ? cer.quipBn : cer.quipEn}
              </p>
              <p className="mt-3 text-xs font-bold" style={{ color: maroon }}>
                {event.dateDisplay} · {locale === 'bn' ? cer.timeBn : cer.timeEn}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#5A343A]">{event.venueName}</p>
            </div>
          </ScrollReveal>
        ))}

        {/* Single Clean Location (Map) & Calendar Action Bar */}
        <div className="mx-auto grid max-w-[270px] grid-cols-2 gap-2.5 pt-2">
          <a
            href={mapsDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#BA986C] bg-white/90 text-[11px] font-bold shadow-2xs transition hover:bg-white"
            style={{ color: maroon }}
          >
            <MapPin className="h-3.5 w-3.5" />
            {locale === 'bn' ? 'ম্যাপে দেখুন' : 'View on Map'}
          </a>
          <button
            type="button"
            onClick={() => handleDownloadIcs()}
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#BA986C] bg-white/90 text-[11px] font-bold shadow-2xs transition hover:bg-white"
            style={{ color: maroon }}
          >
            <Calendar className="h-3.5 w-3.5" />
            {locale === 'bn' ? 'ক্যালেন্ডারে রাখুন' : 'Add to Calendar'}
          </button>
        </div>
      </section>

      <HeartbeatThreadDivider />

      {/* RSVP Card */}
      <section className="rounded-3xl border-2 border-dashed border-[#C79B63] bg-gradient-to-b from-[#FFFDF9] to-[#FBECE0] p-5 text-left shadow-md">
        <h3 className="font-bangla text-center text-2xl font-extrabold" style={{ color: maroon }}>
          {locale === 'bn' ? 'আপনার উপস্থিতি জানান' : 'Confirm Your Presence'}
        </h3>

        {rsvpSent ? (
          <div className="mt-4 rounded-2xl bg-white/85 p-4 text-center">
            <Check className="mx-auto mb-1 h-6 w-6" style={{ color: maroon }} />
            <p className="font-bangla text-sm font-bold" style={{ color: maroon }}>
              {locale === 'bn'
                ? 'ধন্যবাদ! আপনার উপস্থিতি নিশ্চিত হয়েছে।'
                : 'Thank you! Your RSVP has been received.'}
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
              placeholder={locale === 'bn' ? 'আপনার নাম লিখুন' : 'Your full name'}
              className="w-full rounded-xl border border-[#D9B99B] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#7A1B2A]"
            />
            <input
              type="number"
              min={1}
              max={12}
              value={rsvpGuests}
              onChange={(e) => setRsvpGuests(e.target.value)}
              placeholder={locale === 'bn' ? 'কতজন আসবেন?' : 'Number of guests'}
              className="w-full rounded-xl border border-[#D9B99B] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#7A1B2A]"
            />
            <textarea
              rows={2}
              value={rsvpWish}
              onChange={(e) => setRsvpWish(e.target.value)}
              placeholder={locale === 'bn' ? 'বর-কনের জন্য শুভেচ্ছা...' : 'Write a wish for the couple...'}
              className="w-full rounded-xl border border-[#D9B99B] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#7A1B2A]"
            />
            <button
              type="submit"
              className="font-bangla min-h-[42px] w-full rounded-xl text-xs font-bold text-white shadow-md transition hover:opacity-95"
              style={{ backgroundColor: maroon }}
            >
              {locale === 'bn' ? 'নিশ্চিত করুন' : 'Send RSVP'}
            </button>
          </form>
        )}
      </section>

      {/* Replay Envelope */}
      <div className="mt-6">
        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#C79B63] bg-white/95 px-4 py-1.5 text-[11px] font-bold shadow-2xs"
          style={{ color: maroon }}
        >
          <RotateCcw className="h-3 w-3" />
          {locale === 'bn' ? 'আবার খাম খুলুন' : 'Return to Envelope'}
        </button>
      </div>
    </div>
  );
}
