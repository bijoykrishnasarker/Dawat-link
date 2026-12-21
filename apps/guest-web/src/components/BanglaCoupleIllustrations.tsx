'use client';

import React from 'react';

const INK = '#3E1F16';

/**
 * Shared SVG watercolor/anime gradients & soft filters used across all 7 Bengali couple scenes.
 */
function SharedDefs({ idPrefix }: { idPrefix: string }) {
  return (
    <defs>
      <radialGradient id={`${idPrefix}-skin`} cx="45%" cy="38%" r="62%">
        <stop offset="0%" stopColor="#FFE3C8" />
        <stop offset="65%" stopColor="#F6C39D" />
        <stop offset="100%" stopColor="#E1A37B" />
      </radialGradient>
      <radialGradient id={`${idPrefix}-blush`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F07878" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#F07878" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${idPrefix}-hair`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#4F2F21" />
        <stop offset="50%" stopColor="#351D13" />
        <stop offset="100%" stopColor="#24120B" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-red-sari`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#BE2638" />
        <stop offset="55%" stopColor="#931928" />
        <stop offset="100%" stopColor="#650D18" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-yellow-sari`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F8C63D" />
        <stop offset="55%" stopColor="#E5A214" />
        <stop offset="100%" stopColor="#BA7A06" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-olive-sari`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#85974E" />
        <stop offset="55%" stopColor="#657636" />
        <stop offset="100%" stopColor="#465322" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-cream`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFBF2" />
        <stop offset="65%" stopColor="#F5E8D2" />
        <stop offset="100%" stopColor="#E3CEAE" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F8DF8C" />
        <stop offset="50%" stopColor="#D4A243" />
        <stop offset="100%" stopColor="#A67622" />
      </linearGradient>
      <filter id={`${idPrefix}-soft`} x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#5C2D1E" floodOpacity="0.16" />
      </filter>
    </defs>
  );
}

/**
 * Reusable detailed anime/storybook Bengali Bride head (expressive eyes, lashes, bangs, gajra, maang tikka, jhumkas).
 */
function BrideHead({
  idPrefix,
  cx,
  cy,
  scale = 1,
  expression = 'happy',
  floralCrown = false,
}: {
  idPrefix: string;
  cx: number;
  cy: number;
  scale?: number;
  expression?: 'happy' | 'sparkle' | 'open-mouth';
  floralCrown?: boolean;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Back hair volume + bun */}
      <ellipse cx="-24" cy="8" rx="14" ry="15" fill={`url(#${idPrefix}-hair)`} stroke={INK} strokeWidth="1.8" />
      <ellipse cx="0" cy="-4" rx="28" ry="27" fill={`url(#${idPrefix}-hair)`} stroke={INK} strokeWidth="1.9" />

      {/* White Jasmine Gajra flowers tucked in bun */}
      <g fill="#FFFDF8" stroke="#A68B6B" strokeWidth="0.9">
        <circle cx="-30" cy="4" r="4.8" />
        <circle cx="-27" cy="12" r="5" />
        <circle cx="-21" cy="18" r="4.8" />
        <circle cx="-13" cy="21" r="4.2" />
        <circle cx="-24" cy="7" r="4.2" />
        <circle cx="-18" cy="13" r="4" />
      </g>
      <g fill="#F4C95D">
        <circle cx="-30" cy="4" r="1.2" />
        <circle cx="-27" cy="12" r="1.2" />
        <circle cx="-21" cy="18" r="1.2" />
        <circle cx="-13" cy="21" r="1.1" />
      </g>

      {/* Soft Face contour (anime chin & cheeks) */}
      <path
        d="M-21 -6 C-22 14, -12 24, 2 24 C16 24, 24 14, 23 -6 C22 -22, 12 -27, 0 -27 C-12 -27, -20 -20, -21 -6 Z"
        fill={`url(#${idPrefix}-skin)`}
        stroke={INK}
        strokeWidth="1.9"
      />

      {/* Ear + Detailed Gold Jhumka Earring with pearl drops */}
      <ellipse cx="-21" cy="5" rx="4.2" ry="5.5" fill={`url(#${idPrefix}-skin)`} stroke={INK} strokeWidth="1.6" />
      <circle cx="-22" cy="10" r="2.8" fill={`url(#${idPrefix}-gold)`} stroke={INK} strokeWidth="1" />
      <path d="M-26 13 L-18 13 L-19.5 19 L-24.5 19 Z" fill={`url(#${idPrefix}-gold)`} stroke={INK} strokeWidth="0.9" />
      <circle cx="-24" cy="20.5" r="1.2" fill="#FFFDF8" />
      <circle cx="-22" cy="21" r="1.2" fill="#FFFDF8" />
      <circle cx="-20" cy="20.5" r="1.2" fill="#FFFDF8" />

      {/* Layered Anime Hair Bangs & Side Locks */}
      <path
        d="M-24 -6 C-24 -26, -8 -32, 4 -30 C18 -28, 26 -16, 25 -2 C21 -12, 13 -16, 3 -14 C-4 -18, -14 -14, -19 -2 C-20 4, -22 12, -24 18 Z"
        fill={`url(#${idPrefix}-hair)`}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Hair glossy anime highlight */}
      <path d="M-12 -21 Q0 -26 12 -19" stroke="#7A523F" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      {/* Side wisps framing face */}
      <path d="M23 -2 C25 6, 24 14, 20 19" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />

      {/* Optional Marigold Floral Crown for Holud */}
      {floralCrown && (
        <g stroke={INK} strokeWidth="1">
          <circle cx="-18" cy="-19" r="5" fill="#F59E0B" />
          <circle cx="-8" cy="-25" r="5.5" fill="#FBBF24" />
          <circle cx="3" cy="-26" r="5.5" fill="#EA580C" />
          <circle cx="14" cy="-22" r="5" fill="#F59E0B" />
          <circle cx="22" cy="-15" r="4.5" fill="#FBBF24" />
        </g>
      )}

      {/* Gold Maang Tikka + Maroon Bindi */}
      <path d="M2 -25 L2 -15" stroke={`url(#${idPrefix}-gold)`} strokeWidth="1.6" />
      <circle cx="2" cy="-13" r="3.4" fill={`url(#${idPrefix}-gold)`} stroke={INK} strokeWidth="0.9" />
      <circle cx="2" cy="-13" r="1.2" fill="#B91C1C" />
      <ellipse cx="2" cy="-6" rx="1.6" ry="2.2" fill="#9E1F2E" />

      {/* Delicate Eyebrows */}
      <path d="M-12 -5 Q-7 -8 -3 -5.5" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M7 -5.5 Q12 -8 16 -5" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />

      {/* Expressive Anime Eyes */}
      {expression === 'happy' ? (
        <>
          <path d="M-12 2 Q-7 -3.5 -2 2" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M-13 1 L-15 -1" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M7 2 Q12 -3.5 17 2" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M18 1 L20 -1" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* Left Anime Eye */}
          <ellipse cx="-7" cy="2" rx="4.4" ry="5" fill="#2A140E" />
          <ellipse cx="-7" cy="3.2" rx="2.6" ry="2.2" fill="#593122" />
          <circle cx="-8.5" cy="0.2" r="1.7" fill="#FFFFFF" />
          <circle cx="-5.3" cy="3.8" r="0.8" fill="#FFFFFF" />
          <path d="M-12 -1 Q-7 -4 -2 -1" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          {/* Right Anime Eye */}
          <ellipse cx="12" cy="2" rx="4.4" ry="5" fill="#2A140E" />
          <ellipse cx="12" cy="3.2" rx="2.6" ry="2.2" fill="#593122" />
          <circle cx="10.5" cy="0.2" r="1.7" fill="#FFFFFF" />
          <circle cx="13.7" cy="3.8" r="0.8" fill="#FFFFFF" />
          <path d="M7 -1 Q12 -4 17 -1" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {/* Subtle Nose */}
      <path d="M2 5 Q3.5 7 2 8.5" stroke="#C58863" strokeWidth="1.4" strokeLinecap="round" />

      {/* Airbrushed Rosy Cheeks */}
      <ellipse cx="-12" cy="10" rx="6.5" ry="4" fill={`url(#${idPrefix}-blush)`} />
      <ellipse cx="15" cy="10" rx="6.5" ry="4" fill={`url(#${idPrefix}-blush)`} />

      {/* Smile / Expression */}
      {expression === 'open-mouth' ? (
        <ellipse cx="3" cy="14" rx="4" ry="3.4" fill="#B91C1C" stroke={INK} strokeWidth="1.4" />
      ) : (
        <path d="M-2 13 Q3 18 8 13" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      )}
    </g>
  );
}

/**
 * Reusable detailed anime/storybook Bengali Groom head (fluffy wavy hair, round glasses with glare, warm eyes, light beard).
 */
function GroomHead({
  idPrefix,
  cx,
  cy,
  scale = 1,
  haldiCheeks = false,
}: {
  idPrefix: string;
  cx: number;
  cy: number;
  scale?: number;
  haldiCheeks?: boolean;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Ears */}
      <ellipse cx="-24" cy="4" rx="4.8" ry="6" fill={`url(#${idPrefix}-skin)`} stroke={INK} strokeWidth="1.7" />
      <ellipse cx="24" cy="4" rx="4.8" ry="6" fill={`url(#${idPrefix}-skin)`} stroke={INK} strokeWidth="1.7" />

      {/* Fluffy Tousled Anime Hair Back */}
      <path
        d="M-26 2 C-32 -14, -22 -32, -4 -33 C8 -38, 24 -30, 29 -16 C34 -6, 30 6, 25 10 L-25 10 Z"
        fill={`url(#${idPrefix}-hair)`}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Face Contour */}
      <path
        d="M-22 -6 C-22 14, -12 24, 0 25 C12 24, 22 14, 22 -6 C22 -22, 12 -27, 0 -27 C-12 -27, -22 -22, -22 -6 Z"
        fill={`url(#${idPrefix}-skin)`}
        stroke={INK}
        strokeWidth="1.9"
      />

      {/* Wavy Anime Forehead Curls */}
      <path
        d="M-23 -6 C-20 -20, -10 -24, -4 -17 C0 -25, 11 -24, 15 -14 C19 -20, 24 -14, 23 -4 C26 -16, 18 -30, 0 -30 C-18 -30, -26 -18, -23 -6 Z"
        fill={`url(#${idPrefix}-hair)`}
        stroke={INK}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Hair sheen */}
      <path d="M-12 -24 Q0 -29 14 -22" stroke="#7A523F" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />

      {/* Eyebrows */}
      <path d="M-15 -7 Q-10 -10 -5 -7.5" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <path d="M5 -7.5 Q10 -10 15 -7" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />

      {/* Expressive Warm Anime Eyes behind Glasses */}
      <ellipse cx="-10" cy="1" rx="3.8" ry="4.4" fill="#2A140E" />
      <circle cx="-11.2" cy="-0.4" r="1.4" fill="#FFFFFF" />
      <ellipse cx="10" cy="1" rx="3.8" ry="4.4" fill="#2A140E" />
      <circle cx="8.8" cy="-0.4" r="1.4" fill="#FFFFFF" />

      {/* Round Wire-Rimmed Glasses with subtle reflection */}
      <circle cx="-10" cy="1" r="8.5" fill="rgba(255,252,245,0.32)" stroke="#5A3928" strokeWidth="1.8" />
      <circle cx="10" cy="1" r="8.5" fill="rgba(255,252,245,0.32)" stroke="#5A3928" strokeWidth="1.8" />
      <path d="M-1.5 1 Q0 -1 1.5 1" stroke="#5A3928" strokeWidth="1.8" />
      <path d="M-14 -3 L-11 -5 M6 -3 L9 -5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />

      {/* Nose */}
      <path d="M0 4 Q1.5 6.5 0 8" stroke="#C58863" strokeWidth="1.4" strokeLinecap="round" />

      {/* Rosy / Haldi Cheeks */}
      <ellipse
        cx="-14"
        cy="10"
        rx="6"
        ry="3.5"
        fill={haldiCheeks ? '#F59E0B' : `url(#${idPrefix}-blush)`}
        opacity={haldiCheeks ? 0.78 : 1}
      />
      <ellipse
        cx="14"
        cy="10"
        rx="6"
        ry="3.5"
        fill={haldiCheeks ? '#F59E0B' : `url(#${idPrefix}-blush)`}
        opacity={haldiCheeks ? 0.78 : 1}
      />

      {/* Soft Trimmed Beard Contour & Warm Smile */}
      <path
        d="M-17 12 C-14 23, -6 25, 0 25 C6 25, 14 23, 17 12 C13 19, 6 21, 0 21 C-6 21, -13 19, -17 12 Z"
        fill="#4A2E20"
        opacity="0.32"
      />
      <path d="M-6 13 Q0 18.5 6 13" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
    </g>
  );
}

