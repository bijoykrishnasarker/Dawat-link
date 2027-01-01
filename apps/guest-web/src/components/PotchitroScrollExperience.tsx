'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

function SoftReveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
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
      { threshold: 0.1 }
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
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      {children}
    </div>
  );
}

function FolkDivider() {
  return (
    <div className="my-4 flex items-center justify-center gap-2">
      <span className="h-px w-14 bg-[#C49642]/75" />
      <svg className="h-4 w-7" viewBox="0 0 32 18" fill="none" aria-hidden="true">
        <path d="M2 9 Q8 3 13 9" stroke="#C49642" strokeWidth="1.2" />
        <path d="M30 9 Q24 3 19 9" stroke="#C49642" strokeWidth="1.2" />
        <circle cx="16" cy="9" r="3.5" fill="#A6241E" />
        <circle cx="16" cy="9" r="1.4" fill="#F5D38C" />
      </svg>
      <span className="h-px w-14 bg-[#C49642]/75" />
    </div>
  );
}

function ScrollRoller() {
  return (
    <div className="mx-auto flex h-5 w-[92%] items-center justify-between rounded-full border border-[#D49B4B] bg-gradient-to-b from-[#6B2D18] via-[#B4532A] to-[#4E1E0F] px-1.5 shadow-md">
      <span className="h-3 w-3 rounded-full bg-gradient-to-br from-[#F7D78C] to-[#9A6A24]" />
      <span className="h-0.5 flex-1 mx-2 bg-[#F7D78C]/40" />
      <span className="h-3 w-3 rounded-full bg-gradient-to-br from-[#F7D78C] to-[#9A6A24]" />
    </div>
  );
}

