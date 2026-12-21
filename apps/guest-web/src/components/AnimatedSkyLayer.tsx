'use client';

import React from 'react';

interface Props {
  skyImageUrl: string;
}

function FlyingDoveSvg({ color = '#FADCE8', accent = '#D98FB2' }: { color?: string; accent?: string }) {
  return (
    <svg width="34" height="24" viewBox="0 0 36 26" fill="none" aria-hidden="true">
      {/* Flapping Upper Wing */}
      <path
        d="M17 13C13 6 7 2 2 3C6 7 9 11 14 14"
        fill={color}
        stroke={accent}
        strokeWidth="0.9"
        className="animate-wing-flap"
      />
      {/* Body & Tail */}
      <path
        d="M10 16C14 14 21 12 28 11C31 11 33 12 34 13C31 14 28 15 24 16C19 18 14 19 8 19C10 18 10 17 10 16Z"
        fill={color}
        stroke={accent}
        strokeWidth="0.9"
      />
      {/* Back Wing */}
      <path
        d="M18 12C17 7 15 3 12 1C15 5 16 9 17 12"
        fill="#FFF5F8"
        stroke={accent}
        strokeWidth="0.7"
        className="animate-wing-flap"
      />
    </svg>
  );
}

function PastelCloudSvg({
  width = 180,
  opacity = 0.72,
}: {
  width?: number;
  opacity?: number;
}) {
  return (
    <svg
      width={width}
      height={Math.round(width * 0.45)}
      viewBox="0 0 220 100"
      fill="none"
      style={{ opacity }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF8F5" />
          <stop offset="55%" stopColor="#FCE0E8" />
          <stop offset="100%" stopColor="#E6BFE0" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <path
        d="M36 82C18 82 6 71 6 58C6 46 16 36 30 35C35 19 52 8 72 8C91 8 107 18 114 33C121 27 131 24 142 24C164 24 182 39 184 58C199 59 212 67 212 76C212 80 207 82 199 82H36Z"
        fill="url(#cloudGrad)"
      />
    </svg>
  );
}

export function AnimatedSkyLayer({ skyImageUrl }: Props) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none sticky top-0 right-0 left-0 z-0 -mb-[660px] h-[660px] w-full overflow-hidden"
    >
      {/* Calm, still painted sky background (no zooming/bobbing) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${skyImageUrl}')` }}
      />

      {/* One gentle, slow drifting pastel cloud */}
      <div className="animate-cloud-drift-r absolute top-8 left-0 w-full">
        <PastelCloudSvg width={175} opacity={0.45} />
      </div>

      {/* One calm gliding dove */}
      <div className="animate-bird-fly-1 absolute top-24 left-0 w-full">
        <FlyingDoveSvg />
      </div>
    </div>
  );
}
