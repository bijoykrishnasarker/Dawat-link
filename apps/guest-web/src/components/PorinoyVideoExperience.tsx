'use client';

import React, { useEffect, useState } from 'react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'bn' | 'en';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

const TOTAL_SCENES = 8;
const SCENE_MS = 4800;

export function PorinoyVideoExperience({ event, onOpenedChange, resetTrigger }: Props) {
  const [started, setStarted] = useState(false);
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const groom = event.groomName?.trim() || 'অমর';
  const bride = event.brideName?.trim() || 'শ্রেয়া';
  const dateText = event.dateDisplay?.trim() || '১৯শে ডিসেম্বর ২০২৬';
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
  }, [started, playing, scene]);

  const startVideo = () => {
    setStarted(true);
    setScene(0);
    setProgress(0);
    setPlaying(true);
  };

  const jumpScene = (idx: number) => {
    setScene(Math.max(0, Math.min(TOTAL_SCENES - 1, idx)));
    setProgress(0);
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
    const msg = `পরিণয় — ${groom} ও ${bride}-এর শুভ বিবাহে সাদর আমন্ত্রণ! ${shareUrl}`;
    if (typeof window !== 'undefined') {
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }
  };

  if (!started) {
    return (
      <div
        onClick={startVideo}
        style={{
          position: 'relative',
          width: '100%',
          minHeight: 620,
          height: '100%',
          backgroundImage: 'url(/themes/porinoy-video/porinoy-cover.jpg)',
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
          onClick={startVideo}
          aria-label="Play Porinoy Wedding Video"
          style={{
            width: 68,
            height: 68,
            borderRadius: '50%',
            border: '2.5px solid #F6DF9C',
            background: 'rgba(132, 24, 28, 0.92)',
            color: '#FFF8EC',
            fontSize: 26,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingLeft: 4,
            boxShadow: '0 10px 28px rgba(48, 6, 10, 0.45)',
            cursor: 'pointer',
          }}
        >
          ▶
        </button>
      </div>
    );
  }

  const overallPercent = ((scene + progress / 100) / TOTAL_SCENES) * 100;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 620,
        height: '100%',
        background: 'radial-gradient(circle at center, #FFFDF7 0%, #F7EBDA 70%, #EAD6B9 100%)',
        color: '#5A1418',
        fontFamily: '"Noto Serif Bengali", Georgia, serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        border: '5px solid #A61C24',
        boxShadow: 'inset 0 0 0 2px #D6A756',
      }}
    >
      {/* Top Progress Bars */}
      <div style={{ position: 'relative', zIndex: 10, padding: '12px 14px 6px' }}>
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
                background: 'rgba(166, 28, 36, 0.2)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: i < scene ? '100%' : i === scene ? `${progress}%` : '0%',
                  background: '#A61C24',
                  transition: 'width 80ms linear',
                }}
              />
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#A61C24' }}>
            পরিণয় · {scene + 1}/{TOTAL_SCENES}
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              style={{
                border: '1px solid #A61C24',
                background: 'rgba(255,253,247,0.9)',
                color: '#A61C24',
                borderRadius: 999,
                padding: '3px 10px',
                fontSize: 10.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {playing ? '⏸ Pause' : '▶ Play'}
            </button>
            <button
              type="button"
              onClick={() => setStarted(false)}
              style={{
                border: '1px solid #A61C24',
                background: 'rgba(255,253,247,0.9)',
                color: '#A61C24',
                borderRadius: 999,
                padding: '3px 10px',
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

      {/* Main 8-Scene Stage */}
      <div
        onClick={() => (scene < TOTAL_SCENES - 1 ? jumpScene(scene + 1) : startVideo())}
        style={{
          position: 'relative',
          zIndex: 8,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '12px 20px',
          cursor: 'pointer',
        }}
      >
        {scene === 0 && (
          <div
            style={{
              border: '2px solid #A61C24',
              borderRadius: '110px 110px 16px 16px',
              padding: '34px 26px 26px',
              background: '#FFFDF8',
              maxWidth: 270,
              boxShadow: '0 10px 26px rgba(130, 24, 30, 0.14)',
            }}
          >
            <div style={{ fontSize: 12, color: '#B07D2B', fontWeight: 700 }}>🌿 মঙ্গল উৎসব 🌿</div>
            <div style={{ fontSize: 40, fontWeight: 700, color: '#A61C24', lineHeight: 1.2, marginTop: 10 }}>
              শুভ
              <br />
              বিবাহ
            </div>
            <div style={{ fontSize: 26, marginTop: 18 }}>🥁 🐚 🪔</div>
          </div>
        )}

        {scene === 1 && (
          <div style={{ maxWidth: 280 }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#A61C24', marginBottom: 12 }}>আমাদের মেয়ের বিয়ে</div>
            <div
              style={{
                width: 220,
                height: 230,
                margin: '0 auto',
                borderRadius: 18,
                overflow: 'hidden',
                border: '2px solid #D6A756',
                boxShadow: '0 12px 26px rgba(90, 20, 24, 0.22)',
              }}
            >
              <img
                src="/themes/porinoy-video/porinoy-cover.jpg"
                alt="আমাদের মেয়ের বিয়ে"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 70%' }}
              />
            </div>
            <div style={{ fontSize: 12.5, color: '#6E3B28', marginTop: 12 }}>
              আনন্দ, ভালোবাসা ও আশীর্বাদে ভরে উঠুক এই শুভ দিন
            </div>
          </div>
        )}

        {scene === 2 && (
          <div style={{ maxWidth: 285 }}>
            <div style={{ fontSize: 14, color: '#A61C24', letterSpacing: 4, marginBottom: 4 }}>👣 👣 👣</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#A61C24' }}>বিবাহ গীতা</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#5A1418', margin: '4px 0 12px' }}>
              {groom} ও {bride}
            </div>
            <div
              style={{
                width: 220,
                height: 200,
                margin: '0 auto',
                borderRadius: 16,
                overflow: 'hidden',
                border: '2px solid #D6A756',
              }}
            >
              <img
                src={event.couplePhotoUrl || '/themes/curzon-hall-video/curzon-parchment-couple.jpg'}
                alt={`${groom} ও ${bride}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        )}

        {scene === 3 && (
          <div style={{ maxWidth: 280 }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#A61C24' }}>পরিচিতি</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#B07D2B', margin: '4px 0 10px' }}>বধূমাতার পরিবার</div>
            <div
              style={{
                width: 108,
                height: 108,
                borderRadius: '50%',
                margin: '0 auto 10px',
                border: '2.5px solid #A61C24',
                overflow: 'hidden',
                background: '#F5E4CA',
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
            <div style={{ fontSize: 20, fontWeight: 700, color: '#5A1418' }}>{bride}</div>
            <div style={{ fontSize: 12, color: '#6E3B28', marginTop: 6, lineHeight: 1.7 }}>
              পিতা: শ্রী সুবীর ভট্টাচার্য
              <br />
              মাতা: শ্রীমতী মায়া ভট্টাচার্য
              <br />
              ঠিকানা: {area}
            </div>
          </div>
        )}

        {scene === 4 && (
          <div style={{ maxWidth: 280 }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#A61C24' }}>পরিচিতি</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#B07D2B', margin: '4px 0 10px' }}>বরপক্ষের পরিবার</div>
            <div
              style={{
                width: 108,
                height: 108,
                borderRadius: '50%',
                margin: '0 auto 10px',
                border: '2.5px solid #A61C24',
                overflow: 'hidden',
                background: '#F5E4CA',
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
            <div style={{ fontSize: 20, fontWeight: 700, color: '#5A1418' }}>{groom}</div>
            <div style={{ fontSize: 12, color: '#6E3B28', marginTop: 6, lineHeight: 1.7 }}>
              পিতা: শ্রী অশোক চট্টোপাধ্যায়
              <br />
              মাতা: শ্রীমতী রীতা চট্টোপাধ্যায়
              <br />
              ঠিকানা: {area}
            </div>
          </div>
        )}

        {scene === 5 && (
          <div style={{ maxWidth: 285 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#A61C24', marginBottom: 10 }}>স্মারকলিপি</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#A61C24' }}>গায়ে হলুদ</div>
            <div style={{ fontSize: 11.5, color: '#5A1418', marginBottom: 8 }}>১৮ই ডিসেম্বর ২০২৬ · সকাল ১০:০০ ঘটিকা</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#A61C24' }}>শুভ বিবাহ ও সংবর্ধনা</div>
            <div style={{ fontSize: 11.5, color: '#5A1418', marginBottom: 8 }}>
              {dateText} · {timeText}
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#A61C24' }}>অনুষ্ঠানস্থল</div>
            <div style={{ fontSize: 12, color: '#5A1418', marginTop: 2 }}>
              {venue}, {area}
            </div>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                marginTop: 12,
                padding: '8px 18px',
                borderRadius: 999,
                background: '#A61C24',
                color: '#FFFDF8',
                fontSize: 11.5,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Google Maps দেখুন
            </a>
          </div>
        )}

        {scene === 6 && (
          <div style={{ maxWidth: 285 }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#A61C24' }}>শ্রী শ্রী প্রজাপতয়ে নমঃ</div>
            <div style={{ fontSize: 11.5, fontStyle: 'italic', color: '#B07D2B', margin: '6px 0 12px' }}>
              &ldquo;যদিদং হৃদয়ং মম, তদস্তু হৃদয়ং তব&rdquo;
            </div>
            <p style={{ fontSize: 12, color: '#5A1418', lineHeight: 1.75, textAlign: 'left' }}>
              সবিনয় নিবেদন,
              <br />
              আগামী <strong>{dateText}</strong> ({timeText}) <strong>{groom}</strong> ও <strong>{bride}</strong>-এর শুভ
              বিবাহের আনন্দঘন অনুষ্ঠানে আপনার সপরিবার উপস্থিতি ও মঙ্গল আশীর্বাদ একান্তভাবে কামনা করছি।
            </p>
            <div style={{ fontSize: 12, color: '#A61C24', marginTop: 12, textAlign: 'right', fontWeight: 700 }}>
              — নিবেদন ইতি, দুই পরিবার
            </div>
          </div>
        )}

        {scene === 7 && (
          <div style={{ maxWidth: 275 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: 12, color: '#B07D2B', fontWeight: 700 }}>পরিণয় · শুভ বিবাহ</div>
            <div style={{ fontSize: 30, fontWeight: 700, color: '#A61C24', margin: '8px 0 4px' }}>
              {groom} ও {bride}
            </div>
            <div style={{ fontSize: 12, color: '#6E3B28', marginBottom: 16 }}>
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
                  border: '1px solid #A61C24',
                  borderRadius: 999,
                  background: '#FFFDF8',
                  color: '#A61C24',
                  padding: '9px 16px',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {copied ? 'কপি হয়েছে ✓' : 'লিংক কপি করুন'}
              </button>
            </div>
            <div style={{ fontSize: 10, letterSpacing: 3, color: '#A61C24', marginTop: 18, fontWeight: 700 }}>
              DAWATLINK
            </div>
          </div>
        )}
      </div>

      {/* Bottom Scrubber Controls */}
      <div style={{ position: 'relative', zIndex: 10, padding: '8px 16px 12px', background: 'rgba(247,235,218,0.92)' }}>
        <div style={{ height: 3, borderRadius: 999, background: 'rgba(166,28,36,0.18)', overflow: 'hidden', marginBottom: 7 }}>
          <div style={{ height: '100%', width: `${overallPercent}%`, background: '#A61C24', transition: 'width 80ms linear' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, fontWeight: 700, color: '#A61C24' }}>
          <button
            type="button"
            onClick={() => jumpScene(scene - 1)}
            disabled={scene === 0}
            style={{ background: 'none', border: 'none', color: 'inherit', opacity: scene === 0 ? 0.35 : 1, cursor: 'pointer', fontWeight: 700 }}
          >
            ← আগে
          </button>
          <span style={{ fontSize: 9.5, letterSpacing: 2.5 }}>DAWATLINK</span>
          <button
            type="button"
            onClick={() => (scene < TOTAL_SCENES - 1 ? jumpScene(scene + 1) : startVideo())}
            style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontWeight: 700 }}
          >
            {scene < TOTAL_SCENES - 1 ? 'পরে →' : 'আবার ↺'}
          </button>
        </div>
      </div>
    </div>
  );
}
