'use client';

import React, { useEffect, useState } from 'react';
import { MapPin, RotateCcw } from 'lucide-react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

const FALLING_ITEMS = [
  { id: 1, left: '10%', delay: '0s', dur: '8.5s', type: 'petal', size: 11 },
  { id: 2, left: '26%', delay: '1.4s', dur: '9.5s', type: 'leaf', size: 10 },
  { id: 3, left: '44%', delay: '0.7s', dur: '7.8s', type: 'petal', size: 12 },
  { id: 4, left: '62%', delay: '2.3s', dur: '10.2s', type: 'leaf', size: 9 },
  { id: 5, left: '76%', delay: '1.1s', dur: '8.8s', type: 'petal', size: 11 },
  { id: 6, left: '88%', delay: '3.1s', dur: '9.2s', type: 'leaf', size: 10 },
  { id: 7, left: '34%', delay: '4.2s', dur: '8.4s', type: 'petal', size: 9 },
  { id: 8, left: '56%', delay: '4.9s', dur: '9.8s', type: 'petal', size: 11 },
];

function FallingPetalsLayer() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {FALLING_ITEMS.map((item) => (
        <span
          key={item.id}
          className="petal-particle"
          style={{
            position: 'absolute',
            left: item.left,
            animationDuration: item.dur,
            animationDelay: item.delay,
            width: `${item.size}px`,
            height: `${Math.round(item.size * (item.type === 'petal' ? 1.35 : 1.5))}px`,
            borderRadius: item.type === 'petal' ? '65% 35% 65% 35%' : '80% 10% 80% 10%',
            backgroundColor: item.type === 'petal' ? '#E9A7B8' : '#8FA07A',
            boxShadow: '0 2px 6px rgba(139, 58, 58, 0.14)',
          }}
        />
      ))}
    </div>
  );
}

