'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

const TOTAL_MS = 28000;

function DovesSvg() {
  return (
    <svg className="mx-auto mb-3 h-16 w-40 text-[#5C3A28]" viewBox="0 0 180 76" fill="none" aria-hidden="true">
      {/* Left Dove */}
      <g style={{ animation: 'chDoveL 4.5s ease-in-out infinite' }}>
        <path
          d="M28 42 C36 26, 54 22, 68 30 C76 34, 80 39, 84 41 C72 44, 62 45, 52 51 C44 55, 34 52, 28 42 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="#FFF8EC"
          fillOpacity="0.65"
        />
        <path d="M48 31 C42 18, 52 10, 64 20 C60 24, 56 28, 52 31" stroke="currentColor" strokeWidth="1.3" fill="#FFF8EC" fillOpacity="0.55" />
        <circle cx="76" cy="36" r="1.2" fill="currentColor" />
      </g>
      {/* Right Dove */}
      <g style={{ animation: 'chDoveR 4.8s ease-in-out infinite' }}>
        <path
          d="M152 36 C144 20, 126 16, 112 24 C104 28, 100 33, 96 35 C108 38, 118 39, 128 45 C136 49, 146 46, 152 36 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="#FFF8EC"
          fillOpacity="0.65"
        />
        <path d="M132 25 C138 12, 128 4, 116 14 C120 18, 124 22, 128 25" stroke="currentColor" strokeWidth="1.3" fill="#FFF8EC" fillOpacity="0.55" />
        <circle cx="104" cy="30" r="1.2" fill="currentColor" />
      </g>
    </svg>
  );
}

