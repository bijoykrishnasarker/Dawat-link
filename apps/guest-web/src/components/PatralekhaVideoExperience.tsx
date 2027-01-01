'use client';

import React, { useEffect, useState } from 'react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'bn' | 'en';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

const TOTAL_SCENES = 6;
const SCENE_MS = 4600;

function GoldRingsSvg() {
  return (
    <svg width="78" height="36" viewBox="0 0 78 36" fill="none" style={{ margin: '14px auto 0', display: 'block', opacity: 0.9 }}>
      <ellipse cx="30" cy="19" rx="14" ry="11" stroke="#E8C688" strokeWidth="1.4" transform="rotate(-14 30 19)" />
      <ellipse cx="48" cy="19" rx="14" ry="11" stroke="#E8C688" strokeWidth="1.4" transform="rotate(14 48 19)" />
      <path d="M27 7 L30 3 L33 7 L30 10 Z" fill="#F8E4B6" />
    </svg>
  );
}

function FlourishDivider() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, margin: '12px auto', width: 170 }}>
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, #E8C688)' }} />
      <span style={{ color: '#E8C688', fontSize: 12 }}>✦</span>
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, #E8C688, transparent)' }} />
    </div>
  );
}

export function PatralekhaVideoExperience({ event, onOpenedChange, resetTrigger }: Props) {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const groom = event.groomName?.trim() || 'Pritom';
  const bride = event.brideName?.trim() || 'Zeefar';
  const initials = `${(groom[0] || 'P').toUpperCase()} & ${(bride[0] || 'Z').toUpperCase()}`;
  const dateText = event.dateDisplay?.trim() || 'Friday · 01 January 2027';
  const timeText = event.timeDisplay?.trim() || '2:00 PM';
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
    const msg = `You're cordially invited to the wedding of ${groom} & ${bride}! ${shareUrl}`;
    if (typeof window !== 'undefined') {
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }
  };

  const overallPercent = ((scene + progress / 100) / TOTAL_SCENES) * 100;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 620,
        height: '100%',
        backgroundColor: '#3B0D13',
        color: '#FAF0DC',
        fontFamily: 'Georgia, "Noto Serif Bengali", serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Background Layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            scene === 0
              ? 'url(/themes/patralekha-video/patralekha-envelope.jpg)'
              : 'url(/themes/patralekha-video/patralekha-damask-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'background-image 0.6s ease',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            scene === 0
              ? 'radial-gradient(circle at center, rgba(40,8,12,0.12) 0%, rgba(28,5,9,0.58) 100%)'
              : 'radial-gradient(circle at center, rgba(72,14,22,0.58) 0%, rgba(44,8,13,0.78) 100%)',
        }}
      />

      {/* Top Video Progress Segments */}
      <div style={{ position: 'relative', zIndex: 10, padding: '14px 14px 6px' }}>
        <div style={{ display: 'flex', gap: 5 }}>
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
                background: 'rgba(250, 240, 220, 0.28)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: i < scene ? '100%' : i === scene ? `${progress}%` : '0%',
                  background: '#F0CFA0',
                  transition: 'width 80ms linear',
                }}
              />
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <span style={{ fontSize: 11, letterSpacing: 1.5, color: '#F0CFA0', fontStyle: 'italic' }}>
            Patralekha · {scene + 1}/{TOTAL_SCENES}
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              style={{
                border: '1px solid rgba(240, 207, 160, 0.5)',
                background: 'rgba(32, 6, 10, 0.65)',
                color: '#FAF0DC',
                borderRadius: 999,
                padding: '4px 10px',
                fontSize: 10.5,
                cursor: 'pointer',
              }}
            >
              {playing ? '⏸ Pause' : '▶ Play'}
            </button>
            <button
              type="button"
              onClick={handleReplay}
              style={{
                border: '1px solid rgba(240, 207, 160, 0.5)',
                background: 'rgba(32, 6, 10, 0.65)',
                color: '#FAF0DC',
                borderRadius: 999,
                padding: '4px 10px',
                fontSize: 10.5,
                cursor: 'pointer',
              }}
            >
              ↺
            </button>
          </div>
        </div>
      </div>

      {/* Main Animated Scene Stage */}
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
          padding: '20px 26px',
          cursor: 'pointer',
        }}
      >
        {scene === 0 && (
          <div>
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: '50%',
                margin: '0 auto 18px',
                background: 'radial-gradient(circle at 35% 30%, #FFF8E6, #E5CFA2 68%, #C4A267)',
                border: '3px solid #F7E8C4',
                boxShadow: '0 12px 32px rgba(0,0,0,0.55)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#5C1820',
              }}
            >
              <div style={{ fontSize: 10, letterSpacing: 2, fontWeight: 700 }}>OPEN</div>
              <div style={{ fontSize: 22, fontStyle: 'italic', fontWeight: 700, marginTop: 2 }}>{initials}</div>
            </div>
            <div style={{ fontSize: 11, letterSpacing: 3, color: '#F5DFB8', textTransform: 'uppercase' }}>
              Tap wax seal to unseal
            </div>
          </div>
        )}

        {scene === 1 && (
          <div>
            <div style={{ fontSize: 24, color: '#F5DFB8', marginBottom: 8 }}>{headerText}</div>
            <FlourishDivider />
            <div style={{ fontSize: 11.5, letterSpacing: 3.5, color: '#F0D5A6', marginTop: 14 }}>YOU&apos;RE</div>
            <div style={{ fontSize: 42, fontStyle: 'italic', fontWeight: 500, color: '#FFF8EC', lineHeight: 1.1, margin: '4px 0' }}>
              cordially
            </div>
            <div style={{ fontSize: 13, letterSpacing: 4, color: '#F0D5A6' }}>INVITED</div>
            <GoldRingsSvg />
          </div>
        )}

        {scene === 2 && (
          <div>
            <div style={{ fontSize: 14, fontStyle: 'italic', color: '#F0D5A6' }}>The</div>
            <div style={{ fontSize: 38, fontStyle: 'italic', fontWeight: 500, color: '#FFF8EC', lineHeight: 1.05 }}>
              Wedding
            </div>
            <div style={{ fontSize: 14, fontStyle: 'italic', color: '#F0D5A6', marginBottom: 14 }}>of</div>
            <FlourishDivider />
            <div style={{ fontSize: 36, fontStyle: 'italic', fontWeight: 600, color: '#FFF8EC', marginTop: 10 }}>
              {groom}
            </div>
            <div style={{ fontSize: 22, fontStyle: 'italic', color: '#E8C688', margin: '2px 0' }}>&amp;</div>
            <div style={{ fontSize: 36, fontStyle: 'italic', fontWeight: 600, color: '#FFF8EC' }}>{bride}</div>
            <GoldRingsSvg />
          </div>
        )}

        {scene === 3 && (
          <div style={{ maxWidth: 290 }}>
            <div style={{ fontSize: 12.5, fontStyle: 'italic', color: '#F0D5A6', marginBottom: 16 }}>
              With the blessings of our families
            </div>
            <div style={{ fontSize: 12, letterSpacing: 1.5, color: '#E8C688', fontStyle: 'italic' }}>Groom&apos;s family</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#FFF8EC', margin: '4px 0 14px', lineHeight: 1.45 }}>
              Mr. Yusuf Rahman &amp; Mrs. Amina Rahman
            </div>
            <div style={{ fontSize: 12, letterSpacing: 1.5, color: '#E8C688', fontStyle: 'italic' }}>Bride&apos;s family</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#FFF8EC', margin: '4px 0 16px', lineHeight: 1.45 }}>
              Mr. Ibrahim Noor &amp; Mrs. Khadija Noor
            </div>
            <FlourishDivider />
            <p style={{ fontSize: 12, fontStyle: 'italic', color: '#F5DFB8', lineHeight: 1.6, marginTop: 10 }}>
              May this nikah be light upon you and a shelter for years to come.
            </p>
          </div>
        )}

        {scene === 4 && (
          <div style={{ maxWidth: 290 }} onClick={(e) => e.stopPropagation()}>
            <p style={{ fontSize: 12, fontStyle: 'italic', color: '#F0D5A6', marginBottom: 12 }}>
              Your blessing is the gift we hold dearest
            </p>
            <div style={{ fontSize: 10.5, letterSpacing: 3, color: '#E8C688', fontWeight: 700 }}>THE EVENT</div>
            <FlourishDivider />
            <div style={{ fontSize: 14, letterSpacing: 2.2, color: '#FFF8EC', fontWeight: 700, marginTop: 8 }}>
              WEDDING CEREMONY
            </div>
            <div style={{ fontSize: 15, color: '#FFF8EC', marginTop: 8, fontWeight: 600 }}>{venue}</div>
            <div style={{ fontSize: 12, color: '#F0D5A6', marginTop: 3 }}>{area}</div>

            <div
              style={{
                marginTop: 16,
                padding: '10px 14px',
                borderTop: '1px solid rgba(232,198,136,0.5)',
                borderBottom: '1px solid rgba(232,198,136,0.5)',
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: 1.5, color: '#FFF8EC' }}>{dateText}</div>
              <div style={{ fontSize: 12.5, color: '#F0D5A6', marginTop: 4 }}>{timeText}</div>
            </div>

            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                marginTop: 16,
                padding: '9px 20px',
                borderRadius: 999,
                background: '#E8C688',
                color: '#4B1218',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Open in Google Maps
            </a>
            <GoldRingsSvg />
          </div>
        )}

        {scene === 5 && (
          <div onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: 10.5, letterSpacing: 3, color: '#E8C688', fontWeight: 700 }}>WE AWAIT YOUR PRESENCE</div>
            <div style={{ fontSize: 36, fontStyle: 'italic', fontWeight: 600, color: '#FFF8EC', margin: '10px 0 4px' }}>
              {groom} &amp; {bride}
            </div>
            <div style={{ fontSize: 12, color: '#F0D5A6', marginBottom: 18 }}>
              {dateText} · {venue}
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
                  border: '1px solid #E8C688',
                  borderRadius: 999,
                  background: 'rgba(59,13,19,0.85)',
                  color: '#F5DFB8',
                  padding: '10px 18px',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {copied ? 'Link copied ✓' : 'Copy link'}
              </button>
            </div>
            <GoldRingsSvg />
          </div>
        )}
      </div>

      {/* Bottom Video Scrubber Controls */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '10px 16px 14px',
          background: 'linear-gradient(180deg, transparent, rgba(22, 4, 7, 0.85))',
        }}
      >
        <div style={{ height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.2)', overflow: 'hidden', marginBottom: 8 }}>
          <div style={{ height: '100%', width: `${overallPercent}%`, background: '#E8C688', transition: 'width 80ms linear' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#F0D5A6' }}>
          <button
            type="button"
            onClick={() => jumpScene(scene - 1)}
            disabled={scene === 0}
            style={{ background: 'none', border: 'none', color: scene === 0 ? 'rgba(240,213,166,0.35)' : '#F0D5A6', cursor: 'pointer' }}
          >
            ← Prev
          </button>
          <span style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase' }}>
            {scene === 0 ? 'Envelope' : scene === 5 ? 'Share & Finish' : 'Tap card for next'}
          </span>
          <button
            type="button"
            onClick={() => (scene < TOTAL_SCENES - 1 ? jumpScene(scene + 1) : handleReplay())}
            style={{ background: 'none', border: 'none', color: '#F0D5A6', cursor: 'pointer' }}
          >
            {scene < TOTAL_SCENES - 1 ? 'Next →' : 'Replay ↺'}
          </button>
        </div>
      </div>
    </div>
  );
}
