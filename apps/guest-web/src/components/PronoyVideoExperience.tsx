'use client';

import React, { useEffect, useState } from 'react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'bn' | 'en';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

const TOTAL_SCENES = 7;
const SCENE_MS = 4600;

function BotanicalCorner({ flip, light }: { flip?: boolean; light?: boolean }) {
  const stroke = light ? 'rgba(245, 224, 184, 0.55)' : 'rgba(181, 141, 72, 0.65)';
  return (
    <svg
      width="140"
      height="110"
      viewBox="0 0 140 110"
      fill="none"
      style={{
        position: 'absolute',
        top: flip ? undefined : 0,
        left: flip ? undefined : 0,
        bottom: flip ? 0 : undefined,
        right: flip ? 0 : undefined,
        transform: flip ? 'rotate(180deg)' : undefined,
        pointerEvents: 'none',
        zIndex: 2,
      }}
    >
      <path d="M4 96 C26 68, 52 44, 108 16" stroke={stroke} strokeWidth="1.2" />
      <path d="M18 14 C36 28, 32 48, 12 52 C14 34, 10 24, 18 14 Z" stroke={stroke} strokeWidth="1.1" />
      <path d="M48 10 C64 22, 62 40, 42 42 C42 26, 42 18, 48 10 Z" stroke={stroke} strokeWidth="1.1" />
      <path d="M78 6 C92 18, 90 32, 74 34 C74 22, 74 14, 78 6 Z" stroke={stroke} strokeWidth="1" />
      <circle cx="32" cy="64" r="10" stroke={stroke} strokeWidth="1" />
      <circle cx="32" cy="64" r="4" stroke={stroke} strokeWidth="0.9" />
      <circle cx="62" cy="48" r="7" stroke={stroke} strokeWidth="0.9" />
    </svg>
  );
}

