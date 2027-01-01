'use client';

import React, { useEffect, useState } from 'react';
import { MapPin, Pause, Play, RotateCcw } from 'lucide-react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale?: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

const SCENE_DURATIONS = [4400, 4800, 5200, 6800, 5600, 5200];

const SPARKLES = [
  { left: '12%', top: '18%', delay: '0s', size: 4 },
  { left: '26%', top: '32%', delay: '0.8s', size: 3 },
  { left: '44%', top: '14%', delay: '1.5s', size: 5 },
  { left: '68%', top: '24%', delay: '0.4s', size: 3 },
  { left: '84%', top: '36%', delay: '1.9s', size: 4 },
  { left: '20%', top: '58%', delay: '1.1s', size: 3 },
  { left: '76%', top: '62%', delay: '0.6s', size: 4 },
  { left: '52%', top: '46%', delay: '2.2s', size: 3 },
  { left: '34%', top: '76%', delay: '1.4s', size: 4 },
  { left: '64%', top: '80%', delay: '0.2s', size: 3 },
];

export function ShornomoholVideoExperience({
  event,
  locale = 'en',
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [started, setStarted] = useState(false);
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);

  const isBn = locale === 'bn';
  const groom = event.groomName?.trim() || (isBn ? 'আইমান' : 'Aymain');
  const bride = event.brideName?.trim() || (isBn ? 'মুনজারিন' : 'Munjarin');
  const groomParents =
    event.groomParents?.trim() ||
    (isBn ? 'জনাব ইউসুফ রহমান ও মিসেস আমিনা রহমান' : 'MR. YUSUF RAHMAN & MRS. AMINA RAHMAN');
  const brideParents =
    event.brideParents?.trim() ||
    (isBn ? 'জনাব ইব্রাহিম নূর ও মিসেস আঞ্জুম নূর' : 'MR. IBRAHIM NOOR & MRS. ANJUM NOOR');
  const dateDisplay = event.dateDisplay?.trim() || (isBn ? '১৫ ডিসেম্বর ২০২৬' : '15 DECEMBER 2026');
  const timeDisplay = event.timeDisplay?.trim() || (isBn ? 'রাত ৮:০০ ঘটিকা' : '08:00 PM');
  const venueName = event.venueName?.trim() || (isBn ? 'সেনাকুঞ্জ' : 'Shenakunja');
  const venueAddress = event.venueAddress?.trim() || (isBn ? 'ঢাকা সেনানিবাস' : 'Dhaka Cantonment');
  const rawMaps = (event.mapsQuery || '').trim();
  const mapsUrl =
    rawMaps.startsWith('http://') || rawMaps.startsWith('https://')
      ? rawMaps
      : `https://maps.google.com/?q=${encodeURIComponent(rawMaps || `${venueName} ${venueAddress}`)}`;

  useEffect(() => {
    setStarted(false);
    setScene(0);
    setPlaying(false);
    setDoorsOpen(false);
    onOpenedChange?.(false);
  }, [resetTrigger]);

  useEffect(() => {
    if (!started || scene !== 0) return;
    setDoorsOpen(false);
    const t = setTimeout(() => setDoorsOpen(true), 450);
    return () => clearTimeout(t);
  }, [started, scene]);

  useEffect(() => {
    if (!started || !playing) return;
    const dur = SCENE_DURATIONS[scene] ?? 5000;
    const t = setTimeout(() => {
      if (scene < SCENE_DURATIONS.length - 1) {
        setScene((s) => s + 1);
      } else {
        setPlaying(false);
      }
    }, dur);
    return () => clearTimeout(t);
  }, [started, playing, scene]);

  function handleStart() {
    setStarted(true);
    setScene(0);
    setPlaying(true);
    onOpenedChange?.(true);
  }

  function handleReplay() {
    setStarted(true);
    setScene(0);
    setDoorsOpen(false);
    setPlaying(true);
    onOpenedChange?.(true);
  }

  function goScene(next: number) {
    const clamped = Math.max(0, Math.min(SCENE_DURATIONS.length - 1, next));
    setScene(clamped);
    setPlaying(true);
  }

  return (
    <div
      className="relative h-full w-full overflow-hidden select-none"
      style={{
        backgroundColor: '#0A1426',
        fontFamily: isBn
          ? '"Noto Serif Bengali", "Playfair Display", Georgia, serif'
          : '"Playfair Display", Georgia, serif',
      }}
    >
      <style>{`
        @keyframes smFloat {
          0%, 100% { transform: translateY(0px) scale(0.85); opacity: 0.25; }
          50% { transform: translateY(-14px) scale(1.25); opacity: 0.9; }
        }
        @keyframes smKenBurns {
          0% { transform: scale(1.02); }
          100% { transform: scale(1.12); }
        }
        @keyframes smFadeUp {
          0% { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes smScrollUp {
          0% { opacity: 0; transform: translateY(34px); }
          15% { opacity: 1; transform: translateY(16px); }
          85% { opacity: 1; transform: translateY(-14px); }
          100% { opacity: 0.95; transform: translateY(-20px); }
        }
        @keyframes smPulseRing {
          0% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(226,191,124,0.65); }
          70% { transform: scale(1.05); box-shadow: 0 0 0 18px rgba(226,191,124,0); }
          100% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(226,191,124,0); }
        }
        @keyframes smGlow {
          0%, 100% { opacity: 0.65; }
          50% { opacity: 1; }
        }
      `}</style>

      {/* COVER STAGE — Exact Cleaned DawatLink Shornomohol Cover with Play-to-Start */}
      {!started ? (
        <div
          onClick={handleStart}
          className="relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden"
        >
          <img
            src="/themes/shornomohol-video/shornomohol-cover.jpg"
            alt="Shornomohol Wedding Ceremony Cover"
            className="h-full w-full object-cover"
          />

          {/* Subtle golden floating light particles */}
          <div className="pointer-events-none absolute inset-0">
            {SPARKLES.map((s, idx) => (
              <span
                key={idx}
                className="absolute rounded-full"
                style={{
                  left: s.left,
                  top: s.top,
                  width: s.size,
                  height: s.size,
                  backgroundColor: '#F5D68E',
                  boxShadow: '0 0 8px #F5D68E',
                  animation: `smFloat 3.4s ease-in-out ${s.delay} infinite`,
                }}
              />
            ))}
          </div>

          {/* Centered Play Button matching screen recording */}
          <button
            type="button"
            aria-label="Play Shornomohol Wedding Video"
            onClick={(e) => {
              e.stopPropagation();
              handleStart();
            }}
            className="relative z-10 mt-6 flex h-[66px] w-[66px] items-center justify-center rounded-full border-2 border-[#E6C078] bg-[#8A1B27]/95 text-[#FFF6E5] shadow-2xl transition hover:scale-105"
            style={{ animation: 'smPulseRing 2.2s ease-in-out infinite' }}
          >
            <Play className="ml-1 h-7 w-7 fill-current" />
          </button>

          <div className="pointer-events-none absolute bottom-5 left-0 right-0 flex justify-center">
            <span className="rounded-full border border-[#E6C078]/60 bg-[#0A1426]/75 px-4 py-1 text-[11px] font-semibold tracking-wider text-[#F4D99B] backdrop-blur-sm">
              {isBn ? 'ভিডিও দেখতে প্লে বাটনে ক্লিক করুন ▶' : 'Tap Play to Watch Invitation ▶'}
            </span>
          </div>
        </div>
      ) : (
        /* ACTIVE 6-SCENE CINEMATIC VIDEO STAGE */
        <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0A1426]">
          {/* Story Progress Bars + Top Controls */}
          <div className="absolute left-0 right-0 top-0 z-30 px-3 pt-3">
            <div className="flex gap-1">
              {SCENE_DURATIONS.map((dur, idx) => (
                <div
                  key={idx}
                  className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25"
                >
                  <div
                    className="h-full rounded-full bg-[#F2CE82]"
                    style={{
                      width: idx < scene ? '100%' : idx === scene ? '100%' : '0%',
                      transition:
                        idx === scene && playing ? `width ${dur}ms linear` : 'none',
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="rounded-full border border-[#E6C078]/40 bg-[#0A1426]/65 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-[#F5D68E] backdrop-blur-sm">
                SHORNOMOHOL · {scene + 1}/{SCENE_DURATIONS.length}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E6C078]/50 bg-[#0A1426]/70 text-[#F5D68E] backdrop-blur-sm"
                  aria-label={playing ? 'Pause' : 'Play'}
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E6C078]/50 bg-[#0A1426]/70 text-[#F5D68E] backdrop-blur-sm"
                  aria-label="Replay"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* SCENE 0: Carved Crimson & Gold Palace Double Doors Opening */}
          {scene === 0 && (
            <div
              onClick={() => goScene(1)}
              className="relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden"
            >
              {/* Palace interior revealed behind doors */}
              <img
                src="/themes/shornomohol-video/shornomohol-palace.jpg"
                alt="Golden Mughal Palace Interior"
                className="absolute inset-0 h-full w-full object-cover"
                style={{
                  transform: doorsOpen ? 'scale(1.06)' : 'scale(1)',
                  transition: 'transform 3.5s ease-out',
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(255,226,155,0.45), rgba(10,20,38,0.35))',
                }}
              />

              {/* 3D Ornate Crimson & Gold Double Doors */}
              <div
                className="relative z-10 flex h-[82%] w-[82%] overflow-hidden rounded-t-[130px] border-[4px] border-[#DFB362] shadow-[0_0_45px_rgba(223,179,98,0.5)]"
                style={{ perspective: '1000px' }}
              >
                {/* Left Door */}
                <div
                  className="relative h-full w-1/2 border-r border-[#F3D28B]/70"
                  style={{
                    background:
                      'linear-gradient(160deg, #7A141E 0%, #520B12 52%, #36060B 100%)',
                    transformOrigin: 'left center',
                    transform: doorsOpen ? 'rotateY(-84deg)' : 'rotateY(0deg)',
                    transition: 'transform 2.4s cubic-bezier(0.25, 0.9, 0.3, 1)',
                    boxShadow: 'inset -6px 0 18px rgba(0,0,0,0.5)',
                  }}
                >
                  <div className="m-2.5 flex h-[calc(100%-20px)] flex-col items-center justify-center rounded-tl-[110px] border border-[#E5BD70]/65 p-2">
                    <div className="h-24 w-16 rounded-full border-2 border-[#E5BD70]/75 bg-[#8E1C27]/40" />
                    <div className="mt-4 h-16 w-12 rounded-lg border border-[#E5BD70]/55" />
                  </div>
                  <span className="absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-[#FFF1C9] bg-[#D9A74A] shadow" />
                </div>

                {/* Right Door */}
                <div
                  className="relative h-full w-1/2 border-l border-[#F3D28B]/70"
                  style={{
                    background:
                      'linear-gradient(200deg, #7A141E 0%, #520B12 52%, #36060B 100%)',
                    transformOrigin: 'right center',
                    transform: doorsOpen ? 'rotateY(84deg)' : 'rotateY(0deg)',
                    transition: 'transform 2.4s cubic-bezier(0.25, 0.9, 0.3, 1)',
                    boxShadow: 'inset 6px 0 18px rgba(0,0,0,0.5)',
                  }}
                >
                  <div className="m-2.5 flex h-[calc(100%-20px)] flex-col items-center justify-center rounded-tr-[110px] border border-[#E5BD70]/65 p-2">
                    <div className="h-24 w-16 rounded-full border-2 border-[#E5BD70]/75 bg-[#8E1C27]/40" />
                    <div className="mt-4 h-16 w-12 rounded-lg border border-[#E5BD70]/55" />
                  </div>
                  <span className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-[#FFF1C9] bg-[#D9A74A] shadow" />
                </div>
              </div>
            </div>
          )}

          {/* SCENE 1 & SCENE 2: Glowing Golden Mughal Palace Dome & Starry Sky */}
          {(scene === 1 || scene === 2) && (
            <div
              onClick={() => goScene(scene + 1)}
              className="relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden"
            >
              <img
                src="/themes/shornomohol-video/shornomohol-palace.jpg"
                alt="Shornomohol Illuminated Golden Palace"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ animation: 'smKenBurns 6.5s ease-out forwards' }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(8,16,32,0.55) 0%, rgba(12,22,40,0.38) 50%, rgba(28,16,6,0.45) 100%)',
                }}
              />

              {/* Floating golden embers */}
              <div className="pointer-events-none absolute inset-0">
                {SPARKLES.map((s, idx) => (
                  <span
                    key={idx}
                    className="absolute rounded-full"
                    style={{
                      left: s.left,
                      top: s.top,
                      width: s.size,
                      height: s.size,
                      backgroundColor: '#FCE09B',
                      boxShadow: '0 0 10px #FCE09B',
                      animation: `smFloat 3s ease-in-out ${s.delay} infinite`,
                    }}
                  />
                ))}
              </div>

              {scene === 1 ? (
                <div
                  className="relative z-10 -mt-12 px-8 text-center"
                  style={{ animation: 'smFadeUp 1.1s ease both' }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#F2CE82]">
                    ✦ DAWATLINK ✦
                  </p>
                  <h2
                    className="mt-4 text-[26px] font-bold italic leading-snug text-[#FFF8EA]"
                    style={{ textShadow: '0 3px 20px rgba(0,0,0,0.85), 0 0 18px rgba(242,206,130,0.55)' }}
                  >
                    {isBn ? (
                      <>
                        আপনি সাদরে আমন্ত্রিত
                        <br />
                        শুভ বিবাহ অনুষ্ঠানে
                      </>
                    ) : (
                      <>
                        You are Invited
                        <br />
                        to the wedding of
                      </>
                    )}
                  </h2>
                </div>
              ) : (
                <div
                  className="relative z-10 -mt-10 px-6 text-center"
                  style={{ animation: 'smFadeUp 1s ease both' }}
                >
                  <div
                    className="text-[38px] font-bold italic leading-tight text-[#FFF8E8]"
                    style={{ textShadow: '0 4px 24px rgba(0,0,0,0.9), 0 0 22px rgba(242,206,130,0.65)' }}
                  >
                    {groom}
                  </div>
                  <div
                    className="my-1.5 text-[28px] italic text-[#F2CE82]"
                    style={{ textShadow: '0 2px 14px rgba(0,0,0,0.85)' }}
                  >
                    &amp;
                  </div>
                  <div
                    className="text-[38px] font-bold italic leading-tight text-[#FFF8E8]"
                    style={{ textShadow: '0 4px 24px rgba(0,0,0,0.9), 0 0 22px rgba(242,206,130,0.65)' }}
                  >
                    {bride}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SCENE 3, 4, 5: Illuminated Golden Mughal Arched Hallway */}
          {scene >= 3 && (
            <div
              onClick={() => (scene < 5 ? goScene(scene + 1) : handleReplay())}
              className="relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden"
            >
              {/* Layered Golden Mughal Arched Hallway Backdrop */}
              <img
                src="/themes/shornomohol-video/shornomohol-palace.jpg"
                alt="Golden Mughal Arched Hallway"
                className="absolute inset-0 h-full w-full object-cover"
                style={{
                  transform: scene === 5 ? 'scale(1.18)' : 'scale(1.1)',
                  filter: 'brightness(0.72) contrast(1.08) saturate(1.15)',
                  transition: 'transform 4s ease-out',
                }}
              />
              {/* Warm golden corridor vignette & arched inner glow */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 44%, rgba(246,198,104,0.22) 0%, rgba(44,22,8,0.68) 65%, rgba(18,10,6,0.9) 100%)',
                }}
              />
              {/* Ornate Inner Mughal Arch Border */}
              <div
                className="pointer-events-none absolute inset-x-4 bottom-4 top-14 rounded-t-[130px] border border-[#EBC577]/55"
                style={{
                  boxShadow: 'inset 0 0 32px rgba(242,206,130,0.24)',
                }}
              />

              {/* SCENE 3: Family Blessings Vertical Scroll */}
              {scene === 3 && (
                <div
                  className="relative z-10 max-w-[275px] px-4 text-center"
                  style={{ animation: 'smScrollUp 6.6s ease-in-out both' }}
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5D68E]">
                    {isBn ? 'আমাদের পরিবারের দোয়া ও আশীর্বাদে' : 'WITH THE BLESSINGS OF OUR FAMILIES'}
                  </p>

                  <div className="mt-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F0C872]">
                      {isBn ? 'বরপক্ষ' : "GROOM'S FAMILY"}
                    </p>
                    <p
                      className="mt-1.5 text-[14px] font-bold leading-relaxed text-[#FFF8E8]"
                      style={{ textShadow: '0 2px 12px rgba(0,0,0,0.85)' }}
                    >
                      {groomParents}
                    </p>
                  </div>

                  <div className="mx-auto my-4 h-px w-20 bg-[#EBC577]/60" />

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F0C872]">
                      {isBn ? 'কনেপক্ষ' : "BRIDE'S FAMILY"}
                    </p>
                    <p
                      className="mt-1.5 text-[14px] font-bold leading-relaxed text-[#FFF8E8]"
                      style={{ textShadow: '0 2px 12px rgba(0,0,0,0.85)' }}
                    >
                      {brideParents}
                    </p>
                  </div>

                  <p
                    className="mt-6 text-[11.5px] font-semibold italic leading-relaxed tracking-wide text-[#FCE7B8]"
                    style={{ textShadow: '0 2px 10px rgba(0,0,0,0.85)' }}
                  >
                    {isBn
                      ? 'এই শুভ বিবাহ হোক ভালোবাসা, শান্তি ও কল্যাণের অনন্ত উৎস।'
                      : 'MAY THIS WEDDING BE A BLESSING TODAY AND A SHELTER FOR YEARS TO COME.'}
                  </p>
                </div>
              )}

              {/* SCENE 4: Blessing, Date, Time & Venue */}
              {scene === 4 && (
                <div
                  className="relative z-10 max-w-[280px] px-4 text-center"
                  style={{ animation: 'smFadeUp 0.9s ease both' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5D68E]">
                    {isBn ? 'আপনার দোয়া ও উপস্থিতিই আমাদের সবচেয়ে বড় উপহার' : 'YOUR BLESSING IS THE GIFT WE HOLD DEAREST'}
                  </p>

                  <div className="my-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-[#F2CE82] to-transparent" />

                  <div
                    className="text-[26px] font-bold leading-tight text-[#FFF9EC]"
                    style={{ textShadow: '0 3px 16px rgba(0,0,0,0.9)' }}
                  >
                    {dateDisplay}
                  </div>
                  <div className="mt-2 text-[15px] font-bold tracking-widest text-[#F5D68E]">
                    {timeDisplay}
                  </div>

                  <div className="mt-5">
                    <div
                      className="text-[20px] font-bold text-[#FFF8E8]"
                      style={{ textShadow: '0 2px 14px rgba(0,0,0,0.85)' }}
                    >
                      {venueName}
                    </div>
                    <div className="mt-1 text-[13px] font-medium text-[#FCE6B8]">
                      {venueAddress}
                    </div>
                  </div>

                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#F2CE82] bg-[#8A1B27]/90 px-4 py-2 text-[11.5px] font-bold text-[#FFF8E8] shadow-lg transition hover:scale-105"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    {isBn ? 'Google Maps দেখুন' : 'View Location on Map'}
                  </a>
                </div>
              )}

              {/* SCENE 5: DawatLink Royal Finale */}
              {scene === 5 && (
                <div
                  className="relative z-10 max-w-[275px] px-4 text-center"
                  style={{ animation: 'smFadeUp 0.9s ease both' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div
                    className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F2CE82] bg-[#0A1426]/80 text-[#F2CE82]"
                    style={{ animation: 'smGlow 2.4s ease-in-out infinite' }}
                  >
                    ✦
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#F2CE82]">
                    SHORNOMOHOL
                  </p>
                  <h3
                    className="mt-2 text-[30px] font-bold italic text-[#FFF8E8]"
                    style={{ textShadow: '0 3px 16px rgba(0,0,0,0.85)' }}
                  >
                    {groom} &amp; {bride}
                  </h3>
                  <p className="mt-2 text-[12px] text-[#FCE6B8]">
                    {dateDisplay} · {venueName}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#F2CE82] bg-[#F2CE82] px-4 py-2 text-[11.5px] font-bold text-[#2A1408] shadow-lg transition hover:scale-105"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {isBn ? 'আবার দেখুন' : 'Replay Video'}
                    </button>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#F2CE82]/80 bg-[#0A1426]/80 px-4 py-2 text-[11.5px] font-bold text-[#FFF8E8] transition hover:scale-105"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      {isBn ? 'ম্যাপ' : 'Maps'}
                    </a>
                  </div>

                  <p className="mt-7 text-[10px] font-bold tracking-[0.35em] text-[#F2CE82]/90">
                    DAWATLINK
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Bottom Navigation Bar */}
          <div className="absolute bottom-3 left-3 right-3 z-30 flex items-center justify-between">
            <button
              type="button"
              onClick={() => goScene(scene - 1)}
              disabled={scene === 0}
              className="rounded-full border border-[#E6C078]/45 bg-[#0A1426]/70 px-3 py-1 text-[10.5px] font-bold text-[#F5D68E] backdrop-blur-sm disabled:opacity-35"
            >
              {isBn ? '← আগে' : '← Prev'}
            </button>
            <span className="text-[9.5px] font-bold tracking-[0.28em] text-[#F2CE82]/85">
              DAWATLINK
            </span>
            <button
              type="button"
              onClick={() => (scene < SCENE_DURATIONS.length - 1 ? goScene(scene + 1) : handleReplay())}
              className="rounded-full border border-[#E6C078]/45 bg-[#0A1426]/70 px-3 py-1 text-[10.5px] font-bold text-[#F5D68E] backdrop-blur-sm"
            >
              {scene < SCENE_DURATIONS.length - 1
                ? isBn
                  ? 'পরে →'
                  : 'Next →'
                : isBn
                ? 'আবার ↺'
                : 'Replay ↺'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
