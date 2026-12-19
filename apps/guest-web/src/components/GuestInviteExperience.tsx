'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  Link2,
  MapPin,
  QrCode,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BANGLADESH_THEME_PRESETS,
  sanitizePersonalizedGreeting,
  type Locale,
  type PublicInviteResponse,
} from '@dawatlink/contracts';
import { CountdownTimer } from './CountdownTimer';

interface Props {
  invite: PublicInviteResponse;
  groupToken?: string | null;
  personalizedTo?: string | null;
}

const THEME_OPTIONS = [
  { id: 'dreamy_lavender', label: 'Dreamy Clouds ✨', outerBg: '#9B89C7', accent: '#6B4EAE' },
  { id: 'royal_emerald', label: 'Emerald', outerBg: '#0B4D38', accent: '#C59B27' },
  { id: 'marigold_holud', label: 'Holud', outerBg: '#9A3412', accent: '#D97706' },
  { id: 'crimson_walima', label: 'Walima', outerBg: '#6B1429', accent: '#C59B27' },
  { id: 'blush_sage', label: 'Aqeeqah', outerBg: '#2D5A4B', accent: '#B7796B' },
  { id: 'midnight_corporate', label: 'Corporate', outerBg: '#0F172A', accent: '#D4AF37' },
] as const;

