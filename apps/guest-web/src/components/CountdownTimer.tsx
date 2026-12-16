'use client';

import React, { useEffect, useState } from 'react';
import type { Locale } from '@dawatlink/contracts';

interface Props {
  targetIso: string;
  locale: Locale;
  primaryColor?: string;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function formatDigits(num: number, locale: Locale): string {
  const padded = String(Math.max(0, num)).padStart(2, '0');
  if (locale !== 'bn') return padded;
  return padded.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calcTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, isPast: false };
}

export function CountdownTimer({ targetIso, locale, primaryColor = '#0F5C44' }: Props) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calcTimeLeft(targetIso));

  useEffect(() => {
    setTimeLeft(calcTimeLeft(targetIso));
    const timer = setInterval(() => {
      setTimeLeft(calcTimeLeft(targetIso));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetIso]);

  if (timeLeft.isPast) {
    return (
      <div className="mt-5 inline-flex items-center rounded-full bg-[#E6F2EE] px-4 py-1.5 text-xs font-bold text-[#0F5C44]">
        {locale === 'bn' ? 'শুভ অনুষ্ঠান শুরু হয়েছে!' : 'The Celebration is Here!'}
      </div>
    );
  }

  const units = [
    { val: timeLeft.days, label: locale === 'bn' ? 'দিন' : 'Days' },
    { val: timeLeft.hours, label: locale === 'bn' ? 'ঘণ্টা' : 'Hrs' },
    { val: timeLeft.minutes, label: locale === 'bn' ? 'মিনিট' : 'Mins' },
    { val: timeLeft.seconds, label: locale === 'bn' ? 'সেকেন্ড' : 'Secs' },
  ];

  return (
    <div
      aria-label={locale === 'bn' ? 'অনুষ্ঠানের কাউন্টডাউন' : 'Event Countdown'}
      className="mt-5 grid grid-cols-4 gap-2"
    >
      {units.map((u) => (
        <div
          key={u.label}
          className="rounded-xl border border-[#E2DFD7] bg-white/90 px-2 py-2 text-center shadow-2xs"
        >
          <div className="text-lg font-bold tabular-nums" style={{ color: primaryColor }}>
            {formatDigits(u.val, locale)}
          </div>
          <div className="text-[11px] font-medium text-[#55635D]">{u.label}</div>
        </div>
      ))}
    </div>
  );
}