/**
 * 1. Cover Page: Cute Anime Bengali Bride (Red Banarasi Sari + Gajra) & Groom (Cream Panjabi + Red Shawl + Glasses)
 *    peeking over the top edge of the stitched cream envelope!
 */
export function PeekingCoupleSvg({ className = 'w-64 h-36' }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 155" className={className} fill="none" aria-hidden="true">
      <SharedDefs idPrefix="peek" />

      {/* Subtle sparkling hearts/stars */}
      <text x="28" y="34" fontSize="13" fill="#D4A243" opacity="0.85">✦</text>
      <text x="266" y="30" fontSize="12" fill="#D4A243" opacity="0.85">✦</text>

      {/* === BRIDE (Left) === */}
      <g filter="url(#peek-soft)">
        {/* Flowing Red Banarasi Veil (Anchol) */}
        <path
          d="M42 146 C38 84, 52 28, 92 24 C124 22, 138 56, 140 100 L142 146 Z"
          fill="url(#peek-red-sari)"
          stroke={INK}
          strokeWidth="2.1"
        />
        {/* Zari Gold Border along veil */}
        <path
          d="M47 142 C45 86, 56 34, 92 29"
          stroke="url(#peek-gold)"
          strokeWidth="4.2"
          strokeDasharray="5 3"
          strokeLinecap="round"
        />
        {/* Scattered gold zari buti dots */}
        <circle cx="58" cy="108" r="2" fill="#F6D576" />
        <circle cx="64" cy="128" r="2" fill="#F6D576" />
        <circle cx="128" cy="112" r="2" fill="#F6D576" />

        {/* Detailed Anime Bride Head */}
        <BrideHead idPrefix="peek" cx={96} cy={72} scale={1.02} expression="happy" />

        {/* Red Banarasi Blouse & Gold-Embroidered Sari Drape */}
        <path
          d="M64 146 C66 112, 78 100, 98 100 C118 100, 130 112, 134 146 Z"
          fill="url(#peek-red-sari)"
          stroke={INK}
          strokeWidth="2"
        />
        <path d="M70 144 L118 106" stroke="url(#peek-gold)" strokeWidth="4" strokeLinecap="round" />
        {/* Layered Gold Necklace */}
        <path d="M84 102 Q98 114 112 102" stroke="url(#peek-gold)" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="98" cy="111" r="2.6" fill="#F6D576" stroke={INK} strokeWidth="0.9" />

        {/* Shy finger near lip + peeking hand with red/gold bangles */}
        <ellipse cx="76" cy="142" rx="9" ry="7" fill="url(#peek-skin)" stroke={INK} strokeWidth="1.8" />
        <path d="M114 128 C114 116, 118 102, 115 96" stroke="url(#peek-skin)" strokeWidth="7" strokeLinecap="round" />
        <path d="M114 128 C114 116, 118 102, 115 96" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M108 134 L121 134" stroke="url(#peek-gold)" strokeWidth="3" strokeLinecap="round" />
        <path d="M108 138 L121 138" stroke="#B91C1C" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* === GROOM (Right) === */}
      <g filter="url(#peek-soft)">
        {/* Cream Silk Panjabi + Red Embroidered Uttorio */}
        <path
          d="M164 146 C166 108, 182 96, 206 96 C230 96, 248 108, 252 146 Z"
          fill="url(#peek-cream)"
          stroke={INK}
          strokeWidth="2.1"
        />
        {/* Mandarin Collar & Gold Placket */}
        <path d="M194 98 Q206 105 218 98" stroke="url(#peek-gold)" strokeWidth="3" strokeLinecap="round" />
        <path d="M206 104 L206 138" stroke="url(#peek-gold)" strokeWidth="2.2" strokeDasharray="3 4" />
        {/* Draped Red Zari Uttorio */}
        <path d="M178 99 L191 99 L195 146 L176 146 Z" fill="url(#peek-red-sari)" stroke={INK} strokeWidth="1.7" />
        <path d="M220 99 L233 99 L237 146 L218 146 Z" fill="url(#peek-red-sari)" stroke={INK} strokeWidth="1.7" />
        <path d="M184 104 L186 142 M226 104 L228 142" stroke="url(#peek-gold)" strokeWidth="2" strokeDasharray="3 3" />

        {/* Detailed Anime Groom Head */}
        <GroomHead idPrefix="peek" cx={206} cy={66} scale={1.04} />

        {/* Peeking hand on envelope + hand adjusting glasses */}
        <ellipse cx="182" cy="142" rx="9" ry="7" fill="url(#peek-skin)" stroke={INK} strokeWidth="1.8" />
        <ellipse cx="232" cy="72" rx="6.5" ry="6.5" fill="url(#peek-skin)" stroke={INK} strokeWidth="1.7" />
      </g>
    </svg>
  );
}

