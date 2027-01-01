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

const SCENE_DURATIONS = [5400, 6600, 6800, 5800];

function PeacockCrestSvg() {
  return (
    <svg
      viewBox="0 0 180 86"
      className="mx-auto h-[58px] w-[124px]"
      style={{ animation: 'sdFanIn 1.1s ease-out both' }}
      aria-hidden="true"
    >
      {/* Radiating emerald-turquoise peacock feathers */}
      {[-62, -46, -30, -15, 0, 15, 30, 46, 62].map((deg, idx) => (
        <g key={idx} transform={`translate(90 74) rotate(${deg})`}>
          <path
            d="M0,0 C-7,-24 -10,-48 0,-64 C10,-48 7,-24 0,0 Z"
            fill={idx % 2 === 0 ? '#0E6B6B' : '#17887D'}
            opacity="0.92"
          />
          <ellipse cx="0" cy="-48" rx="6.2" ry="9" fill="#D9A74A" />
          <ellipse cx="0" cy="-49" rx="4.2" ry="6.2" fill="#1E4C8C" />
          <ellipse cx="0" cy="-50" rx="2.1" ry="3.2" fill="#0B2242" />
        </g>
      ))}
      {/* Golden lotus base */}
      <path d="M70,74 Q90,58 110,74 Q90,82 70,74 Z" fill="#C98A3A" />
      <circle cx="90" cy="70" r="4.5" fill="#FFF3D4" />
    </svg>
  );
}