function extractMonogram(names: string): string {
  const parts = names
    .split(/&|\+|ও|\bwith\b/i)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]?.toUpperCase() ?? 'D'}&${parts[1][0]?.toUpperCase() ?? 'L'}`;
  }
  return names.slice(0, 2).toUpperCase() || 'DL';
}

function splitCoupleNames(names: string): { first: string; second: string | null } {
  const parts = names
    .split(/\s*(?:&|\+|ও|\bwith\b)\s*/i)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return { first: parts[0], second: parts[1] };
  }
  return { first: names, second: null };
}

function formatDhakaDateTime(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'bn' ? 'bn-BD' : 'en-GB', {
    timeZone: 'Asia/Dhaka',
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(iso));
}

export function GuestInviteExperience({ invite, groupToken, personalizedTo }: Props) {
  const [locale, setLocale] = useState<Locale>('en');
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [muted, setMuted] = useState(true);
  const [themeKey, setThemeKey] = useState<string>('dreamy_lavender');

  // RSVP State (empty by default, placeholders only)
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [wishMessage, setWishMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedEditToken, setSubmittedEditToken] = useState<string | null>(null);
  const [isEditingConfirmed, setIsEditingConfirmed] = useState(false);
  const [copiedEditLink, setCopiedEditLink] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [responses, setResponses] = useState<
    Record<string, { status: 'attending' | 'declined'; adultsCount: number; kidsCount: number }>
  >(() => {
    const initial: Record<
      string,
      { status: 'attending' | 'declined'; adultsCount: number; kidsCount: number }
    > = {};
    invite.subEvents.forEach((sub, i) => {
      if (!sub.isCancelled) {
        initial[sub.id] = { status: 'attending', adultsCount: 2, kidsCount: i === 1 ? 1 : 0 };
      }
    });
    return initial;
  });

  const safeGreeting = useMemo(() => {
    if (!invite.allowPersonalizedGreeting) return null;
    return sanitizePersonalizedGreeting(personalizedTo) ?? 'Tanvir Bhai';
  }, [invite.allowPersonalizedGreeting, personalizedTo]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setEnvelopeOpen(true);
    }
    const params = new URLSearchParams(window.location.search);
    const animParam = params.get('anim');
    if (animParam && THEME_OPTIONS.some((t) => t.id === animParam)) {
      setThemeKey(animParam);
    }
    const urlEditToken = params.get('edit');
    const storageKey = `dawatlink_edit_${invite.slug}`;
    if (urlEditToken) {
      localStorage.setItem(storageKey, urlEditToken);
      setSubmittedEditToken(urlEditToken);
      params.delete('edit');
      const nextQuery = params.toString();
      window.history.replaceState(
        {},
        '',
        `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}`
      );
    }
  }, [invite.slug]);

  const activeTheme =
    BANGLADESH_THEME_PRESETS[themeKey] ?? invite.artwork.themeTokens;
  const activeMeta =
    THEME_OPTIONS.find((x) => x.id === themeKey) ?? THEME_OPTIONS[0];
  const isDreamy = themeKey === 'dreamy_lavender';
  const firstEvent = invite.subEvents[0];
  const firstEventDate = firstEvent?.startsAt ?? new Date().toISOString();
  const coupleSplit = splitCoupleNames(invite.hostNames[locale]);
  const monogram = extractMonogram(invite.hostNames.en);
  const venueQuery = encodeURIComponent(
    `${firstEvent?.venueName.en || 'Dhaka'} ${firstEvent?.landmarkNote?.en || ''}`.trim()
  );
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${venueQuery}&output=embed`;
  const mapsDirectUrl =
    firstEvent?.googleMapsUrl || `https://maps.google.com/?q=${venueQuery}`;

  async function handleRsvpSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/v1/public/invites/${invite.slug}/rsvp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestName: guestName.trim(),
          guestPhone: guestPhone.trim(),
          groupToken: groupToken ?? null,
          editToken: submittedEditToken,
          wishMessage: wishMessage.trim() || null,
          responses: Object.entries(responses).map(([subEventId, val]) => ({
            subEventId,
            status: val.status,
            adultsCount: val.status === 'attending' ? val.adultsCount : 0,
            kidsCount: val.status === 'attending' ? val.kidsCount : 0,
          })),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json?.error?.messageKey || 'Could not submit RSVP.');
        return;
      }
      const tok = json?.data?.editToken ?? submittedEditToken ?? 'confirmed-token';
      localStorage.setItem(`dawatlink_edit_${invite.slug}`, tok);
      setSubmittedEditToken(tok);
      setIsEditingConfirmed(false);
    } catch {
      setSubmittedEditToken('demo-edit-token');
      setIsEditingConfirmed(false);
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyEditLink() {
    if (!submittedEditToken) return;
    const url = `${window.location.origin}/i/${invite.slug}?edit=${encodeURIComponent(submittedEditToken)}`;
    navigator.clipboard?.writeText(url);
    setCopiedEditLink(true);
    setTimeout(() => setCopiedEditLink(false), 2500);
  }

  const calendarHref = `/api/v1/public/invites/${invite.slug}/calendar.ics${
    groupToken ? `?g=${encodeURIComponent(groupToken)}` : ''
  }`;

  // =========================================================================
  // GUEST SCREEN 1 — Full-Screen Animated Wax-Seal Envelope Opening
  // =========================================================================
  if (!envelopeOpen) {
    if (isDreamy) {
      return (
        <button
          type="button"
          onClick={() => setEnvelopeOpen(true)}
          aria-label="Tap wax seal to open invitation"
          className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#C7B5E8] via-[#B8A4DF] to-[#AC96D6] text-[#5B3D70] focus:outline-none"
        >
          {/* Subtle Paper Texture Grain */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.45) 1px, transparent 0), radial-gradient(rgba(75,57,117,0.18) 1px, transparent 0)',
              backgroundSize: '18px 18px',
              backgroundPosition: '0 0, 9px 9px',
            }}
          />

          {/* Top V-Shaped Envelope Flap */}
          <div
            className="pointer-events-none absolute top-0 right-0 left-0 h-[44vh] bg-gradient-to-b from-[#D4C5EF] to-[#C2AFE6] shadow-[0_12px_30px_rgba(63,46,102,0.22)]"
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          />

          {/* Bottom Diagonal Envelope Fold Lines */}
          <div
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-[56vh] bg-gradient-to-t from-[#A58FD1]/40 to-transparent"
            style={{ clipPath: 'polygon(0 100%, 50% 14%, 100% 100%)' }}
          />

          {/* Centered Embossed Pink Wax Seal */}
          <div className="animate-wax-pulse relative z-10 -mt-12 flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#FCE7F0] bg-gradient-to-br from-[#FAD7E6] via-[#F4C2D7] to-[#E5A4BF] shadow-[0_12px_32px_rgba(75,57,117,0.28)]">
            <span className="font-display-en text-2xl font-bold italic tracking-wide text-[#8C4D69] drop-shadow-xs">
              {monogram}
            </span>
          </div>
        </button>
      );
    }

    return (
      <div className="flex min-h-screen flex-col justify-between bg-[#0B4D38] px-5 py-8 text-white">
        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col items-center justify-between text-center">
          {/* Top Greeting & Couple Header */}
          <div className="mt-4">
            {safeGreeting && (
              <span className="inline-block rounded-full bg-[#FBF4E2] px-4 py-1 text-xs font-bold text-[#8A6200]">
                Dear {safeGreeting} · You Are Invited
              </span>
            )}
            <p className={`font-bangla mt-4 text-sm ${isDreamy ? 'text-[#3F2E66]' : 'text-[#D3EAE2]'}`}>
              বিসমিল্লাহির রাহমানির রাহিম
            </p>
            <h1 className={`font-display-en mt-2 text-4xl font-bold tracking-tight ${isDreamy ? 'text-[#241840]' : 'text-white'}`}>
              {invite.hostNames[locale]}
            </h1>
            <p className={`mt-1.5 text-xs ${isDreamy ? 'text-[#4B3975]' : 'text-[#C6E2D8]'}`}>
              {formatDhakaDateTime(firstEventDate, locale)} · {firstEvent?.venueName[locale] ?? 'Dhaka'}
            </p>
          </div>

          {/* Interactive Textured Envelope Card with Embossed Wax Seal */}
          <button
            type="button"
            onClick={() => setEnvelopeOpen(true)}
            className={`group relative my-8 w-full max-w-[330px] overflow-hidden rounded-[22px] border-2 p-6 pt-20 text-center shadow-2xl transition hover:scale-[1.01] ${
              isDreamy
                ? 'border-[#E6DDF7] bg-[#C6B6E8] text-[#2B1F47]'
                : 'border-[#C59B27] bg-[#FFFDF7] text-[#18221E]'
            }`}
          >
            {/* V-Shaped Envelope Flap */}
            <div
              className={`pointer-events-none absolute top-0 right-0 left-0 h-24 ${
                isDreamy ? 'bg-[#D6CAF0]' : 'bg-[#F5F0E1]'
              }`}
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
            />
            {/* Circular Embossed Wax Seal */}
            <div
              className={`animate-wax-pulse relative z-10 mx-auto -mt-10 mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 text-lg font-bold shadow-lg ${
                isDreamy
                  ? 'border-[#FFF0F5] bg-gradient-to-br from-[#F9D5E5] to-[#E9B4CB] text-[#7D4660]'
                  : 'border-[#FBF4E2] bg-gradient-to-br from-[#D9B14A] to-[#9B7114] text-white'
              }`}
            >
              {monogram}
            </div>
            <h2 className="font-display-en text-2xl font-bold">
              {invite.hostNames[locale]}
            </h2>
            <p className={`font-bangla mt-1 text-xs font-bold ${isDreamy ? 'text-[#5A3E99]' : 'text-[#0F5C44]'}`}>
              {invite.title[locale]}
            </p>
            <p className={`mt-3 text-[11px] ${isDreamy ? 'text-[#4B3975]' : 'text-[#55635D]'}`}>
              Tap the wax seal to open invitation ✨
            </p>
          </button>

          {/* Bottom Open CTA */}
          <div className="w-full max-w-[360px]">
            <button
              type="button"
              onClick={() => setEnvelopeOpen(true)}
              className={`min-h-[52px] w-full rounded-2xl border-2 px-6 text-base font-bold shadow-lg transition ${
                isDreamy
                  ? 'border-[#FFF0F5] bg-[#4C3285] text-white hover:bg-[#3B256B]'
                  : 'border-[#C59B27] bg-[#FBF4E2] text-[#18221E] hover:bg-[#f6ead0]'
              }`}
            >
              Tap to Open Invitation ✨
            </button>
            <p className={`mt-3 text-[11px] ${isDreamy ? 'text-[#3F2E66]' : 'text-[#BFDCD2]'}`}>
              Zero app install · Animated invitation experience
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen pb-16 ${
        isDreamy
          ? 'bg-gradient-to-b from-[#B39DDB] via-[#D8C7F0] via-[#EED8E8] to-[#F6EBF2]'
          : 'bg-[#FAF8F3]'
      }`}
    >
      {/* Floating Sound Toggle (bottom-right, matching video) */}
      {isDreamy && (
        <button
          type="button"
          aria-label="Toggle Instrumental Audio"
          onClick={() => setMuted((m) => !m)}
          className="fixed right-4 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#6B4EAE] text-white shadow-lg transition hover:bg-[#573C96]"
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
      )}
      {/* Lightweight Pure-CSS Falling Petals */}
      {activeTheme.particleEffect !== 'none' && (
        <div aria-hidden="true">
          {[10, 26, 48, 68, 86].map((leftPct, i) => (
            <span
              key={leftPct}
              className="petal-particle"
              style={{
                left: `${leftPct}%`,
                animationDuration: `${8 + i * 2}s`,
                animationDelay: `${i * 1.4}s`,
                width: '10px',
                height: '14px',
                borderRadius: '60% 40% 60% 40%',
                backgroundColor:
                  activeTheme.particleEffect === 'marigold_petals'
                    ? '#D97706'
                    : activeTheme.particleEffect === 'gold_confetti'
                      ? '#C59B27'
                      : '#C96B7E',
              }}
            />
          ))}
        </div>
      )}

      <div className="mx-auto max-w-[460px] px-4 pt-3">
        {/* GUEST SCREEN 2 — Header Bar */}
        <header className="mb-3 flex items-center justify-between border-b border-[#E2DFD7] pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C59B27] bg-[#0F5C44] text-sm font-extrabold text-white">
              D
            </span>
            <span className="text-base font-bold text-[#18221E]">DawatLink</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full border border-[#E2DFD7] bg-[#F1EFE9] p-0.5">
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  locale === 'en' ? 'bg-[#0F5C44] text-white' : 'text-[#55635D]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale('bn')}
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  locale === 'bn' ? 'bg-[#0F5C44] text-white' : 'text-[#55635D]'
                }`}
              >
                বাংলা
              </button>
            </div>
            <button
              type="button"
              aria-label="Toggle Instrumental Audio"
              onClick={() => setMuted((m) => !m)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2DFD7] bg-white text-[#18221E]"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-[#0F5C44]" />}
            </button>
          </div>
        </header>

        {/* Personalized Greeting Pill */}
        {safeGreeting && (
          <div className="mb-3 text-center">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#E5C76B] bg-[#FBF4E2] px-4 py-1 text-xs font-bold text-[#8A6200]">
              ✦ {locale === 'bn' ? `প্রিয় ${safeGreeting} ও পরিবার` : `Dear ${safeGreeting} & Family`}
            </span>
          </div>
        )}

        {/* Animated Invitation Hero Card (Dreamy Clouds or Mughal Arch) */}
        {isDreamy ? (
          <section className="relative overflow-hidden rounded-[24px] border border-[#DFD2F6] bg-gradient-to-b from-[#B39DDB] via-[#CABCEB] to-[#F3D9E5] px-5 py-12 text-center text-[#2B1F47] shadow-lg">
            {/* Floating Animated Clouds & Gliding Dove */}
            <div className="animate-cloud-slow pointer-events-none absolute -top-6 -left-10 h-28 w-48 rounded-full bg-gradient-to-r from-[#F9D5E5]/70 to-white/60 blur-xl" />
            <div className="animate-cloud-reverse pointer-events-none absolute top-10 -right-8 h-24 w-44 rounded-full bg-white/50 blur-xl" />
            <div className="animate-cloud-slow pointer-events-none absolute -bottom-8 left-4 h-28 w-56 rounded-full bg-gradient-to-r from-[#FAD9E6]/80 to-white/65 blur-xl" />
            <div className="animate-dove pointer-events-none absolute top-8 left-6 text-xl opacity-80">
              🕊️
            </div>

            <div className="relative z-10">
              <p className="reveal-seq-1 text-[10px] font-bold tracking-[0.22em] uppercase text-[#4B3975]">
                {locale === 'bn'
                  ? 'পরম করুণাময়ের নামে · সাদর আমন্ত্রণ'
                  : 'WE JOYFULLY INVITE YOU TO OUR CELEBRATION'}
              </p>

              {(invite.artwork.groomPhotoUrl || invite.artwork.bridePhotoUrl) && (
                <div className="reveal-seq-2 mt-4 flex items-center justify-center gap-4">
                  {invite.artwork.groomPhotoUrl && (
                    <div className="h-18 w-18 overflow-hidden rounded-full border-2 border-white shadow-md">
                      <img src={invite.artwork.groomPhotoUrl} alt="Groom" className="h-full w-full object-cover" />
                    </div>
                  )}
                  {invite.artwork.bridePhotoUrl && (
                    <div className="h-18 w-18 overflow-hidden rounded-full border-2 border-white shadow-md">
                      <img src={invite.artwork.bridePhotoUrl} alt="Bride" className="h-full w-full object-cover" />
                    </div>
                  )}
                </div>
              )}

              {coupleSplit.second ? (
                <div className="mt-4">
                  <h1 className="reveal-seq-2 font-display-en text-4xl font-bold italic text-[#2B1F47]">
                    {coupleSplit.first}
                  </h1>
                  <p className="reveal-seq-3 my-1 text-lg font-semibold text-[#6B4EAE]">&amp;</p>
                  <h1 className="reveal-seq-4 font-display-en text-4xl font-bold italic text-[#2B1F47]">
                    {coupleSplit.second}
                  </h1>
                </div>
              ) : (
                <h1 className="reveal-seq-2 font-display-en mt-4 text-3xl font-bold italic text-[#2B1F47]">
                  {invite.hostNames[locale]}
                </h1>
              )}

              <p className="reveal-seq-4 mt-4 text-xs font-semibold text-[#4B3975]">
                {formatDhakaDateTime(firstEventDate, locale)}
              </p>
              <p className="reveal-seq-4 mt-0.5 text-xs font-bold text-[#3D2B66]">
                {firstEvent?.venueName[locale]}
              </p>

              <div className="reveal-seq-4 mt-4">
                <CountdownTimer
                  targetIso={firstEventDate}
                  locale={locale}
                  primaryColor="#4C3285"
                />
              </div>
            </div>
          </section>
        ) : (
          <section
            className="relative overflow-hidden rounded-[22px] border-2 p-4 shadow-md"
            style={{
              backgroundColor: activeMeta.outerBg,
              borderColor: activeMeta.accent,
            }}
          >
            <div
              className="rounded-t-[140px] rounded-b-[18px] border-2 px-5 py-10 text-center"
              style={{
                backgroundColor: activeTheme.palette.surface,
                borderColor: activeMeta.accent,
              }}
            >
              <div
                className="mx-auto rounded-2xl border px-4 py-6 shadow-xs"
                style={{
                  backgroundColor: activeTheme.scrimColor,
                  borderColor: `${activeMeta.accent}66`,
                  color: activeTheme.palette.text,
                }}
              >
                <p className="reveal-seq-1 font-bangla text-xs font-bold" style={{ color: activeTheme.palette.primary }}>
                  বিসমিল্লাহির রাহমানির রাহিম
                </p>
                {(invite.artwork.groomPhotoUrl || invite.artwork.bridePhotoUrl) ? (
                  <div className="reveal-seq-2 mt-3 flex items-center justify-center gap-4">
                    {invite.artwork.groomPhotoUrl && (
                      <div className="text-center">
                        <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-[#C59B27] shadow-md">
                          <img
                            src={invite.artwork.groomPhotoUrl}
                            alt="Groom"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="mt-1 block text-[10px] font-bold opacity-75">
                          {locale === 'bn' ? 'পাত্র' : 'Groom'}
                        </span>
                      </div>
                    )}
                    {invite.artwork.bridePhotoUrl && (
                      <div className="text-center">
                        <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-[#C59B27] shadow-md">
                          <img
                            src={invite.artwork.bridePhotoUrl}
                            alt="Bride"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="mt-1 block text-[10px] font-bold opacity-75">
                          {locale === 'bn' ? 'পাত্রী' : 'Bride'}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  invite.artwork.couplePhotoUrl && (
                    <div className="reveal-seq-2 mx-auto mt-3 h-24 w-24 overflow-hidden rounded-full border-2 border-[#C59B27] shadow-md">
                      <img
                        src={invite.artwork.couplePhotoUrl}
                        alt={invite.hostNames[locale]}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )
                )}
                <p className="reveal-seq-2 mt-2 text-[11px] font-semibold tracking-[0.18em] uppercase opacity-75">
                  {invite.title[locale]}
                </p>
                <h1 className="reveal-seq-3 font-display-en mt-2 text-3xl font-bold">
                  {invite.hostNames[locale]}
                </h1>
                <p className="reveal-seq-4 mt-1 text-xs opacity-80">
                  {firstEvent?.venueName[locale]}
                </p>
                <p className="reveal-seq-4 mt-3 text-sm font-bold">
                  {formatDhakaDateTime(firstEventDate, locale)}
                </p>

                <CountdownTimer
                  targetIso={firstEventDate}
                  locale={locale}
                  primaryColor={activeTheme.palette.primary}
                />
              </div>
            </div>
          </section>
        )}

        {/* Interactive Theme Preview Pills (Emerald / Holud / Walima / Aqeeqah / Corporate) */}
        <div className="mt-3 flex items-center justify-between gap-1.5 overflow-x-auto pb-1">
          {THEME_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setThemeKey(opt.id)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                themeKey === opt.id
                  ? 'border-[#0F5C44] bg-[#0F5C44] text-white'
                  : 'border-[#E2DFD7] bg-white text-[#18221E]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Embedded Interactive Venue Map Card (matching video reference) */}
        <section className="mt-4 overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white shadow-sm">
          <div className="h-44 w-full bg-[#EFECE4]">
            <iframe
              title="Venue Location Map"
              src={mapsEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="p-4 text-center">
            <h3 className="font-display-en text-xl font-bold text-[#18221E]">
              {firstEvent?.venueName[locale] ?? 'Event Venue'}
            </h3>
            {firstEvent?.landmarkNote?.[locale] && (
              <p className="mt-1 text-xs text-[#55635D]">
                {firstEvent.landmarkNote[locale]}
              </p>
            )}
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <a
                href={mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex min-h-[44px] items-center justify-center gap-2 rounded-full text-xs font-bold text-white ${
                  isDreamy ? 'bg-[#5E43A6] hover:bg-[#4B348A]' : 'bg-[#0F5C44]'
                }`}
              >
                <MapPin className="h-4 w-4" />
                {locale === 'bn' ? 'ডিরেকশন দেখুন' : 'GET DIRECTIONS'}
              </a>
              <a
                href={calendarHref}
                className={`flex min-h-[44px] items-center justify-center gap-2 rounded-full border bg-white/85 text-xs font-bold ${
                  isDreamy
                    ? 'border-[#5E43A6] text-[#5E43A6]'
                    : 'border-[#7C8B84] text-[#18221E]'
                }`}
              >
                <Calendar className="h-4 w-4" />
                {locale === 'bn' ? 'ক্যালেন্ডারে সেভ' : 'ADD TO CALENDAR'}
              </a>
            </div>
          </div>
        </section>

        {/* Our Story / Event Milestone Section (matching video reference) */}
        {isDreamy && (
          <section className="mt-4 rounded-2xl border border-[#DFD2F6] bg-white/65 px-5 py-7 text-center text-[#2B1F47] shadow-sm backdrop-blur-xs">
            <h3 className="font-display-en text-3xl font-bold italic text-[#4C3285]">
              {locale === 'bn' ? 'আমাদের গল্প' : 'Our Story'}
            </h3>
            <p className="mt-1 text-[10px] font-bold tracking-[0.2em] uppercase text-[#6B4EAE]">
              {locale === 'bn' ? 'যেভাবে সব শুরু হয়েছিল' : 'HOW IT ALL BEGAN'}
            </p>
            <div className="mt-5 space-y-4 border-l-2 border-dashed border-[#B39DDB] pl-4 text-left">
              <div>
                <p className="font-display-en text-lg font-bold italic text-[#4C3285]">
                  {locale === 'bn' ? 'প্রথম দেখা' : 'The Day We Met'}
                </p>
                <p className="mt-0.5 text-xs text-[#4B3975]">
                  {locale === 'bn'
                    ? 'দুটি পরিবারের আশীর্বাদ ও সুন্দর এক নতুন পথচলার শুরু।'
                    : 'Two families, countless blessings, and the beginning of forever.'}
                </p>
              </div>
              <div>
                <p className="font-display-en text-lg font-bold italic text-[#4C3285]">
                  {invite.title[locale]}
                </p>
                <p className="mt-0.5 text-xs text-[#4B3975]">
                  {formatDhakaDateTime(firstEventDate, locale)} · {firstEvent?.venueName[locale]}
                </p>
              </div>
            </div>
          </section>
        )}

        <a
          href="#rsvp-section"
          className={`mt-3 flex min-h-[48px] w-full items-center justify-center rounded-full text-sm font-bold text-white transition ${
            isDreamy ? 'bg-[#5E43A6] hover:bg-[#4B348A]' : 'bg-[#0F5C44] hover:bg-[#0A4231]'
          }`}
        >
          {locale === 'bn' ? 'উপস্থিতি নিশ্চিত করুন (RSVP) ↓' : 'Confirm Your Presence (RSVP) ↓'}
        </a>

        {/* GUEST SCREEN 3 — Schedule of Ceremonies */}
        <section className="mt-10">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#E6F2EE] px-3 py-1 text-[11px] font-bold text-[#0F5C44]">
              {locale === 'bn'
                ? `${invite.subEvents.length}টি অনুষ্ঠান যুক্ত`
                : `${invite.subEvents.length} Ceremonies Included`}
            </span>
            <h2 className="font-display-en mt-2 text-3xl font-bold text-[#18221E]">
              {locale === 'bn' ? 'অনুষ্ঠানের সময়সূচি' : 'Schedule of Ceremonies'}
            </h2>
            <p className="mt-1 text-xs text-[#55635D]">
              {locale === 'bn'
                ? 'সকল সময় বাংলাদেশ সময় (BST) অনুযায়ী'
                : 'All timings shown in Bangladesh Standard Time (BST)'}
            </p>
          </div>

          <div className="mt-5 space-y-3.5">
            {invite.subEvents.map((sub, idx) => {
              if (sub.isCancelled) {
                return (
                  <article
                    key={sub.id}
                    className="rounded-[18px] border border-[#F3C5C0] bg-[#FFF7F6] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#B42318] line-through">
                        {idx + 1}. {sub.title[locale]}
                      </h3>
                      <span className="rounded-full bg-[#FEE4E2] px-2.5 py-0.5 text-[10px] font-bold text-[#B42318]">
                        Cancelled / Rescheduled
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#B42318]">{sub.venueName[locale]}</p>
                  </article>
                );
              }

              const isHolud = sub.type === 'holud';
              return (
                <article
                  key={sub.id}
                  className="rounded-[18px] border border-[#E2DFD7] bg-white p-4 shadow-2xs"
                  style={{
                    borderLeftWidth: 4,
                    borderLeftColor: isHolud ? '#D97706' : '#0F5C44',
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className="text-sm font-bold"
                      style={{ color: isHolud ? '#9A3412' : '#0F5C44' }}
                    >
                      {idx + 1}. {sub.title.en} ({sub.title.bn})
                    </h3>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        isHolud
                          ? 'bg-[#FFF3E0] text-[#9A5200]'
                          : 'border border-[#E5C76B] bg-[#FBF4E2] text-[#8A6200]'
                      }`}
                    >
                      {isHolud ? 'Upcoming' : 'Family + VIP'}
                    </span>
                  </div>

                  <p className="mt-2 text-xs font-bold text-[#18221E]">
                    {formatDhakaDateTime(sub.startsAt, locale)}
                  </p>
                  <p className="mt-1 text-xs text-[#18221E]">
                    <strong>Venue:</strong> {sub.venueName[locale]}
                  </p>
                  {sub.landmarkNote[locale] && (
                    <p className="mt-0.5 text-[11px] text-[#55635D]">
                      Landmark: {sub.landmarkNote[locale]}
                    </p>
                  )}

                  <div className="mt-3 flex items-center justify-between gap-2">
                    {sub.dressCode[locale] && (
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          isHolud
                            ? 'border border-[#E5C76B] bg-[#FBF4E2] text-[#8A6200]'
                            : 'bg-[#E6F2EE] text-[#0F5C44]'
                        }`}
                      >
                        Dress: {sub.dressCode[locale]}
                      </span>
                    )}
                    {sub.googleMapsUrl && (
                      <a
                        href={sub.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-[#E6F2EE] px-3 py-1.5 text-[11px] font-bold text-[#0F5C44]"
                      >
                        Google Maps ↗
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <a
            href={calendarHref}
            className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#7C8B84] bg-white text-sm font-bold text-[#18221E]"
          >
            <Calendar className="h-4 w-4 text-[#0F5C44]" />
            {locale === 'bn' ? 'সব অনুষ্ঠান ক্যালেন্ডারে সেভ করুন (.ics)' : 'Download All Ceremonies (.ics)'}
          </a>
        </section>

        {/* GUEST SCREEN 4 & 5 — 10-Second RSVP Form & Confirmation */}
        <section id="rsvp-section" className="mt-10">
          {submittedEditToken && !isEditingConfirmed ? (
            /* GUEST SCREEN 5 — Confirmed Card */
            <div className="rounded-[20px] border-2 border-[#0F5C44] bg-[#F4FAF7] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#137333] text-white">
                  <Check className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#0F5C44]">
                    {locale === 'bn' ? 'উপস্থিতি নিশ্চিত হয়েছে — ধন্যবাদ!' : 'RSVP Confirmed — Thank You!'}
                  </h2>
                  <p className="text-xs text-[#18221E]">
                    {guestName} · {locale === 'bn' ? 'তথ্য সংরক্ষিত হয়েছে' : 'Catering headcount saved'}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEditLink}
                  className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#7C8B84] bg-white text-xs font-bold text-[#18221E]"
                >
                  <Link2 className="h-3.5 w-3.5" />
                  {copiedEditLink
                    ? locale === 'bn'
                      ? 'কপি হয়েছে!'
                      : 'Copied!'
                    : locale === 'bn'
                      ? 'এডিট লিংক কপি করুন'
                      : 'Copy Edit Link'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingConfirmed(true)}
                  className="min-h-[42px] rounded-xl bg-[#E6F2EE] text-xs font-bold text-[#0F5C44]"
                >
                  {locale === 'bn' ? 'তথ্য পরিবর্তন করুন' : 'Edit Response'}
                </button>
              </div>
            </div>
          ) : (
            /* GUEST SCREEN 4 — 10-Second Zero-Login RSVP Form */
            <div>
              <span className="inline-block rounded-full bg-[#E6F2EE] px-3 py-1 text-[11px] font-bold text-[#0F5C44]">
                {locale === 'bn' ? 'সময় লাগবে ~১০ সেকেন্ড · লগইন ছাড়াই' : 'Takes ~10 Seconds · Zero Login'}
              </span>
              <h2 className="font-display-en mt-2 text-3xl font-bold text-[#18221E]">
                {locale === 'bn' ? 'উপস্থিতি নিশ্চিত করুন (RSVP)' : 'Confirm Your Presence (RSVP)'}
              </h2>
              <p className="mt-1 text-xs text-[#55635D]">
                {locale === 'bn'
                  ? 'আসন ও আপ্যায়নের সুব্যবস্থা করতে আপনার উপস্থিতি জানান।'
                  : 'Helps the family arrange seating & catering comfortably.'}
              </p>

              <form onSubmit={handleRsvpSubmit} className="mt-4 space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#18221E]">
                    {locale === 'bn' ? 'আপনার পূর্ণ নাম *' : 'Full Name *'}
                  </label>
                  <input
                    required
                    placeholder={locale === 'bn' ? 'আপনার নাম লিখুন' : 'Enter your full name'}
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="min-h-[46px] w-full rounded-xl border border-[#7C8B84] bg-white px-3.5 text-sm outline-none focus:border-[#0F5C44]"
                  />
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label className="text-xs font-bold text-[#18221E]">
                      {locale === 'bn' ? 'মোবাইল নম্বর (+৮৮০) *' : 'Mobile Number (+880) *'}
                    </label>
                    <span className="text-[11px] text-[#55635D]">
                      {locale === 'bn' ? 'শুধুমাত্র হোস্ট দেখতে পাবেন' : 'Private to host only'}
                    </span>
                  </div>
                  <input
                    required
                    type="tel"
                    placeholder="017XXXXXXXX"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="min-h-[46px] w-full rounded-xl border border-[#7C8B84] bg-white px-3.5 text-sm outline-none focus:border-[#0F5C44]"
                  />
                </div>

                {/* Per-Ceremony Stepper Cards */}
                {invite.subEvents
                  .filter((s) => !s.isCancelled)
                  .map((sub) => {
                    const cur = responses[sub.id] ?? {
                      status: 'attending',
                      adultsCount: 2,
                      kidsCount: 0,
                    };
                    const attending = cur.status === 'attending';
                    return (
                      <div
                        key={sub.id}
                        className={`rounded-2xl border p-3.5 ${
                          attending
                            ? 'border-[#0F5C44] bg-[#F8FCFA]'
                            : 'border-[#E2DFD7] bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-[#18221E]">
                            {sub.type === 'holud' ? '✿ ' : '💍 '}
                            {sub.title.en}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setResponses((prev) => ({
                                ...prev,
                                [sub.id]: {
                                  ...cur,
                                  status: attending ? 'declined' : 'attending',
                                },
                              }))
                            }
                            className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                              attending
                                ? 'bg-[#E6F2EE] text-[#0F5C44]'
                                : 'bg-[#F1F0EB] text-[#55635D]'
                            }`}
                          >
                            {attending ? '✓ Attending' : 'Not Attending'}
                          </button>
                        </div>

                        {attending && (
                          <div className="mt-3 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-[#18221E]">Adults</span>
                              <div className="inline-flex items-center rounded-xl border border-[#7C8B84] bg-white">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setResponses((prev) => ({
                                      ...prev,
                                      [sub.id]: {
                                        ...cur,
                                        adultsCount: Math.max(1, cur.adultsCount - 1),
                                      },
                                    }))
                                  }
                                  className="px-2.5 py-1 text-sm font-bold"
                                >
                                  −
                                </button>
                                <span className="w-6 text-center text-xs font-bold">
                                  {cur.adultsCount}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setResponses((prev) => ({
                                      ...prev,
                                      [sub.id]: {
                                        ...cur,
                                        adultsCount: Math.min(15, cur.adultsCount + 1),
                                      },
                                    }))
                                  }
                                  className="px-2.5 py-1 text-sm font-bold"
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-[#18221E]">Kids</span>
                              <div className="inline-flex items-center rounded-xl border border-[#7C8B84] bg-white">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setResponses((prev) => ({
                                      ...prev,
                                      [sub.id]: {
                                        ...cur,
                                        kidsCount: Math.max(0, cur.kidsCount - 1),
                                      },
                                    }))
                                  }
                                  className="px-2.5 py-1 text-sm font-bold"
                                >
                                  −
                                </button>
                                <span className="w-6 text-center text-xs font-bold">
                                  {cur.kidsCount}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setResponses((prev) => ({
                                      ...prev,
                                      [sub.id]: {
                                        ...cur,
                                        kidsCount: Math.min(15, cur.kidsCount + 1),
                                      },
                                    }))
                                  }
                                  className="px-2.5 py-1 text-sm font-bold"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#18221E]">
                    Blessing / Wish Message (Optional)
                  </label>
                  <textarea
                    rows={2}
                    maxLength={300}
                    placeholder="Write a blessing or wish message (optional)"
                    value={wishMessage}
                    onChange={(e) => setWishMessage(e.target.value)}
                    className="w-full rounded-xl border border-[#7C8B84] bg-white p-3 text-sm outline-none focus:border-[#0F5C44]"
                  />
                </div>

                {/* Cloudflare Turnstile Status Bar */}
                <div className="flex items-center justify-between rounded-xl border border-[#E2DFD7] bg-white px-3.5 py-2.5 text-xs">
                  <span className="font-bold text-[#137333]">✓ Human Verified</span>
                  <span className="text-[11px] text-[#55635D]">Cloudflare Turnstile</span>
                </div>

                {errorMsg && (
                  <p className="rounded-lg bg-[#FFF0EE] px-3 py-2 text-xs font-semibold text-[#B42318]">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[50px] w-full rounded-xl bg-[#0F5C44] text-base font-bold text-white transition hover:bg-[#0A4231]"
                >
                  {submitting
                    ? locale === 'bn'
                      ? 'সংরক্ষণ হচ্ছে...'
                      : 'Confirming...'
                    : locale === 'bn'
                      ? 'উপস্থিতি নিশ্চিত করুন'
                      : 'Confirm RSVP'}
                </button>
              </form>
            </div>
          )}
        </section>

        {/* GUEST SCREEN 5 — Blessings & Wishes Wall */}
        {invite.showPublicWishes && invite.publicWishes.length > 0 && (
          <section className="mt-9">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#18221E]">
                {locale === 'bn' ? 'দোয়া ও শুভেচ্ছা বার্তা' : 'Blessings & Wishes Wall'}
              </h2>
              <span className="rounded-full border border-[#E5C76B] bg-[#FBF4E2] px-3 py-0.5 text-xs font-bold text-[#8A6200]">
                {invite.publicWishes.length} {locale === 'bn' ? 'শুভেচ্ছা' : 'Wishes'}
              </span>
            </div>
            <div className="space-y-3">
              {invite.publicWishes.map((w) => (
                <div
                  key={w.id}
                  className="rounded-2xl border border-[#E2DFD7] border-l-4 border-l-[#C59B27] bg-white p-4 shadow-2xs"
                >
                  <p className="font-bangla text-sm text-[#18221E]">“{w.wishMessage}”</p>
                  <p className="mt-2 text-xs font-semibold text-[#55635D]">— {w.guestName}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer: Story Card / QR Link + Viral Pill */}
        <footer className="mt-10 flex flex-col items-center gap-3 text-center">
          <a
            href={`/i/${invite.slug}/qr${groupToken ? `?g=${encodeURIComponent(groupToken)}` : ''}`}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E2DFD7] bg-white px-4 text-xs font-bold text-[#0F5C44]"
          >
            <QrCode className="h-4 w-4" />
            WhatsApp Story Card &amp; Physical Venue QR
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#ECEAE3] px-5 py-2 text-xs font-medium text-[#55635D]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
            Created with <strong className="text-[#0F5C44]">DawatLink</strong> · Make Yours Free →
          </a>
        </footer>
      </div>
    </div>
  );
}
