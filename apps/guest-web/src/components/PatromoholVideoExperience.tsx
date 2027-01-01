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

function CrystalChandelierSvg() {
  return (
    <svg width="132" height="58" viewBox="0 0 132 58" fill="none" style={{ margin: '0 auto 6px', display: 'block' }}>
      <line x1="66" y1="0" x2="66" y2="16" stroke="#B68B4C" strokeWidth="1.4" />
      <path d="M24 34 Q66 16 108 34" stroke="#C89B54" strokeWidth="1.5" fill="none" />
      <path d="M36 42 Q66 26 96 42" stroke="#D9B26F" strokeWidth="1.2" fill="none" />
      <circle cx="24" cy="34" r="3.2" fill="#FFF3C8" stroke="#C89B54" strokeWidth="1" />
      <circle cx="45" cy="27" r="3.2" fill="#FFF3C8" stroke="#C89B54" strokeWidth="1" />
      <circle cx="66" cy="24" r="4" fill="#FFF8DC" stroke="#C89B54" strokeWidth="1.2" />
      <circle cx="87" cy="27" r="3.2" fill="#FFF3C8" stroke="#C89B54" strokeWidth="1" />
      <circle cx="108" cy="34" r="3.2" fill="#FFF3C8" stroke="#C89B54" strokeWidth="1" />
      <path d="M66 28 L63 48 L66 54 L69 48 Z" fill="#F6DFAC" opacity="0.9" />
      <path d="M45 31 L43 44 L45 48 L47 44 Z" fill="#F6DFAC" opacity="0.75" />
      <path d="M87 31 L85 44 L87 48 L89 44 Z" fill="#F6DFAC" opacity="0.75" />
    </svg>
  );
}

function VelvetRingBoxSvg() {
  return (
    <svg width="86" height="64" viewBox="0 0 86 64" fill="none" style={{ margin: '12px auto 0', display: 'block' }}>
      <ellipse cx="43" cy="54" rx="28" ry="6" fill="rgba(122, 86, 48, 0.22)" />
      <path d="M18 32 Q43 10 68 32 L64 38 Q43 22 22 38 Z" fill="#B8DDE0" stroke="#9A7B4F" strokeWidth="1.2" />
      <rect x="20" y="34" width="46" height="19" rx="7" fill="#9BC8CC" stroke="#9A7B4F" strokeWidth="1.2" />
      <ellipse cx="43" cy="35" rx="21" ry="6" fill="#FAF4E8" stroke="#C9A86A" strokeWidth="1" />
      <circle cx="38" cy="33" r="6" stroke="#D4AF37" strokeWidth="1.6" fill="none" />
      <circle cx="48" cy="33" r="6" stroke="#D4AF37" strokeWidth="1.6" fill="none" />
      <path d="M36 26 L38 23 L40 26 L38 28 Z" fill="#FFFFFF" stroke="#C9A86A" strokeWidth="0.6" />
    </svg>
  );
}

function GoldFlourish() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, margin: '10px auto', width: 170 }}>
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, #B68B4C)' }} />
      <span style={{ color: '#B68B4C', fontSize: 12 }}>✦</span>
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, #B68B4C, transparent)' }} />
    </div>
  );
}