export function PotchitroScrollExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [activeTab, setActiveTab] = useState<'ashirbad' | 'holud' | 'biye' | 'boubhat'>('ashirbad');
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpPhone, setRsvpPhone] = useState('');
  const [rsvpChoice, setRsvpChoice] = useState<'joining' | 'maybe' | 'cant'>('joining');
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpNote, setRsvpNote] = useState('');
  const [rsvpDone, setRsvpDone] = useState(false);
  const [copied, setCopied] = useState(false);

  const isBn = locale === 'bn';

  useEffect(() => {
    onOpenedChange?.(true);
    setRsvpDone(false);
  }, [resetTrigger, event.id]);

  const groom = event.groomName?.trim() || 'Raj';
  const bride = event.brideName?.trim() || 'Subhashree';
  const dateDisplay = event.dateDisplay?.trim() || '12 · 12 · 2026';
  const timeDisplay = event.timeDisplay?.trim() || '7:30 PM onwards';
  const venueName = event.venueName?.trim() || 'Ramna Kali Bari Hall';
  const venueArea = event.venueAddress?.trim() || 'Ramna, Dhaka';
  const groomParents = event.groomParents?.trim() || event.hostFamilyLine?.trim() || 'Sri Debashish Bhattacharya & Smt. Lakshmi Bhattacharya';
  const brideParents = event.brideParents?.trim() || 'Sri Subrata Sen & Smt. Bimala Sen';
  const groomPhoto = event.groomPhotoUrl?.trim() || undefined;
  const bridePhoto = event.bridePhotoUrl?.trim() || undefined;

  const mapsLink = (q: string) => `https://maps.google.com/?q=${encodeURIComponent(q)}`;

  const ceremonies = {
    ashirbad: {
      tab: isBn ? 'আশীর্বাদ' : 'Ashirbad',
      badge: '',
      dateUpper: isBn ? 'বৃহস্পতিবার, ১০ ডিসেম্বর ২০২৬' : 'THURSDAY, 10 DECEMBER 2026',
      time: isBn ? 'সকাল ১১টা – দুপুর ২টা' : '11 AM – 2 PM',
      venue: isBn ? 'ভট্টাচার্য বাড়ি' : 'Bhattacharya Bari',
      area: isBn ? 'তাঁতীবাজার, পুরান ঢাকা' : 'Tanti Bazar, Old Dhaka',
    },
    holud: {
      tab: isBn ? 'গায়ে হলুদ' : 'Gaye Holud',
      badge: '',
      dateUpper: isBn ? 'শনিবার, ১২ ডিসেম্বর ২০২৬' : 'SATURDAY, 12 DECEMBER 2026',
      time: isBn ? 'সকাল ৮টা – দুপুর ১২টা' : '8 AM – 12 PM',
      venue: isBn ? 'ভট্টাচার্য বাড়ি' : 'Bhattacharya Bari',
      area: isBn ? 'তাঁতীবাজার, পুরান ঢাকা' : 'Tanti Bazar, Old Dhaka',
    },
    biye: {
      tab: isBn ? 'বিয়ে' : 'Biye',
      badge: isBn ? 'মূল অনুষ্ঠান' : 'MAIN EVENT',
      dateUpper: dateDisplay.toUpperCase(),
      time: timeDisplay,
      venue: venueName,
      area: venueArea,
    },
    boubhat: {
      tab: isBn ? 'বৌভাত' : 'Bou Bhat',
      badge: '',
      dateUpper: isBn ? 'সোমবার, ১৪ ডিসেম্বর ২০২৬' : 'MONDAY, 14 DECEMBER 2026',
      time: isBn ? 'সন্ধ্যা ৭টা – রাত ১১টা' : '7 PM – 11 PM',
      venue: isBn ? 'বসুন্ধরা কনভেনশন হল' : 'Bashundhara Convention Hall',
      area: isBn ? 'কুড়িল, ঢাকা' : 'Kuril, Dhaka',
    },
  };

  const active = ceremonies[activeTab];

  const handleCopy = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleWhatsApp = () => {
    if (typeof window === 'undefined') return;
    const text = encodeURIComponent(`${groom} & ${bride} — Shubho Bibaho Invitation: ${window.location.href}`);
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-full w-full bg-[#FAF0D7] font-serif text-[#362015]">
      {/* ================================================================ */}
      {/* 1. INDIGO PATUA SCROLL HERO COVER                                */}
      {/* ================================================================ */}
      <section className="bg-[#1D2C59] px-4 pt-6 pb-8 text-center">
        <ScrollRoller />
        <div
          className="relative mx-auto -my-1.5 min-h-[450px] w-[86%] overflow-hidden border-x-4 border-[#A6241E] bg-[#FAF0D7] bg-cover bg-center shadow-2xl"
          style={{ backgroundImage: "url('/themes/potchitro-scroll/potchitro-hero-scroll.jpg')" }}
        >
          {/* Top Cream Panel Overlay for Couple Names, Date & Venue */}
          <div className="mx-auto mt-6 w-[78%] rounded-2xl bg-[#FAF0D7]/90 px-3 py-4 shadow-xs backdrop-blur-[1px]">
            <h1 className="font-serif text-xl font-semibold italic text-[#8B1E1B]">
              {groom} <span className="text-[#B88635]">&amp;</span> {bride}
            </h1>
            <p className="mt-2 text-xs font-semibold tracking-[0.22em] text-[#4A2B1D]">
              {dateDisplay}
            </p>
            <p className="mt-1.5 text-xs font-bold text-[#8B1E1B]">{venueName}</p>
            <p className="text-[11px] text-[#6B5342]">{venueArea}</p>
          </div>
        </div>
        <ScrollRoller />
      </section>

      {/* ================================================================ */}
      {/* 2. SHUBHO BIBAHO CREAM PARCHMENT CARD                            */}
      {/* ================================================================ */}
      <section className="px-4 py-8">
        <SoftReveal>
          <div className="rounded-2xl border-2 border-[#A6241E] bg-[#FFF8E8] p-1.5 shadow-sm">
            <div className="rounded-xl border border-[#C99B49] px-5 py-7 text-center">
              <p className="text-2xl font-bold text-[#A6241E]">
                {event.religiousHeader?.trim() || 'শুভ বিবাহ'}
              </p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.28em] text-[#8E6A32]">
                SHUBHO BIBAHO
              </p>
              <p className="mt-3 text-xs italic text-[#6D5544]">
                {isBn
                  ? 'প্রজাপতি ও গুরুজনদের আশীর্বাদ সহকারে'
                  : 'With the blessings of Prajapati and our elders'}
              </p>

              <FolkDivider />

              <h2 className="font-serif text-3xl font-semibold italic text-[#A6241E]">{groom}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5C4637]">
                {isBn ? `পুত্র: ${groomParents}` : `Son of ${groomParents}`}
              </p>

              <p className="my-3 font-serif text-2xl italic text-[#B88635]">&amp;</p>

              <h2 className="font-serif text-3xl font-semibold italic text-[#A6241E]">{bride}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5C4637]">
                {isBn ? `কন্যা: ${brideParents}` : `Daughter of ${brideParents}`}
              </p>

              <p className="mx-auto mt-5 max-w-xs text-xs leading-relaxed text-[#5C4637]">
                {isBn
                  ? 'আমাদের বিবাহের শুভ দিনে আপনাদের সপরিবারে উপস্থিতি ও আশীর্বাদ একান্তভাবে কামনা করছি।'
                  : 'We warmly invite you and your family to bless us on the auspicious day of our wedding.'}
              </p>
            </div>
          </div>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 3. FAMILIES SECTION                                              */}
      {/* ================================================================ */}
      <section className="px-5 py-5 text-center">
        <SoftReveal>
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#B08338]">
            {isBn ? 'বরের পরিবার' : "THE GROOM'S FAMILY"}
          </p>
          <p className="mt-2 text-base font-semibold text-[#362015]">
            {groomParents.split('&')[0]?.trim() || 'Sri Debashish Bhattacharya'}
          </p>
          <p className="text-[11px] text-[#7A6250]">{isBn ? 'পিতা' : 'Father'}</p>
          <p className="mt-2 text-base font-semibold text-[#362015]">
            {groomParents.split('&')[1]?.trim() || 'Smt. Lakshmi Bhattacharya'}
          </p>
          <p className="text-[11px] text-[#7A6250]">{isBn ? 'মাতা' : 'Mother'}</p>

          <div className="my-5" />

          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#B08338]">
            {isBn ? 'কনের পরিবার' : "THE BRIDE'S FAMILY"}
          </p>
          <p className="mt-2 text-base font-semibold text-[#362015]">
            {brideParents.split('&')[0]?.trim() || 'Sri Subrata Sen'}
          </p>
          <p className="text-[11px] text-[#7A6250]">{isBn ? 'পিতা' : 'Father'}</p>
          <p className="mt-2 text-base font-semibold text-[#362015]">
            {brideParents.split('&')[1]?.trim() || 'Smt. Bimala Sen'}
          </p>
          <p className="text-[11px] text-[#7A6250]">{isBn ? 'মাতা' : 'Mother'}</p>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 4. THE COUPLE (ORNATE POTCHITRO PHOTO FRAMES)                    */}
      {/* ================================================================ */}
      <section className="bg-[#F3E2BA]/70 px-5 py-8 text-center">
        <SoftReveal>
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#B08338]">
            {isBn ? 'দুই পরিবারের ভালোবাসায়' : 'TOGETHER WITH THEIR FAMILIES'}
          </p>
          <h2 className="mt-1 text-3xl font-medium text-[#362015]">
            {isBn ? 'বর ও কনে' : 'The couple'}
          </h2>
          <FolkDivider />

          {/* Groom Portrait */}
          <div className="mx-auto mt-5 w-48 rounded-2xl border-2 border-[#A6241E] bg-[#FFF8E8] p-1.5 shadow-md">
            <div className="h-52 w-full overflow-hidden rounded-xl border border-[#C99B49] bg-[#EAD6AA]">
              {groomPhoto ? (
                <img src={groomPhoto} alt={groom} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-4xl font-bold italic text-[#A6241E]">
                  {groom[0]?.toUpperCase() || 'R'}
                </div>
              )}
            </div>
          </div>
          <h3 className="mt-3 font-serif text-2xl italic text-[#A6241E]">{groom}</h3>
          <p className="mx-auto mt-1 max-w-xs text-xs italic text-[#5C4637]">
            {isBn ? 'পরিবারের সবার আশীর্বাদ নিয়ে নতুন জীবনের পথে।' : 'Stepping into a new chapter with love, music, and blessings.'}
          </p>

          <FolkDivider />

          {/* Bride Portrait */}
          <div className="mx-auto mt-3 w-48 rounded-2xl border-2 border-[#A6241E] bg-[#FFF8E8] p-1.5 shadow-md">
            <div className="h-52 w-full overflow-hidden rounded-xl border border-[#C99B49] bg-[#EAD6AA]">
              {bridePhoto ? (
                <img src={bridePhoto} alt={bride} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-4xl font-bold italic text-[#A6241E]">
                  {bride[0]?.toUpperCase() || 'S'}
                </div>
              )}
            </div>
          </div>
          <h3 className="mt-3 font-serif text-2xl italic text-[#A6241E]">{bride}</h3>
          <p className="mx-auto mt-1 max-w-xs text-xs italic text-[#5C4637]">
            {isBn ? 'সুর, ঐতিহ্য ও ভালোবাসার এক মিষ্টি বন্ধন।' : 'Celebrating tradition, melodies, and a lifetime together.'}
          </p>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 5. THE CELEBRATIONS (4 TABS + POTCHITRO ILLUSTRATION)            */}
      {/* ================================================================ */}
      <section className="px-4 py-8 text-center">
        <SoftReveal>
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B08338]">
            {isBn ? 'প্রতিটি অনুষ্ঠান আপনার সাথে' : 'EVERY DAY WE WOULD LOVE TO SHARE WITH YOU'}
          </p>
          <h2 className="mt-1 text-3xl font-medium text-[#362015]">
            {isBn ? 'অনুষ্ঠানসূচি' : 'The celebrations'}
          </h2>
          <FolkDivider />

          {/* 4-Tab Pill Bar */}
          <div className="mx-auto mt-4 flex flex-wrap justify-center gap-1.5">
            {(['ashirbad', 'holud', 'biye', 'boubhat'] as const).map((k) => {
              const isAct = activeTab === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setActiveTab(k)}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition ${
                    isAct
                      ? 'bg-[#A6241E] text-white shadow-sm'
                      : 'border border-[#D5B67E] bg-[#FFF8E8] text-[#5C4637]'
                  }`}
                >
                  {ceremonies[k].tab}
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl border-2 border-[#A6241E] bg-[#FFF8E8] p-3 shadow-sm">
            <div className="flex items-center justify-between gap-2 pb-2">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#B08338]">
                {active.dateUpper}
              </p>
              {active.badge ? (
                <span className="rounded-full bg-[#A6241E] px-2.5 py-0.5 text-[9px] font-bold tracking-wider text-white">
                  {active.badge}
                </span>
              ) : null}
            </div>
            <div className="overflow-hidden rounded-xl border border-[#C99B49]">
              <img
                src="/themes/potchitro-scroll/potchitro-ceremony.jpg"
                alt={active.tab}
                className="h-40 w-full object-cover"
              />
            </div>
            <h3 className="mt-3 text-2xl font-medium text-[#A6241E]">{active.tab}</h3>
            <p className="mt-0.5 text-xs font-semibold text-[#5C4637]">{active.time}</p>
            <p className="mt-1 text-sm font-bold text-[#362015]">{active.venue}</p>
            <p className="text-xs text-[#7A6250]">{active.area}</p>
            <a
              href={mapsLink(`${active.venue}, ${active.area}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full bg-[#A6241E] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#8A1B16]"
            >
              {isBn ? 'রুট দেখুন' : 'See the route'}
            </a>
          </div>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 6. WHERE TO FIND US                                              */}
      {/* ================================================================ */}
      <section className="px-4 py-6 text-center">
        <SoftReveal>
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B08338]">
            {isBn ? 'দিকনির্দেশনা' : 'TAP FOR DIRECTIONS'}
          </p>
          <h2 className="mt-1 text-3xl font-medium text-[#362015]">
            {isBn ? 'কোথায় আসবেন' : 'Where to find us'}
          </h2>
          <FolkDivider />
        </SoftReveal>
        <div className="mt-4 space-y-4">
          {(['holud', 'biye', 'boubhat'] as const).map((k) => {
            const c = ceremonies[k];
            return (
              <SoftReveal key={k}>
                <div className="rounded-2xl border-2 border-[#A6241E] bg-[#FFF8E8] p-1.5 shadow-xs">
                  <div className="rounded-xl border border-[#C99B49] px-4 py-5 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B08338]">
                      {c.tab}
                    </p>
                    <p className="mt-1.5 text-xs text-[#5C4637]">
                      {c.dateUpper} · {c.time}
                    </p>
                    <h3 className="mt-2 text-xl font-medium text-[#A6241E]">{c.venue}</h3>
                    <p className="text-xs text-[#7A6250]">{c.area}</p>
                    <a
                      href={mapsLink(`${c.venue}, ${c.area}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block rounded-full bg-[#A6241E] px-5 py-2 text-xs font-bold text-white shadow-sm"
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
      {/* 7. WILL YOU JOIN US? RSVP                                        */}
      {/* ================================================================ */}
      <section className="px-4 py-8">
        <SoftReveal>
          <div className="rounded-2xl border-2 border-[#A6241E] bg-[#FFF8E8] p-1.5 shadow-sm">
            <div className="rounded-xl border border-[#C99B49] px-5 py-6 text-center">
              <h2 className="text-2xl font-medium text-[#A6241E]">
                {isBn ? 'আপনি কি আসছেন?' : 'Will you join us?'}
              </h2>
              <p className="mt-1 text-xs text-[#6D5544]">
                {isBn ? 'অনুষ্ঠানে উপস্থিত থাকবেন কি না নিচে জানান।' : 'Please let us know if you can join us.'}
              </p>

              {!rsvpDone ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!rsvpName.trim()) return;
                    setRsvpDone(true);
                  }}
                  className="mt-4 space-y-2.5 text-left"
                >
                  <input
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder={isBn ? 'আপনার নাম' : 'Your name'}
                    className="w-full rounded-xl border border-[#D5B67E] bg-white px-3.5 py-2.5 text-xs text-[#362015] focus:outline-none"
                  />
                  <input
                    value={rsvpPhone}
                    onChange={(e) => setRsvpPhone(e.target.value)}
                    placeholder={isBn ? 'ফোন নম্বর' : 'Phone number'}
                    className="w-full rounded-xl border border-[#D5B67E] bg-white px-3.5 py-2.5 text-xs text-[#362015] focus:outline-none"
                  />
                  <div className="grid grid-cols-3 gap-1.5">
                    {([
                      ['joining', isBn ? 'আসছি' : 'Joining'],
                      ['maybe', isBn ? 'হয়তো' : 'Maybe'],
                      ['cant', isBn ? 'পারছি না' : "Can't make it"],
                    ] as const).map(([val, lbl]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setRsvpChoice(val)}
                        className={`rounded-xl border py-2 text-[11px] font-bold ${
                          rsvpChoice === val
                            ? 'border-[#A6241E] bg-[#A6241E] text-white'
                            : 'border-[#D5B67E] bg-white text-[#5C4637]'
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={rsvpGuests}
                    onChange={(e) => setRsvpGuests(e.target.value)}
                    placeholder={isBn ? 'অতিথির সংখ্যা' : 'How many of you?'}
                    className="w-full rounded-xl border border-[#D5B67E] bg-white px-3.5 py-2 text-xs text-[#362015] focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={rsvpNote}
                    onChange={(e) => setRsvpNote(e.target.value)}
                    placeholder={isBn ? 'বর-কনের জন্য শুভেচ্ছা বার্তা (ঐচ্ছিক)' : 'A note for the couple (optional)'}
                    className="w-full resize-none rounded-xl border border-[#D5B67E] bg-white px-3.5 py-2 text-xs text-[#362015] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#A6241E] py-3 text-xs font-bold text-white shadow-sm hover:bg-[#8A1B16]"
                  >
                    {isBn ? 'উত্তর পাঠান' : 'Send reply'}
                  </button>
                </form>
              ) : (
                <p className="mt-4 rounded-xl border border-[#C99B49] bg-white p-4 text-xs font-bold text-[#A6241E]">
                  {isBn
                    ? `ধন্যবাদ ${rsvpName}! আপনার উত্তর পাওয়া গেছে।`
                    : `Thank you ${rsvpName}! Your reply has been received.`}
                </p>
              )}
            </div>
          </div>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 8. DEEP INDIGO FOOTER + POTCHITRO WEDDING BOAT (NOUKA) FINALE    */}
      {/* ================================================================ */}
      <section className="bg-[#1D2C59] px-5 pt-8 pb-10 text-center text-white">
        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#E6C37A]">
          {isBn ? 'শুভ উদযাপন' : 'THE CELEBRATION IS HERE'}
        </p>
        <p className="mt-3 font-serif text-3xl italic text-[#FFF4DC]">
          {groom} <span className="text-[#E6C37A]">&amp;</span> {bride}
        </p>

        <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B8C4E0]">
          {isBn ? 'দাওয়াতটি শেয়ার করুন' : 'SHARE THIS INVITATION'}
        </p>
        <div className="mt-3 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleWhatsApp}
            className="rounded-full bg-[#1FA356] px-5 py-2 text-xs font-bold text-white shadow-md"
          >
            {isBn ? 'হোয়াটসঅ্যাপে পাঠান' : 'Send on WhatsApp'}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-full border border-white/35 px-4 py-2 text-xs font-bold text-white"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? (isBn ? 'কপি হয়েছে' : 'Copied') : (isBn ? 'লিংক কপি' : 'Copy link')}</span>
          </button>
        </div>

        {/* Framed Hand-Painted Potchitro Wedding Boat */}
        <div className="mx-auto mt-7 max-w-[320px] overflow-hidden rounded-2xl border-2 border-[#C99B49] shadow-2xl">
          <img
            src="/themes/potchitro-scroll/potchitro-boat-finale.jpg"
            alt="Potchitro Wedding Boat Finale"
            className="h-44 w-full object-cover"
          />
        </div>
      </section>
    </div>
  );
}