/**
 * 2. Sitting Couple: Perched right on top of the "দুই পরিবারের পক্ষ থেকে" stitched card with legs dangling!
 */
export function SittingCoupleSvg({ className = 'w-60 h-48' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 215" className={className} fill="none" aria-hidden="true">
      <SharedDefs idPrefix="sit" />

      {/* === BRIDE (Left, seated in Red Banarasi Sari) === */}
      <g filter="url(#sit-soft)">
        {/* Flowing Veil */}
        <path
          d="M66 36 C48 64, 50 124, 58 152 L126 152 C132 120, 126 68, 112 36 Z"
          fill="url(#sit-red-sari)"
          stroke={INK}
          strokeWidth="2"
        />
        <path d="M62 48 C56 84, 58 124, 63 148" stroke="url(#sit-gold)" strokeWidth="3.2" strokeDasharray="4 3" />

        <BrideHead idPrefix="sit" cx={92} cy={58} scale={0.82} expression="sparkle" />

        {/* Seated Sari Body & Pleated Drape */}
        <path
          d="M66 152 C66 112, 76 82, 94 82 C112 82, 124 110, 124 152 Z"
          fill="url(#sit-red-sari)"
          stroke={INK}
          strokeWidth="2"
        />
        <path d="M70 132 L118 98" stroke="url(#sit-gold)" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M72 148 L120 148" stroke="url(#sit-gold)" strokeWidth="4" strokeDasharray="5 2" />
        <circle cx="88" cy="134" r="1.8" fill="#F6D576" />
        <circle cx="106" cy="126" r="1.8" fill="#F6D576" />

        {/* Hands gently clasped in lap */}
        <ellipse cx="94" cy="118" rx="10" ry="6" fill="url(#sit-skin)" stroke={INK} strokeWidth="1.6" />
        <path d="M84 114 L90 114 M98 114 L104 114" stroke="url(#sit-gold)" strokeWidth="2.4" />

        {/* Dangling feet with Alta & Gold Nupur */}
        <ellipse cx="85" cy="169" rx="6" ry="11" fill="url(#sit-skin)" stroke={INK} strokeWidth="1.8" />
        <ellipse cx="104" cy="169" rx="6" ry="11" fill="url(#sit-skin)" stroke={INK} strokeWidth="1.8" />
        <path d="M80 161 L90 161 M99 161 L109 161" stroke="url(#sit-gold)" strokeWidth="2.4" />
        <path d="M81 177 Q85 181 89 177 M100 177 Q104 181 108 177" stroke="#C81E32" strokeWidth="2.4" />
      </g>

      {/* === GROOM (Right, seated in Cream Panjabi + Dhuti + Red Shawl) === */}
      <g filter="url(#sit-soft)">
        <GroomHead idPrefix="sit" cx={180} cy={52} scale={0.84} />

        {/* Seated Cream Panjabi */}
        <path
          d="M148 144 L156 76 C166 71, 194 71, 204 76 L214 144 Z"
          fill="url(#sit-cream)"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Red Embroidered Uttorio */}
        <path d="M161 75 L172 75 L174 140 L159 140 Z" fill="url(#sit-red-sari)" stroke={INK} strokeWidth="1.6" />
        <path d="M188 75 L199 75 L203 140 L188 140 Z" fill="url(#sit-red-sari)" stroke={INK} strokeWidth="1.6" />
        <path d="M166 80 L166 135 M194 80 L195 135" stroke="url(#sit-gold)" strokeWidth="1.8" strokeDasharray="3 3" />

        {/* Pleated Dhuti / Pajama legs dangling */}
        <path d="M158 142 L164 178 L180 178 L178 142 Z" fill="url(#sit-cream)" stroke={INK} strokeWidth="1.8" />
        <path d="M182 142 L186 178 L202 178 L202 142 Z" fill="url(#sit-cream)" stroke={INK} strokeWidth="1.8" />
        {/* Traditional Embroidered Nagra Mojari Shoes */}
        <ellipse cx="173" cy="185" rx="9" ry="6" fill="#8C4828" stroke={INK} strokeWidth="1.8" />
        <ellipse cx="195" cy="185" rx="9" ry="6" fill="#8C4828" stroke={INK} strokeWidth="1.8" />
        <path d="M168 184 Q173 181 178 184 M190 184 Q195 181 200 184" stroke="url(#sit-gold)" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

/**
 * 3. গায়ে হলুদ (Holud): Bride in Yellow Marigold Sari + Floral Crown & Groom in Cream Panjabi/Dhuti + Yellow Uttorio
 */
export function HoludCoupleSvg({ className = 'w-52 h-44' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 195" className={className} fill="none" aria-hidden="true">
      <SharedDefs idPrefix="holud" />

      {/* Drifting Marigold Petals */}
      <ellipse cx="28" cy="40" rx="5" ry="3" fill="#F59E0B" transform="rotate(-25 28 40)" />
      <ellipse cx="232" cy="48" rx="4.5" ry="2.8" fill="#EA580C" transform="rotate(20 232 48)" />
      <ellipse cx="40" cy="166" rx="4" ry="2.5" fill="#FBBF24" transform="rotate(15 40 166)" />
      <ellipse cx="222" cy="162" rx="4.5" ry="2.8" fill="#F59E0B" transform="rotate(-18 222 162)" />

      {/* BRIDE in Yellow Marigold Sari */}
      <g filter="url(#holud-soft)">
        <BrideHead idPrefix="holud" cx={86} cy={52} scale={0.78} expression="happy" floralCrown />
        {/* Draped Yellow Sari */}
        <path
          d="M58 166 L68 74 C76 70, 96 70, 104 74 L114 166 Z"
          fill="url(#holud-yellow-sari)"
          stroke={INK}
          strokeWidth="2"
        />
        {/* Sari pleats & orange-gold border */}
        <path d="M64 118 L106 84" stroke="#B45309" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M60 158 L112 158" stroke="#B45309" strokeWidth="4" strokeDasharray="5 2" />
        <path d="M84 114 L82 156 M92 114 L94 156" stroke="#C2820A" strokeWidth="1.4" opacity="0.7" />
        {/* Floral garland around neck */}
        <path d="M74 74 Q86 88 98 74" stroke="#EA580C" strokeWidth="4" strokeDasharray="3 2" strokeLinecap="round" />
        {/* Bare feet with alta */}
        <ellipse cx="78" cy="172" rx="6" ry="3.8" fill="url(#holud-skin)" stroke={INK} strokeWidth="1.5" />
        <ellipse cx="96" cy="172" rx="6" ry="3.8" fill="url(#holud-skin)" stroke={INK} strokeWidth="1.5" />
      </g>

      {/* GROOM in Cream Panjabi + Dhuti + Yellow Uttorio */}
      <g filter="url(#holud-soft)">
        <GroomHead idPrefix="holud" cx={174} cy={46} scale={0.8} haldiCheeks />
        {/* Cream Panjabi */}
        <path
          d="M146 132 L154 68 C164 64, 186 64, 196 68 L204 132 Z"
          fill="url(#holud-cream)"
          stroke={INK}
          strokeWidth="2"
        />
        {/* Yellow Uttorio */}
        <path d="M158 67 L168 67 L170 126 L156 126 Z" fill="url(#holud-yellow-sari)" stroke={INK} strokeWidth="1.5" />
        <path d="M182 67 L192 67 L194 126 L180 126 Z" fill="url(#holud-yellow-sari)" stroke={INK} strokeWidth="1.5" />
        {/* Pleated Dhuti */}
        <path d="M154 132 L156 168 L172 168 L174 132 Z" fill="url(#holud-cream)" stroke={INK} strokeWidth="1.8" />
        <path d="M174 132 L176 168 L192 168 L194 132 Z" fill="url(#holud-cream)" stroke={INK} strokeWidth="1.8" />
        <path d="M164 134 L164 164 M184 134 L184 164" stroke="#D5BC98" strokeWidth="1.5" />
        {/* Nagra Shoes */}
        <ellipse cx="164" cy="173" rx="8" ry="4.5" fill="#92400E" stroke={INK} strokeWidth="1.6" />
        <ellipse cx="185" cy="173" rx="8" ry="4.5" fill="#92400E" stroke={INK} strokeWidth="1.6" />
      </g>
    </svg>
  );
}

/**
 * 4. মেহেদি (Mehendi): Bride in Olive-Green Sari with Mehendi hands sitting on floral mat,
 *    Groom in Cream Panjabi + Olive Uttorio feeding her a Roshogolla sweet!
 */
export function MehendiCoupleSvg({ className = 'w-56 h-44' }: { className?: string }) {
  return (
    <svg viewBox="0 0 270 195" className={className} fill="none" aria-hidden="true">
      <SharedDefs idPrefix="meh" />

      {/* Embroidered Round Floor Mat */}
      <ellipse cx="135" cy="162" rx="102" ry="20" fill="#EFE4CC" stroke={INK} strokeWidth="2" />
      <ellipse cx="135" cy="160" rx="92" ry="14" stroke="url(#meh-gold)" strokeWidth="1.8" strokeDasharray="5 3" />

      {/* BRIDE (Left, Olive-Green Sari) */}
      <g filter="url(#meh-soft)">
        <BrideHead idPrefix="meh" cx={86} cy={72} scale={0.78} expression="open-mouth" />
        <path
          d="M52 158 C56 116, 68 92, 88 92 C108 92, 120 124, 126 158 Z"
          fill="url(#meh-olive-sari)"
          stroke={INK}
          strokeWidth="2"
        />
        <path d="M60 150 L108 110" stroke="url(#meh-gold)" strokeWidth="3" strokeLinecap="round" />
        {/* Raised Mehendi-decorated Hands */}
        <ellipse cx="76" cy="112" rx="6" ry="8" fill="url(#meh-skin)" stroke="#7C2D12" strokeWidth="1.6" />
        <ellipse cx="98" cy="110" rx="6" ry="8" fill="url(#meh-skin)" stroke="#7C2D12" strokeWidth="1.6" />
        <circle cx="76" cy="112" r="2" fill="#8B2E12" />
        <circle cx="98" cy="110" r="2" fill="#8B2E12" />
      </g>

      {/* GROOM (Right, Cream Panjabi + Olive Uttorio feeding sweet) */}
      <g filter="url(#meh-soft)">
        <GroomHead idPrefix="meh" cx={182} cy={66} scale={0.8} />
        <path
          d="M148 160 C150 116, 162 92, 184 92 C206 92, 220 118, 222 160 Z"
          fill="url(#meh-cream)"
          stroke={INK}
          strokeWidth="2"
        />
        <path d="M162 93 L172 93 L174 152 L160 152 Z" fill="url(#meh-olive-sari)" stroke={INK} strokeWidth="1.5" />
        <path d="M192 93 L202 93 L204 152 L190 152 Z" fill="url(#meh-olive-sari)" stroke={INK} strokeWidth="1.5" />
        {/* Arm feeding white Roshogolla sweet */}
        <path d="M158 112 L106 86" stroke="url(#meh-cream)" strokeWidth="10" strokeLinecap="round" />
        <path d="M158 112 L106 86" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="101" cy="84" r="5" fill="#FFFDF8" stroke={INK} strokeWidth="1.5" />
        {/* Gold Bowl of Sweets */}
        <path d="M170 132 Q184 148 198 132 Z" fill="url(#meh-gold)" stroke={INK} strokeWidth="1.6" />
        <circle cx="179" cy="130" r="3.6" fill="#FFFDF8" stroke={INK} strokeWidth="1.1" />
        <circle cx="188" cy="130" r="3.6" fill="#FFFDF8" stroke={INK} strokeWidth="1.1" />
      </g>
    </svg>
  );
}

/**
 * 5. আকদ (Akd): Bride & Groom seated at wooden table signing the Kabinnama!
 */
export function AkdCoupleSvg({ className = 'w-56 h-44' }: { className?: string }) {
  return (
    <svg viewBox="0 0 270 190" className={className} fill="none" aria-hidden="true">
      <SharedDefs idPrefix="akd" />

      {/* BRIDE (Left, Red Banarasi Sari) */}
      <g filter="url(#akd-soft)">
        <path d="M48 136 C46 84, 56 32, 84 28 C108 28, 118 68, 118 136 Z" fill="url(#akd-red-sari)" stroke={INK} strokeWidth="2" />
        <path d="M54 48 C58 32, 102 30, 110 50" stroke="url(#akd-gold)" strokeWidth="3" strokeDasharray="4 2" />
        <BrideHead idPrefix="akd" cx={84} cy={58} scale={0.78} expression="sparkle" />
      </g>

      {/* GROOM (Right, Cream Panjabi + Red Shawl) */}
      <g filter="url(#akd-soft)">
        <GroomHead idPrefix="akd" cx={182} cy={52} scale={0.8} />
        <path d="M152 136 L160 74 C170 70, 192 70, 202 74 L210 136 Z" fill="url(#akd-cream)" stroke={INK} strokeWidth="2" />
        <path d="M164 74 L174 74 L176 130 L162 130 Z" fill="url(#akd-red-sari)" stroke={INK} strokeWidth="1.5" />
        <path d="M188 74 L198 74 L200 130 L186 130 Z" fill="url(#akd-red-sari)" stroke={INK} strokeWidth="1.5" />
      </g>

      {/* Carved Wooden Desk + Open Kabinnama Register */}
      <g transform="translate(56, 110)" filter="url(#akd-soft)">
        <rect x="0" y="10" width="158" height="16" rx="4" fill="#B87A44" stroke={INK} strokeWidth="2" />
        <rect x="10" y="26" width="12" height="38" rx="2" fill="#9A6232" stroke={INK} strokeWidth="2" />
        <rect x="136" y="26" width="12" height="38" rx="2" fill="#9A6232" stroke={INK} strokeWidth="2" />
        {/* Open Kabinnama Book */}
        <path d="M40 10 Q58 0 79 10 Q100 0 118 10 L118 16 L40 16 Z" fill="#FFFDF8" stroke={INK} strokeWidth="1.7" />
        <line x1="79" y1="10" x2="79" y2="16" stroke={INK} strokeWidth="1.2" />
        {/* Golden Pen in Groom's hand */}
        <path d="M98 -4 L84 9" stroke="url(#akd-gold)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="99" cy="-4" r="5" fill="url(#akd-skin)" stroke={INK} strokeWidth="1.5" />
      </g>
    </svg>
  );
}

/**
 * 6. রিসেপশন (Reception): Bride in Red Banarasi Sari walking happily ahead,
 *    Groom in Cream Panjabi/Dhuti carrying a tall stack of wrapped Tatta gift boxes!
 */
export function ReceptionCoupleSvg({ className = 'w-56 h-48' }: { className?: string }) {
  return (
    <svg viewBox="0 0 270 205" className={className} fill="none" aria-hidden="true">
      <SharedDefs idPrefix="rec" />

      {/* GROOM (Left, carrying stacked wedding gift boxes) */}
      <g filter="url(#rec-soft)">
        <GroomHead idPrefix="rec" cx={64} cy={78} scale={0.68} />
        <path d="M46 150 L52 94 L76 94 L82 150 Z" fill="url(#rec-cream)" stroke={INK} strokeWidth="1.9" />
        <path d="M54 94 L62 94 L64 142 L52 142 Z" fill="url(#rec-red-sari)" stroke={INK} strokeWidth="1.4" />
        {/* Walking Dhuti legs */}
        <path d="M56 150 L42 178" stroke="url(#rec-cream)" strokeWidth="9" strokeLinecap="round" />
        <path d="M56 150 L42 178" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M72 150 L88 178" stroke="url(#rec-cream)" strokeWidth="9" strokeLinecap="round" />
        <path d="M72 150 L88 178" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="42" cy="181" rx="7" ry="4" fill="#8B4A2B" stroke={INK} strokeWidth="1.6" />
        <ellipse cx="90" cy="181" rx="7" ry="4" fill="#8B4A2B" stroke={INK} strokeWidth="1.6" />

        {/* Tall Stack of 4 Wrapped Wedding Gift / Tatta Boxes */}
        <g transform="translate(78, 18)">
          <rect x="2" y="92" width="48" height="25" rx="4" fill="#F3D8A8" stroke={INK} strokeWidth="1.8" />
          <path d="M26 92 L26 117 M2 104 L50 104" stroke="#9E1F2E" strokeWidth="3.2" />

          <rect x="4" y="65" width="46" height="25" rx="4" fill="#E8C284" stroke={INK} strokeWidth="1.8" />
          <path d="M27 65 L27 90 M4 77 L50 77" stroke="#9E1F2E" strokeWidth="3.2" />

          <rect x="0" y="38" width="48" height="25" rx="4" fill="#F6DFB6" stroke={INK} strokeWidth="1.8" />
          <path d="M24 38 L24 63 M0 50 L48 50" stroke="#9E1F2E" strokeWidth="3.2" />

          <rect x="6" y="13" width="42" height="23" rx="4" fill="#E5BA73" stroke={INK} strokeWidth="1.8" />
          <path d="M27 13 L27 36 M6 24 L48 24" stroke="#9E1F2E" strokeWidth="3.2" />
          <path d="M18 13 Q27 0 36 13" stroke="#9E1F2E" strokeWidth="2.8" fill="none" />
        </g>
      </g>

      {/* BRIDE (Right, walking happily pointing ahead) */}
      <g filter="url(#rec-soft)">
        <path d="M164 62 C156 90, 156 146, 164 176 L216 176 C218 138, 214 90, 206 62 Z" fill="url(#rec-red-sari)" stroke={INK} strokeWidth="2" />
        <path d="M166 168 L214 168" stroke="url(#rec-gold)" strokeWidth="3.6" strokeDasharray="4 2" />
        <BrideHead idPrefix="rec" cx={188} cy={74} scale={0.72} expression="happy" />
        {/* Pointing arm ahead */}
        <path d="M206 102 L238 90" stroke="url(#rec-skin)" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M206 102 L238 90" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        {/* Walking feet */}
        <ellipse cx="176" cy="182" rx="6.5" ry="3.8" fill="url(#rec-skin)" stroke={INK} strokeWidth="1.5" />
        <ellipse cx="206" cy="182" rx="6.5" ry="3.8" fill="url(#rec-skin)" stroke={INK} strokeWidth="1.5" />
      </g>
    </svg>
  );
}

/**
 * 7. কিছু মুহূর্ত (Moments): Couple holding an ornate Golden Picture Frame around their smiling faces!
 */
export function MomentsFrameCoupleSvg({ className = 'w-52 h-48' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 210" className={className} fill="none" aria-hidden="true">
      <SharedDefs idPrefix="mom" />

      {/* Standing Bodies below golden frame */}
      <g transform="translate(60, 96)" filter="url(#mom-soft)">
        {/* Bride Red Banarasi Sari */}
        <path d="M8 94 L14 8 L62 8 L66 94 Z" fill="url(#mom-red-sari)" stroke={INK} strokeWidth="2" />
        <path d="M10 88 L64 88" stroke="url(#mom-gold)" strokeWidth="3.8" strokeDasharray="4 2" />
        <path d="M14 62 L60 22" stroke="url(#mom-gold)" strokeWidth="2.8" />
        {/* Groom Cream Panjabi + Red Shawl + Dhuti */}
        <path d="M68 66 L72 8 L122 8 L126 66 Z" fill="url(#mom-cream)" stroke={INK} strokeWidth="2" />
        <path d="M78 8 L88 8 L89 62 L77 62 Z" fill="url(#mom-red-sari)" stroke={INK} strokeWidth="1.5" />
        <path d="M104 8 L114 8 L115 62 L103 62 Z" fill="url(#mom-red-sari)" stroke={INK} strokeWidth="1.5" />
        <path d="M76 66 L78 94 L96 94 L96 66 Z" fill="url(#mom-cream)" stroke={INK} strokeWidth="1.8" />
        <path d="M98 66 L98 94 L116 94 L118 66 Z" fill="url(#mom-cream)" stroke={INK} strokeWidth="1.8" />
        <ellipse cx="87" cy="99" rx="7.5" ry="4.5" fill="#8B4A2B" stroke={INK} strokeWidth="1.6" />
        <ellipse cx="108" cy="99" rx="7.5" ry="4.5" fill="#8B4A2B" stroke={INK} strokeWidth="1.6" />
      </g>

      {/* Ornate Baroque Golden Picture Frame */}
      <g transform="translate(48, 18)" filter="url(#mom-soft)">
        <rect x="0" y="0" width="164" height="88" rx="10" fill="url(#mom-gold)" stroke={INK} strokeWidth="2.3" />
        <rect x="13" y="12" width="138" height="64" rx="5" fill="#FFFDF8" stroke={INK} strokeWidth="1.8" />
        {/* Corner carved rosettes */}
        <circle cx="9" cy="9" r="6" fill="#F8DF8C" stroke={INK} strokeWidth="1.5" />
        <circle cx="155" cy="9" r="6" fill="#F8DF8C" stroke={INK} strokeWidth="1.5" />
        <circle cx="9" cy="79" r="6" fill="#F8DF8C" stroke={INK} strokeWidth="1.5" />
        <circle cx="155" cy="79" r="6" fill="#F8DF8C" stroke={INK} strokeWidth="1.5" />

        {/* Detailed Anime Bride & Groom smiling inside the frame */}
        <BrideHead idPrefix="mom" cx={56} cy={47} scale={0.72} expression="sparkle" />
        <GroomHead idPrefix="mom" cx={108} cy={45} scale={0.74} />
      </g>
    </svg>
  );
}
