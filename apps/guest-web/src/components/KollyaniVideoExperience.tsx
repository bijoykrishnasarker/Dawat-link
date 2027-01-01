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
const SCENE_MS = 5000;

function GantchhoraKnotSvg() {
  return (
    <svg width="260" height="120" viewBox="0 0 260 120" fill="none" style={{ margin: '10px auto', display: 'block' }}>
      {/* Left Crimson Saree Pallu */}
      <path d="M0 32 Q68 38 118 56 Q72 68 0 62 Z" fill="url(#sareeL)" />
      <path d="M0 38 Q65 44 114 56" stroke="#F6D78E" strokeWidth="1.4" strokeDasharray="3 3" />
      {/* Right Cream-Gold Uttariya */}
      <path d="M260 32 Q192 38 142 56 Q188 68 260 62 Z" fill="url(#uttariyaR)" />
      <path d="M260 38 Q195 44 146 56" stroke="#D4A24C" strokeWidth="1.4" strokeDasharray="3 3" />
      {/* Center Sacred Knot */}
      <circle cx="130" cy="56" r="16" fill="#C41E2E" stroke="#F6D78E" strokeWidth="2.2" />
      <circle cx="130" cy="56" r="8" fill="#FAF0D8" stroke="#D4A24C" strokeWidth="1.4" />
      {/* Hanging knot ribbons */}
      <path d="M122 70 Q114 92 106 108" stroke="#C41E2E" strokeWidth="6" strokeLinecap="round" />
      <path d="M138 70 Q146 92 154 108" stroke="#F6E5C0" strokeWidth="6" strokeLinecap="round" />
      <defs>
        <linearGradient id="sareeL" x1="0" y1="48" x2="118" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8F111E" />
          <stop offset="100%" stopColor="#D62436" />
        </linearGradient>
        <linearGradient id="uttariyaR" x1="142" y1="48" x2="260" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF6DF" />
          <stop offset="100%" stopColor="#DFC08A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function RedGoldCurtainTop() {
  return (
    <svg viewBox="0 0 360 76" preserveAspectRatio="none" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 74, zIndex: 4, pointerEvents: 'none' }}>
      <path d="M0 0 L150 0 Q96 42 0 72 Z" fill="#A61722" stroke="#F2C86B" strokeWidth="2" />
      <path d="M360 0 L210 0 Q264 42 360 72 Z" fill="#A61722" stroke="#F2C86B" strokeWidth="2" />
      <path d="M0 58 Q74 34 128 0" stroke="#F7DC94" strokeWidth="1.6" strokeDasharray="4 4" fill="none" />
      <path d="M360 58 Q286 34 232 0" stroke="#F7DC94" strokeWidth="1.6" strokeDasharray="4 4" fill="none" />
    </svg>
  );
}

