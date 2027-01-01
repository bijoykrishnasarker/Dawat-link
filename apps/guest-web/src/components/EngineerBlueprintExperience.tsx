'use client';

import React, { useRef, useState } from 'react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'bn' | 'en';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

type CelebrationTab = 'holud' | 'wedding' | 'reception';

function GearBadge({ size = 40 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: '#102C60',
        border: '1.5px solid rgba(242, 190, 73, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 6px 18px rgba(6, 17, 41, 0.45)',
      }}
    >
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Zm0-5.2 1.2 2.4c.6.1 1.2.4 1.7.7l2.5-.9 1.7 1.7-.9 2.5c.3.5.6 1.1.7 1.7l2.4 1.2v2.4l-2.4 1.2c-.1.6-.4 1.2-.7 1.7l.9 2.5-1.7 1.7-2.5-.9c-.5.3-1.1.6-1.7.7L12 22h-2.4l-1.2-2.4c-.6-.1-1.2-.4-1.7-.7l-2.5.9-1.7-1.7.9-2.5c-.3-.5-.6-1.1-.7-1.7L.3 13.7v-2.4l2.4-1.2c.1-.6.4-1.2.7-1.7l-.9-2.5 1.7-1.7 2.5.9c.5-.3 1.1-.6 1.7-.7L9.6 3H12Z"
          fill="#F2BE49"
        />
        <circle cx="12" cy="12" r="2.2" fill="#102C60" />
      </svg>
    </div>
  );
}

function BlueprintDivider() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, margin: '12px auto 16px', maxWidth: 220 }}>
      <div style={{ flex: 1, height: 1, background: 'rgba(242, 190, 73, 0.45)' }} />
      <GearBadge size={26} />
      <div style={{ flex: 1, height: 1, background: 'rgba(242, 190, 73, 0.45)' }} />
    </div>
  );
}

