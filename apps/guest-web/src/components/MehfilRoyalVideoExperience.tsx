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
const SCENE_MS = 4800;

function GoldArchBorder() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 12,
        borderRadius: '140px 140px 22px 22px',
        border: '1.5px solid rgba(198, 154, 78, 0.65)',
        boxShadow: 'inset 0 0 0 4px rgba(255, 248, 232, 0.35)',
        pointerEvents: 'none',
        zIndex: 3,
      }}
    />
  );
}

export function MehfilRoyalVideoExperience({ event, onOpenedChange, resetTrigger }: Props) {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpStatus, setRsvpStatus] = useState<'yes' | 'no'>('yes');
  const [rsvpDone, setRsvpDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState({ d: 42, h: 11, m: 28, s: 15 });

  const groom = event.groomName?.trim() || 'Arian';
  const bride = event.brideName?.trim() || 'Nabila';
  const initials = `${(bride[0] || 'N').toUpperCase()} & ${(groom[0] || 'A').toUpperCase()}`;
  const dateText = event.dateDisplay?.trim() || '18 DECEMBER 2026';
  const timeText = event.timeDisplay?.trim() || '7:00 PM';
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
    const msg = `You are warmly invited to Mehfil — the wedding of ${bride} & ${groom}! ${shareUrl}`;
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
        minHeight: 630,
        height: '100%',
        backgroundColor: '#FAF3E6',
        color: '#5B3A1D',
        fontFamily: 'Georgia, "Noto Serif Bengali", serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Dynamic Background Layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            scene === 0
              ? 'url(/themes/mehfil-royal-video/mehfil-envelope.jpg)'
              : scene === 1
                ? 'url(/themes/mehfil-royal-video/mehfil-palace.jpg)'
                : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          background:
            scene >= 2
              ? 'radial-gradient(circle at center, #FFFDF8 0%, #FAF0DC 68%, #EEDAB6 100%)'
              : undefined,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            scene === 0
              ? 'linear-gradient(180deg, rgba(255,248,236,0.28) 0%, rgba(244,227,196,0.45) 100%)'
              : scene === 1
                ? 'linear-gradient(180deg, rgba(46,24,8,0.52) 0%, rgba(36,18,6,0.68) 100%)'
                : 'transparent',
        }}
      />

      {scene >= 2 && <GoldArchBorder />}

      {/* Top Video Progress Bars */}
      <div style={{ position: 'relative', zIndex: 10, padding: '14px 16px 6px' }}>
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
                background: scene === 1 ? 'rgba(255,245,220,0.32)' : 'rgba(138, 92, 42, 0.22)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: i < scene ? '100%' : i === scene ? `${progress}%` : '0%',
                  background: scene === 1 ? '#F6D78E' : '#9B1E2A',
                  transition: 'width 80ms linear',
                }}
              />
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <span
            style={{
              fontSize: 11,
              letterSpacing: 1.5,
              fontStyle: 'italic',
              fontWeight: 700,
              color: scene === 1 ? '#F6D78E' : '#8C1D24',
            }}
          >
            Mehfil · {scene + 1}/{TOTAL_SCENES}
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              style={{
                border: '1px solid rgba(198,154,78,0.6)',
                background: scene === 1 ? 'rgba(30,15,6,0.65)' : 'rgba(255,250,240,0.9)',
                color: scene === 1 ? '#FFF4DC' : '#5B3A1D',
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
                border: '1px solid rgba(198,154,78,0.6)',
                background: scene === 1 ? 'rgba(30,15,6,0.65)' : 'rgba(255,250,240,0.9)',
                color: scene === 1 ? '#FFF4DC' : '#5B3A1D',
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
          padding: '16px 28px',
          cursor: 'pointer',
        }}
      >
        {scene === 0 && (
          <div>
            <div
              style={{
                width: 104,
                height: 126,
                borderRadius: '50%',
                margin: '0 auto 16px',
                background: 'radial-gradient(circle at 35% 30%, #FFFFFF, #F5E6C8 68%, #D6B170)',
                border: '3px solid #D4A95A',
                boxShadow: '0 12px 30px rgba(90, 58, 30, 0.35)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#7A1B24',
              }}
            >
              <div style={{ fontSize: 9, letterSpacing: 2, fontWeight: 700 }}>MEHFIL</div>
              <div style={{ fontSize: 21, fontStyle: 'italic', fontWeight: 700, marginTop: 4 }}>{initials}</div>
            </div>
            <div
              style={{
                display: 'inline-block',
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(255,248,236,0.9)',
                border: '1px solid #C69A4E',
                fontSize: 10.5,
                letterSpacing: 2,
                fontWeight: 700,
                color: '#6E4520',
              }}
            >
              IT OPENS LIKE A REAL LETTER · TAP
            </div>
          </div>
        )}

        {scene === 1 && (
          <div style={{ color: '#FFF6E0' }}>
            <div style={{ fontSize: 10, letterSpacing: 3.5, color: '#F6D78E', fontWeight: 700 }}>
              A GRAND ENTRANCE FOR THE COUPLE
            </div>
            <div style={{ fontSize: 38, letterSpacing: 3, fontWeight: 600, marginTop: 14, color: '#FFF8E8' }}>
              {bride.toUpperCase()}
            </div>
            <div style={{ fontSize: 20, fontStyle: 'italic', color: '#F6D78E', margin: '4px 0' }}>&amp;</div>
            <div style={{ fontSize: 38, letterSpacing: 3, fontWeight: 600, color: '#FFF8E8' }}>
              {groom.toUpperCase()}
            </div>
            <div style={{ fontSize: 12, color: '#F4DFB8', marginTop: 14, fontStyle: 'italic' }}>
              Your names, in royal style
            </div>
          </div>
        )}

        {scene === 2 && (
          <div style={{ maxWidth: 275 }}>
            <div style={{ fontSize: 22, color: '#8C1D24', marginBottom: 6 }}>{headerText}</div>
            <div style={{ fontSize: 10, letterSpacing: 3, color: '#9B7036', fontWeight: 700 }}>THE WEDDING OF</div>
            <div style={{ fontSize: 28, fontStyle: 'italic', fontWeight: 600, color: '#6E1820', margin: '6px 0 14px' }}>
              {bride} &amp; {groom}
            </div>
            <div style={{ fontSize: 9.5, letterSpacing: 2.5, color: '#9B7036', fontWeight: 700, marginBottom: 8 }}>
              A LIVE COUNTDOWN TO THE BIG DAY
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
              {[
                [countdown.d, 'DAYS'],
                [countdown.h, 'HRS'],
                [countdown.m, 'MIN'],
                [countdown.s, 'SEC'],
              ].map(([val, lbl]) => (
                <div
                  key={String(lbl)}
                  style={{
                    background: '#FFFDF8',
                    border: '1px solid #D4A95A',
                    borderRadius: 10,
                    padding: '8px 4px',
                  }}
                >
                  <div style={{ fontSize: 17, fontWeight: 700, color: '#8C1D24' }}>
                    {String(val).padStart(2, '0')}
                  </div>
                  <div style={{ fontSize: 8.5, letterSpacing: 1, color: '#8C6230', fontWeight: 700 }}>{lbl}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 11, letterSpacing: 2.5, color: '#8C1D24', fontWeight: 700, marginTop: 14 }}>
              SAVE THE DATE · {dateText}
            </div>
          </div>
        )}

        {scene === 3 && (
          <div style={{ maxWidth: 275 }}>
            <div style={{ fontSize: 10, letterSpacing: 2.8, color: '#9B7036', fontWeight: 700 }}>OUR FAMILIES</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#5B3A1D', marginTop: 6 }}>
              Mr. Yusuf Rahman &amp; Mrs. Amina Rahman
            </div>
            <div style={{ fontSize: 12, color: '#9B7036', margin: '3px 0' }}>&amp;</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#5B3A1D', marginBottom: 14 }}>
              Mr. Ibrahim Noor &amp; Mrs. Khadija Noor
            </div>
            <div style={{ fontSize: 10, letterSpacing: 2.8, color: '#8C1D24', fontWeight: 700, marginBottom: 8 }}>
              OUR STORY
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 10 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  border: '2px solid #D4A95A',
                  overflow: 'hidden',
                  background: '#F4E4C5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                }}
              >
                {event.bridePhotoUrl ? (
                  <img src={event.bridePhotoUrl} alt={bride} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  '👰'
                )}
              </div>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  border: '2px solid #D4A95A',
                  overflow: 'hidden',
                  background: '#F4E4C5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                }}
              >
                {event.groomPhotoUrl ? (
                  <img src={event.groomPhotoUrl} alt={groom} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  '🤵'
                )}
              </div>
            </div>
            <p style={{ fontSize: 11.5, fontStyle: 'italic', color: '#6E4A2C', lineHeight: 1.55 }}>
              Two families united in love, laughter, and lifelong blessings.
            </p>
          </div>
        )}

        {scene === 4 && (
          <div style={{ maxWidth: 275 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: '#9B7036', fontWeight: 700 }}>EVERY EVENT IN ONE LINK</div>
            <div style={{ fontSize: 24, fontWeight: 600, color: '#8C1D24', margin: '4px 0 12px' }}>The Celebrations</div>
            {[
              ['GAYE HOLUD', '16 Dec · 4:00 PM · Dhanmondi'],
              ['WEDDING & NIKAH', `${dateText} · ${timeText} · ${venue}`],
              ['WALIMA RECEPTION', `20 Dec · 7:30 PM · ${venue}`],
            ].map(([title, sub]) => (
              <div
                key={title}
                style={{
                  background: '#FFFDF8',
                  border: '1px solid #DFC28C',
                  borderRadius: 12,
                  padding: '8px 12px',
                  marginBottom: 8,
                }}
              >
                <div style={{ fontSize: 10.5, letterSpacing: 2, fontWeight: 700, color: '#8C1D24' }}>{title}</div>
                <div style={{ fontSize: 11.5, color: '#5B3A1D', marginTop: 2 }}>{sub}</div>
              </div>
            ))}
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                marginTop: 6,
                padding: '8px 18px',
                borderRadius: 999,
                background: '#8C1D24',
                color: '#FFF9EE',
                fontSize: 11.5,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Open in Google Maps
            </a>
          </div>
        )}

        {scene === 5 && (
          <div style={{ maxWidth: 270 }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: '#9B7036', fontWeight: 700 }}>WHAT TO WEAR</div>
            <div style={{ fontSize: 12, color: '#5B3A1D', marginTop: 6 }}>Royal Crimson · Champagne Gold · Ivory</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, margin: '12px 0 20px' }}>
              {['#8C1D24', '#D4A95A', '#F7EBD3', '#1D4B38'].map((hex) => (
                <div
                  key={hex}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: hex,
                    border: '2px solid #FFFDF8',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                  }}
                />
              ))}
            </div>
            <div style={{ fontSize: 10, letterSpacing: 3, color: '#8C1D24', fontWeight: 700 }}>A GIFT IF YOU WISH</div>
            <div style={{ fontSize: 28, margin: '8px 0' }}>🎁</div>
            <p style={{ fontSize: 11.5, color: '#6E4A2C', lineHeight: 1.55 }}>
              Your presence and heartfelt duas are the greatest gift we could ask for.
            </p>
          </div>
        )}

        {scene === 6 && (
          <div style={{ width: '100%', maxWidth: 280 }} onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                background: 'linear-gradient(180deg, #981B25 0%, #731119 100%)',
                borderRadius: 18,
                padding: '16px 14px',
                color: '#FFF6E6',
                boxShadow: '0 12px 26px rgba(115, 17, 25, 0.35)',
              }}
            >
              <div style={{ fontSize: 10, letterSpacing: 2.5, color: '#F6D78E', fontWeight: 700 }}>
                WILL YOU JOIN US?
              </div>
              {rsvpDone ? (
                <div style={{ padding: '14px 4px', fontSize: 13, fontWeight: 700, color: '#F6D78E' }}>
                  Thank you {rsvpName || 'friend'}! Your RSVP is saved.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setRsvpDone(true);
                  }}
                  style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 7 }}
                >
                  <input
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder="Your name"
                    style={{
                      width: '100%',
                      borderRadius: 10,
                      border: '1px solid rgba(246,215,142,0.55)',
                      background: 'rgba(255,250,242,0.95)',
                      color: '#4E1216',
                      padding: '8px 10px',
                      fontSize: 12,
                    }}
                  />
                  <div style={{ display: 'flex', gap: 6 }}>
                    {(
                      [
                        ['yes', 'Joyfully Accepts'],
                        ['no', 'Regretfully Declines'],
                      ] as const
                    ).map(([v, lbl]) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setRsvpStatus(v)}
                        style={{
                          flex: 1,
                          borderRadius: 999,
                          padding: '6px 4px',
                          fontSize: 10,
                          fontWeight: 700,
                          cursor: 'pointer',
                          border: '1px solid #F6D78E',
                          background: rsvpStatus === v ? '#F6D78E' : 'transparent',
                          color: rsvpStatus === v ? '#6E141C' : '#FFF6E6',
                        }}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                  <button
                    type="submit"
                    style={{
                      borderRadius: 999,
                      border: 'none',
                      background: '#F6D78E',
                      color: '#6E141C',
                      padding: '8px 14px',
                      fontSize: 12,
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    Send RSVP
                  </button>
                </form>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 12 }}>
              <button
                type="button"
                onClick={handleWhatsApp}
                style={{
                  border: 'none',
                  borderRadius: 999,
                  background: '#22A45D',
                  color: '#FFFFFF',
                  padding: '8px 14px',
                  fontSize: 11,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                WhatsApp
              </button>
              <button
                type="button"
                onClick={handleCopy}
                style={{
                  border: '1px solid #8C1D24',
                  borderRadius: 999,
                  background: '#FFFDF8',
                  color: '#8C1D24',
                  padding: '8px 14px',
                  fontSize: 11,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {copied ? 'Copied ✓' : 'Copy link'}
              </button>
            </div>
            <div style={{ fontSize: 9.5, letterSpacing: 3, color: '#8C1D24', marginTop: 10, fontWeight: 700 }}>
              DAWATLINK
            </div>
          </div>
        )}
      </div>

      {/* Bottom Scrubber */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '8px 18px 14px',
          background:
            scene === 1
              ? 'linear-gradient(180deg, transparent, rgba(24,12,4,0.85))'
              : 'linear-gradient(180deg, transparent, rgba(238,218,182,0.92))',
        }}
      >
        <div
          style={{
            height: 3,
            borderRadius: 999,
            background: scene === 1 ? 'rgba(255,255,255,0.22)' : 'rgba(140,29,36,0.18)',
            overflow: 'hidden',
            marginBottom: 8,
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${overallPercent}%`,
              background: scene === 1 ? '#F6D78E' : '#8C1D24',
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
            color: scene === 1 ? '#F6D78E' : '#8C1D24',
          }}
        >
          <button
            type="button"
            onClick={() => jumpScene(scene - 1)}
            disabled={scene === 0}
            style={{ background: 'none', border: 'none', color: 'inherit', opacity: scene === 0 ? 0.35 : 1, cursor: 'pointer', fontWeight: 700 }}
          >
            ← Prev
          </button>
          <span style={{ fontSize: 9.5, letterSpacing: 2.5 }}>DAWATLINK</span>
          <button
            type="button"
            onClick={() => (scene < TOTAL_SCENES - 1 ? jumpScene(scene + 1) : handleReplay())}
            style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontWeight: 700 }}
          >
            {scene < TOTAL_SCENES - 1 ? 'Next →' : 'Replay ↺'}
          </button>
        </div>
      </div>
    </div>
  );
}
