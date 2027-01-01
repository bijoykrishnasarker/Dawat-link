'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Copy, Check } from 'lucide-react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

function SoftReveal({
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
      { threshold: 0.12 }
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
        transform: visible ? 'translateY(0px)' : 'translateY(22px)',
        transition: `opacity 750ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 750ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}

function FloralDivider() {
  return (
    <div className="my-4 flex items-center justify-center gap-2.5">
      <span className="h-px w-16 bg-[#C5A467]/70" />
      <svg className="h-4 w-8" viewBox="0 0 36 18" fill="none" aria-hidden="true">
        <path d="M2 10 Q9 4 14 10" stroke="#C5A467" strokeWidth="1.2" fill="none" />
        <path d="M34 10 Q27 4 22 10" stroke="#C5A467" strokeWidth="1.2" fill="none" />
        <circle cx="18" cy="8" r="3.6" fill="#C93B52" />
        <circle cx="18" cy="8" r="1.4" fill="#F6D58E" />
        <path d="M13 13 Q18 10 23 13 Q18 16 13 13 Z" fill="#2E6B47" />
      </svg>
      <span className="h-px w-16 bg-[#C5A467]/70" />
    </div>
  );
}

function DomeMapPin() {
  return (
    <svg className="mx-auto my-3 h-10 w-10 text-[#8B1E24]" viewBox="0 0 40 44" fill="none" aria-hidden="true">
      <path
        d="M20 3 C11.7 3 5 9.7 5 18 C5 28.5 20 41 20 41 C20 41 35 28.5 35 18 C35 9.7 28.3 3 20 3 Z"
        stroke="currentColor"
        strokeWidth="2.1"
        fill="none"
      />
      <path
        d="M14 23 V18 C14 14.2 17 11.2 20 10 C23 11.2 26 14.2 26 18 V23 H14 Z"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="none"
      />
      <circle cx="20" cy="8.2" r="1.1" fill="currentColor" />
    </svg>
  );
}

function TopFloralMedallion() {
  return (
    <div className="mx-auto -mt-12 mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-[#D8C5A0] bg-[#FAF3E3] p-1.5 shadow-sm">
      <img
        src="/themes/shahi-mahal-palace/floral-medallion.jpg"
        alt=""
        className="h-full w-full rounded-full object-cover"
      />
    </div>
  );
}

function PearlGarland() {
  const dots = Array.from({ length: 15 }, (_, i) => {
    const x = 14 + i * 16;
    const norm = (i - 7) / 7;
    const y = 26 - norm * norm * 16;
    const isGold = i % 3 === 0;
    return { x, y, isGold, r: i === 7 ? 3.8 : 2.9 };
  });
  return (
    <svg className="mx-auto mb-2 h-11 w-64" viewBox="0 0 252 44" fill="none" aria-hidden="true">
      <path d="M14 10 Q126 36 238 10" stroke="#E8D2A0" strokeWidth="1" opacity="0.65" />
      {dots.map((d, idx) => (
        <circle
          key={idx}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill={d.isGold ? '#E5BC66' : '#FFFDF8'}
          opacity={0.95}
        />
      ))}
      <ellipse cx="126" cy="35" rx="2.6" ry="4.5" fill="#FFFDF8" />
    </svg>
  );
}

export function ShahiMahalPalaceExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [activeTab, setActiveTab] = useState<'holud' | 'wedding' | 'reception'>('holud');
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpPhone, setRsvpPhone] = useState('');
  const [rsvpChoice, setRsvpChoice] = useState<'joining' | 'maybe' | 'cant'>('joining');
  const [rsvpDone, setRsvpDone] = useState(false);
  const [copied, setCopied] = useState(false);

  const isBn = locale === 'bn';

  useEffect(() => {
    onOpenedChange?.(true);
    setRsvpDone(false);
  }, [resetTrigger, event.id]);

  const groom = event.groomName?.trim() || 'Omar';
  const bride = event.brideName?.trim() || 'Mousumi';
  const dateDisplay = event.dateDisplay?.trim() || '14 · 12 · 2026';
  const timeDisplay = event.timeDisplay?.trim() || '7 PM – 11 PM';
  const venueName = event.venueName?.trim() || 'Senakunja';
  const venueAddress = event.venueAddress?.trim() || 'Dhaka Cantonment, Dhaka';
  const groomParents = event.groomParents?.trim() || event.hostFamilyLine?.trim() || 'Mr. Yusuf Rahman & Mrs. Amina Rahman';
  const brideParents = event.brideParents?.trim() || 'Mr. Ibrahim Noor & Mrs. Khadija Noor';
  const groomPhoto = event.groomPhotoUrl?.trim() || undefined;
  const bridePhoto = event.bridePhotoUrl?.trim() || undefined;

  const mapsLink = (q: string) =>
    `https://maps.google.com/?q=${encodeURIComponent(q)}`;

  const celebrations = {
    holud: {
      label: isBn ? 'গায়ে হলুদ' : 'Gaye Holud',
      dateUpper: isBn ? 'শনিবার, ১২ ডিসেম্বর ২০২৬' : 'SATURDAY, 12 DECEMBER 2026',
      dateLine: isBn ? 'শনিবার, ১২ ডিসেম্বর ২০২৬ · বিকাল ৪টা – রাত ৯টা' : 'Saturday, 12 December 2026 · 4 PM – 9 PM',
      venue: isBn ? 'রহমান বাড়ি রুফটপ' : 'Rahman Bari Rooftop',
      area: isBn ? 'বাড়ি ১২, রোড ৫, ধানমন্ডি, ঢাকা' : 'House 12, Road 5, Dhanmondi, Dhaka',
      img: '/themes/shahi-mahal-palace/pavilion-holud.jpg',
    },
    wedding: {
      label: isBn ? 'শুভ বিবাহ' : 'Wedding',
      dateUpper: dateDisplay.toUpperCase(),
      dateLine: `${dateDisplay} · ${timeDisplay}`,
      venue: venueName,
      area: venueAddress,
      img: '/themes/shahi-mahal-palace/hero-marble-mandap.jpg',
    },
    reception: {
      label: isBn ? 'রিসেপশন' : 'Reception',
      dateUpper: isBn ? 'বুধবার, ১৬ ডিসেম্বর ২০২৬' : 'WEDNESDAY, 16 DECEMBER 2026',
      dateLine: isBn ? 'বুধবার, ১৬ ডিসেম্বর ২০২৬ · সন্ধ্যা ৭:৩০ থেকে' : 'Wednesday, 16 December 2026 · 7:30 PM onwards',
      venue: venueName,
      area: venueAddress,
      img: '/themes/shahi-mahal-palace/pavilion-holud.jpg',
    },
  };

  const activeCelebration = celebrations[activeTab];

  const handleCopy = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleWhatsApp = () => {
    if (typeof window === 'undefined') return;
    const text = encodeURIComponent(`${groom} & ${bride} — Wedding Invitation: ${window.location.href}`);
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-full w-full bg-[#F5EAD3] text-[#3B261C] font-serif">
      <style>{`
        @keyframes smpTwinkle {
          0%, 100% { opacity: 0.45; }
          50% { opacity: 0.82; }
        }
        @keyframes smpFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(2px); }
        }
      `}</style>

      {/* ================================================================ */}
      {/* 1. HERO COVER — MIDNIGHT STARRY WHITE MARBLE MANDAP              */}
      {/* ================================================================ */}
      <section
        className="relative flex min-h-[580px] w-full flex-col justify-between overflow-hidden bg-cover bg-center px-5 pt-7 pb-6 text-center text-white"
        style={{ backgroundImage: "url('/themes/shahi-mahal-palace/hero-marble-mandap.jpg')" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071630]/80 via-[#0B1F3F]/30 to-[#140E0A]/55" />

        {/* Soft calm stars */}
        {[
          { top: '7%', left: '16%', delay: '0s' },
          { top: '12%', left: '82%', delay: '1.8s' },
          { top: '18%', left: '24%', delay: '3.2s' },
          { top: '9%', left: '66%', delay: '1.1s' },
        ].map((st, idx) => (
          <span
            key={idx}
            className="pointer-events-none absolute text-[9px] text-[#FFE8B0]"
            style={{ top: st.top, left: st.left, animation: `smpTwinkle 7.5s ease-in-out infinite ${st.delay}` }}
          >
            ✦
          </span>
        ))}

        <div className="relative z-10">
          <PearlGarland />
          <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#F5E6C8]/90">
            {isBn ? 'শুভ বিবাহের আমন্ত্রণ' : 'THE WEDDING OF'}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold italic leading-tight tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
            {groom} <span className="text-[#E5BC66]">&amp;</span> {bride}
          </h1>

          <div className="mt-4 flex items-center justify-center gap-3 text-sm font-medium tracking-[0.22em] text-[#FFF7E6]">
            <span className="h-px w-8 bg-[#E5BC66]/60" />
            <span>{dateDisplay}</span>
            <span className="h-px w-8 bg-[#E5BC66]/60" />
          </div>
          <p className="mt-1.5 text-sm font-medium text-[#FFF7E6]/95">{venueName}</p>
          <p className="text-xs text-[#F2E3C6]/85">{venueAddress}</p>
        </div>

        <button
          type="button"
          onClick={() => {
            document.getElementById('smp-bismillah')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="relative z-10 mx-auto mt-auto flex flex-col items-center pt-40 focus:outline-none"
          style={{ animation: 'smpFloat 5.5s ease-in-out infinite' }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#FFF7E6]/90">
            {isBn ? 'নিচে স্ক্রল করুন' : 'SCROLL'}
          </span>
          <ChevronDown className="mt-1 h-4 w-4 text-[#FFE6A3]" />
        </button>
      </section>

      {/* ================================================================ */}
      {/* 2. BISMILLAH + BRIDE & GROOM PHOTOS CARD                         */}
      {/* ================================================================ */}
      <section id="smp-bismillah" className="px-4 pt-14 pb-8">
        <SoftReveal>
          <div className="rounded-3xl border border-[#D8C5A0] bg-[#FAF3E3] p-1.5 shadow-sm">
            <div className="rounded-[20px] border border-[#E2D2B2] px-5 pt-4 pb-8 text-center">
              <TopFloralMedallion />

              <p className="text-xl font-semibold tracking-wide text-[#8B1E24]">
                {event.religiousHeader?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ'}
              </p>
              <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7A6A58]">
                BISMILLAHIR RAHMANIR RAHIM
              </p>
              <p className="mt-4 text-sm italic text-[#6D5D4D]">
                {isBn ? 'পরিবারের সবার দোয়া ও ভালোবাসাসহ' : 'With the blessings of our families'}
              </p>

              {/* Ornate Groom & Bride Photo Frames */}
              <div className="mt-5 flex items-center justify-center gap-5">
                <div className="flex flex-col items-center">
                  <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-[#C5A467] bg-[#EFE3CA] p-1 shadow-sm">
                    {groomPhoto ? (
                      <img src={groomPhoto} alt={groom} className="h-full w-full rounded-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-[#8B1E24]/10 text-xl font-bold italic text-[#8B1E24]">
                        {groom[0]?.toUpperCase() || 'G'}
                      </div>
                    )}
                  </div>
                  <span className="mt-1.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#B08A47]">
                    {isBn ? 'বর' : 'Groom'}
                  </span>
                </div>

                <span className="font-serif text-2xl italic text-[#C5A467]">&amp;</span>

                <div className="flex flex-col items-center">
                  <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-[#C5A467] bg-[#EFE3CA] p-1 shadow-sm">
                    {bridePhoto ? (
                      <img src={bridePhoto} alt={bride} className="h-full w-full rounded-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-[#8B1E24]/10 text-xl font-bold italic text-[#8B1E24]">
                        {bride[0]?.toUpperCase() || 'B'}
                      </div>
                    )}
                  </div>
                  <span className="mt-1.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#B08A47]">
                    {isBn ? 'কনে' : 'Bride'}
                  </span>
                </div>
              </div>

              <h2 className="mt-5 font-serif text-3xl font-semibold italic text-[#8B1E24]">{groom}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#6E5F50]">
                {isBn ? `পুত্র: ${groomParents}` : `Son of ${groomParents}`}
              </p>

              <p className="my-3 font-serif text-2xl text-[#C5A467]">&amp;</p>

              <h2 className="font-serif text-3xl font-semibold italic text-[#8B1E24]">{bride}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#6E5F50]">
                {isBn ? `কন্যা: ${brideParents}` : `Daughter of ${brideParents}`}
              </p>
            </div>
          </div>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 3. THE GROOM'S FAMILY & THE BRIDE'S FAMILY                       */}
      {/* ================================================================ */}
      <section className="px-5 py-6 text-center">
        <SoftReveal>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B5924E]">
            {isBn ? 'বরের পরিবার' : "THE GROOM'S FAMILY"}
          </p>
          <p className="mt-2.5 text-lg font-medium text-[#3B261C]">{groomParents.split('&')[0]?.trim() || 'Mr. Yusuf Rahman'}</p>
          <p className="text-xs text-[#7D6C5B]">{isBn ? 'পিতা' : 'Father'}</p>
          <p className="mt-2.5 text-lg font-medium text-[#3B261C]">{groomParents.split('&')[1]?.trim() || 'Mrs. Amina Rahman'}</p>
          <p className="text-xs text-[#7D6C5B]">{isBn ? 'মাতা' : 'Mother'}</p>

          <div className="my-6" />

          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B5924E]">
            {isBn ? 'কনের পরিবার' : "THE BRIDE'S FAMILY"}
          </p>
          <p className="mt-2.5 text-lg font-medium text-[#3B261C]">{brideParents.split('&')[0]?.trim() || 'Mr. Ibrahim Noor'}</p>
          <p className="text-xs text-[#7D6C5B]">{isBn ? 'পিতা' : 'Father'}</p>
          <p className="mt-2.5 text-lg font-medium text-[#3B261C]">{brideParents.split('&')[1]?.trim() || 'Mrs. Khadija Noor'}</p>
          <p className="text-xs text-[#7D6C5B]">{isBn ? 'মাতা' : 'Mother'}</p>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 4. THE CELEBRATIONS (TABS + TIMELINE + SUNSET PAVILION)          */}
      {/* ================================================================ */}
      <section className="px-4 py-8 text-center">
        <SoftReveal>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B5924E]">
            {isBn ? 'প্রতিটি আনন্দঘন দিন আপনার সাথে' : 'EVERY DAY WE WOULD LOVE TO SHARE WITH YOU'}
          </p>
          <h2 className="mt-1.5 text-3xl font-medium text-[#3B261C]">
            {isBn ? 'অনুষ্ঠানসূচি' : 'The celebrations'}
          </h2>
          <FloralDivider />

          {/* Pill Tab Bar */}
          <div className="mx-auto mt-4 flex max-w-[320px] items-center justify-between rounded-full border border-[#E2D3B5] bg-[#FBF6EA] p-1 shadow-xs">
            {(['holud', 'wedding', 'reception'] as const).map((tabKey) => {
              const isActive = activeTab === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setActiveTab(tabKey)}
                  className={`flex-1 rounded-full py-2 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-[#8B1E24] text-white shadow-sm'
                      : 'text-[#6A5A4A] hover:text-[#3B261C]'
                  }`}
                >
                  {celebrations[tabKey].label}
                </button>
              );
            })}
          </div>

          {/* Timeline Row + Painterly Pavilion Illustration */}
          <div className="mt-6 flex items-start gap-3 text-left">
            <div className="flex flex-col items-center">
              <div className="h-10 w-10 overflow-hidden rounded-full border border-[#D8C5A0] bg-[#FAF3E3] p-1 shadow-xs">
                <img
                  src="/themes/shahi-mahal-palace/floral-medallion.jpg"
                  alt=""
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <div className="mt-1 h-40 w-0.5 bg-gradient-to-b from-[#C59436] to-[#C59436]/20" />
            </div>

            <div className="flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B5924E]">
                {activeCelebration.dateUpper}
              </p>
              <div className="mt-3 overflow-hidden rounded-2xl border border-[#DFC9A1] shadow-sm">
                <img
                  src={activeCelebration.img}
                  alt={activeCelebration.label}
                  className="h-44 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 5. WHERE TO FIND US (3 DOUBLE-BORDERED VENUE CARDS)              */}
      {/* ================================================================ */}
      <section className="px-4 py-8 text-center">
        <SoftReveal>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B5924E]">
            {isBn ? 'দিকনির্দেশনা' : 'TAP FOR DIRECTIONS'}
          </p>
          <h2 className="mt-1.5 text-3xl font-medium text-[#3B261C]">
            {isBn ? 'কোথায় আসবেন' : 'Where to find us'}
          </h2>
          <FloralDivider />
        </SoftReveal>

        <div className="mt-5 space-y-5">
          {([
            { key: 'holud', titleColor: '#B5924E' },
            { key: 'wedding', titleColor: '#8B1E24' },
            { key: 'reception', titleColor: '#3B4F8C' },
          ] as const).map(({ key, titleColor }) => {
            const item = celebrations[key];
            return (
              <SoftReveal key={key}>
                <div className="rounded-3xl border border-[#D8C5A0] bg-[#FAF3E3] p-1.5 shadow-sm">
                  <div className="rounded-[20px] border border-[#E2D2B2] px-5 py-6 text-center">
                    <p
                      className="text-[10.5px] font-semibold uppercase tracking-[0.26em]"
                      style={{ color: titleColor }}
                    >
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm text-[#3B261C]">{item.dateLine}</p>
                    <DomeMapPin />
                    <h3 className="text-2xl font-medium text-[#8B1E24]">{item.venue}</h3>
                    <p className="mt-1 text-xs text-[#7D6C5B]">{item.area}</p>
                    <a
                      href={mapsLink(`${item.venue}, ${item.area}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-block rounded-full bg-[#8B1E24] px-6 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-[#70161B]"
                    >
                      {isBn ? 'গুগল ম্যাপে দেখুন' : 'Open in Google Maps'}
                    </a>
                  </div>
                </div>
              </SoftReveal>
            );
          })}
        </div>
      </section>

      {/* ================================================================ */}
      {/* 6. WILL YOU JOIN US? (INTERACTIVE RSVP)                          */}
      {/* ================================================================ */}
      <section className="px-4 pt-12 pb-10">
        <SoftReveal>
          <div className="rounded-3xl border border-[#D8C5A0] bg-[#FAF3E3] p-1.5 shadow-sm">
            <div className="rounded-[20px] border border-[#E2D2B2] px-5 pt-4 pb-7 text-center">
              <TopFloralMedallion />

              <h2 className="text-3xl font-medium text-[#8B1E24]">
                {isBn ? 'আপনি কি আসছেন?' : 'Will you join us?'}
              </h2>
              <p className="mt-2 text-xs text-[#6E5F50]">
                {isBn
                  ? 'আমাদের আনন্দে শরিক হচ্ছেন কি না নিচে জানান।'
                  : 'Will you celebrate with us? Let us know below.'}
              </p>

              {!rsvpDone ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!rsvpName.trim()) return;
                    setRsvpDone(true);
                  }}
                  className="mt-5 space-y-3 text-left"
                >
                  <input
                    type="text"
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder={isBn ? 'আপনার নাম' : 'Your name'}
                    className="w-full rounded-xl border border-[#DFCFAE] bg-[#FFFBF2] px-4 py-3 text-xs text-[#3B261C] focus:border-[#8B1E24] focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={rsvpPhone}
                    onChange={(e) => setRsvpPhone(e.target.value)}
                    placeholder={isBn ? 'ফোন নম্বর' : 'Phone number'}
                    className="w-full rounded-xl border border-[#DFCFAE] bg-[#FFFBF2] px-4 py-3 text-xs text-[#3B261C] focus:border-[#8B1E24] focus:outline-none"
                  />

                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {([
                      ['joining', isBn ? 'আসছি' : 'Joining'],
                      ['maybe', isBn ? 'হয়তো' : 'Maybe'],
                      ['cant', isBn ? 'পারছি না' : "Can't make it"],
                    ] as const).map(([val, lbl]) => {
                      const active = rsvpChoice === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setRsvpChoice(val)}
                          className={`rounded-xl border py-2.5 text-[11px] font-semibold transition ${
                            active
                              ? 'border-[#8B1E24] bg-[#8B1E24] text-white'
                              : 'border-[#DFCFAE] bg-[#FFFBF2] text-[#5C4C3D]'
                          }`}
                        >
                          {lbl}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-full bg-[#8B1E24] py-3 text-xs font-semibold text-white shadow-md hover:bg-[#70161B]"
                  >
                    {isBn ? 'উত্তর পাঠান' : 'Send Reply'}
                  </button>
                </form>
              ) : (
                <div className="mt-5 rounded-2xl border border-[#D8C5A0] bg-[#FFFBF2] px-4 py-5 text-center">
                  <p className="text-sm font-semibold text-[#8B1E24]">
                    {isBn
                      ? `ধন্যবাদ ${rsvpName}! আপনার উত্তর পাওয়া গেছে।`
                      : `Thank you ${rsvpName}! Your reply has been received.`}
                  </p>
                </div>
              )}
            </div>
          </div>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 7. MIDNIGHT NAVY CLOSING FOOTER + SHARE BUTTONS                  */}
      {/* ================================================================ */}
      <section className="relative bg-[#14122B] px-5 pt-10 pb-8 text-center text-white">
        <div className="mx-auto -mt-16 mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#D8C5A0]/50 bg-[#14122B] p-1 shadow-lg">
          <img
            src="/themes/shahi-mahal-palace/floral-medallion.jpg"
            alt=""
            className="h-full w-full rounded-full object-cover"
          />
        </div>

        <p className="mx-auto max-w-xs text-sm italic leading-relaxed text-[#F5EFE6]/90">
          {isBn
            ? 'আপনার দোয়া, হাসি এবং উপস্থিতিই আমাদের সবচেয়ে বড় উপহার।'
            : 'Your prayers, your laughter, and your presence are the best gifts we could ask for.'}
        </p>

        <p className="mt-5 font-serif text-3xl italic text-white">
          {groom} <span className="text-[#E5BC66]">&amp;</span> {bride}
        </p>

        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B8B4CC]">
          {isBn ? 'দাওয়াতটি শেয়ার করুন' : 'SHARE THIS INVITATION'}
        </p>

        <div className="mt-3 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleWhatsApp}
            className="rounded-full bg-[#1FA356] px-5 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-[#198B48]"
          >
            {isBn ? 'হোয়াটসঅ্যাপে পাঠান' : 'Send on WhatsApp'}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? (isBn ? 'কপি হয়েছে' : 'Copied') : (isBn ? 'লিংক কপি' : 'Copy link')}</span>
          </button>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 8. GRAND FINALE — SAME ILLUMINATED MARBLE MANDAP NIGHT SCENE     */}
      {/* ================================================================ */}
      <section className="relative h-64 w-full overflow-hidden bg-[#14122B]">
        <img
          src="/themes/shahi-mahal-palace/hero-marble-mandap.jpg"
          alt="Royal Illuminated Mandap Finale"
          className="h-full w-full object-cover object-bottom"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09081A]/60 via-transparent to-[#14122B]" />
      </section>
    </div>
  );
}