function InterlockingRingsSvg() {
  return (
    <svg className="mx-auto mb-3 h-12 w-24 text-[#9C6E32]" viewBox="0 0 110 56" fill="none" aria-hidden="true">
      <circle cx="42" cy="30" r="16" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="42" cy="30" r="13" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
      <circle cx="68" cy="30" r="16" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="68" cy="30" r="13" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
      <path d="M42 10 L46 15 L42 18 L38 15 Z" fill="#D4AF37" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function CurzonHallVideoExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number>(0);

  const isBn = locale === 'bn';

  useEffect(() => {
    setPlaying(false);
    setElapsed(0);
    onOpenedChange?.(false);
  }, [resetTrigger, event.id]);

  useEffect(() => {
    if (!playing) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }
    lastTickRef.current = performance.now();
    const step = (now: number) => {
      const dt = now - lastTickRef.current;
      lastTickRef.current = now;
      setElapsed((prev) => {
        const next = prev + dt;
        if (next >= TOTAL_MS) {
          setPlaying(false);
          return TOTAL_MS;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing]);

  const handleStart = () => {
    if (elapsed >= TOTAL_MS) setElapsed(0);
    setPlaying(true);
    onOpenedChange?.(true);
  };

  const handleTogglePlay = () => {
    if (elapsed >= TOTAL_MS) {
      setElapsed(0);
      setPlaying(true);
      onOpenedChange?.(true);
      return;
    }
    setPlaying((p) => {
      const next = !p;
      if (next) onOpenedChange?.(true);
      return next;
    });
  };

  const handleReplay = () => {
    setElapsed(0);
    setPlaying(true);
    onOpenedChange?.(true);
  };

  // Scene timeline (in ms):
  // 0 .. 1800     : Cover -> Crimson ribbon unties & Curzon Hall gatefold parts
  // 1800 .. 9500  : Courtyard + "You are invited to the wedding of" + Floral Car drives in
  // 9500 .. 11000 : Diagonal Page-Peel turn transition into antique parchment
  // 11000 .. 17000: Doves + Couple Names
  // 17000 .. 22500: Families & Blessing
  // 22500 .. 28000: Interlocking Rings + Date, Time & Venue
  const started = elapsed > 0;
  const doorsOpen = elapsed >= 350;
  const showCar = elapsed >= 2800;
  const pageTurned = elapsed >= 9800;
  const isNamesScene = elapsed >= 10200 && elapsed < 17000;
  const isFamilyScene = elapsed >= 17000 && elapsed < 22500;
  const isVenueScene = elapsed >= 22500;
  const progressPct = Math.min(100, (elapsed / TOTAL_MS) * 100);

  const groom = event.groomName?.trim() || 'Aymain Saif';
  const bride = event.brideName?.trim() || 'Manjarin Nahid';
  const groomFamily = event.groomParents?.trim() || event.hostFamilyLine?.trim() || 'MR. YUSUF RAHMAN & MRS. AMINA RAHMAN';
  const brideFamily = event.brideParents?.trim() || 'MR. IBRAHIM NOOR & MRS. KHADIJA NOOR';
  const dateText = event.dateDisplay?.trim() || '15 DECEMBER 2026';
  const timeText = event.timeDisplay?.trim() || '08:00 PM';
  const venue = event.venueName?.trim() || 'Senakunja';
  const area = event.venueAddress?.trim() || 'Dhaka Cantonment, Dhaka';

  return (
    <div className="relative h-[660px] w-full overflow-hidden bg-[#2B120C] font-serif text-[#3D2216] select-none">
      <style>{`
        @keyframes chDoveL { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-5px) rotate(3deg)} }
        @keyframes chDoveR { 0%,100%{transform:translateY(0) rotate(2deg)} 50%{transform:translateY(-6px) rotate(-3deg)} }
        @keyframes chFadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
        .ch-fade { animation: chFadeUp 0.9s cubic-bezier(0.22,1,0.36,1) both; }
      `}</style>

      {/* ================================================================ */}
      {/* LAYER 1: ANTIQUE PARCHMENT + COUPLE (Scenes 3–6)                 */}
      {/* ================================================================ */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/themes/curzon-hall-video/curzon-parchment-couple.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5E6C8]/30 via-[#F5E6C8]/55 to-transparent" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 pb-24 text-center">
          {/* Scene 4: Doves + Couple Names */}
          {isNamesScene && (
            <div key="scene-names" className="ch-fade max-w-[260px]">
              <DovesSvg />
              <h2 className="font-serif text-3xl font-semibold italic leading-snug text-[#6E1D1E]">
                {groom}
              </h2>
              <p className="my-1.5 font-serif text-2xl italic text-[#9C6E32]">&amp;</p>
              <h2 className="font-serif text-3xl font-semibold italic leading-snug text-[#6E1D1E]">
                {bride}
              </h2>
            </div>
          )}

          {/* Scene 5: Families & Blessing */}
          {isFamilyScene && (
            <div key="scene-family" className="ch-fade max-w-[270px] space-y-3">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#5C3A28]">
                {isBn ? 'পরিবারের সবার দোয়া ও ভালোবাসাসহ' : 'WITH THE BLESSINGS OF OUR FAMILIES'}
              </p>

              <div className="pt-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C2626]">
                  {isBn ? 'বরের পরিবার' : "GROOM'S FAMILY"}
                </p>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-[#3D2216]">
                  {groomFamily}
                </p>
              </div>

              <div className="pt-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C2626]">
                  {isBn ? 'কনের পরিবার' : "BRIDE'S FAMILY"}
                </p>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-[#3D2216]">
                  {brideFamily}
                </p>
              </div>

              <p className="pt-2 text-[10.5px] italic leading-relaxed text-[#5C3A28]">
                {isBn
                  ? 'এই বিবাহ হোক আপনাদের জীবনে আলোকবর্তিকা ও শান্তির আশ্রয়।'
                  : 'MAY THIS WEDDING BE A LIGHT UPON YOU AND A SHELTER FOR YEARS TO COME.'}
              </p>
            </div>
          )}

          {/* Scene 6: Interlocking Rings + Date, Time & Venue */}
          {isVenueScene && (
            <div key="scene-venue" className="ch-fade max-w-[270px] space-y-2.5">
              <InterlockingRingsSvg />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5C3A28]">
                {isBn ? 'আপনার দোয়াই আমাদের সবচেয়ে বড় উপহার' : 'YOUR BLESSING IS THE GIFT WE HOLD DEAREST'}
              </p>
              <p className="pt-1 text-xl font-bold tracking-wider text-[#6E1D1E]">{dateText}</p>
              <p className="text-sm font-semibold tracking-widest text-[#4A2B1D]">{timeText}</p>
              <div className="mx-auto my-2 h-px w-16 bg-[#9C6E32]/60" />
              <p className="text-lg font-bold text-[#6E1D1E]">{venue}</p>
              <p className="text-xs text-[#5C3A28]">{area}</p>
            </div>
          )}
        </div>
      </div>

      {/* ================================================================ */}
      {/* LAYER 2: CURZON COURTYARD + FLORAL CAR (Peels away at 9.8s)      */}
      {/* ================================================================ */}
      <div
        className="absolute inset-0 z-20 overflow-hidden bg-cover bg-center transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: "url('/themes/curzon-hall-video/curzon-courtyard-car.jpg')",
          transformOrigin: 'top left',
          transform: pageTurned ? 'translate(-105%, -20%) rotate(-14deg) scale(0.92)' : 'translate(0, 0)',
          opacity: pageTurned ? 0 : 1,
          pointerEvents: pageTurned ? 'none' : 'auto',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-[#FFF8E8]/20 to-black/25" />

        {/* "You are invited to the wedding of" */}
        {doorsOpen && (
          <div className="ch-fade absolute inset-x-6 top-[47%] -translate-y-1/2 text-center">
            <div className="mx-auto inline-block rounded-2xl bg-[#FFF8EB]/80 px-5 py-3 shadow-sm backdrop-blur-[2px]">
              <p className="text-base font-semibold leading-snug text-[#4E2318]">
                {isBn ? 'আপনাকে সাদর আমন্ত্রণ জানাচ্ছি' : 'You are invited'}
              </p>
              <p className="mt-0.5 text-base font-semibold leading-snug text-[#4E2318]">
                {isBn ? 'আমাদের শুভ বিবাহে' : 'to the wedding of'}
              </p>
            </div>
          </div>
        )}

        {/* "Just Married" Floral Badge gliding up with car */}
        <div
          className="absolute inset-x-0 bottom-16 flex justify-center transition-all duration-1000 ease-out"
          style={{
            transform: showCar ? 'translateY(0px) scale(1)' : 'translateY(70px) scale(0.9)',
            opacity: showCar ? 1 : 0,
          }}
        >
          <span className="rounded-full border border-[#D4AF37]/80 bg-[#4E1818]/85 px-4 py-1 text-[11px] font-semibold italic tracking-wider text-[#FFF3D4] shadow-md">
            Just Married ✦
          </span>
        </div>
      </div>

      {/* ================================================================ */}
      {/* LAYER 3: CURZON HALL RED-BRICK GATEFOLD DOORS + CRIMSON RIBBON   */}
      {/* ================================================================ */}
      <div
        className={`absolute inset-0 z-30 flex ${doorsOpen ? 'pointer-events-none' : 'cursor-pointer'}`}
        onClick={handleStart}
      >
        {/* Left Gatefold Door */}
        <div
          className="relative h-full w-1/2 overflow-hidden border-r border-[#8E1B1E]/60 transition-transform duration-[1300ms] ease-in-out"
          style={{
            transform: doorsOpen ? 'translateX(-102%)' : 'translateX(0)',
          }}
        >
          <div
            className="h-full w-[200%] bg-cover bg-left"
            style={{ backgroundImage: "url('/themes/curzon-hall-video/curzon-cover.jpg')" }}
          />
          {/* Left Crimson Satin Ribbon */}
          <div
            className="absolute inset-x-0 top-1/2 h-11 -translate-y-1/2 shadow-lg"
            style={{
              background:
                'linear-gradient(180deg, #5A0B12 0%, #9E1B24 35%, #751118 70%, #48070D 100%)',
            }}
          />
        </div>

        {/* Right Gatefold Door */}
        <div
          className="relative h-full w-1/2 overflow-hidden border-l border-[#8E1B1E]/60 transition-transform duration-[1300ms] ease-in-out"
          style={{
            transform: doorsOpen ? 'translateX(102%)' : 'translateX(0)',
          }}
        >
          <div
            className="h-full w-[200%] -translate-x-1/2 bg-cover bg-right"
            style={{ backgroundImage: "url('/themes/curzon-hall-video/curzon-cover.jpg')" }}
          />
          {/* Right Crimson Satin Ribbon */}
          <div
            className="absolute inset-x-0 top-1/2 h-11 -translate-y-1/2 shadow-lg"
            style={{
              background:
                'linear-gradient(180deg, #5A0B12 0%, #9E1B24 35%, #751118 70%, #48070D 100%)',
            }}
          />
        </div>

        {/* Center Crimson Wax Seal + Video Play Button */}
        {!started && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleStart();
            }}
            aria-label="Play Curzon Hall Video Invitation"
            className="absolute top-1/2 left-1/2 z-40 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F3D89A] bg-[#5E0E15]/95 text-[#FFF4D6] shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition hover:scale-105"
          >
            <Play className="ml-1 h-8 w-8 fill-current" />
          </button>
        )}
      </div>

      {/* Top Left Title Pill */}
      <div className="pointer-events-none absolute top-3 left-3.5 z-40">
        <span className="rounded-full bg-black/45 px-3 py-1 text-[11px] font-semibold tracking-wider text-white/95 backdrop-blur-xs">
          Curzon Hall
        </span>
      </div>

      {/* Bottom Video-Style Scrubber Bar & Controls */}
      <div className="absolute right-3 bottom-3 left-3 z-40 flex items-center gap-2.5 rounded-full bg-black/55 px-3.5 py-2 text-white backdrop-blur-md">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={playing ? 'Pause' : 'Play'}
          className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />}
        </button>

        {/* Progress Track */}
        <div
          className="relative h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/25"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            setElapsed(ratio * TOTAL_MS);
            if (!started) onOpenedChange?.(true);
          }}
        >
          <div
            className="h-full rounded-full bg-[#F3D89A] transition-[width] duration-100"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <button
          type="button"
          onClick={handleReplay}
          aria-label="Replay"
          className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