export function RoyalLotusExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [scene, setScene] = useState<1 | 2 | 3 | 4>(1);
  const [openingGate, setOpeningGate] = useState(false);
  const [scene2Part, setScene2Part] = useState<'bismillah' | 'chapter'>('bismillah');

  useEffect(() => {
    setScene(1);
    setOpeningGate(false);
    setScene2Part('bismillah');
    onOpenedChange?.(false);
  }, [resetTrigger, event.id]);

  // Smooth auto-sequencing: Scene 2 (Bismillah -> Chapter -> Scene 3) & Scene 3 -> Scene 4
  useEffect(() => {
    if (scene === 2) {
      setScene2Part('bismillah');
      const t1 = setTimeout(() => setScene2Part('chapter'), 2800);
      const t2 = setTimeout(() => setScene(3), 6200);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
    if (scene === 3) {
      const t = setTimeout(() => setScene(4), 4400);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [scene]);

  function handleOpenGate() {
    if (openingGate) return;
    setOpeningGate(true);
    onOpenedChange?.(true);
    setTimeout(() => {
      setScene(2);
    }, 1100);
  }

  function handleReplay() {
    setScene(1);
    setOpeningGate(false);
    setScene2Part('bismillah');
    onOpenedChange?.(false);
  }

  const primary = event.primaryColor || '#8B3A3A';
  const gold = event.accentColor || '#B8925A';
  const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(
    event.mapsQuery || `${event.venueName} ${event.venueAddress}`
  )}`;

  const familyText =
    event.hostFamilyLine ||
    `MR. & MRS. FAMILY INVITE YOU TO JOIN US FOR THE ${event.eventTitle.toUpperCase()} OF OUR BELOVED CHILDREN.`;

  return (
    <div className="relative h-[660px] w-full overflow-hidden bg-[#F5F1EB] text-[#8B3A3A]">
      {/* Subtle Handmade Cotton Paper Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-20 mix-blend-multiply"
        style={{
          backgroundImage:
            'radial-gradient(rgba(139,58,58,0.22) 0.7px, transparent 0), radial-gradient(rgba(184,146,90,0.2) 0.6px, transparent 0)',
          backgroundSize: '16px 16px',
          backgroundPosition: '0 0, 8px 8px',
        }}
      />

      {/* ================================================================= */}
      {/* SCENE 2: BISMILLAH & OPENING MESSAGE (Revealed beneath Gate)      */}
      {/* ================================================================= */}
      {(scene === 2 || (scene === 1 && openingGate)) && (
        <div
          onClick={() => setScene(3)}
          className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-cover bg-center px-7 text-center transition-opacity duration-700"
          style={{ backgroundImage: "url('/themes/royal-lotus/scene2-bismillah.jpg')" }}
        >
          {/* Twinkling Gold Stars around Top Lotus */}
          {[
            { top: '14%', left: '28%', delay: '0s' },
            { top: '11%', left: '50%', delay: '0.6s' },
            { top: '15%', left: '72%', delay: '1.2s' },
          ].map((st, idx) => (
            <span
              key={idx}
              className="animate-sparkle pointer-events-none absolute text-xs"
              style={{ top: st.top, left: st.left, color: gold, animationDelay: st.delay }}
            >
              ✦
            </span>
          ))}

          <div className="mt-14 flex min-h-[150px] items-center justify-center">
            {scene2Part === 'bismillah' ? (
              <div key="bismillah-text" className="reveal-seq-1 space-y-2.5">
                {event.religiousHeader?.trim() ? (
                  <p className="text-2xl font-bold tracking-wide" style={{ color: primary }}>
                    {event.religiousHeader}
                  </p>
                ) : null}
                <p
                  className="text-[10.5px] font-semibold tracking-[0.2em] uppercase"
                  style={{ color: primary }}
                >
                  {locale === 'bn'
                    ? 'শুভ সূচনার আন্তরিক আমন্ত্রণ'
                    : 'WITH GRATITUDE & WARMTH'}
                </p>
              </div>
            ) : (
              <p
                key="chapter-text"
                className="reveal-seq-1 max-w-[270px] font-serif text-[13px] leading-relaxed font-semibold tracking-[0.12em] uppercase"
                style={{ color: primary }}
              >
                {locale === 'bn'
                  ? 'আমাদের জীবনের এক সুন্দর অধ্যায়ের সূচনা হতে যাচ্ছে, আর এই আনন্দঘন মুহূর্তে আপনাকে পাশে পেলে আমরা ধন্য হব।'
                  : 'A BEAUTIFUL CHAPTER OF OUR LIVES IS ABOUT TO BEGIN, AND WE WOULD BE HONORED TO HAVE YOU WITH US.'}
              </p>
            )}
          </div>

          <p
            className="absolute bottom-7 text-[9px] font-bold tracking-[0.28em] uppercase opacity-70"
            style={{ color: gold }}
          >
            DAWATLINK ROYAL INVITES
          </p>
        </div>
      )}

      {/* ================================================================= */}
      {/* SCENE 3: HOST INVITATION + FALLING PINK PETALS & OLIVE LEAVES     */}
      {/* ================================================================= */}
      {scene === 3 && (
        <div
          onClick={() => setScene(4)}
          className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-cover bg-center px-8 text-center"
          style={{ backgroundImage: "url('/themes/royal-lotus/scene3-floral.jpg')" }}
        >
          <FallingPetalsLayer />

          <div className="reveal-seq-1 relative z-10 max-w-[260px]">
            <p
              className="font-serif text-[13.5px] leading-7 font-semibold tracking-[0.1em] uppercase"
              style={{ color: primary }}
            >
              {familyText}
            </p>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SCENE 4: EVENT DETAILS — STAGGERED TOP-TO-BOTTOM REVEAL           */}
      {/* ================================================================= */}
      {scene === 4 && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-start bg-cover bg-center px-6 pt-20 text-center"
          style={{ backgroundImage: "url('/themes/royal-lotus/scene4-details.jpg')" }}
        >
          <FallingPetalsLayer />

          <div className="relative z-10 flex w-full flex-col items-center">
            {/* 1. Couple Names in Flowing Burgundy Calligraphy */}
            <h1
              className="reveal-seq-1 font-display-en text-[28px] leading-tight font-bold italic"
              style={{ color: primary }}
            >
              {event.groomName} &amp; {event.brideName}
            </h1>

            {/* 2. Date Line */}
            <p
              className="reveal-seq-2 mt-3 font-serif text-sm font-semibold tracking-wide"
              style={{ color: primary }}
            >
              {event.dateDisplay}
            </p>

            {/* 3. Time Block */}
            <div className="reveal-seq-3 mt-3">
              <p className="text-[11px] font-bold tracking-widest uppercase opacity-75">
                {locale === 'bn' ? 'সময়' : 'Time:'}
              </p>
              <p className="font-serif text-base font-bold" style={{ color: primary }}>
                {event.timeDisplay || '06:00 PM'}
              </p>
            </div>

            {/* 4. Venue Block */}
            <div className="reveal-seq-4 mt-3 max-w-[260px]">
              <p className="text-[11px] font-bold tracking-widest uppercase opacity-75">
                {locale === 'bn' ? 'ভেন্যু' : 'Venue:'}
              </p>
              <p className="font-serif text-sm font-bold" style={{ color: primary }}>
                {event.venueName}
              </p>
              <p className="text-[11px] opacity-80">{event.venueAddress}</p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[10px] font-bold"
                style={{
                  borderColor: gold,
                  color: primary,
                  backgroundColor: 'rgba(255,253,247,0.85)',
                }}
              >
                <MapPin className="h-3 w-3" />
                Google Maps
              </a>
            </div>

            {/* 5. Closing Script Line */}
            <p
              className="reveal-seq-4 font-display-en mt-4 text-lg font-semibold italic"
              style={{ color: primary }}
            >
              {locale === 'bn' ? 'আপনার উপস্থিতির অপেক্ষায় রইলাম!' : 'Looking forward to see you!'}
            </p>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SCENE 1: SCALLOPED GATE COVER (Left & Right Sliding Flaps + Seal) */}
      {/* ================================================================= */}
      {scene === 1 && (
        <div className="absolute inset-0 z-20 overflow-hidden">
          {/* Left Scalloped Flap */}
          <div
            className="absolute top-0 bottom-0 left-0 w-1/2 overflow-hidden shadow-[4px_0_18px_rgba(80,50,30,0.2)] transition-transform duration-[1050ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: openingGate ? 'translateX(-102%)' : 'translateX(0%)',
              transitionDelay: openingGate ? '220ms' : '0ms',
            }}
          >
            <div
              className="h-full w-[200%] bg-cover bg-left"
              style={{ backgroundImage: "url('/themes/royal-lotus/gate-cover.jpg')" }}
            />
          </div>

          {/* Right Scalloped Flap */}
          <div
            className="absolute top-0 right-0 bottom-0 w-1/2 overflow-hidden shadow-[-4px_0_18px_rgba(80,50,30,0.2)] transition-transform duration-[1050ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: openingGate ? 'translateX(102%)' : 'translateX(0%)',
              transitionDelay: openingGate ? '220ms' : '0ms',
            }}
          >
            <div
              className="h-full w-[200%] -translate-x-1/2 bg-cover bg-right"
              style={{ backgroundImage: "url('/themes/royal-lotus/gate-cover.jpg')" }}
            />
          </div>

          {/* Center Wax Seal & Ribbon Tap Target */}
          <button
            type="button"
            onClick={handleOpenGate}
            aria-label="Tap gold lotus wax seal to open scalloped gate"
            className="absolute inset-0 z-30 flex flex-col items-center justify-center transition-all duration-300 focus:outline-none"
            style={{
              opacity: openingGate ? 0 : 1,
              transform: openingGate ? 'scale(1.2)' : 'scale(1)',
            }}
          >
            <span className="mt-40 rounded-full border border-[#B8925A]/60 bg-[#F5F1EB]/92 px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-[#8B3A3A] uppercase shadow-sm backdrop-blur-xs">
              Tap Lotus Seal to Open ✦
            </span>
          </button>
        </div>
      )}

      {/* Scene Stepper Dots & Replay Pill (Scenes 2–4) */}
      {scene > 1 && (
        <div className="absolute right-0 bottom-3 left-0 z-30 flex items-center justify-center gap-2">
          {([2, 3, 4] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScene(s)}
              className={`h-2 rounded-full transition-all ${
                scene === s ? 'w-6' : 'w-2 opacity-45'
              }`}
              style={{ backgroundColor: primary }}
              aria-label={`Scene ${s}`}
            />
          ))}
          <button
            type="button"
            onClick={handleReplay}
            title="Replay Gate Animation"
            className="ml-2 flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-0.5 text-[9.5px] font-bold shadow-xs"
            style={{ color: primary }}
          >
            <RotateCcw className="h-2.5 w-2.5" />
            Replay
          </button>
        </div>
      )}
    </div>
  );
}