export function PatromoholVideoExperience({ event, onOpenedChange, resetTrigger }: Props) {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const groom = event.groomName?.trim() || 'Aymaan Saif';
  const bride = event.brideName?.trim() || 'Munzerin Nahid';
  const initials = `${(groom[0] || 'A').toUpperCase()} & ${(bride[0] || 'M').toUpperCase()}`;
  const dateText = event.dateDisplay?.trim() || '18 DECEMBER 2026';
  const timeText = event.timeDisplay?.trim() || '08:00 PM';
  const venue = event.venueName?.trim() || 'SENAKUNJA';
  const area = event.venueAddress?.trim() || 'Dhaka Cantonment, Dhaka';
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
    const msg = `You are invited to the wedding reception of ${groom} & ${bride}! ${shareUrl}`;
    if (typeof window !== 'undefined') {
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }
  };

  const overallPercent = ((scene + progress / 100) / TOTAL_SCENES) * 100;
  const curtainsOpen = scene >= 2;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 620,
        height: '100%',
        backgroundColor: '#EFE0C9',
        color: '#5A3A22',
        fontFamily: 'Georgia, "Noto Serif Bengali", serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Background Champagne Floral Layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            scene === 0
              ? 'url(/themes/patromohol-video/patromohol-envelope.jpg)'
              : 'url(/themes/patromohol-video/patromohol-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'sepia(0.24) saturate(0.95) brightness(1.02)',
          transition: 'background-image 0.6s ease',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            scene === 0
              ? 'linear-gradient(180deg, rgba(242,223,195,0.38) 0%, rgba(226,196,158,0.52) 100%)'
              : 'radial-gradient(circle at center, rgba(255,248,237,0.88) 0%, rgba(239,221,194,0.86) 72%, rgba(214,185,147,0.92) 100%)',
        }}
      />

      {/* Parting Champagne Silk Curtains (Scenes 2–5) */}
      {scene >= 2 && (
        <>
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 0,
              width: curtainsOpen ? '16%' : '50%',
              background: 'linear-gradient(90deg, #D5B386 0%, #F4E4C8 55%, rgba(244,228,200,0.2) 100%)',
              borderRight: '1px solid rgba(182, 139, 76, 0.35)',
              transition: 'width 0.9s ease',
              zIndex: 3,
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              right: 0,
              width: curtainsOpen ? '16%' : '50%',
              background: 'linear-gradient(270deg, #D5B386 0%, #F4E4C8 55%, rgba(244,228,200,0.2) 100%)',
              borderLeft: '1px solid rgba(182, 139, 76, 0.35)',
              transition: 'width 0.9s ease',
              zIndex: 3,
              pointerEvents: 'none',
            }}
          />
        </>
      )}

      {/* Top Scrubber Bars */}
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
                background: 'rgba(90, 58, 34, 0.22)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: i < scene ? '100%' : i === scene ? `${progress}%` : '0%',
                  background: '#8E6130',
                  transition: 'width 80ms linear',
                }}
              />
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <span style={{ fontSize: 11, letterSpacing: 1.5, color: '#6E4726', fontStyle: 'italic', fontWeight: 700 }}>
            Patromohol · {scene + 1}/{TOTAL_SCENES}
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              style={{
                border: '1px solid rgba(142, 97, 48, 0.45)',
                background: 'rgba(255, 248, 236, 0.85)',
                color: '#5A3A22',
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
                border: '1px solid rgba(142, 97, 48, 0.45)',
                background: 'rgba(255, 248, 236, 0.85)',
                color: '#5A3A22',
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
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: '50%',
                margin: '0 auto 16px',
                background: 'radial-gradient(circle at 35% 30%, #FFF6DA, #DFB975 62%, #A87D3C)',
                border: '3px solid #FFF4D6',
                boxShadow: '0 12px 28px rgba(90, 58, 34, 0.38)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#5A3316',
              }}
            >
              <div style={{ fontSize: 9.5, letterSpacing: 2, fontWeight: 700 }}>OPEN</div>
              <div style={{ fontSize: 21, fontStyle: 'italic', fontWeight: 700, marginTop: 2 }}>{initials}</div>
            </div>
            <div
              style={{
                display: 'inline-block',
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(255, 248, 236, 0.88)',
                border: '1px solid rgba(182, 139, 76, 0.5)',
                fontSize: 10.5,
                letterSpacing: 2.5,
                fontWeight: 700,
                color: '#6E4726',
              }}
            >
              TAP GOLD SEAL TO OPEN
            </div>
          </div>
        )}

        {scene === 1 && (
          <div
            style={{
              background: 'rgba(255, 249, 239, 0.94)',
              border: '1.5px solid #CFA86B',
              borderRadius: 18,
              padding: '28px 22px',
              maxWidth: 280,
              boxShadow: '0 14px 32px rgba(90, 58, 34, 0.2)',
            }}
          >
            <div style={{ fontSize: 26, color: '#8E4A2F', marginBottom: 8 }}>وَخَلَقْنَاكُمْ أَزْوَاجًا</div>
            <GoldFlourish />
            <div style={{ fontSize: 12, letterSpacing: 2, fontWeight: 700, color: '#5A3A22', marginTop: 10 }}>
              &ldquo;AND WE CREATED YOU IN PAIRS&rdquo;
            </div>
            <div style={{ fontSize: 10, letterSpacing: 2.5, color: '#9C7343', marginTop: 8, fontWeight: 700 }}>
              QURAN 78:8
            </div>
          </div>
        )}

        {scene === 2 && (
          <div style={{ maxWidth: 265 }}>
            <CrystalChandelierSvg />
            <div style={{ fontSize: 12.5, color: '#7D5430', marginTop: 4 }}>You are invited</div>
            <div style={{ fontSize: 12.5, color: '#7D5430', marginBottom: 10 }}>to the reception of</div>
            <div style={{ fontSize: 30, fontStyle: 'italic', fontWeight: 600, color: '#683D1F', lineHeight: 1.18 }}>
              {groom}
            </div>
            <div style={{ fontSize: 18, fontStyle: 'italic', color: '#B68B4C', margin: '4px 0' }}>&amp;</div>
            <div style={{ fontSize: 30, fontStyle: 'italic', fontWeight: 600, color: '#683D1F', lineHeight: 1.18 }}>
              {bride}
            </div>
            <VelvetRingBoxSvg />
          </div>
        )}

        {scene === 3 && (
          <div style={{ maxWidth: 265 }}>
            <CrystalChandelierSvg />
            <div style={{ fontSize: 10.5, letterSpacing: 2.2, color: '#8E6130', fontWeight: 700 }}>
              WITH THE BLESSINGS OF OUR FAMILIES
            </div>
            <GoldFlourish />
            <div style={{ fontSize: 10, letterSpacing: 2, color: '#9C7343', fontWeight: 700, marginTop: 6 }}>
              GROOM&apos;S FAMILY
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#5A3A22', margin: '3px 0 10px' }}>
              MR. YUSUF RAHMAN &amp; MRS. AMINA RAHMAN
            </div>
            <div style={{ fontSize: 10, letterSpacing: 2, color: '#9C7343', fontWeight: 700 }}>
              BRIDE&apos;S FAMILY
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#5A3A22', margin: '3px 0 12px' }}>
              MR. IBRAHIM NOOR &amp; MRS. KHADIJA NOOR
            </div>
            <p style={{ fontSize: 11, fontStyle: 'italic', color: '#7D5430', lineHeight: 1.55 }}>
              MAY THIS WEDDING BE LIGHT UPON YOU AND A SHELTER FOR YEARS TO COME.
            </p>
            <VelvetRingBoxSvg />
          </div>
        )}

        {scene === 4 && (
          <div style={{ maxWidth: 265 }} onClick={(e) => e.stopPropagation()}>
            <CrystalChandelierSvg />
            <div style={{ fontSize: 10.5, letterSpacing: 2, color: '#7D5430', fontWeight: 700, lineHeight: 1.5 }}>
              YOUR BLESSING IS THE GIFT WE HOLD DEAREST
            </div>
            <GoldFlourish />
            <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: 2, color: '#5A3A22', marginTop: 6 }}>
              {dateText}
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#8E6130', marginTop: 6 }}>{timeText}</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#5A3A22', marginTop: 10 }}>{venue}</div>
            <div style={{ fontSize: 12, color: '#7D5430', marginTop: 2 }}>{area}</div>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                marginTop: 12,
                padding: '9px 20px',
                borderRadius: 999,
                background: '#8E6130',
                color: '#FFF9EE',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Open in Google Maps
            </a>
            <VelvetRingBoxSvg />
          </div>
        )}

        {scene === 5 && (
          <div style={{ maxWidth: 270 }} onClick={(e) => e.stopPropagation()}>
            <CrystalChandelierSvg />
            <div style={{ fontSize: 10, letterSpacing: 3, color: '#8E6130', fontWeight: 700 }}>
              WE AWAIT YOUR BLESSINGS
            </div>
            <div style={{ fontSize: 30, fontStyle: 'italic', fontWeight: 600, color: '#5A3A22', margin: '10px 0 4px' }}>
              {groom} &amp; {bride}
            </div>
            <div style={{ fontSize: 11.5, color: '#7D5430', marginBottom: 16 }}>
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
                  border: '1px solid #8E6130',
                  borderRadius: 999,
                  background: 'rgba(255, 249, 238, 0.9)',
                  color: '#5A3A22',
                  padding: '9px 16px',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {copied ? 'Link copied ✓' : 'Copy link'}
              </button>
            </div>
            <VelvetRingBoxSvg />
            <div style={{ fontSize: 9.5, letterSpacing: 3, color: '#9C7343', marginTop: 12, fontWeight: 700 }}>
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
          background: 'linear-gradient(180deg, transparent, rgba(226, 198, 160, 0.92))',
        }}
      >
        <div style={{ height: 3, borderRadius: 999, background: 'rgba(90, 58, 34, 0.18)', overflow: 'hidden', marginBottom: 8 }}>
          <div style={{ height: '100%', width: `${overallPercent}%`, background: '#8E6130', transition: 'width 80ms linear' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#6E4726', fontWeight: 700 }}>
          <button
            type="button"
            onClick={() => jumpScene(scene - 1)}
            disabled={scene === 0}
            style={{ background: 'none', border: 'none', color: scene === 0 ? 'rgba(110,71,38,0.35)' : '#6E4726', cursor: 'pointer', fontWeight: 700 }}
          >
            ← Prev
          </button>
          <span style={{ fontSize: 9.5, letterSpacing: 2.5 }}>DAWATLINK</span>
          <button
            type="button"
            onClick={() => (scene < TOTAL_SCENES - 1 ? jumpScene(scene + 1) : handleReplay())}
            style={{ background: 'none', border: 'none', color: '#6E4726', cursor: 'pointer', fontWeight: 700 }}
          >
            {scene < TOTAL_SCENES - 1 ? 'Next →' : 'Replay ↺'}
          </button>
        </div>
      </div>
    </div>
  );
}