function BlueprintSchematic({ tab }: { tab: CelebrationTab }) {
  if (tab === 'holud') {
    return (
      <svg viewBox="0 0 280 120" style={{ width: '100%', height: 112, display: 'block' }}>
        <rect x="12" y="10" width="256" height="100" rx="10" fill="none" stroke="rgba(255,255,255,0.28)" strokeDasharray="4 4" />
        <path d="M40 94 L40 44 L140 20 L240 44 L240 94" fill="none" stroke="#E8F1FF" strokeWidth="1.4" />
        <path d="M55 46 Q97 66 140 46 Q183 66 225 46" fill="none" stroke="#F2BE49" strokeWidth="1.5" />
        <circle cx="97" cy="56" r="5" fill="none" stroke="#F2BE49" strokeWidth="1.2" />
        <circle cx="183" cy="56" r="5" fill="none" stroke="#F2BE49" strokeWidth="1.2" />
        <line x1="28" y1="94" x2="252" y2="94" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
        <text x="140" y="84" textAnchor="middle" fill="#F2BE49" fontSize="9" letterSpacing="2" fontFamily="monospace">
          GAYE HOLUD STAGE · ELEV. A
        </text>
      </svg>
    );
  }
  if (tab === 'wedding') {
    return (
      <svg viewBox="0 0 280 120" style={{ width: '100%', height: 112, display: 'block' }}>
        <rect x="12" y="10" width="256" height="100" rx="10" fill="none" stroke="rgba(255,255,255,0.28)" strokeDasharray="4 4" />
        <line x1="24" y1="88" x2="256" y2="88" stroke="#E8F1FF" strokeWidth="1.5" />
        <line x1="88" y1="26" x2="88" y2="96" stroke="#E8F1FF" strokeWidth="1.8" />
        <line x1="192" y1="26" x2="192" y2="96" stroke="#E8F1FF" strokeWidth="1.8" />
        <path d="M24 88 Q88 30 140 72 Q192 30 256 88" fill="none" stroke="#F2BE49" strokeWidth="1.6" />
        <path d="M88 32 L54 88 M88 32 L118 88 M192 32 L162 88 M192 32 L226 88" stroke="rgba(232,241,255,0.55)" strokeWidth="0.9" />
        <text x="140" y="102" textAnchor="middle" fill="#F2BE49" fontSize="9" letterSpacing="2" fontFamily="monospace">
          MAIN BRIDGE · SPAN 1:1
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 280 120" style={{ width: '100%', height: 112, display: 'block' }}>
      <rect x="12" y="10" width="256" height="100" rx="10" fill="none" stroke="rgba(255,255,255,0.28)" strokeDasharray="4 4" />
      <path d="M44 92 L44 58 Q140 12 236 58 L236 92" fill="none" stroke="#E8F1FF" strokeWidth="1.5" />
      <path d="M76 92 L76 62 Q140 34 204 62 L204 92" fill="none" stroke="#F2BE49" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="28" y1="92" x2="252" y2="92" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
      <text x="140" y="83" textAnchor="middle" fill="#F2BE49" fontSize="9" letterSpacing="2" fontFamily="monospace">
        RECEPTION HALL · PLAN B
      </text>
    </svg>
  );
}

export function EngineerBlueprintExperience({ event }: Props) {
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const [activeTab, setActiveTab] = useState<CelebrationTab>('holud');
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpPhone, setRsvpPhone] = useState('');
  const [rsvpStatus, setRsvpStatus] = useState<'joining' | 'maybe' | 'no'>('joining');
  const [guestCount, setGuestCount] = useState(2);
  const [selectedDays, setSelectedDays] = useState<string[]>(['holud', 'wedding', 'reception']);
  const [rsvpNote, setRsvpNote] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const groom = event.groomName?.trim() || 'Zahid';
  const bride = event.brideName?.trim() || 'Mow';
  const dateText = event.dateDisplay?.trim() || '14 · 12 · 2026';
  const timeText = event.timeDisplay?.trim() || '7 PM – 11 PM';
  const venue = event.venueName?.trim() || 'Senakunja';
  const area = event.venueAddress?.trim() || 'Dhaka Cantonment, Dhaka';
  const headerText = event.religiousHeader?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم';
  const mapsHref = `https://maps.google.com/?q=${encodeURIComponent(event.mapsQuery?.trim() || `${venue} ${area}`)}`;

  const celebrations: Record<
    CelebrationTab,
    { label: string; date: string; time: string; venue: string; address: string; badge?: string }
  > = {
    holud: {
      label: 'Gaye Holud',
      date: 'SATURDAY, 12 DECEMBER 2026',
      time: '4 PM – 9 PM',
      venue: 'Ahmed Bari Rooftop',
      address: 'House 12, Road 5, Dhanmondi, Dhaka',
    },
    wedding: {
      label: 'Wedding',
      date: dateText.toUpperCase(),
      time: timeText,
      venue,
      address: area,
      badge: 'MAIN EVENT',
    },
    reception: {
      label: 'Reception',
      date: 'WEDNESDAY, 16 DECEMBER 2026',
      time: '7:30 PM onwards',
      venue,
      address: area,
    },
  };

  const currentCeremony = celebrations[activeTab];

  const toggleDay = (dayKey: string) => {
    setSelectedDays((prev) =>
      prev.includes(dayKey) ? prev.filter((k) => k !== dayKey) : [...prev, dayKey]
    );
  };

  const handleCopy = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleWhatsApp = () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const msg = `You're warmly invited to the wedding of ${groom} & ${bride}! ${shareUrl}`;
    if (typeof window !== 'undefined') {
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }
  };

  const blueprintGridStyle: React.CSSProperties = {
    backgroundColor: '#113067',
    backgroundImage:
      'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
    backgroundSize: '22px 22px',
  };

  return (
    <div
      style={{
        width: '100%',
        minHeight: '100%',
        color: '#F4F7FF',
        fontFamily: 'Georgia, "Noto Serif Bengali", serif',
        ...blueprintGridStyle,
      }}
    >
      {/* 1. HERO: Golden Sunset Suspension Bridge Cover */}
      <section
        style={{
          position: 'relative',
          minHeight: 560,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          textAlign: 'center',
          padding: '30px 18px 22px',
          backgroundImage: 'url(/themes/engineer-blueprint/blueprint-hero.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(248, 226, 186, 0.84) 0%, rgba(245, 214, 165, 0.42) 34%, rgba(16, 44, 96, 0.14) 72%, rgba(17, 48, 103, 0.96) 100%)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 2, marginTop: 6 }}>
          <div style={{ fontSize: 10, letterSpacing: 3.5, fontWeight: 700, color: '#6E4C24', textTransform: 'uppercase' }}>
            THE WEDDING OF
          </div>
          <h1
            style={{
              margin: '6px 0 4px',
              fontSize: 38,
              fontStyle: 'italic',
              fontWeight: 600,
              color: '#4E2B14',
              textShadow: '0 2px 12px rgba(255,244,218,0.85)',
              lineHeight: 1.15,
            }}
          >
            {groom} <span style={{ color: '#A36B1A' }}>&amp;</span> {bride}
          </h1>
          <div style={{ fontSize: 13.5, letterSpacing: 3.2, fontWeight: 700, color: '#5A361B', marginTop: 6 }}>
            {dateText}
          </div>
          <div style={{ fontSize: 12, color: '#5F3E24', marginTop: 4 }}>
            {venue} · {area}
          </div>
        </div>

        <button
          type="button"
          onClick={() => detailsRef.current?.scrollIntoView({ behavior: 'smooth' })}
          style={{
            position: 'relative',
            zIndex: 2,
            background: 'rgba(16, 44, 96, 0.72)',
            border: '1px solid rgba(242, 190, 73, 0.65)',
            color: '#F2BE49',
            borderRadius: 999,
            padding: '7px 16px',
            fontSize: 10,
            letterSpacing: 3,
            fontWeight: 700,
            cursor: 'pointer',
            marginBottom: 4,
          }}
        >
          SCROLL ⌄
        </button>
      </section>

      {/* 2 & 3. BISMILLAH + BLESSINGS + FAMILIES BLUEPRINT SHEET */}
      <section ref={detailsRef} style={{ padding: '26px 16px 18px' }}>
        <div
          style={{
            position: 'relative',
            border: '1.5px dashed rgba(242, 190, 73, 0.55)',
            borderRadius: 20,
            padding: '34px 18px 26px',
            background: 'rgba(11, 33, 75, 0.78)',
            textAlign: 'center',
            boxShadow: '0 14px 36px rgba(4, 14, 36, 0.42)',
          }}
        >
          <div style={{ position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)' }}>
            <GearBadge size={40} />
          </div>

          <div style={{ fontSize: 22, color: '#F2BE49', marginBottom: 4 }}>{headerText}</div>
          <div style={{ fontSize: 9.5, letterSpacing: 3, color: 'rgba(226, 237, 255, 0.78)', fontWeight: 700 }}>
            BISMILLAHIR RAHMANIR RAHIM
          </div>
          <p style={{ fontSize: 12.5, fontStyle: 'italic', color: '#BFD2F5', margin: '12px 0 16px' }}>
            With the blessings of our families
          </p>

          <div style={{ fontSize: 32, fontStyle: 'italic', fontWeight: 600, color: '#FFFFFF' }}>{groom}</div>
          <p style={{ fontSize: 11.5, color: '#BFD2F5', margin: '4px 0 10px' }}>
            Son of Mr. Karim Ahmed &amp; Mrs. Salma Ahmed
          </p>

          <div style={{ fontSize: 20, color: '#F2BE49', fontStyle: 'italic', margin: '4px 0' }}>&amp;</div>

          <div style={{ fontSize: 32, fontStyle: 'italic', fontWeight: 600, color: '#FFFFFF' }}>{bride}</div>
          <p style={{ fontSize: 11.5, color: '#BFD2F5', margin: '4px 0 18px' }}>
            Daughter of Mr. Farid Jahan &amp; Mrs. Nasreen Jahan
          </p>

          <p style={{ fontSize: 13, lineHeight: 1.65, color: '#E8F0FF', maxWidth: 280, margin: '0 auto 18px' }}>
            We would be honoured to have you with us as we begin our life together.
          </p>

          <div
            style={{
              fontSize: 9,
              letterSpacing: 2.2,
              fontFamily: 'monospace',
              color: 'rgba(242, 190, 73, 0.75)',
              borderTop: '1px dashed rgba(255,255,255,0.2)',
              paddingTop: 12,
              marginBottom: 18,
            }}
          >
            OUR WEDDING · SCALE 1:1 · REV. FINAL
          </div>

          {/* Families */}
          <div style={{ fontSize: 9.5, letterSpacing: 2.8, color: '#F2BE49', fontWeight: 700, marginBottom: 6 }}>
            THE GROOM&apos;S FAMILY
          </div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>Mr. Karim Ahmed</div>
          <div style={{ fontSize: 11, color: '#AFC6EE', marginBottom: 8 }}>Father</div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>Mrs. Salma Ahmed</div>
          <div style={{ fontSize: 11, color: '#AFC6EE', marginBottom: 18 }}>Mother</div>

          <div style={{ fontSize: 9.5, letterSpacing: 2.8, color: '#F2BE49', fontWeight: 700, marginBottom: 6 }}>
            THE BRIDE&apos;S FAMILY
          </div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>Mr. Farid Jahan</div>
          <div style={{ fontSize: 11, color: '#AFC6EE', marginBottom: 8 }}>Father</div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>Mrs. Nasreen Jahan</div>
          <div style={{ fontSize: 11, color: '#AFC6EE' }}>Mother</div>
        </div>
      </section>

      {/* 4. THE COUPLE */}
      <section style={{ padding: '22px 16px', textAlign: 'center' }}>
        <div style={{ fontSize: 9.5, letterSpacing: 3, color: '#F2BE49', fontWeight: 700 }}>
          TOGETHER WITH THEIR FAMILIES
        </div>
        <h2 style={{ fontSize: 28, fontWeight: 500, margin: '6px 0 0', color: '#FFFFFF' }}>The couple</h2>
        <BlueprintDivider />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Groom Card */}
          <div
            style={{
              border: '1.5px dashed rgba(242, 190, 73, 0.5)',
              borderRadius: 18,
              padding: 18,
              background: 'rgba(11, 33, 75, 0.72)',
            }}
          >
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: 16,
                margin: '0 auto 12px',
                border: '2px solid #F2BE49',
                overflow: 'hidden',
                background: 'rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 42,
              }}
            >
              {event.groomPhotoUrl ? (
                <img src={event.groomPhotoUrl} alt={groom} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                '🤵'
              )}
            </div>
            <div style={{ fontSize: 26, fontStyle: 'italic', color: '#F2BE49', fontWeight: 600 }}>{groom}</div>
            <div style={{ fontSize: 11, color: '#AFC6EE', marginTop: 3 }}>Son of Mr. Karim Ahmed &amp; Mrs. Salma Ahmed</div>
            <p style={{ fontSize: 12, lineHeight: 1.6, color: '#E4EEFF', marginTop: 10 }}>
              I am a quiet engineer who found the loudest laugh in Dhaka, and I have been smiling ever since.
            </p>
          </div>

          {/* Bride Card */}
          <div
            style={{
              border: '1.5px dashed rgba(242, 190, 73, 0.5)',
              borderRadius: 18,
              padding: 18,
              background: 'rgba(11, 33, 75, 0.72)',
            }}
          >
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: 16,
                margin: '0 auto 12px',
                border: '2px solid #F2BE49',
                overflow: 'hidden',
                background: 'rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 42,
              }}
            >
              {event.bridePhotoUrl ? (
                <img src={event.bridePhotoUrl} alt={bride} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                '👰'
              )}
            </div>
            <div style={{ fontSize: 26, fontStyle: 'italic', color: '#F2BE49', fontWeight: 600 }}>{bride}</div>
            <div style={{ fontSize: 11, color: '#AFC6EE', marginTop: 3 }}>Daughter of Mr. Farid Jahan &amp; Mrs. Nasreen Jahan</div>
            <p style={{ fontSize: 12, lineHeight: 1.6, color: '#E4EEFF', marginTop: 10 }}>
              I paint on weekends and argue about tea every day. He makes the tea now, and that settled it.
            </p>
          </div>
        </div>
      </section>

      {/* 5. THE CELEBRATIONS */}
      <section style={{ padding: '22px 16px', textAlign: 'center' }}>
        <div style={{ fontSize: 9.5, letterSpacing: 2.6, color: '#F2BE49', fontWeight: 700 }}>
          EVERY DAY WE WOULD LOVE TO SHARE WITH YOU
        </div>
        <h2 style={{ fontSize: 28, fontWeight: 500, margin: '6px 0 0', color: '#FFFFFF' }}>The celebrations</h2>
        <BlueprintDivider />

        {/* 3 Pill Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 6,
            padding: 5,
            borderRadius: 999,
            border: '1px solid rgba(242, 190, 73, 0.45)',
            background: 'rgba(9, 25, 58, 0.8)',
            marginBottom: 16,
          }}
        >
          {(['holud', 'wedding', 'reception'] as CelebrationTab[]).map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                style={{
                  flex: 1,
                  border: 'none',
                  borderRadius: 999,
                  padding: '8px 10px',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  background: active ? '#F2BE49' : 'transparent',
                  color: active ? '#0F244D' : '#DCE8FF',
                }}
              >
                {celebrations[tab].label}
              </button>
            );
          })}
        </div>

        {/* Active Ceremony Blueprint Card */}
        <div
          style={{
            border: '1.5px dashed rgba(242, 190, 73, 0.55)',
            borderRadius: 20,
            padding: '20px 16px',
            background: 'rgba(11, 33, 75, 0.78)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 10.5, letterSpacing: 2.2, color: '#F2BE49', fontWeight: 700 }}>
              {currentCeremony.date}
            </span>
            {currentCeremony.badge && (
              <span
                style={{
                  fontSize: 9,
                  fontWeight: 800,
                  letterSpacing: 1.2,
                  padding: '3px 8px',
                  borderRadius: 999,
                  background: '#F2BE49',
                  color: '#0F244D',
                }}
              >
                {currentCeremony.badge}
              </span>
            )}
          </div>

          <BlueprintSchematic tab={activeTab} />

          <h3 style={{ fontSize: 24, fontWeight: 500, color: '#FFFFFF', margin: '10px 0 4px' }}>
            {currentCeremony.label}
          </h3>
          <div style={{ fontSize: 12.5, color: '#F2BE49', fontWeight: 600 }}>{currentCeremony.time}</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF', marginTop: 6 }}>{currentCeremony.venue}</div>
          <div style={{ fontSize: 11.5, color: '#B5CAF0', marginTop: 2 }}>{currentCeremony.address}</div>

          <a
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              marginTop: 14,
              padding: '9px 22px',
              borderRadius: 999,
              background: '#F2BE49',
              color: '#0F244D',
              fontSize: 12,
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            See the route
          </a>
        </div>
      </section>

      {/* 6. WHERE TO FIND US */}
      <section style={{ padding: '22px 16px', textAlign: 'center' }}>
        <div style={{ fontSize: 9.5, letterSpacing: 3, color: '#F2BE49', fontWeight: 700 }}>TAP FOR DIRECTIONS</div>
        <h2 style={{ fontSize: 28, fontWeight: 500, margin: '6px 0 0', color: '#FFFFFF' }}>Where to find us</h2>
        <BlueprintDivider />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {(['holud', 'wedding', 'reception'] as CelebrationTab[]).map((k) => {
            const c = celebrations[k];
            const link = `https://maps.google.com/?q=${encodeURIComponent(`${c.venue} ${c.address}`)}`;
            return (
              <div
                key={k}
                style={{
                  border: '1.5px dashed rgba(242, 190, 73, 0.45)',
                  borderRadius: 18,
                  padding: '18px 16px',
                  background: 'rgba(11, 33, 75, 0.72)',
                }}
              >
                <div style={{ fontSize: 10, letterSpacing: 2.5, color: '#F2BE49', fontWeight: 700, textTransform: 'uppercase' }}>
                  {c.label}
                </div>
                <div style={{ fontSize: 12, color: '#D6E4FF', marginTop: 6 }}>
                  {c.date} · {c.time}
                </div>
                <div style={{ fontSize: 20, margin: '8px 0 4px', color: '#F2BE49' }}>📍</div>
                <div style={{ fontSize: 18, fontWeight: 600, color: '#FFFFFF' }}>{c.venue}</div>
                <div style={{ fontSize: 11.5, color: '#AFC6EE', marginTop: 2 }}>{c.address}</div>
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-block',
                    marginTop: 12,
                    padding: '9px 20px',
                    borderRadius: 999,
                    background: '#F2BE49',
                    color: '#0F244D',
                    fontSize: 12,
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  Open in Google Maps
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. WILL YOU JOIN US? (RSVP) */}
      <section style={{ padding: '24px 16px' }}>
        <div
          style={{
            position: 'relative',
            border: '1.5px dashed rgba(242, 190, 73, 0.55)',
            borderRadius: 20,
            padding: '34px 16px 22px',
            background: 'rgba(11, 33, 75, 0.82)',
            textAlign: 'center',
          }}
        >
          <div style={{ position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)' }}>
            <GearBadge size={40} />
          </div>

          <h2 style={{ fontSize: 26, fontWeight: 500, color: '#FFFFFF', margin: 0 }}>Will you join us?</h2>
          <p style={{ fontSize: 12, color: '#BFD2F5', margin: '6px 0 16px' }}>
            Will you celebrate with us? Let us know below.
          </p>

          {rsvpSent ? (
            <div style={{ padding: '18px 10px', color: '#F2BE49', fontSize: 14, fontWeight: 700 }}>
              Thank you {rsvpName || 'friend'}! Your RSVP has been recorded on our blueprint.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setRsvpSent(true);
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'left' }}
            >
              <input
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder="Your name"
                style={{
                  width: '100%',
                  borderRadius: 12,
                  border: '1px solid rgba(242, 190, 73, 0.45)',
                  background: 'rgba(8, 22, 52, 0.85)',
                  color: '#FFFFFF',
                  padding: '10px 12px',
                  fontSize: 12.5,
                  fontFamily: 'inherit',
                }}
              />
              <input
                value={rsvpPhone}
                onChange={(e) => setRsvpPhone(e.target.value)}
                placeholder="Phone number"
                style={{
                  width: '100%',
                  borderRadius: 12,
                  border: '1px solid rgba(242, 190, 73, 0.45)',
                  background: 'rgba(8, 22, 52, 0.85)',
                  color: '#FFFFFF',
                  padding: '10px 12px',
                  fontSize: 12.5,
                  fontFamily: 'inherit',
                }}
              />

              <div style={{ display: 'flex', gap: 6 }}>
                {(
                  [
                    ['joining', 'Joining'],
                    ['maybe', 'Maybe'],
                    ['no', "Can't make it"],
                  ] as const
                ).map(([val, lbl]) => {
                  const active = rsvpStatus === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setRsvpStatus(val)}
                      style={{
                        flex: 1,
                        borderRadius: 12,
                        padding: '9px 6px',
                        fontSize: 11.5,
                        fontWeight: 700,
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        border: '1px solid rgba(242, 190, 73, 0.5)',
                        background: active ? '#F2BE49' : 'rgba(8, 22, 52, 0.6)',
                        color: active ? '#0F244D' : '#DCE8FF',
                      }}
                    >
                      {lbl}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
                <span style={{ fontSize: 11.5, color: '#BFD2F5' }}>How many if yes?</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      border: '1px solid #F2BE49',
                      background: 'transparent',
                      color: '#F2BE49',
                      cursor: 'pointer',
                    }}
                  >
                    −
                  </button>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{guestCount}</span>
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.min(12, c + 1))}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      border: '1px solid #F2BE49',
                      background: 'transparent',
                      color: '#F2BE49',
                      cursor: 'pointer',
                    }}
                  >
                    +
                  </button>
                </div>
              </div>

              <div style={{ fontSize: 11, color: '#BFD2F5', marginTop: 4 }}>Which days will you come?</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {[
                  ['holud', 'Gaye Holud · 12 Dec'],
                  ['wedding', 'Wedding · 14 Dec'],
                  ['reception', 'Reception · 16 Dec'],
                ].map(([k, lbl]) => {
                  const on = selectedDays.includes(k);
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => toggleDay(k)}
                      style={{
                        borderRadius: 999,
                        padding: '6px 12px',
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        border: '1px solid rgba(242, 190, 73, 0.6)',
                        background: on ? '#F2BE49' : 'transparent',
                        color: on ? '#0F244D' : '#DCE8FF',
                      }}
                    >
                      {lbl}
                    </button>
                  );
                })}
              </div>

              <input
                value={rsvpNote}
                onChange={(e) => setRsvpNote(e.target.value)}
                placeholder="A note for the couple (optional)"
                style={{
                  width: '100%',
                  borderRadius: 12,
                  border: '1px solid rgba(242, 190, 73, 0.45)',
                  background: 'rgba(8, 22, 52, 0.85)',
                  color: '#FFFFFF',
                  padding: '10px 12px',
                  fontSize: 12.5,
                  fontFamily: 'inherit',
                }}
              />

              <button
                type="submit"
                style={{
                  width: '100%',
                  marginTop: 4,
                  borderRadius: 999,
                  border: 'none',
                  background: '#F2BE49',
                  color: '#0F244D',
                  padding: '11px 16px',
                  fontSize: 13,
                  fontWeight: 800,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                Send reply
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 8. FINALE: CELEBRATION BRIDGE & SHARE */}
      <footer style={{ paddingTop: 12, textAlign: 'center' }}>
        <div style={{ padding: '22px 16px 26px' }}>
          <div style={{ fontSize: 10, letterSpacing: 3, color: '#F2BE49', fontWeight: 700 }}>
            THE CELEBRATION IS HERE
          </div>
          <div style={{ fontSize: 34, fontStyle: 'italic', fontWeight: 600, color: '#FFFFFF', margin: '8px 0 6px' }}>
            {groom} <span style={{ color: '#F2BE49' }}>&amp;</span> {bride}
          </div>
          <div style={{ fontSize: 9.5, letterSpacing: 2.5, color: '#BFD2F5', marginBottom: 14 }}>
            SHARE THIS INVITATION
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={handleWhatsApp}
              style={{
                border: 'none',
                borderRadius: 999,
                background: '#22A45D',
                color: '#FFFFFF',
                padding: '10px 18px',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Send on WhatsApp
            </button>
            <button
              type="button"
              onClick={handleCopy}
              style={{
                border: '1px solid rgba(242, 190, 73, 0.7)',
                borderRadius: 999,
                background: 'rgba(11, 33, 75, 0.85)',
                color: '#F2BE49',
                padding: '10px 18px',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {copied ? 'Link copied ✓' : 'Copy link'}
            </button>
          </div>
        </div>

        <div
          style={{
            height: 280,
            backgroundImage: 'url(/themes/engineer-blueprint/blueprint-finale.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(17, 48, 103, 0.92) 0%, rgba(17, 48, 103, 0.08) 38%, rgba(17, 48, 103, 0.25) 100%)',
            }}
          />
        </div>
      </footer>
    </div>
  );
}