export function KollyaniVideoExperience({ event, onOpenedChange, resetTrigger }: Props) {
  const [started, setStarted] = useState(false);
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const bride = event.brideName?.trim() || 'কল্যাণী';
  const groom = event.groomName?.trim() || 'অপূর্ব';
  const dateText = event.dateDisplay?.trim() || '১৯শে ডিসেম্বর ২০২৬ খ্রিস্টাব্দ';
  const timeText = event.timeDisplay?.trim() || 'সন্ধ্যা ৭:৩০ ঘটিকা';
  const venue = event.venueName?.trim() || 'নিজ বাসভবন';
  const area = event.venueAddress?.trim() || 'ধানমন্ডি, ঢাকা';
  const mapsHref = `https://maps.google.com/?q=${encodeURIComponent(event.mapsQuery?.trim() || `${venue} ${area}`)}`;

  useEffect(() => {
    if (resetTrigger) {
      setStarted(false);
      setScene(0);
      setProgress(0);
      setPlaying(false);
    }
  }, [resetTrigger]);

  useEffect(() => {
    onOpenedChange?.(started);
  }, [started, onOpenedChange]);

  useEffect(() => {
    if (!started || !playing) return;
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
    setStarted(true);
    setScene(0);
    setProgress(0);
    setPlaying(true);
  };

  const handleStartVideo = () => {
    setStarted(true);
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
    const msg = `শুভ পরিণয় — ${bride} ও ${groom}-এর শুভ বিবাহে সাদর আমন্ত্রণ! ${shareUrl}`;
    if (typeof window !== 'undefined') {
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }
  };

  const isLightStage = scene === 0 || scene === 5;
  const overallPercent = ((scene + progress / 100) / TOTAL_SCENES) * 100;

  if (!started) {
    return (
      <div
        onClick={handleStartVideo}
        style={{
          position: 'relative',
          width: '100%',
          minHeight: 620,
          height: '100%',
          backgroundImage: 'url(/themes/kollyani-video/kollyani-cover.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <button
          type="button"
          onClick={handleStartVideo}
          aria-label="Play Kollyani Wedding Video"
          style={{
            width: 68,
            height: 68,
            borderRadius: '50%',
            border: '2.5px solid #F6DF9C',
            background: 'rgba(122, 22, 26, 0.92)',
            color: '#FFF8EC',
            fontSize: 26,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingLeft: 4,
            boxShadow: '0 10px 28px rgba(48, 6, 10, 0.5)',
            cursor: 'pointer',
            marginTop: -24,
          }}
        >
          ▶
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 620,
        height: '100%',
        backgroundColor: '#3C060B',
        color: isLightStage ? '#5C1118' : '#FFF4DC',
        fontFamily: '"Noto Serif Bengali", Georgia, serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Rich Maroon Damask Backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/themes/kollyani-video/kollyani-maroon-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isLightStage
            ? 'radial-gradient(circle at center, rgba(255,248,236,0.95) 0%, rgba(246,232,206,0.92) 66%, rgba(86,12,18,0.85) 100%)'
            : 'radial-gradient(circle at center, rgba(78,10,16,0.68) 0%, rgba(38,4,8,0.86) 100%)',
        }}
      />

      {(scene === 4 || scene === 5) && <RedGoldCurtainTop />}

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
                background: isLightStage ? 'rgba(92,17,24,0.22)' : 'rgba(255,240,210,0.28)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: i < scene ? '100%' : i === scene ? `${progress}%` : '0%',
                  background: isLightStage ? '#8F1620' : '#F4CF7B',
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
              fontWeight: 700,
              color: isLightStage ? '#8F1620' : '#F4CF7B',
            }}
          >
            কল্যাণী · {scene + 1}/{TOTAL_SCENES}
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              style={{
                border: `1px solid ${isLightStage ? '#8F1620' : 'rgba(244,207,123,0.55)'}`,
                background: isLightStage ? 'rgba(255,250,242,0.9)' : 'rgba(42,5,9,0.72)',
                color: isLightStage ? '#5C1118' : '#FFF4DC',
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
                border: `1px solid ${isLightStage ? '#8F1620' : 'rgba(244,207,123,0.55)'}`,
                background: isLightStage ? 'rgba(255,250,242,0.9)' : 'rgba(42,5,9,0.72)',
                color: isLightStage ? '#5C1118' : '#FFF4DC',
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

      {/* Main Bengali Video Stage */}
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
          padding: '14px 22px',
          cursor: 'pointer',
        }}
      >
        {scene === 0 && (
          <div
            style={{
              background: 'rgba(255, 250, 240, 0.94)',
              border: '2px solid #C9963E',
              borderRadius: '130px 130px 22px 22px',
              padding: '32px 24px 24px',
              maxWidth: 280,
              boxShadow: '0 14px 36px rgba(48, 6, 10, 0.35)',
            }}
          >
            <div style={{ fontSize: 11, letterSpacing: 2, color: '#9E6E24', fontWeight: 700 }}>🌿 শুভ বিবাহ 🌿</div>
            <div style={{ fontSize: 38, fontWeight: 700, color: '#8F1620', lineHeight: 1.2, marginTop: 10 }}>
              শুভ
              <br />
              পরিণয়
            </div>
            <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, #C9963E, transparent)', margin: '14px 0' }} />
            <div style={{ fontSize: 21, fontWeight: 700, color: '#5C1118' }}>
              {bride} <span style={{ color: '#C9963E' }}>ও</span> {groom}
            </div>
            <div style={{ fontSize: 28, marginTop: 14 }}>🙏 🪷 🙏</div>
          </div>
        )}

        {scene === 1 && (
          <div style={{ maxWidth: 290 }}>
            <div style={{ fontSize: 19, fontWeight: 700, color: '#F6DF9C', lineHeight: 1.45, marginBottom: 8 }}>
              ভালোবাসার অঙ্গীকারে
              <br />
              আপনার নিমন্ত্রণ
            </div>
            <GantchhoraKnotSvg />
            <div style={{ fontSize: 13, color: '#F2CFA0', marginTop: 8 }}>
              {bride} ও {groom}-এর শুভ গাঁটছড়া
            </div>
            <div style={{ fontSize: 30, marginTop: 10 }}>🏺 ✨</div>
          </div>
        )}

        {scene === 2 && (
          <div style={{ maxWidth: 300, width: '100%' }}>
            <p style={{ fontSize: 12, fontStyle: 'italic', color: '#F6DF9C', lineHeight: 1.6, marginBottom: 12 }}>
              &ldquo;সাত পাকে বাঁধা পড়ে শুরু হলো পথচলা, সারাজীবন চলবে মোদের ভালোবাসার কথা বলা!&rdquo;
            </p>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#FFF6E4', marginBottom: 14 }}>পরিচিতি</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div
                style={{
                  border: '1.5px solid #E5B965',
                  borderRadius: '44px 44px 12px 12px',
                  padding: '14px 8px',
                  background: 'rgba(130, 18, 28, 0.72)',
                }}
              >
                <div style={{ fontSize: 10.5, color: '#F6DF9C', fontWeight: 700 }}>কন্যার পরিচয়</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF', marginTop: 4 }}>{bride}</div>
                <div style={{ fontSize: 10.5, color: '#F3D9B1', marginTop: 6, lineHeight: 1.5 }}>
                  পিতা: শ্রী সুবীর সেন
                  <br />
                  মাতা: শ্রীমতী মায়া সেন
                </div>
              </div>
              <div
                style={{
                  border: '1.5px solid #E5B965',
                  borderRadius: '44px 44px 12px 12px',
                  padding: '14px 8px',
                  background: 'rgba(130, 18, 28, 0.72)',
                }}
              >
                <div style={{ fontSize: 10.5, color: '#F6DF9C', fontWeight: 700 }}>বরের পরিচয়</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF', marginTop: 4 }}>{groom}</div>
                <div style={{ fontSize: 10.5, color: '#F3D9B1', marginTop: 6, lineHeight: 1.5 }}>
                  পিতা: শ্রী অশোক রায়
                  <br />
                  মাতা: শ্রীমতী রীতা রায়
                </div>
              </div>
            </div>
          </div>
        )}

        {scene === 3 && (
          <div style={{ maxWidth: 285 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#F6DF9C', marginBottom: 10 }}>স্মারকলিপি</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#FFF6E4' }}>শুভ বিবাহ</div>
            <div style={{ fontSize: 12.5, color: '#F3D9B1', marginTop: 3 }}>{dateText}</div>
            <div style={{ height: 1, background: 'rgba(244,207,123,0.4)', margin: '10px 24px' }} />
            <div style={{ fontSize: 14, fontWeight: 700, color: '#FFF6E4' }}>সংবর্ধনা</div>
            <div style={{ fontSize: 12.5, color: '#F3D9B1', marginTop: 3 }}>{timeText}</div>
            <div style={{ height: 1, background: 'rgba(244,207,123,0.4)', margin: '10px 24px' }} />
            <div style={{ fontSize: 14, fontWeight: 700, color: '#FFF6E4' }}>বিবাহ লগ্ন ও স্থান</div>
            <div style={{ fontSize: 12.5, color: '#F3D9B1', marginTop: 3 }}>
              {venue}, {area}
            </div>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                marginTop: 14,
                padding: '8px 18px',
                borderRadius: 999,
                background: '#F4CF7B',
                color: '#4E0A10',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Google Maps দেখুন
            </a>
          </div>
        )}

        {scene === 4 && (
          <div style={{ maxWidth: 290, paddingTop: 22 }}>
            <div style={{ fontSize: 19, fontWeight: 700, color: '#F6DF9C', marginBottom: 12 }}>
              শ্রী শ্রী প্রজাপতয়ে নমঃ
            </div>
            <p style={{ fontSize: 12, color: '#FFF3DA', lineHeight: 1.75, textAlign: 'left' }}>
              সবিনয় নিবেদন,
              <br />
              মহাশয় ও মহাশয়া,
              <br />
              আগামী <strong>{dateText}</strong> ({timeText}) <strong>{bride}</strong> ও <strong>{groom}</strong>-এর শুভ
              বিবাহের মঙ্গল অনুষ্ঠানে আপনার সপরিবার ও সবান্ধব উপস্থিতি এবং আশীর্বাদ একান্তভাবে কামনা করছি।
            </p>
            <div style={{ fontSize: 12, color: '#F6DF9C', marginTop: 14, textAlign: 'right', fontWeight: 700 }}>
              — বিনীত, দুই পরিবারবর্গ
            </div>
          </div>
        )}

        {scene === 5 && (
          <div style={{ maxWidth: 280, paddingTop: 18 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: 12, letterSpacing: 2, color: '#9E6E24', fontWeight: 700 }}>শুভ পরিণয়</div>
            <div style={{ fontSize: 32, fontWeight: 700, color: '#8F1620', margin: '8px 0 4px' }}>
              {bride} ও {groom}
            </div>
            <div style={{ fontSize: 12, color: '#6E4520', marginBottom: 16 }}>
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
                WhatsApp এ শেয়ার
              </button>
              <button
                type="button"
                onClick={handleCopy}
                style={{
                  border: '1px solid #8F1620',
                  borderRadius: 999,
                  background: '#FFFDF8',
                  color: '#8F1620',
                  padding: '9px 16px',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {copied ? 'কপি হয়েছে ✓' : 'লিংক কপি করুন'}
              </button>
            </div>
            <div style={{ fontSize: 10, letterSpacing: 3, color: '#8F1620', marginTop: 18, fontWeight: 700 }}>
              DAWATLINK
            </div>
          </div>
        )}
      </div>

      {/* Bottom Scrubber Controls */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '8px 16px 14px',
          background: isLightStage
            ? 'linear-gradient(180deg, transparent, rgba(235,214,180,0.92))'
            : 'linear-gradient(180deg, transparent, rgba(28,3,6,0.9))',
        }}
      >
        <div
          style={{
            height: 3,
            borderRadius: 999,
            background: isLightStage ? 'rgba(143,22,32,0.2)' : 'rgba(255,255,255,0.2)',
            overflow: 'hidden',
            marginBottom: 8,
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${overallPercent}%`,
              background: isLightStage ? '#8F1620' : '#F4CF7B',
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
            color: isLightStage ? '#8F1620' : '#F4CF7B',
          }}
        >
          <button
            type="button"
            onClick={() => jumpScene(scene - 1)}
            disabled={scene === 0}
            style={{ background: 'none', border: 'none', color: 'inherit', opacity: scene === 0 ? 0.35 : 1, cursor: 'pointer', fontWeight: 700 }}
          >
            ← আগের সিন
          </button>
          <span style={{ fontSize: 9.5, letterSpacing: 2.5 }}>DAWATLINK</span>
          <button
            type="button"
            onClick={() => (scene < TOTAL_SCENES - 1 ? jumpScene(scene + 1) : handleReplay())}
            style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontWeight: 700 }}
          >
            {scene < TOTAL_SCENES - 1 ? 'পরের সিন →' : 'আবার দেখুন ↺'}
          </button>
        </div>
      </div>
    </div>
  );
}