function GathchhoraKnotSvg() {
  return (
    <svg
      viewBox="0 0 260 190"
      className="mx-auto h-[148px] w-[206px]"
      style={{ animation: 'sdBreathe 3.6s ease-in-out infinite' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sdCrimsonCloth" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B81D29" />
          <stop offset="55%" stopColor="#850E19" />
          <stop offset="100%" stopColor="#5A070F" />
        </linearGradient>
        <linearGradient id="sdIvoryCloth" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF8EA" />
          <stop offset="60%" stopColor="#EBD6B1" />
          <stop offset="100%" stopColor="#D3B27E" />
        </linearGradient>
      </defs>
      {/* Left incoming crimson bridal veil */}
      <path
        d="M8,62 C55,58 88,68 116,88 C94,104 54,102 8,92 Z"
        fill="url(#sdCrimsonCloth)"
        stroke="#E4B861"
        strokeWidth="2.5"
      />
      {/* Right incoming ivory-gold groom uttariya */}
      <path
        d="M252,58 C206,56 172,68 144,88 C166,104 206,102 252,90 Z"
        fill="url(#sdIvoryCloth)"
        stroke="#C98A3A"
        strokeWidth="2.5"
      />
      {/* Hanging left ivory drape */}
      <path
        d="M112,96 C100,130 92,156 82,178 L118,176 C122,150 124,124 126,102 Z"
        fill="url(#sdIvoryCloth)"
        stroke="#C98A3A"
        strokeWidth="2"
      />
      {/* Hanging right crimson drape */}
      <path
        d="M134,100 C138,128 144,154 152,180 L186,174 C174,148 164,124 148,96 Z"
        fill="url(#sdCrimsonCloth)"
        stroke="#E4B861"
        strokeWidth="2"
      />
      {/* Center sacred ceremonial knot */}
      <ellipse
        cx="130"
        cy="90"
        rx="28"
        ry="21"
        fill="url(#sdCrimsonCloth)"
        stroke="#F0CA7A"
        strokeWidth="3"
      />
      <path
        d="M108,82 C122,74 140,86 152,98"
        fill="none"
        stroke="#F5D68E"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M108,98 C122,106 140,94 152,82"
        fill="none"
        stroke="#FFF4D4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="130" cy="90" r="6" fill="#F5D68E" />
    </svg>
  );
}

function BrassDiyaSvg() {
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 110 76" className="h-[54px] w-[78px]" aria-hidden="true">
        <defs>
          <radialGradient id="sdFlameGlow" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor="#FFFCE0" />
            <stop offset="45%" stopColor="#FFB830" />
            <stop offset="100%" stopColor="#E65100" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="55" cy="24" r="22" fill="url(#sdFlameGlow)" style={{ animation: 'sdFlicker 1.8s ease-in-out infinite' }} />
        <path
          d="M55,8 C61,18 62,28 55,34 C48,28 49,18 55,8 Z"
          fill="#FFD54F"
          style={{ animation: 'sdFlicker 1.4s ease-in-out infinite' }}
        />
        <path d="M55,15 C58,21 58,27 55,31 C52,27 52,21 55,15 Z" fill="#FFFDF0" />
        {/* Brass diya bowl */}
        <path
          d="M24,42 Q55,34 86,42 Q76,60 55,62 Q34,60 24,42 Z"
          fill="#B66E24"
          stroke="#F3CB7A"
          strokeWidth="2"
        />
        <ellipse cx="55" cy="64" rx="18" ry="4" fill="#8C4E14" />
      </svg>
    </div>
  );
}

export function ShubhodristiVideoExperience({
  event,
  locale = 'en',
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [started, setStarted] = useState(false);
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);

  const isBn = locale === 'bn';
  const groom = event.groomName?.trim() || (isBn ? 'অনিল কুমার' : 'Anil Kumar');
  const bride = event.brideName?.trim() || (isBn ? 'প্রিয়া নন্দী' : 'Priya Nandi');
  const groomParents =
    event.groomParents?.trim() ||
    (isBn ? 'শ্রী ও শ্রীমতী কুমার-এর পুত্র' : 'Son of Mr. & Mrs. Kumar');
  const brideParents =
    event.brideParents?.trim() ||
    (isBn ? 'শ্রী ও শ্রীমতী নন্দী-র কন্যা' : 'Daughter of Mr. & Mrs. Nandi');
  const dateDisplay = event.dateDisplay?.trim() || (isBn ? '১৯ ডিসেম্বর ২০২৬' : 'Wednesday, 19 December 2026');
  const timeDisplay = event.timeDisplay?.trim() || (isBn ? 'রাত ৮:০০ ঘটিকা' : 'At 8 PM');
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
    onOpenedChange?.(false);
  }, [resetTrigger]);

  useEffect(() => {
    if (!started || !playing) return;
    const dur = SCENE_DURATIONS[scene] ?? 5500;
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
        backgroundColor: '#F3E6D3',
        fontFamily: isBn
          ? '"Noto Serif Bengali", "Playfair Display", Georgia, serif'
          : '"Playfair Display", Georgia, serif',
      }}
    >
      <style>{`
        @keyframes sdFadeUp {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes sdFanIn {
          0% { opacity: 0; transform: scale(0.72) translateY(8px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes sdBreathe {
          0%, 100% { transform: scale(0.97); }
          50% { transform: scale(1.03); }
        }
        @keyframes sdFlicker {
          0%, 100% { opacity: 0.84; transform: scale(0.96); }
          50% { opacity: 1; transform: scale(1.06); }
        }
        @keyframes sdPulseRing {
          0% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(138,27,39,0.55); }
          70% { transform: scale(1.05); box-shadow: 0 0 0 18px rgba(138,27,39,0); }
          100% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(138,27,39,0); }
        }
      `}</style>

      {/* COVER STAGE — Exact Cleaned DawatLink Shubhodristi Cover */}
      {!started ? (
        <div
          onClick={handleStart}
          className="relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden"
        >
          <img
            src="/themes/shubhodristi-video/shubhodristi-cover.jpg"
            alt="Shubhodristi Hindu Wedding Invitation Cover"
            className="h-full w-full object-cover"
          />

          <button
            type="button"
            aria-label="Play Shubhodristi Wedding Video"
            onClick={(e) => {
              e.stopPropagation();
              handleStart();
            }}
            className="relative z-10 -mt-2 flex h-[64px] w-[64px] items-center justify-center rounded-full border-2 border-[#F5D68E] bg-[#8A1B27]/95 text-[#FFF8EA] shadow-2xl transition hover:scale-105"
            style={{ animation: 'sdPulseRing 2.2s ease-in-out infinite' }}
          >
            <Play className="ml-1 h-7 w-7 fill-current" />
          </button>

          <div className="pointer-events-none absolute bottom-5 left-0 right-0 flex justify-center">
            <span className="rounded-full border border-[#D4A459] bg-[#5E1118]/85 px-4 py-1 text-[11px] font-semibold tracking-wide text-[#FFF4DC] backdrop-blur-sm">
              {isBn ? 'ভিডিও দেখতে প্লে বাটনে ক্লিক করুন ▶' : 'Tap Play to Watch Invitation ▶'}
            </span>
          </div>
        </div>
      ) : (
        /* ACTIVE 4-SCENE SHUBHODRISTI HINDU WEDDING VIDEO */
        <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#EFE2CE]">
          {/* Shared Scalloped Temple Arch & Courtyard Background */}
          <img
            src={
              scene >= 2
                ? '/themes/shubhodristi-video/shubhodristi-couple-bg.jpg'
                : '/themes/shubhodristi-video/shubhodristi-courtyard-bg.jpg'
            }
            alt="Shubhodristi Temple Courtyard"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
          />

          {/* Story Progress Bars + Top Controls */}
          <div className="relative z-30 px-3 pt-3">
            <div className="flex gap-1">
              {SCENE_DURATIONS.map((dur, idx) => (
                <div
                  key={idx}
                  className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#5E1118]/25"
                >
                  <div
                    className="h-full rounded-full bg-[#8A1B27]"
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
              <span className="rounded-full border border-[#D4A459]/70 bg-[#5E1118]/80 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-[#FFF4DC] backdrop-blur-sm">
                {isBn ? `শুভদৃষ্টি · ${scene + 1}/${SCENE_DURATIONS.length}` : `SHUBHODRISTI · ${scene + 1}/${SCENE_DURATIONS.length}`}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4A459]/70 bg-[#5E1118]/80 text-[#FFF4DC]"
                  aria-label={playing ? 'Pause' : 'Play'}
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4A459]/70 bg-[#5E1118]/80 text-[#FFF4DC]"
                  aria-label="Replay"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* SCENE CONTENT AREA */}
          <div
            onClick={() => (scene < SCENE_DURATIONS.length - 1 ? goScene(scene + 1) : handleReplay())}
            className="relative z-20 flex flex-1 cursor-pointer flex-col items-center px-6 text-center"
          >
            {/* SCENE 0: শ্রী শ্রী প্রজাপতয়ে নমঃ + Sacred Gathchhora Knot + Brass Diya */}
            {scene === 0 && (
              <div
                className="flex flex-1 flex-col items-center justify-between pb-12 pt-14"
                style={{ animation: 'sdFadeUp 0.9s ease both' }}
              >
                <div>
                  <p className="text-[11px] font-bold tracking-[0.25em] text-[#9A6326]">
                    ✦ DAWATLINK ✦
                  </p>
                  <h2
                    className="mt-2.5 text-[24px] font-bold text-[#7C141E]"
                    style={{ fontFamily: '"Noto Serif Bengali", Georgia, serif' }}
                  >
                    শ্রী শ্রী প্রজাপতয়ে নমঃ
                  </h2>
                  <div className="mx-auto mt-2 h-[1.5px] w-28 bg-gradient-to-r from-transparent via-[#C98A3A] to-transparent" />
                </div>

                <div className="my-2">
                  <GathchhoraKnotSvg />
                </div>

                <BrassDiyaSvg />
              </div>
            )}

            {/* SCENE 1: Blooming Peacock Crest + Couple & Parents Introduction */}
            {scene === 1 && (
              <div
                className="flex flex-1 flex-col items-center justify-between pb-10 pt-8"
                style={{ animation: 'sdFadeUp 0.85s ease both' }}
              >
                <div className="w-full max-w-[265px]">
                  <PeacockCrestSvg />
                  <p className="mt-2 text-[11.5px] font-medium leading-relaxed text-[#5C2A1E]">
                    {isBn
                      ? 'আমাদের পরিবারের আশীর্বাদসহ শুভ বিবাহ অনুষ্ঠানে আপনি সাদরে আমন্ত্রিত'
                      : "With the blessings of our families you're invited to the wedding ceremony of"}
                  </p>

                  <div className="mt-4">
                    <div className="text-[28px] font-bold italic leading-tight text-[#8A1B27]">
                      {groom}
                    </div>
                    <div className="mt-1 text-[11.5px] font-medium text-[#6B3B28]">
                      {groomParents}
                    </div>
                  </div>

                  <div className="my-2.5 flex items-center justify-center gap-2 text-[#B87D32]">
                    <span className="h-px w-10 bg-[#C98A3A]/70" />
                    <span className="text-[16px] italic font-bold">&amp;</span>
                    <span className="h-px w-10 bg-[#C98A3A]/70" />
                  </div>

                  <div>
                    <div className="text-[28px] font-bold italic leading-tight text-[#8A1B27]">
                      {bride}
                    </div>
                    <div className="mt-1 text-[11.5px] font-medium text-[#6B3B28]">
                      {brideParents}
                    </div>
                  </div>
                </div>

                <BrassDiyaSvg />
              </div>
            )}

            {/* SCENE 2: Date, Time & Venue over Bride & Groom by Sacred Havan Fire */}
            {scene === 2 && (
              <div
                className="w-full max-w-[275px] pt-7"
                style={{ animation: 'sdFadeUp 0.85s ease both' }}
                onClick={(e) => e.stopPropagation()}
              >
                <PeacockCrestSvg />
                <h3 className="mt-1.5 text-[24px] font-bold italic leading-tight text-[#8A1B27]">
                  {groom} &amp; {bride}
                </h3>

                {/* Horizontal Calendar Bar matching the screen recording */}
                <div className="mt-3 rounded-xl border border-[#C98A3A]/55 bg-[#FFF9F0]/80 px-3 py-2.5 shadow-sm backdrop-blur-[2px]">
                  <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9A6326]">
                    {isBn ? 'শুভ তারিখ ও সময়' : 'SAVE THE DATE'}
                  </div>
                  <div className="mt-1 flex items-center justify-center gap-2 border-y border-[#C98A3A]/45 py-1.5 text-[#5C2018]">
                    <span className="text-[13px] font-bold">{dateDisplay}</span>
                    <span className="text-[#C98A3A]">•</span>
                    <span className="text-[12.5px] font-bold text-[#8A1B27]">{timeDisplay}</span>
                  </div>
                  <div className="mt-1.5 text-[13px] font-bold text-[#5C2018]">
                    {venueName}
                  </div>
                  <div className="text-[11px] font-medium text-[#7A4430]">
                    {venueAddress}
                  </div>
                </div>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#F5D68E] bg-[#8A1B27] px-3.5 py-1.5 text-[11px] font-bold text-[#FFF8EA] shadow-md transition hover:scale-105"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {isBn ? 'Google Maps দেখুন' : 'View on Map'}
                </a>
              </div>
            )}

            {/* SCENE 3: Closing Blessing Finale over Bride & Groom */}
            {scene === 3 && (
              <div
                className="w-full max-w-[270px] pt-8"
                style={{ animation: 'sdFadeUp 0.85s ease both' }}
                onClick={(e) => e.stopPropagation()}
              >
                <PeacockCrestSvg />
                <h3 className="mt-2 text-[26px] font-bold italic leading-tight text-[#8A1B27]">
                  {groom} &amp; {bride}
                </h3>
                <p className="mt-2.5 rounded-xl bg-[#FFF9F0]/75 px-3.5 py-2 text-[13.5px] font-semibold italic leading-relaxed text-[#5C2018] backdrop-blur-[2px]">
                  {isBn
                    ? 'আপনার উপস্থিতি আমাদের এই শুভ দিনটিকে আরও আনন্দময় করে তুলবে।'
                    : 'Your presence will make our day extra special'}
                </p>

                <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F5D68E] bg-[#8A1B27] px-4 py-1.5 text-[11px] font-bold text-[#FFF8EA] shadow-md transition hover:scale-105"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {isBn ? 'আবার দেখুন' : 'Replay Video'}
                  </button>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#8A1B27] bg-[#FFF8EA]/90 px-3.5 py-1.5 text-[11px] font-bold text-[#8A1B27] shadow-sm transition hover:scale-105"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    {isBn ? 'ম্যাপ' : 'Maps'}
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Navigation Bar */}
          <div className="relative z-30 flex items-center justify-between px-3 pb-3">
            <button
              type="button"
              onClick={() => goScene(scene - 1)}
              disabled={scene === 0}
              className="rounded-full border border-[#D4A459]/70 bg-[#5E1118]/80 px-3 py-1 text-[10.5px] font-bold text-[#FFF4DC] disabled:opacity-35"
            >
              {isBn ? '← আগে' : '← Prev'}
            </button>
            <span className="rounded-full bg-[#5E1118]/75 px-2.5 py-0.5 text-[9.5px] font-bold tracking-[0.26em] text-[#F5D68E]">
              DAWATLINK
            </span>
            <button
              type="button"
              onClick={() => (scene < SCENE_DURATIONS.length - 1 ? goScene(scene + 1) : handleReplay())}
              className="rounded-full border border-[#D4A459]/70 bg-[#5E1118]/80 px-3 py-1 text-[10.5px] font-bold text-[#FFF4DC]"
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
