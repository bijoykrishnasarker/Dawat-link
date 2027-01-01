'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { StudioEventRecord } from '../lib/studioStore';
import { MehfilPbrStage } from './MehfilPbrStage';

interface Props {
  event: StudioEventRecord;
  locale: 'bn' | 'en';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

function TwirlingCoupleStage() {
  return (
    <div style={{ position: 'relative', width: 220, height: 175, margin: '0 auto', overflow: 'visible' }}>
      {/* Floating gold sparkles & rose petals */}
      <span className="mehfil-petal" style={{ left: '12%', animationDelay: '0s' }}>✦</span>
      <span className="mehfil-petal" style={{ left: '34%', animationDelay: '0.9s', color: '#F4A6A6' }}>❀</span>
      <span className="mehfil-petal" style={{ left: '66%', animationDelay: '1.6s' }}>✦</span>
      <span className="mehfil-petal" style={{ left: '84%', animationDelay: '2.2s', color: '#F4A6A6' }}>❀</span>

      {/* Glowing golden palace staircase aura */}
      <div
        style={{
          position: 'absolute',
          bottom: 4,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 180,
          height: 30,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,232,166,0.75) 0%, rgba(255,210,120,0) 75%)',
        }}
      />

      {/* Animated Groom & Bride Holding Hands and Twirling */}
      <div className="mehfil-couple-walk" style={{ position: 'relative', width: '100%', height: '100%' }}>
        <svg width="220" height="170" viewBox="0 0 220 170" fill="none" style={{ display: 'block', margin: '0 auto' }}>
          {/* Golden steps */}
          <rect x="28" y="146" width="164" height="8" rx="4" fill="rgba(255,236,184,0.65)" />
          <rect x="14" y="156" width="192" height="9" rx="4" fill="rgba(255,226,158,0.42)" />

          {/* Groom (Left) holding bride's hand raised */}
          <g className="mehfil-groom-sway" style={{ transformOrigin: '76px 144px' }}>
            <circle cx="76" cy="44" r="11.5" fill="#F0C6A6" />
            {/* Ivory Turban + Kalgi */}
            <path d="M64 38 Q76 24 88 38 L86 43 L66 43 Z" fill="#FFF9EE" stroke="#D4A553" strokeWidth="1.2" />
            <path d="M76 25 L79 18 L82 25" stroke="#F6D78E" strokeWidth="1.4" fill="none" />
            {/* Ivory & Gold Sherwani */}
            <path d="M60 60 Q76 54 92 60 L96 126 L56 126 Z" fill="#FFF9EE" stroke="#D4A553" strokeWidth="1.3" />
            <line x1="76" y1="60" x2="76" y2="122" stroke="#D4A553" strokeWidth="1.2" />
            {/* Groom's raised arm holding bride's hand for the twirl */}
            <path d="M88 68 Q104 48 118 44" stroke="#FFF9EE" strokeWidth="6" strokeLinecap="round" />
            <path d="M88 68 Q104 48 118 44" stroke="#D4A553" strokeWidth="1.2" strokeLinecap="round" />
            <rect x="65" y="126" width="9" height="20" fill="#F3E6CE" />
            <rect x="78" y="126" width="9" height="20" fill="#F3E6CE" />
          </g>

