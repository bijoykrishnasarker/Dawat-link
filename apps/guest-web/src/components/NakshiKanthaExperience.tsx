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
        transform: visible ? 'translateY(0)' : 'translateY(18px)',
        transition: 'opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      {children}
    </div>
  );
}

function StitchDivider() {
  return (
    <div className="my-4 flex items-center justify-center gap-2.5">
      <span className="h-0.5 w-14 border-t border-dashed border-[#A3262A]/65" />
      <span className="h-2.5 w-2.5 rotate-45 border border-[#C28D38] bg-[#A3262A]" />
      <span className="h-0.5 w-14 border-t border-dashed border-[#A3262A]/65" />
    </div>
  );
}

export function NakshiKanthaExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [activeTab, setActiveTab] = useState<'holud' | 'wedding' | 'reception'>('holud');
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpPhone, setRsvpPhone] = useState('');
  const [rsvpChoice, setRsvpChoice] = useState<'joining' | 'maybe' | 'cant'>('joining');
  const [rsvpDays, setRsvpDays] = useState<string[]>(['holud', 'wedding']);
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpNote, setRsvpNote] = useState('');
  const [rsvpDone, setRsvpDone] = useState(false);
  const [copied, setCopied] = useState(false);

  const isBn = locale === 'bn';

  useEffect(() => {
    onOpenedChange?.(true);
    setRsvpDone(false);
  }, [resetTrigger, event.id]);

  const groom = event.groomName?.trim() || 'Aymaan';
  const bride = event.brideName?.trim() || 'Munzerin';
  const dateDisplay = event.dateDisplay?.trim() || '14 · 12 · 2026';
  const timeDisplay = event.timeDisplay?.trim() || '7 PM – 11 PM';
  const venueName = event.venueName?.trim() || 'Senakunja';
  const venueArea = event.venueAddress?.trim() || 'Dhaka Cantonment, Dhaka';
  const groomParents = event.groomParents?.trim() || event.hostFamilyLine?.trim() || 'Mr. Yusuf Rahman & Mrs. Amina Rahman';
  const brideParents = event.brideParents?.trim() || 'Mr. Ibrahim Noor & Mrs. Khadija Noor';
  const groomPhoto = event.groomPhotoUrl?.trim() || undefined;
  const bridePhoto = event.bridePhotoUrl?.trim() || undefined;

  const mapsLink = (q: string) => `https://maps.google.com/?q=${encodeURIComponent(q)}`;

  const celebrations = {
    holud: {
      tab: isBn ? 'গায়ে হলুদ' : 'Gaye Holud',
      dayPill: isBn ? 'গায়ে হলুদ · ১২ ডিসে' : 'Gaye Holud · 12 Dec',
      badge: '',
      dateUpper: isBn ? 'শনিবার, ১২ ডিসেম্বর ২০২৬' : 'SATURDAY, 12 DECEMBER 2026',
      time: isBn ? 'বিকাল ৪টা – রাত ৯টা' : '4 PM – 9 PM',
      venue: isBn ? 'রহমান বাড়ি রুফটপ' : 'Rahman Bari Rooftop',
      area: isBn ? 'বাড়ি ১২, রোড ৫, ধানমন্ডি, ঢাকা' : 'House 12, Road 5, Dhanmondi, Dhaka',
    },
    wedding: {
      tab: isBn ? 'শুভ বিবাহ' : 'Wedding',
      dayPill: isBn ? 'বিবাহ · ১৪ ডিসে' : 'Wedding · 14 Dec',
      badge: isBn ? 'মূল অনুষ্ঠান' : 'MAIN EVENT',
      dateUpper: dateDisplay.toUpperCase(),
      time: timeDisplay,
      venue: venueName,
      area: venueArea,
    },
    reception: {
      tab: isBn ? 'রিসেপশন' : 'Reception',
      dayPill: isBn ? 'রিসেপশন · ১৬ ডিসে' : 'Reception · 16 Dec',
      badge: '',
      dateUpper: isBn ? 'বুধবার, ১৬ ডিসেম্বর ২০২৬' : 'WEDNESDAY, 16 DECEMBER 2026',
      time: isBn ? 'সন্ধ্যা ৭:৩০ থেকে' : '7:30 PM onwards',
      venue: venueName,
      area: venueArea,
    },
  };

  const active = celebrations[activeTab];

  const toggleDay = (key: string) => {
    setRsvpDays((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const handleCopy = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleWhatsApp = () => {
    if (typeof window === 'undefined') return;
    const text = encodeURIComponent(`${groom} & ${bride} — Nakshi Kantha Wedding Invitation: ${window.location.href}`);
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="min-h-full w-full bg-[#F6EFE1] font-serif text-[#36241B]"
      style={{
        backgroundImage:
          'repeating-linear-gradient(0deg, transparent, transparent 22px, rgba(163,38,42,0.06) 22px, rgba(163,38,42,0.06) 23px)',
      }}
    >
      {/* ================================================================ */}
      {/* 1. HAND-STITCHED NAKSHI KANTHA QUILT COVER                       */}
      {/* ================================================================ */}
      <section
        className="relative flex min-h-[540px] w-full flex-col items-center justify-center bg-cover bg-center px-5 py-10 text-center"
        style={{ backgroundImage: "url('/themes/nakshi-kantha-quilt/nakshi-cover.jpg')" }}
      >
        <div className="mx-auto flex h-56 w-56 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#A3262A] bg-[#FBF5E8]/94 p-4 shadow-lg backdrop-blur-[1px]">
          <p className="text-[9px] font-bold uppercase tracking-[0.26em] text-[#8E6A32]">
            {isBn ? 'শুভ বিবাহের আমন্ত্রণ' : 'THE WEDDING OF'}
          </p>
          <h1 className="mt-1.5 font-serif text-2xl font-semibold italic leading-tight text-[#A3262A]">
            {groom}
            <span className="mx-1 text-[#C28D38]">&amp;</span>
            {bride}
          </h1>
          <p className="mt-2 text-[11px] font-bold tracking-[0.2em] text-[#36241B]">{dateDisplay}</p>
          <p className="mt-1 text-[11px] font-semibold text-[#A3262A]">{venueName}</p>
          <p className="text-[10px] text-[#6B5444]">{venueArea}</p>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 2. BISMILLAH & BLESSINGS (STITCHED KHADI CARD)                   */}
      {/* ================================================================ */}
      <section className="px-4 py-8">
        <SoftReveal>
          <div className="rounded-2xl border-2 border-dashed border-[#A3262A]/75 bg-[#FBF6EC] p-2 shadow-xs">
            <div className="rounded-xl border border-[#C28D38]/75 px-5 py-7 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-[#A3262A] bg-[#A3262A]/10 text-xl">
                🪡
              </div>
              <p className="text-xl font-bold text-[#A3262A]">
                {event.religiousHeader?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ'}
              </p>
              <p className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.24em] text-[#8E6A32]">
                BISMILLAHIR RAHMANIR RAHIM
              </p>
              <p className="mt-3 text-xs italic text-[#6B5444]">
                {isBn ? 'পরিবারের সবার দোয়া ও ভালোবাসাসহ' : 'With the blessings of our families'}
              </p>

              <StitchDivider />

              <h2 className="font-serif text-3xl font-semibold italic text-[#A3262A]">{groom}</h2>
              <p className="mt-1 text-xs text-[#5C4637]">
                {isBn ? `পুত্র: ${groomParents}` : `Son of ${groomParents}`}
              </p>
              <p className="my-3 font-serif text-2xl italic text-[#C28D38]">&amp;</p>
              <h2 className="font-serif text-3xl font-semibold italic text-[#A3262A]">{bride}</h2>
              <p className="mt-1 text-xs text-[#5C4637]">
                {isBn ? `কন্যা: ${brideParents}` : `Daughter of ${brideParents}`}
              </p>
              <p className="mx-auto mt-5 max-w-xs text-xs leading-relaxed text-[#5C4637]">
                {isBn
                  ? 'আমাদের নতুন জীবনের সূচনায় আপনার সপরিবারে উপস্থিতি ও দোয়া একান্ত কাম্য।'
                  : 'We would be honoured to have you with us as we begin our life together.'}
              </p>
            </div>
          </div>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 3. FAMILIES                                                      */}
      {/* ================================================================ */}
      <section className="px-5 py-5 text-center">
        <SoftReveal>
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9E7432]">
            {isBn ? 'বরের পরিবার' : "THE GROOM'S FAMILY"}
          </p>
          <p className="mt-2 text-base font-medium italic text-[#36241B]">
            {groomParents.split('&')[0]?.trim() || 'Mr. Yusuf Rahman'}
          </p>
          <p className="text-[11px] text-[#7A6250]">{isBn ? 'পিতা' : 'Father'}</p>
          <p className="mt-2 text-base font-medium italic text-[#36241B]">
            {groomParents.split('&')[1]?.trim() || 'Mrs. Amina Rahman'}
          </p>
          <p className="text-[11px] text-[#7A6250]">{isBn ? 'মাতা' : 'Mother'}</p>

          <StitchDivider />

          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9E7432]">
            {isBn ? 'কনের পরিবার' : "THE BRIDE'S FAMILY"}
          </p>
          <p className="mt-2 text-base font-medium italic text-[#36241B]">
            {brideParents.split('&')[0]?.trim() || 'Mr. Ibrahim Noor'}
          </p>
          <p className="text-[11px] text-[#7A6250]">{isBn ? 'পিতা' : 'Father'}</p>
          <p className="mt-2 text-base font-medium italic text-[#36241B]">
            {brideParents.split('&')[1]?.trim() || 'Mrs. Khadija Noor'}
          </p>
          <p className="text-[11px] text-[#7A6250]">{isBn ? 'মাতা' : 'Mother'}</p>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 4. THE COUPLE (STITCHED EMBROIDERED PHOTO FRAMES)                */}
      {/* ================================================================ */}
      <section className="px-5 py-7 text-center">
        <SoftReveal>
          <h2 className="text-3xl font-medium text-[#36241B]">
            {isBn ? 'বর ও কনে' : 'The couple'}
          </h2>
          <StitchDivider />

          <div className="mx-auto mt-4 w-48 rounded-2xl border-2 border-dashed border-[#A3262A] bg-[#FBF6EC] p-2 shadow-sm">
            <div className="h-52 w-full overflow-hidden rounded-xl border border-[#C28D38] bg-[#EADDC4]">
              {groomPhoto ? (
                <img src={groomPhoto} alt={groom} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-4xl font-bold italic text-[#A3262A]">
                  {groom[0]?.toUpperCase() || 'A'}
                </div>
              )}
            </div>
          </div>
          <h3 className="mt-3 font-serif text-2xl italic text-[#A3262A]">{groom}</h3>

          <div className="mx-auto mt-6 w-48 rounded-2xl border-2 border-dashed border-[#A3262A] bg-[#FBF6EC] p-2 shadow-sm">
            <div className="h-52 w-full overflow-hidden rounded-xl border border-[#C28D38] bg-[#EADDC4]">
              {bridePhoto ? (
                <img src={bridePhoto} alt={bride} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-4xl font-bold italic text-[#A3262A]">
                  {bride[0]?.toUpperCase() || 'M'}
                </div>
              )}
            </div>
          </div>
          <h3 className="mt-3 font-serif text-2xl italic text-[#A3262A]">{bride}</h3>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 5. THE CELEBRATIONS (3 INTERACTIVE TABS + KANTHA PANEL)          */}
      {/* ================================================================ */}
      <section className="px-4 py-8 text-center">
        <SoftReveal>
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9E7432]">
            {isBn ? 'প্রতিটি আনন্দঘন দিন আপনার সাথে' : 'EVERY DAY WE WOULD LOVE TO SHARE WITH YOU'}
          </p>
          <h2 className="mt-1 text-3xl font-medium text-[#36241B]">
            {isBn ? 'অনুষ্ঠানসূচি' : 'The celebrations'}
          </h2>
          <StitchDivider />

          <div className="mx-auto mt-4 flex max-w-[310px] rounded-full border border-[#D8C29B] bg-[#FBF6EC] p-1">
            {(['holud', 'wedding', 'reception'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setActiveTab(k)}
                className={`flex-1 rounded-full py-2 text-xs font-bold transition ${
                  activeTab === k ? 'bg-[#A3262A] text-white shadow-xs' : 'text-[#5C4637]'
                }`}
              >
                {celebrations[k].tab}
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border-2 border-dashed border-[#A3262A]/75 bg-[#FBF6EC] p-3 shadow-xs">
            <div className="flex items-center justify-between pb-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9E7432]">
                {active.dateUpper}
              </p>
              {active.badge ? (
                <span className="rounded-full bg-[#A3262A] px-2.5 py-0.5 text-[9px] font-bold text-white">
                  {active.badge}
                </span>
              ) : null}
            </div>
            <div className="overflow-hidden rounded-xl border border-[#C28D38]">
              <img
                src="/themes/nakshi-kantha-quilt/nakshi-ceremony.jpg"
                alt={active.tab}
                className="h-40 w-full object-cover"
              />
            </div>
            <h3 className="mt-3 text-2xl font-medium text-[#A3262A]">{active.tab}</h3>
            <p className="mt-0.5 text-xs font-semibold text-[#5C4637]">{active.time}</p>
            <p className="mt-1 text-sm font-bold text-[#36241B]">{active.venue}</p>
            <p className="text-xs text-[#7A6250]">{active.area}</p>
            <a
              href={mapsLink(`${active.venue}, ${active.area}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full bg-[#A3262A] px-5 py-2 text-xs font-bold text-white shadow-sm"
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
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9E7432]">
            {isBn ? 'দিকনির্দেশনা' : 'TAP FOR DIRECTIONS'}
          </p>
          <h2 className="mt-1 text-3xl font-medium text-[#36241B]">
            {isBn ? 'কোথায় আসবেন' : 'Where to find us'}
          </h2>
          <StitchDivider />
        </SoftReveal>
        <div className="mt-4 space-y-4">
          {(['holud', 'wedding', 'reception'] as const).map((k) => {
            const c = celebrations[k];
            return (
              <SoftReveal key={k}>
                <div className="rounded-2xl border border-dashed border-[#A3262A]/75 bg-[#FBF6EC] px-4 py-5 text-center shadow-xs">
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9E7432]">{c.tab}</p>
                  <p className="mt-1 text-xs text-[#5C4637]">
                    {c.dateUpper} · {c.time}
                  </p>
                  <h3 className="mt-2 text-xl font-medium text-[#A3262A]">{c.venue}</h3>
                  <p className="text-xs text-[#7A6250]">{c.area}</p>
                  <a
                    href={mapsLink(`${c.venue}, ${c.area}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block rounded-full bg-[#A3262A] px-5 py-2 text-xs font-bold text-white shadow-sm"
                  >
                    {isBn ? 'গুগল ম্যাপে দেখুন' : 'Open in Google Maps'}
                  </a>
                </div>
              </SoftReveal>
            );
          })}
        </div>
      </section>

      {/* ================================================================ */}
      {/* 7. WILL YOU JOIN US? RSVP (WITH MULTI-DAY PILLS)                 */}
      {/* ================================================================ */}
      <section className="px-4 py-8">
        <SoftReveal>
          <div className="rounded-2xl border-2 border-dashed border-[#A3262A]/75 bg-[#FBF6EC] p-5 text-center shadow-xs">
            <h2 className="text-2xl font-medium text-[#A3262A]">
              {isBn ? 'আপনি কি আসছেন?' : 'Will you join us?'}
            </h2>
            <p className="mt-1 text-xs text-[#6B5444]">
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
                  className="w-full rounded-xl border border-[#D8C29B] bg-white px-3.5 py-2.5 text-xs text-[#36241B] focus:outline-none"
                />
                <input
                  value={rsvpPhone}
                  onChange={(e) => setRsvpPhone(e.target.value)}
                  placeholder={isBn ? 'ফোন নম্বর' : 'Phone number'}
                  className="w-full rounded-xl border border-[#D8C29B] bg-white px-3.5 py-2.5 text-xs text-[#36241B] focus:outline-none"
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
                          ? 'border-[#A3262A] bg-[#A3262A] text-white'
                          : 'border-[#D8C29B] bg-white text-[#5C4637]'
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
                  className="w-full rounded-xl border border-[#D8C29B] bg-white px-3.5 py-2 text-xs text-[#36241B] focus:outline-none"
                />
                <div className="pt-1">
                  <p className="mb-1.5 text-[11px] font-semibold text-[#5C4637]">
                    {isBn ? 'কোন কোন দিন আসছেন?' : 'Which days will you come?'}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(['holud', 'wedding', 'reception'] as const).map((dk) => {
                      const on = rsvpDays.includes(dk);
                      return (
                        <button
                          key={dk}
                          type="button"
                          onClick={() => toggleDay(dk)}
                          className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${
                            on
                              ? 'bg-[#A3262A] text-white'
                              : 'border border-[#D8C29B] bg-white text-[#5C4637]'
                          }`}
                        >
                          {celebrations[dk].dayPill}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={rsvpNote}
                  onChange={(e) => setRsvpNote(e.target.value)}
                  placeholder={isBn ? 'বর-কনের জন্য বার্তা (ঐচ্ছিক)' : 'A note for the couple (optional)'}
                  className="w-full resize-none rounded-xl border border-[#D8C29B] bg-white px-3.5 py-2 text-xs text-[#36241B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#A3262A] py-3 text-xs font-bold text-white shadow-sm"
                >
                  {isBn ? 'উত্তর পাঠান' : 'Send reply'}
                </button>
              </form>
            ) : (
              <p className="mt-4 rounded-xl border border-[#C28D38] bg-white p-4 text-xs font-bold text-[#A3262A]">
                {isBn
                  ? `ধন্যবাদ ${rsvpName}! আপনার উত্তর পাওয়া গেছে।`
                  : `Thank you ${rsvpName}! Your reply has been received.`}
              </p>
            )}
          </div>
        </SoftReveal>
      </section>

      {/* ================================================================ */}
      {/* 8. MIDNIGHT EMBROIDERED RIVER BOAT FINALE                        */}
      {/* ================================================================ */}
      <section className="bg-[#1B232C] px-5 pt-8 pb-10 text-center text-white">
        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#E6C37A]">
          {isBn ? 'শুভ উদযাপন' : 'THE CELEBRATION IS HERE'}
        </p>
        <p className="mx-auto mt-3 max-w-xs text-xs italic leading-relaxed text-[#E5E0D5]/90">
          {isBn
            ? 'আপনার দোয়া ও উপস্থিতিই আমাদের সবচেয়ে বড় উপহার।'
            : 'Your prayers and your presence are the best gifts we could ask for.'}
        </p>
        <p className="mt-4 font-serif text-3xl italic text-[#FFF4DC]">
          {groom} <span className="text-[#E6C37A]">&amp;</span> {bride}
        </p>

        <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B8C4D4]">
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

        <div className="mx-auto mt-7 max-w-[320px] overflow-hidden rounded-2xl border border-dashed border-[#E6C37A]/80 shadow-2xl">
          <img
            src="/themes/nakshi-kantha-quilt/nakshi-night-boat.jpg"
            alt="Nakshi Kantha Midnight River Boat Finale"
            className="h-44 w-full object-cover"
          />
        </div>

        <div className="mt-6 inline-flex flex-col items-center rounded-xl border border-[#E6C37A]/55 bg-[#121820]/85 px-5 py-2.5">
          <span className="text-[11px] font-bold tracking-[0.32em] text-[#E6C37A]">
            DAWATLINK
          </span>
          <span className="mt-0.5 text-[9px] text-[#E5E0D5]/80">
            Digital Wedding Invitation
          </span>
        </div>
      </section>
    </div>
  );
}
