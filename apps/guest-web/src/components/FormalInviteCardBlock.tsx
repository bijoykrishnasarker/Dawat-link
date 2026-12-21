'use client';

import React from 'react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  accentColor?: string;
  inkColor?: string;
  surfaceClassName?: string;
  borderColor?: string;
}

/**
 * Standard Formal Inside-Card Invitation Format used across all templates:
 * Groom's Parents -> CORDIALLY INVITE YOU TO -> Event Title ->
 * Groom Name -> WITH -> Bride Name -> Bride's Parents ->
 * Date | Time -> Venue
 */
export function FormalInviteCardBlock({
  event,
  locale,
  accentColor = '#8E5A2B',
  inkColor = '#3E2216',
  surfaceClassName = 'bg-[#FCF6EB]',
  borderColor = '#C9A878',
}: Props) {
  const groomParents = event.groomParents?.trim() || event.hostFamilyLine?.trim();
  const brideParents = event.brideParents?.trim();
  const evTitle =
    locale === 'bn'
      ? event.eventTitleBn || event.eventTitle || 'শুভ বিবাহ'
      : event.eventTitle || 'WEDDING';

  return (
    <div
      className={`rounded-2xl border px-5 py-6 text-center shadow-xs ${surfaceClassName}`}
      style={{ borderColor, color: inkColor }}
    >
      {groomParents ? (
        <p className="text-xs font-semibold opacity-90">{groomParents}</p>
      ) : null}

      <p
        className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em]"
        style={{ color: accentColor }}
      >
        {locale === 'bn' ? 'আন্তরিকভাবে আমন্ত্রণ জানাচ্ছি' : 'CORDIALLY INVITE YOU TO'}
      </p>

      <p
        className="mt-2 text-xs font-extrabold uppercase tracking-[0.2em]"
        style={{ color: accentColor }}
      >
        {evTitle}
      </p>

      <h3 className="mt-3 font-serif text-2xl font-bold leading-tight">{event.groomName}</h3>

      {event.brideName ? (
        <>
          <p
            className="my-1.5 text-[10px] font-bold uppercase tracking-[0.24em]"
            style={{ color: accentColor }}
          >
            {locale === 'bn' ? 'এবং' : 'WITH'}
          </p>
          <h3 className="font-serif text-2xl font-bold leading-tight">{event.brideName}</h3>
        </>
      ) : null}

      {brideParents ? (
        <p className="mt-2 text-xs font-semibold opacity-90">{brideParents}</p>
      ) : null}

      <div
        className="mx-auto mt-4 max-w-[230px] border-y py-1.5 text-xs font-bold"
        style={{ borderColor }}
      >
        <span>{event.dateDisplay}</span>
        {event.timeDisplay ? (
          <>
            <span className="mx-2 opacity-60">|</span>
            <span>{event.timeDisplay}</span>
          </>
        ) : null}
      </div>

      <p className="mt-2.5 text-xs font-bold" style={{ color: accentColor }}>
        {event.venueName}
      </p>
    </div>
  );
}