          {/* Bride (Right) twirling smoothly under groom's raised hand */}
          <g className="mehfil-bride-twirl" style={{ transformOrigin: '132px 144px' }}>
            {/* Bride's raised arm meeting groom's hand */}
            <path d="M126 66 Q122 52 118 44" stroke="#F0C6A6" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="118" cy="44" r="3.5" fill="#F6D78E" />
            {/* Head & Dupatta veil */}
            <circle cx="132" cy="48" r="10.5" fill="#F0C6A6" />
            <path d="M118 42 Q132 28 150 44 L164 134 L106 134 L118 60 Z" fill="rgba(166,28,40,0.85)" stroke="#F6D78E" strokeWidth="1.1" />
            {/* Flowing Crimson & Gold Flaring Lehenga */}
            <path
              className="mehfil-lehenga-flare"
              d="M120 68 Q132 62 144 68 L170 144 Q132 152 96 144 Z"
              fill="url(#lehengaGrad)"
              stroke="#F6D78E"
              strokeWidth="1.4"
              style={{ transformOrigin: '132px 72px' }}
            />
            <path d="M104 132 Q132 142 162 132" stroke="#F6D78E" strokeWidth="2.4" fill="none" />
            <path d="M110 118 Q132 126 156 118" stroke="rgba(246,215,142,0.65)" strokeWidth="1.3" strokeDasharray="3 3" fill="none" />
            {/* Gold necklace */}
            <path d="M125 60 Q132 66 139 60" stroke="#F6D78E" strokeWidth="1.6" fill="none" />
          </g>

          <defs>
            <linearGradient id="lehengaGrad" x1="132" y1="64" x2="132" y2="146" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C92635" />
              <stop offset="65%" stopColor="#9E1924" />
              <stop offset="100%" stopColor="#7A111A" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

export function MehfilRoyalVideoExperience({ event, onOpenedChange, resetTrigger }: Props) {
  const [flapOpening, setFlapOpening] = useState(false);
  const [opened, setOpened] = useState(false);
  const [rsvpReply, setRsvpReply] = useState<'yes' | 'no'>('yes');
  const [rsvpSide, setRsvpSide] = useState<'bride' | 'groom'>('bride');
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpWish, setRsvpWish] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState({ d: 5, h: 17, m: 46, s: 48 });
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const groom = event.groomName?.trim() || 'Arian';
  const bride = event.brideName?.trim() || 'Nabila';
  const initials = `${(bride[0] || 'N').toUpperCase()} / ${(groom[0] || 'A').toUpperCase()}`;
  const dateText = event.dateDisplay?.trim() || 'DECEMBER · 2026';
  const dayNum = (event.dateDisplay?.match(/\d{1,2}/)?.[0] || '20').padStart(2, '0');
  const timeText = event.timeDisplay?.trim() || '6:00 PM IN THE EVENING';
  const venue = event.venueName?.trim() || 'The Grand Ballroom';
  const area = event.venueAddress?.trim() || 'Dhaka Cantonment, Dhaka';
  const headerText = event.religiousHeader?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم';
  const mapsHref = `https://maps.google.com/?q=${encodeURIComponent(event.mapsQuery?.trim() || `${venue} ${area}`)}`;

  useEffect(() => {
    if (resetTrigger) {
      setFlapOpening(false);
      setOpened(false);
      setRsvpSent(false);
    }
  }, [resetTrigger]);

  useEffect(() => {
    onOpenedChange?.(opened);
  }, [opened, onOpenedChange]);