function MonogramCrest({ initials, dark }: { initials: string; dark?: boolean }) {
  const accent = dark ? '#8C1D24' : '#F4D9A2';
  return (
    <div
      style={{
        width: 72,
        height: 72,
        borderRadius: '50%',
        margin: '0 auto 10px',
        border: `1.5px solid ${accent}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: dark ? '0 4px 14px rgba(140,29,36,0.14)' : '0 4px 18px rgba(0,0,0,0.35)',
      }}
    >
      <span style={{ fontSize: 22, fontStyle: 'italic', fontWeight: 700, color: accent }}>{initials}</span>
    </div>
  );
}

export function PronoyVideoExperience({ event, onOpenedChange, resetTrigger }: Props) {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const groom = event.groomName?.trim() || 'Ahmed Bin Wasif';
  const bride = event.brideName?.trim() || 'Kayanat Rashid';
  const initials = `${(groom[0] || 'A').toUpperCase()}&${(bride[0] || 'K').toUpperCase()}`;
  const dateText = event.dateDisplay?.trim() || 'SEPTEMBER 15, 2030';
  const timeText = event.timeDisplay?.trim() || '10:00 AM';
  const venue = event.venueName?.trim() || 'Senakunja';
  const area = event.venueAddress?.trim() || 'Dhaka Cantonment, Dhaka';
  const headerText = event.religiousHeader?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم';
  const mapsHref = `https://maps.google.com/?q=${encodeURIComponent(event.mapsQuery?.trim() || `${venue} ${area}`)}`;

  useEffect(() => {
    if (resetTrigger) {
      setScene(0);
      setProgress(0);
      setPlaying(true);
    }
  }, [resetTrigger]);

  useEffect(() => {
    onOpenedChange?.(scene > 0);
  }, [scene, onOpenedChange]);

  useEffect(() => {
    if (!playing) return;
    const stepMs = 80;
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (stepMs / SCENE_MS) * 100;
        if (next >= 100) {
          setScene((s) => {
            if (s < TOTAL_SCENES - 1) return s + 1;
            setPlaying(false);
            return s;
          });
          return 0;
        }
        return next;
      });
    }, stepMs);
    return () => clearInterval(timer);
  }, [playing, scene]);

  const jumpScene = (idx: number) => {
    setScene(Math.max(0, Math.min(TOTAL_SCENES - 1, idx)));
    setProgress(0);
  };

  const handleReplay = () => {
    setScene(0);
    setProgress(0);
    setPlaying(true);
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
    const msg = `You are invited to the wedding of ${groom} & ${bride}! ${shareUrl}`;
    if (typeof window !== 'undefined') {
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }
  };

  const isCrimson = scene <= 1;
  const overallPercent = ((scene + progress / 100) / TOTAL_SCENES) * 100;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 620,
        height: '100%',
        background: isCrimson
          ? 'radial-gradient(circle at center, #7B0B0F 0%, #4E0508 62%, #220203 100%)'
          : 'radial-gradient(circle at center, #FFFDF8 0%, #FAF1DF 70%, #EFE0C2 100%)',
        color: isCrimson ? '#FAF0DE' : '#6A161C',
        fontFamily: 'Georgia, "Noto Serif Bengali", serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        transition: 'background 0.6s ease, color 0.5s ease',
      }}
    >
      <BotanicalCorner light={isCrimson} />
      <BotanicalCorner flip light={isCrimson} />

      {/* Top Scrubber Bars */}
      <div style={{ position: 'relative', zIndex: 10, padding: '14px 14px 6px' }}>
        <div style={{ display: 'flex', gap: 4 }}>
          {Array.from({ length: TOTAL_SCENES }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => jumpScene(i)}
              aria-label={`Scene ${i + 1}`}
              style={{
                flex: 1,
                height: 3.5,
                borderRadius: 999,
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                background: isCrimson ? 'rgba(250,240,222,0.28)' : 'rgba(122,22,28,0.18)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: i < scene ? '100%' : i === scene ? `${progress}%` : '0%',
                  background: isCrimson ? '#F4D9A2' : '#8C1D24',
                  transition: 'width 80ms linear',
                }}
              />
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <span style={{ fontSize: 11, letterSpacing: 1.5, fontStyle: 'italic', fontWeight: 700, color: isCrimson ? '#F4D9A2' : '#8C1D24' }}>
            Pronoy · {scene + 1}/{TOTAL_SCENES}
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              style={{
                border: `1px solid ${isCrimson ? 'rgba(244,217,162,0.5)' : 'rgba(140,29,36,0.35)'}`,
                background: isCrimson ? 'rgba(34,2,3,0.65)' : 'rgba(255,250,240,0.9)',
                color: isCrimson ? '#FAF0DE' : '#6A161C',
                borderRadius: 999,
                padding: '4px 10px',
                fontSize: 10.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {playing ? '⏸ Pause' : '▶ Play'}
            </button>
            <button
              type="button"
              onClick={handleReplay}
              style={{
                border: `1px solid ${isCrimson ? 'rgba(244,217,162,0.5)' : 'rgba(140,29,36,0.35)'}`,
                background: isCrimson ? 'rgba(34,2,3,0.65)' : 'rgba(255,250,240,0.9)',
                color: isCrimson ? '#FAF0DE' : '#6A161C',
                borderRadius: 999,
                padding: '4px 10px',
                fontSize: 10.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              ↺
            </button>
          </div>
        </div>
      </div>

      {/* Main Scene Stage */}
      <div
        onClick={() => (scene < TOTAL_SCENES - 1 ? jumpScene(scene + 1) : handleReplay())}
        style={{
          position: 'relative',
          zIndex: 8,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '16px 26px',
          cursor: 'pointer',
        }}
      >
        {scene === 0 && (
          <div>
            <div style={{ fontSize: 48, fontStyle: 'italic', fontWeight: 500, color: '#FFF6E8', lineHeight: 1.05 }}>
              Save
            </div>
            <div style={{ fontSize: 22, fontStyle: 'italic', color: '#F4D9A2', margin: '2px 0' }}>the</div>
            <div style={{ fontSize: 48, fontStyle: 'italic', fontWeight: 500, color: '#FFF6E8', lineHeight: 1.05 }}>
              Date
            </div>
            <div style={{ fontSize: 11, letterSpacing: 3, color: '#F4D9A2', marginTop: 18, textTransform: 'uppercase' }}>
              {groom.split(' ')[0]} &amp; {bride.split(' ')[0]}
            </div>
          </div>
        )}

        {scene === 1 && (
          <div style={{ maxWidth: 280 }}>
            <div style={{ fontSize: 26, color: '#FFF6E8', marginBottom: 8 }}>{headerText}</div>
            <p style={{ fontSize: 12, color: '#F4DFB8', lineHeight: 1.55, marginBottom: 18 }}>
              In the Name of Allah, the Most Beneficent, the Most Merciful.
            </p>
            <div style={{ fontSize: 12, color: '#F4D9A2', marginBottom: 14 }}>
              Invite you to their wedding to bless them.
            </div>
            <MonogramCrest initials={initials} />
          </div>
        )}

        {scene === 2 && (
          <div style={{ maxWidth: 285 }}>
            <MonogramCrest initials={initials} dark />
            <div style={{ fontSize: 19, color: '#6A161C', lineHeight: 1.75, margin: '8px 0 12px' }}>
              وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً
            </div>
            <p style={{ fontSize: 11.5, color: '#5E2B20', lineHeight: 1.6 }}>
              And of His signs is that He created for you from yourselves mates that you may find tranquility in them,
              and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.
            </p>
            <div style={{ fontSize: 10.5, letterSpacing: 2, fontWeight: 700, color: '#8C1D24', marginTop: 10 }}>
              Quran 30:21
            </div>
          </div>
        )}

        {scene === 3 && (
          <div style={{ maxWidth: 280 }}>
            <MonogramCrest initials={initials} dark />
            <div style={{ fontSize: 30, fontStyle: 'italic', fontWeight: 600, color: '#8C1D24', marginBottom: 6 }}>
              Groom Family
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#4E1216', marginBottom: 6 }}>{groom}</div>
            <div style={{ fontSize: 12, color: '#5E2B20', lineHeight: 1.65 }}>
              Father: Wasif Bin Omar
              <br />
              Mother: Umera Ahmed
              <br />
              Address: Dhanmondi, Dhaka
            </div>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: '50%',
                margin: '14px auto 0',
                border: '2.5px solid #C9A15C',
                overflow: 'hidden',
                background: '#F5E7CC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 40,
              }}
            >
              {event.groomPhotoUrl ? (
                <img src={event.groomPhotoUrl} alt={groom} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                '🤵'
              )}
            </div>
          </div>
        )}

        {scene === 4 && (
          <div style={{ maxWidth: 280 }}>
            <MonogramCrest initials={initials} dark />
            <div style={{ fontSize: 30, fontStyle: 'italic', fontWeight: 600, color: '#8C1D24', marginBottom: 6 }}>
              Bride Family
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#4E1216', marginBottom: 6 }}>{bride}</div>
            <div style={{ fontSize: 12, color: '#5E2B20', lineHeight: 1.65 }}>
              Father: Usman Rashid
              <br />
              Mother: Afria Rashid
              <br />
              Address: Gulshan, Dhaka
            </div>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: '50%',
                margin: '14px auto 0',
                border: '2.5px solid #C9A15C',
                overflow: 'hidden',
                background: '#F5E7CC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 40,
              }}
            >
              {event.bridePhotoUrl ? (
                <img src={event.bridePhotoUrl} alt={bride} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                '👰'
              )}
            </div>
          </div>
        )}

        {scene === 5 && (
          <div style={{ maxWidth: 280 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: 18, color: '#8C1D24', marginBottom: 6 }}>{headerText}</div>
            <div style={{ fontSize: 11.5, color: '#7D4B3B', marginBottom: 6 }}>You are invited to the wedding of</div>
            <div style={{ fontSize: 30, fontStyle: 'italic', fontWeight: 600, color: '#8C1D24', lineHeight: 1.15 }}>
              {groom}
            </div>
            <div style={{ fontSize: 18, fontStyle: 'italic', color: '#C49A45', margin: '2px 0' }}>&amp;</div>
            <div style={{ fontSize: 30, fontStyle: 'italic', fontWeight: 600, color: '#8C1D24', lineHeight: 1.15 }}>
              {bride}
            </div>
            <div
              style={{
                marginTop: 14,
                padding: '10px 12px',
                borderTop: '1px solid rgba(181,141,72,0.5)',
                borderBottom: '1px solid rgba(181,141,72,0.5)',
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: 1.5, color: '#5A1419' }}>{dateText}</div>
              <div style={{ fontSize: 12, color: '#8C1D24', marginTop: 4 }}>
                {timeText} · {venue}
              </div>
              <div style={{ fontSize: 11, color: '#7D4B3B', marginTop: 2 }}>{area}</div>
            </div>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                marginTop: 14,
                padding: '9px 20px',
                borderRadius: 999,
                background: '#8C1D24',
                color: '#FFF9EE',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Open in Google Maps
            </a>
          </div>
        )}

        {scene === 6 && (
          <div style={{ maxWidth: 280 }} onClick={(e) => e.stopPropagation()}>
            <MonogramCrest initials={initials} dark />
            <div style={{ fontSize: 10.5, letterSpacing: 2.5, color: '#8C1D24', fontWeight: 700 }}>
              YOUR PRESENCE &amp; DUAS COMPLETE OUR CELEBRATION
            </div>
            <div style={{ fontSize: 28, fontStyle: 'italic', fontWeight: 600, color: '#6A161C', margin: '10px 0 4px' }}>
              {groom.split(' ')[0]} &amp; {bride.split(' ')[0]}
            </div>
            <div style={{ fontSize: 11.5, color: '#7D4B3B', marginBottom: 16 }}>
              {dateText} · {venue}
            </div>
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
                {copied ? 'Link copied ✓' : 'Copy link'}
              </button>
            </div>
            <div style={{ fontSize: 10, letterSpacing: 3, color: '#8C1D24', marginTop: 18, fontWeight: 700 }}>
              DAWATLINK
            </div>
          </div>
        )}
      </div>

      {/* Bottom Video Scrubber */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '8px 16px 14px',
          background: isCrimson
            ? 'linear-gradient(180deg, transparent, rgba(24,2,3,0.88))'
            : 'linear-gradient(180deg, transparent, rgba(235,218,186,0.92))',
        }}
      >
        <div
          style={{
            height: 3,
            borderRadius: 999,
            background: isCrimson ? 'rgba(255,255,255,0.2)' : 'rgba(122,22,28,0.18)',
            overflow: 'hidden',
            marginBottom: 8,
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${overallPercent}%`,
              background: isCrimson ? '#F4D9A2' : '#8C1D24',
              transition: 'width 80ms linear',
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 11,
            fontWeight: 700,
            color: isCrimson ? '#F4D9A2' : '#8C1D24',
          }}
        >
          <button
            type="button"
            onClick={() => jumpScene(scene - 1)}
            disabled={scene === 0}
            style={{
              background: 'none',
              border: 'none',
              color: scene === 0 ? 'rgba(180,140,120,0.4)' : isCrimson ? '#F4D9A2' : '#8C1D24',
              cursor: 'pointer',
              fontWeight: 700,
            }}
          >
            ← Prev
          </button>
          <span style={{ fontSize: 9.5, letterSpacing: 2.5 }}>DAWATLINK</span>
          <button
            type="button"
            onClick={() => (scene < TOTAL_SCENES - 1 ? jumpScene(scene + 1) : handleReplay())}
            style={{
              background: 'none',
              border: 'none',
              color: isCrimson ? '#F4D9A2' : '#8C1D24',
              cursor: 'pointer',
              fontWeight: 700,
            }}
          >
            {scene < TOTAL_SCENES - 1 ? 'Next →' : 'Replay ↺'}
          </button>
        </div>
      </div>
    </div>
  );
}