  useEffect(() => {
    const tick = setInterval(() => {
      setCountdown((prev) => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        return { d: Math.max(0, prev.d - 1), h: 23, m: 59, s: 59 };
      });
    }, 1000);
    return () => clearInterval(tick);
  }, []);

  const triggerOpenLetter = () => {
    if (flapOpening || opened) return;
    setFlapOpening(true);
    setTimeout(() => {
      setOpened(true);
      setFlapOpening(false);
    }, 850);
  };

  const handleCopy = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const msg = `You are warmly invited to the wedding of ${bride} & ${groom}! ${shareUrl}`;
    if (typeof window !== 'undefined') {
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <style>{`
        @keyframes mehfilCoupleWalk {
          0% { opacity: 0; transform: translateY(24px) scale(0.84); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes mehfilBrideTwirl {
          0%, 100% { transform: scaleX(1) rotate(0deg); }
          25% { transform: scaleX(0.35) rotate(-4deg); }
          50% { transform: scaleX(-1) rotate(0deg); }
          75% { transform: scaleX(0.35) rotate(4deg); }
        }
        @keyframes mehfilLehengaFlare {
          0%, 100% { transform: scaleX(1); }
          25%, 75% { transform: scaleX(1.16); }
          50% { transform: scaleX(1.06); }
        }
        @keyframes mehfilGroomSway {
          0%, 100% { transform: rotate(0deg) translateX(0); }
          50% { transform: rotate(2.5deg) translateX(4px); }
        }
        @keyframes mehfilNameReveal {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes mehfilPetalFloat {
          0% { opacity: 0; transform: translateY(-10px) rotate(0deg); }
          20% { opacity: 0.9; }
          100% { opacity: 0; transform: translateY(140px) rotate(140deg); }
        }
        .mehfil-couple-walk { animation: mehfilCoupleWalk 1.1s ease-out both; }
        .mehfil-bride-twirl { animation: mehfilBrideTwirl 4.6s ease-in-out 0.8s infinite; }
        .mehfil-lehenga-flare { animation: mehfilLehengaFlare 4.6s ease-in-out 0.8s infinite; }
        .mehfil-groom-sway { animation: mehfilGroomSway 4.6s ease-in-out 0.8s infinite; }
        .mehfil-name-reveal { animation: mehfilNameReveal 1.1s ease-out 0.9s both; }
        .mehfil-petal {
          position: absolute;
          top: 0;
          font-size: 13px;
          color: #F6D78E;
          pointer-events: none;
          animation: mehfilPetalFloat 3.6s ease-in infinite;
        }
      `}</style>

      {!opened ? (
        <div
          onClick={triggerOpenLetter}
          style={{
            position: 'relative',
            width: '100%',
            minHeight: 620,
            height: '100%',
            backgroundImage: 'url(/themes/mehfil-royal-video/mehfil-envelope.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: '#6E4520',
            fontFamily: 'Georgia, "Noto Serif Bengali", serif',
            overflow: 'hidden',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: '900px',
          }}
        >
          {/* Warm champagne ivory wash */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(251,244,230,0.42) 0%, rgba(242,226,198,0.52) 100%)',
            }}
          />

          {/* 3D Animated Top V-Flap */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '50%',
              transformOrigin: 'top center',
              transform: flapOpening ? 'rotateX(-165deg)' : 'rotateX(0deg)',
              transition: 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
              zIndex: 4,
              pointerEvents: 'none',
            }}
          >
            <svg viewBox="0 0 360 270" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
              <polygon points="0,0 360,0 180,248" fill="rgba(251,245,232,0.92)" stroke="#CFA154" strokeWidth="2.8" />
              <polygon points="12,0 348,0 180,232" fill="none" stroke="rgba(207,161,84,0.5)" strokeWidth="1.2" />
            </svg>
          </div>

          {/* Oval Gold-Trimmed Pearl Wax Seal */}
          <div
            style={{
              position: 'relative',
              zIndex: 6,
              width: 84,
              height: 108,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 28%, #FFFFFF 0%, #FAF0DB 62%, #DEC088 100%)',
              border: '3px solid #D4A553',
              boxShadow: '0 14px 32px rgba(90, 52, 20, 0.38)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: -24,
              opacity: flapOpening ? 0 : 1,
              transform: flapOpening ? 'scale(1.22)' : 'scale(1)',
              transition: 'opacity 0.45s ease, transform 0.45s ease',
            }}
          >
            <div style={{ fontSize: 8.5, letterSpacing: 2, color: '#9B7036', fontWeight: 700 }}>MEHFIL</div>
            <div style={{ fontSize: 18, fontStyle: 'italic', fontWeight: 700, color: '#8C1D24', marginTop: 4 }}>
              {initials}
            </div>
          </div>

          {/* Bottom Title & Tap CTA */}
          <div style={{ position: 'absolute', bottom: 44, zIndex: 6, textAlign: 'center', padding: '0 20px' }}>
            <div
              style={{
                display: 'inline-block',
                padding: '5px 14px',
                borderRadius: 999,
                background: 'rgba(255,250,242,0.9)',
                border: '1px solid rgba(207,161,84,0.6)',
                fontSize: 12.5,
                letterSpacing: 3,
                fontWeight: 700,
                color: '#8C1D24',
              }}
            >
              {bride.toUpperCase()} &amp; {groom.toUpperCase()}
            </div>
            <div>
              <div
                style={{
                  marginTop: 10,
                  display: 'inline-block',
                  padding: '8px 20px',
                  borderRadius: 999,
                  background: '#8C1D24',
                  color: '#FFF8EC',
                  fontSize: 10.5,
                  letterSpacing: 2.2,
                  fontWeight: 700,
                  boxShadow: '0 6px 18px rgba(140,29,36,0.36)',
                }}
              >
                TAP SEAL TO OPEN LETTER
              </div>
            </div>
            <div style={{ fontSize: 9, letterSpacing: 2.8, color: '#6E4520', marginTop: 10, fontWeight: 700 }}>
              DAWATLINK
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            width: '100%',
            minHeight: '100%',
            background: '#FAF1DF',
            color: '#5B3A1D',
            fontFamily: 'Georgia, "Noto Serif Bengali", serif',
            borderLeft: '6px solid #C69A4E',
            borderRight: '6px solid #C69A4E',
            boxShadow: 'inset 0 0 0 2px #8C1D24',
            position: 'relative',
          }}
        >
          {/* Replay Letter Button */}
          <button
            type="button"
            onClick={() => setOpened(false)}
            style={{
              position: 'sticky',
              top: 10,
              left: 12,
              zIndex: 20,
              margin: '10px 0 -34px 10px',
              border: '1px solid #C69A4E',
              background: 'rgba(255,250,240,0.92)',
              color: '#8C1D24',
              borderRadius: 999,
              padding: '4px 11px',
              fontSize: 10.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            ↺ Replay Entrance
          </button>

          {/* 1. GRAND PALACE ARCH + TWIRLING BRIDE & GROOM ENTRANCE */}
          <section
            style={{
              position: 'relative',
              minHeight: 540,
              padding: '42px 16px 24px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              backgroundImage: 'url(/themes/mehfil-royal-video/mehfil-palace.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderBottom: '3px solid #C69A4E',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(255,246,225,0.88) 0%, rgba(246,216,158,0.72) 48%, rgba(112,52,16,0.58) 100%)',
              }}
            />

            <div
              className="mehfil-name-reveal"
              style={{
                position: 'relative',
                zIndex: 2,
                border: '1.5px solid #C69A4E',
                borderRadius: '130px 130px 18px 18px',
                padding: '22px 14px 18px',
                background: 'rgba(255, 250, 238, 0.88)',
                boxShadow: '0 10px 28px rgba(80, 42, 12, 0.22)',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  margin: '0 auto 8px',
                  border: '1.5px solid #C69A4E',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 16,
                  fontStyle: 'italic',
                  fontWeight: 700,
                  color: '#8C1D24',
                }}
              >
                {initials}
              </div>
              <div style={{ fontSize: 9.5, letterSpacing: 2.8, color: '#9B7036', fontWeight: 700 }}>
                WE ARE GETTING MARRIED
              </div>
              <h1 style={{ fontSize: 30, letterSpacing: 2.5, fontWeight: 600, color: '#8C1D24', margin: '6px 0 0', lineHeight: 1.15 }}>
                {bride.toUpperCase()}
              </h1>
              <div style={{ fontSize: 17, fontStyle: 'italic', color: '#C69A4E', margin: '2px 0' }}>&amp;</div>
              <h1 style={{ fontSize: 30, letterSpacing: 2.5, fontWeight: 600, color: '#8C1D24', margin: 0, lineHeight: 1.15 }}>
                {groom.toUpperCase()}
              </h1>
            </div>

            <div style={{ position: 'relative', zIndex: 2, marginTop: 10 }}>
              <MehfilPbrStage />
              <button
                type="button"
                onClick={() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' })}
                style={{
                  marginTop: 8,
                  border: '1px solid #F6D78E',
                  background: 'rgba(116, 22, 30, 0.88)',
                  color: '#FFF6E4',
                  borderRadius: 999,
                  padding: '6px 16px',
                  fontSize: 10,
                  letterSpacing: 2.4,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                SCROLL DOWN ⌄
              </button>
            </div>
          </section>

          {/* 2. BISMILLAH & SURAH AR-RUM 30:21 */}
          <section ref={scrollRef} style={{ padding: '28px 18px', textAlign: 'center', borderBottom: '1px dashed #D4A95A' }}>
            <div style={{ fontSize: 9.5, letterSpacing: 2.8, color: '#9B7036', fontWeight: 700 }}>IN THE NAME OF ALLAH</div>
            <div style={{ fontSize: 24, color: '#8C1D24', margin: '8px 0 10px' }}>{headerText}</div>
            <p style={{ fontSize: 11.5, fontStyle: 'italic', color: '#6E4A2C', lineHeight: 1.65, maxWidth: 280, margin: '0 auto' }}>
              &ldquo;And of His signs is that He created for you from yourselves mates that you may find tranquility in them,
              and He placed between you affection and mercy.&rdquo;
            </p>
            <div style={{ fontSize: 9.5, letterSpacing: 2.4, color: '#8C1D24', fontWeight: 700, marginTop: 8 }}>
              QURAN · AR-RUM 30:21
            </div>
          </section>

          {/* 3. THE WEDDING + BIG DATE + LIVE ARCHED COUNTDOWN */}
          <section style={{ padding: '28px 16px', textAlign: 'center', borderBottom: '1px dashed #D4A95A' }}>
            <div style={{ fontSize: 11, letterSpacing: 3.2, color: '#9B7036', fontWeight: 700 }}>THE WEDDING</div>
            <div style={{ fontSize: 12, letterSpacing: 2.5, color: '#8C1D24', marginTop: 6, fontWeight: 700 }}>FRIDAY</div>
            <div
              style={{
                fontSize: 64,
                fontWeight: 600,
                color: '#C6923A',
                lineHeight: 1,
                margin: '8px 0 4px',
                textShadow: '0 4px 14px rgba(198,146,58,0.28)',
              }}
            >
              {dayNum}
            </div>
            <div style={{ fontSize: 13, letterSpacing: 3, fontWeight: 700, color: '#5B3A1D' }}>{dateText}</div>
            <div style={{ fontSize: 11, color: '#7D5430', marginTop: 4 }}>{timeText}</div>

            <div
              style={{
                display: 'inline-block',
                marginTop: 12,
                padding: '6px 18px',
                borderRadius: 999,
                background: '#C6923A',
                color: '#FFFDF8',
                fontSize: 10,
                letterSpacing: 2.5,
                fontWeight: 700,
              }}
            >
              SAVE THE DATE
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 7, marginTop: 18 }}>
              {[
                [countdown.d, 'DAYS'],
                [countdown.h, 'HOURS'],
                [countdown.m, 'MINUTES'],
                [countdown.s, 'SECONDS'],
              ].map(([val, lbl]) => (
                <div
                  key={String(lbl)}
                  style={{
                    background: '#FFFDF8',
                    border: '1.2px solid #D4A95A',
                    borderRadius: '26px 26px 10px 10px',
                    padding: '12px 4px 10px',
                  }}
                >
                  <div style={{ fontSize: 19, fontWeight: 700, color: '#8C1D24' }}>
                    {String(val).padStart(2, '0')}
                  </div>
                  <div style={{ fontSize: 8, letterSpacing: 1, color: '#8C6230', fontWeight: 700, marginTop: 2 }}>
                    {lbl}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. WITH LOVE ARCH */}
          <section style={{ padding: '26px 16px', textAlign: 'center', borderBottom: '1px dashed #D4A95A' }}>
            <div
              style={{
                background: 'linear-gradient(180deg, #8C1D24 0%, #5F1016 100%)',
                borderRadius: '110px 110px 18px 18px',
                padding: 10,
              }}
            >
              <div
                style={{
                  background: '#FFFDF8',
                  border: '1.5px solid #D4A95A',
                  borderRadius: '100px 100px 12px 12px',
                  padding: '28px 18px 22px',
                }}
              >
                <div style={{ fontSize: 18, marginBottom: 4 }}>🌹 ✨ 🌹</div>
                <div style={{ fontSize: 18, letterSpacing: 3, fontWeight: 700, color: '#8C1D24' }}>WITH LOVE</div>
                <p style={{ fontSize: 11.5, color: '#6E4A2C', lineHeight: 1.65, margin: '10px 0 12px' }}>
                  With full hearts and gratitude, we warmly invite our dearest family and friends to share in the joy as we
                  begin our new chapter together.
                </p>
                <div style={{ fontSize: 11, letterSpacing: 2.5, fontWeight: 700, color: '#9B7036' }}>
                  {bride.toUpperCase()} &amp; {groom.toUpperCase()}
                </div>
              </div>
            </div>
          </section>

          {/* 5. OUR STORY */}
          <section style={{ padding: '26px 16px', textAlign: 'center', borderBottom: '1px dashed #D4A95A' }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: '#9B7036', fontWeight: 700 }}>OUR STORY</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
              <div style={{ background: '#FFFDF8', border: '1.2px solid #DFC28C', borderRadius: 16, padding: 16 }}>
                {event.bridePhotoUrl && (
                  <img
                    src={event.bridePhotoUrl}
                    alt={bride}
                    style={{ width: 68, height: 68, borderRadius: '50%', objectFit: 'cover', border: '2px solid #D4A95A', marginBottom: 8 }}
                  />
                )}
                <div style={{ fontSize: 12, letterSpacing: 2.4, fontWeight: 700, color: '#8C1D24' }}>THE FIRST HELLO</div>
                <p style={{ fontSize: 11.5, color: '#6E4A2C', lineHeight: 1.6, marginTop: 6 }}>
                  A warm conversation over evening tea turned into laughter that neither of us wanted to end.
                </p>
              </div>
              <div style={{ background: '#FFFDF8', border: '1.2px solid #DFC28C', borderRadius: 16, padding: 16 }}>
                {event.groomPhotoUrl && (
                  <img
                    src={event.groomPhotoUrl}
                    alt={groom}
                    style={{ width: 68, height: 68, borderRadius: '50%', objectFit: 'cover', border: '2px solid #D4A95A', marginBottom: 8 }}
                  />
                )}
                <div style={{ fontSize: 12, letterSpacing: 2.4, fontWeight: 700, color: '#8C1D24' }}>THE QUESTION</div>
                <p style={{ fontSize: 11.5, color: '#6E4A2C', lineHeight: 1.6, marginTop: 6 }}>
                  Surrounded by blessings from both families, we promised forever and set our wedding date.
                </p>
              </div>
            </div>
          </section>

          {/* 6. THE CELEBRATIONS */}
          <section style={{ padding: '26px 16px', textAlign: 'center', borderBottom: '1px dashed #D4A95A' }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: '#9B7036', fontWeight: 700 }}>EVERY EVENT IN ONE LINK</div>
            <h2 style={{ fontSize: 22, letterSpacing: 2, fontWeight: 600, color: '#8C1D24', margin: '6px 0 14px' }}>
              THE CELEBRATIONS
            </h2>
            {[
              { title: 'THE WEDDING', date: `${dateText} · ${timeText}`, place: venue, addr: area },
              { title: 'RECEPTION', date: '22 DECEMBER · 7:30 PM', place: 'The Garden Hall', addr: area },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: '#FFFDF8',
                  border: '1.2px solid #D4A95A',
                  borderRadius: 16,
                  padding: '18px 14px',
                  marginBottom: 12,
                }}
              >
                <div style={{ fontSize: 14, letterSpacing: 2.5, fontWeight: 700, color: '#8C1D24' }}>{item.title}</div>
                <div style={{ fontSize: 11, color: '#9B7036', marginTop: 6, fontWeight: 700 }}>{item.date}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#5B3A1D', marginTop: 6 }}>{item.place}</div>
                <div style={{ fontSize: 11.5, color: '#7D5430', marginTop: 2 }}>{item.addr}</div>
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-block',
                    marginTop: 12,
                    padding: '7px 18px',
                    borderRadius: 999,
                    background: '#C6923A',
                    color: '#FFFDF8',
                    fontSize: 10.5,
                    letterSpacing: 1.8,
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  DIRECTIONS
                </a>
              </div>
            ))}
          </section>

          {/* 7. WHAT TO WEAR */}
          <section style={{ padding: '26px 16px', textAlign: 'center', borderBottom: '1px dashed #D4A95A' }}>
            <div style={{ fontSize: 14, letterSpacing: 3, fontWeight: 700, color: '#8C1D24' }}>WHAT TO WEAR</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
              <div style={{ background: '#FFFDF8', border: '1px solid #DFC28C', borderRadius: 14, padding: 12 }}>
                <div style={{ fontSize: 10, letterSpacing: 2, fontWeight: 700, color: '#8C1D24' }}>FOR HIM</div>
                <div style={{ fontSize: 12, color: '#5B3A1D', marginTop: 4 }}>Ivory Sherwani or Panjabi</div>
              </div>
              <div style={{ background: '#FFFDF8', border: '1px solid #DFC28C', borderRadius: 14, padding: 12 }}>
                <div style={{ fontSize: 10, letterSpacing: 2, fontWeight: 700, color: '#8C1D24' }}>FOR HER</div>
                <div style={{ fontSize: 12, color: '#5B3A1D', marginTop: 4 }}>Blush Saree or Lehenga</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 14 }}>
              {['#8C1D24', '#D4A95A', '#F6D9D5', '#FAF0DE', '#4C6B4B'].map((c) => (
                <div
                  key={c}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: c,
                    border: '2px solid #FFFDF8',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.16)',
                  }}
                />
              ))}
            </div>
          </section>

          {/* 8. SIGNATURE ROYAL CRIMSON RSVP CARD */}
          <section style={{ padding: '26px 14px', textAlign: 'center' }}>
            <div style={{ fontSize: 15, letterSpacing: 2.8, fontWeight: 700, color: '#8C1D24', marginBottom: 12 }}>
              WILL YOU JOIN US?
            </div>
            <div
              style={{
                background: 'linear-gradient(180deg, #A31D28 0%, #7C121B 100%)',
                borderRadius: 18,
                padding: 8,
                boxShadow: '0 14px 30px rgba(124,18,27,0.34)',
              }}
            >
              <div
                style={{
                  border: '1.2px solid rgba(246,215,142,0.7)',
                  borderRadius: 12,
                  padding: '20px 14px',
                  color: '#FFF6E6',
                }}
              >
                <div style={{ fontSize: 18, fontStyle: 'italic', color: '#F6D78E', marginBottom: 10 }}>{initials}</div>
                {rsvpSent ? (
                  <div style={{ padding: '16px 6px', fontSize: 13.5, fontWeight: 700, color: '#F6D78E' }}>
                    Thank you {rsvpName || 'friend'}! Your attendance is confirmed.
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setRsvpSent(true);
                    }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 9, textAlign: 'left' }}
                  >
                    <div style={{ fontSize: 9, letterSpacing: 2, color: '#F6D78E', textAlign: 'center', fontWeight: 700 }}>
                      YOUR REPLY
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {(
                        [
                          ['yes', 'Joyfully Accepts'],
                          ['no', 'Regretfully Declines'],
                        ] as const
                      ).map(([val, lbl]) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setRsvpReply(val)}
                          style={{
                            flex: 1,
                            padding: '8px 6px',
                            borderRadius: 999,
                            border: '1px solid #F6D78E',
                            background: rsvpReply === val ? '#F6D78E' : 'transparent',
                            color: rsvpReply === val ? '#6E141C' : '#FFF6E6',
                            fontSize: 10.5,
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>

                    <div style={{ fontSize: 9, letterSpacing: 2, color: '#F6D78E', textAlign: 'center', fontWeight: 700, marginTop: 2 }}>
                      SELECT SIDE
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {(
                        [
                          ['bride', `${bride.split(' ')[0]}'s Family`],
                          ['groom', `${groom.split(' ')[0]}'s Family`],
                        ] as const
                      ).map(([val, lbl]) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setRsvpSide(val)}
                          style={{
                            flex: 1,
                            padding: '7px 6px',
                            borderRadius: 999,
                            border: '1px solid rgba(246,215,142,0.7)',
                            background: rsvpSide === val ? 'rgba(246,215,142,0.22)' : 'transparent',
                            color: '#FFF6E6',
                            fontSize: 10.5,
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>

                    <input
                      required
                      value={rsvpName}
                      onChange={(e) => setRsvpName(e.target.value)}
                      placeholder="Your full name"
                      style={{
                        width: '100%',
                        borderRadius: 10,
                        border: '1px solid rgba(246,215,142,0.6)',
                        background: 'rgba(255,250,242,0.96)',
                        color: '#4E1216',
                        padding: '9px 11px',
                        fontSize: 12,
                      }}
                    />
                    <input
                      value={rsvpWish}
                      onChange={(e) => setRsvpWish(e.target.value)}
                      placeholder={`A wish for ${bride} & ${groom}...`}
                      style={{
                        width: '100%',
                        borderRadius: 10,
                        border: '1px solid rgba(246,215,142,0.6)',
                        background: 'rgba(255,250,242,0.96)',
                        color: '#4E1216',
                        padding: '9px 11px',
                        fontSize: 12,
                      }}
                    />
                    <button
                      type="submit"
                      style={{
                        width: '100%',
                        marginTop: 4,
                        borderRadius: 999,
                        border: 'none',
                        background: '#F6D78E',
                        color: '#6E141C',
                        padding: '10px 16px',
                        fontSize: 11.5,
                        letterSpacing: 1.5,
                        fontWeight: 800,
                        cursor: 'pointer',
                      }}
                    >
                      CONFIRM ATTENDANCE
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>

          {/* 9. FINALE */}
          <footer style={{ padding: '18px 16px 32px', textAlign: 'center' }}>
            <div
              style={{
                border: '1.5px solid #D4A95A',
                borderRadius: '110px 110px 18px 18px',
                padding: '24px 14px',
                background: '#FFFDF8',
              }}
            >
              <div style={{ fontSize: 18 }}>🏮 ✨ 🏮</div>
              <div style={{ fontSize: 26, fontStyle: 'italic', fontWeight: 600, color: '#8C1D24', margin: '8px 0 4px' }}>
                {bride} &amp; {groom}
              </div>
              <div style={{ fontSize: 11, color: '#7D5430', marginBottom: 14 }}>{dateText} · {venue}</div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  style={{
                    border: 'none',
                    borderRadius: 999,
                    background: '#22A45D',
                    color: '#FFFFFF',
                    padding: '9px 16px',
                    fontSize: 11.5,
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
                    border: '1px solid #8C1D24',
                    borderRadius: 999,
                    background: '#FFFDF8',
                    color: '#8C1D24',
                    padding: '9px 16px',
                    fontSize: 11.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {copied ? 'Copied ✓' : 'Copy link'}
                </button>
              </div>
              <div style={{ fontSize: 10, letterSpacing: 3, color: '#9B7036', marginTop: 16, fontWeight: 700 }}>
                🌹 DAWATLINK 🌹
              </div>
            </div>
          </footer>
        </div>
      )}
    </>
  );
}
