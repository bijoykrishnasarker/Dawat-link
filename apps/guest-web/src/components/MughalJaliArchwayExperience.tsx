'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, Languages, MapPin, RotateCcw, Send, Sparkles } from 'lucide-react';
import type { StudioEventRecord } from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  locale: 'en' | 'bn';
  onOpenedChange?: (opened: boolean) => void;
  resetTrigger?: number;
}

const LABELS = {
  bn: {
    langBtn: 'English',
    replayBtn: 'Replay Gate',
    closedSubtitle: 'মুঘল শাহী বিবাহের আমন্ত্রণ',
    tapPrompt: 'জালি দরজা খুলতে সিলে ক্লিক করুন • Tap to Open',
    bismillah: 'পরম করুণাময় আল্লাহর নামে শুরু করছি',
    shubhoBibaho: 'শুভ বিবাহ',
    inviteIntro:
      'পরিবারের সবার ভালোবাসা ও দোয়াসহ আপনাকে আমাদের শুভ বিবাহ অনুষ্ঠানে সাদর আমন্ত্রণ জানাচ্ছি',
    groomLabel: 'বর',
    brideLabel: 'কনে',
    saveTheDate: 'তারিখ সংরক্ষণ করুন',
    countdownTitle: 'শুভ দিনের অপেক্ষায়',
    days: 'দিন',
    hours: 'ঘণ্টা',
    mins: 'মিনিট',
    secs: 'সেকেন্ড',
    eventsSubtitle: 'বিবাহের অনুষ্ঠানসমূহ',
    eventsTitle: 'অনুষ্ঠানসূচি',
    rsvpSubtitle: 'সাদর অনুরোধ',
    rsvpTitle: 'উপস্থিতি নিশ্চিত করুন (RSVP)',
    guestNameLabel: 'আপনার নাম *',
    attendanceLabel: 'উপস্থিতি',
    attendYes: '✓ উপস্থিত থাকবো',
    attendNo: '✕ পারছি না',
    guestCountLabel: 'অতিথির সংখ্যা',
    wishesLabel: 'দোয়া ও শুভেচ্ছা (ঐচ্ছিক)',
    submitRsvp: 'পাঠিয়ে দিন',
    thankYouTitle: 'জাযাকাল্লাহু খাইরান!',
    editRsvp: 'আরেকটি রেসপন্স পাঠান',
    footerQuote: 'আপনার উপস্থিতি ও দোয়াই আমাদের সবচেয়ে বড় উপহার।',
  },
  en: {
    langBtn: 'বাংলা',
    replayBtn: 'Replay Gate',
    closedSubtitle: 'Mughal Jali Royal Invitation',
    tapPrompt: 'Tap the Copper Seal to Open Archway',
    bismillah: 'In the name of Allah, the Most Gracious, the Most Merciful',
    shubhoBibaho: 'SHUBHO BIBAHO',
    inviteIntro:
      'Together with our families, we warmly invite you to grace our wedding celebration',
    groomLabel: 'Groom',
    brideLabel: 'Bride',
    saveTheDate: 'Save The Date',
    countdownTitle: 'Counting Down To The Big Day',
    days: 'Days',
    hours: 'Hours',
    mins: 'Mins',
    secs: 'Secs',
    eventsSubtitle: 'Wedding Celebrations',
    eventsTitle: 'Order of Events',
    rsvpSubtitle: 'Kindly Respond',
    rsvpTitle: 'RSVP Confirmation',
    guestNameLabel: 'Your Name *',
    attendanceLabel: 'Attendance',
    attendYes: '✓ Joyfully Attending',
    attendNo: '✕ Unable to Attend',
    guestCountLabel: 'Number of Guests',
    wishesLabel: 'Blessings & Wishes (Optional)',
    submitRsvp: 'Confirm RSVP',
    thankYouTitle: 'JazakAllahu Khair!',
    editRsvp: 'Send another response',
    footerQuote: 'Your presence & prayers are our greatest gift.',
  },
} as const;

export function MughalJaliArchwayExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [lang, setLang] = useState<'en' | 'bn'>(locale);
  const [isOpen, setIsOpen] = useState(false);
  const [countdown, setCountdown] = useState({ d: '00', h: '00', m: '00', s: '00' });

  // RSVP State
  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(2);
  const [wishes, setWishes] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const ambientCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setLang(locale);
  }, [locale]);

  useEffect(() => {
    setIsOpen(false);
    setRsvpSubmitted(false);
    onOpenedChange?.(false);
  }, [resetTrigger, event.id]);

  // Ambient Falling Rose/Marigold Petals & Golden Shimmer Dust
  useEffect(() => {
    const canvas = ambientCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const handleResize = () => {
      const parent = canvas.parentElement;
      canvas.width = parent ? parent.clientWidth : window.innerWidth;
      canvas.height = parent ? parent.clientHeight : window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    type Particle =
      | { type: 'dust'; x: number; y: number; r: number; vy: number; vx: number; alpha: number; phase: number }
      | {
          type: 'petal';
          x: number;
          y: number;
          w: number;
          h: number;
          vy: number;
          vx: number;
          rot: number;
          vRot: number;
          swayPhase: number;
          alpha: number;
          color: string;
        };

    const particles: Particle[] = [];
    for (let i = 0; i < 30; i++) {
      particles.push({
        type: 'dust',
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.2 + 0.8,
        vy: Math.random() * 0.4 + 0.15,
        vx: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.55 + 0.25,
        phase: Math.random() * Math.PI * 2,
      });
    }
    for (let i = 0; i < 14; i++) {
      particles.push({
        type: 'petal',
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        w: Math.random() * 8 + 6,
        h: Math.random() * 5 + 3.5,
        vy: Math.random() * 0.65 + 0.35,
        vx: (Math.random() - 0.5) * 0.45,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.02,
        swayPhase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.45 + 0.3,
        color: i % 3 === 0 ? '#E89E1B' : i % 2 === 0 ? '#D84B63' : '#F7E7CE',
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        if (p.type === 'dust') {
          p.phase += 0.028;
          p.y += p.vy;
          p.x += p.vx + Math.sin(p.phase) * 0.2;
          if (p.y > canvas.height + 10) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
          }
          ctx.save();
          ctx.globalAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 1.4));
          ctx.fillStyle = '#FFE6A3';
          ctx.shadowColor = '#E6C587';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          p.swayPhase += 0.016;
          p.y += p.vy;
          p.x += p.vx + Math.sin(p.swayPhase) * 0.48;
          p.rot += p.vRot;
          if (p.y > canvas.height + 20) {
            p.y = -20;
            p.x = Math.random() * canvas.width;
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.w, p.h, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Live Countdown Timer
  useEffect(() => {
    const update = () => {
      const target = new Date(event.dateIso || '2027-01-15T19:00:00+06:00').getTime();
      const diff = Math.max(0, (Number.isNaN(target) ? Date.now() + 86400000 * 30 : target) - Date.now());
      setCountdown({
        d: String(Math.floor(diff / 86400000)).padStart(2, '0'),
        h: String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0'),
        m: String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'),
        s: String(Math.floor((diff % 60000) / 1000)).padStart(2, '0'),
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [event.dateIso]);

  // Champagne Shimmer Confetti Burst
  const launchConfetti = (count = 65) => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const parent = canvas.parentElement;
    canvas.width = parent ? parent.clientWidth : window.innerWidth;
    canvas.height = parent ? parent.clientHeight : window.innerHeight;

    const colors = ['#E6C587', '#C88D55', '#F7E7CE', '#1A5F4D', '#D4AF37'];
    const pieces = Array.from({ length: count }, () => ({
      x: canvas.width / 2,
      y: canvas.height * 0.36,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -11 - 3,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)]!,
      rot: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 12,
      alpha: 1,
    }));

    let frames = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.rot += p.vRot;
        p.alpha -= 0.008;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      frames++;
      if (frames < 125) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    draw();
  };

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    onOpenedChange?.(true);
    launchConfetti(60);
  };

  const handleReplay = () => {
    setIsOpen(false);
    onOpenedChange?.(false);
    rootRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setRsvpSubmitted(true);
    if (attendance === 'yes') launchConfetti(85);
  };

  const t = LABELS[lang];
  const groomDisplay = event.groomName?.trim() || 'Adnan';
  const brideDisplay = event.brideName?.trim() || 'Maisha';
  const initials = `${groomDisplay[0]?.toUpperCase() || 'A'} & ${brideDisplay[0]?.toUpperCase() || 'M'}`;
  const venueMain = event.venueName?.trim() || 'Pan Pacific Sonargaon, Dhaka';
  const venueArea = event.venueAddress?.trim() || 'Dhaka, Bangladesh';
  const dateDisplay = event.dateDisplay?.trim() || (lang === 'bn' ? 'শুক্রবার, ১৫ জানুয়ারি ২০২৭' : 'Friday, 15 January 2027');
  const timeDisplay = event.timeDisplay?.trim() || (lang === 'bn' ? 'সন্ধ্যা ৭:০০ মিনিট থেকে' : '7:00 PM onwards');
  const familyLine = event.hostFamilyLine?.trim();

  const ceremonies = [
    {
      icon: '🌼',
      title: lang === 'bn' ? 'গায়ে হলুদ (Gaye Holud)' : 'Gaye Holud',
      date: dateDisplay,
      time: lang === 'bn' ? 'সন্ধ্যা ৬:৩০ মিনিট থেকে' : '6:30 PM onwards',
      venue: venueMain,
    },
    {
      icon: '💍',
      title: lang === 'bn' ? 'আকদ ও নিকাহ (Akdh & Nikah)' : 'Akdh & Nikah',
      date: dateDisplay,
      time: timeDisplay,
      venue: `${venueMain}, ${venueArea}`,
    },
    {
      icon: '✨',
      title: lang === 'bn' ? 'বৌভাত / ওয়ালিমা (Walima)' : 'Walima / Reception',
      date: dateDisplay,
      time: timeDisplay,
      venue: `${venueMain}, ${venueArea}`,
    },
  ];

  return (
    <div
      ref={rootRef}
      className="relative min-h-[680px] w-full overflow-x-hidden py-10 px-3 sm:px-5"
      style={{
        backgroundColor: '#06211A',
        backgroundImage:
          'radial-gradient(circle at 50% 15%, rgba(230,197,135,0.18) 0%, transparent 48%), radial-gradient(circle at 15% 85%, rgba(26,95,77,0.45) 0%, transparent 50%), radial-gradient(circle at 85% 20%, rgba(200,141,85,0.22) 0%, transparent 50%), linear-gradient(180deg, #06211A 0%, #0A3026 50%, #041712 100%)',
        color: '#F7E7CE',
      }}
    >
      <style>{`
        .mja-jali-pattern {
          background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23E6C587' stroke-opacity='0.38' stroke-width='1'%3E%3Cpath d='M20 0 L40 20 L20 40 L0 20 Z'/%3E%3Ccircle cx='20' cy='20' r='6'/%3E%3Cpath d='M20 14 L26 20 L20 26 L14 20 Z' fill='%23C88D55' fill-opacity='0.25'/%3E%3C/g%3E%3C/svg%3E");
          background-size: 40px 40px;
        }
        @keyframes mjaLanternSway { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
        @keyframes mjaMandalaSpin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes mjaSealPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(230,197,135,0.6), 0 12px 28px rgba(0,0,0,0.65); transform: scale(1); }
          50% { box-shadow: 0 0 0 14px rgba(230,197,135,0), 0 14px 32px rgba(230,197,135,0.45); transform: scale(1.05); }
        }
      `}</style>

      {/* Ambient Petals & Golden Dust Canvas */}
      <canvas ref={ambientCanvasRef} className="pointer-events-none absolute inset-0 z-[1]" />
      <canvas ref={confettiCanvasRef} className="pointer-events-none absolute inset-0 z-40" />

      {/* Rotating Golden Mandala Backdrop */}
      <svg
        className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[420px] w-[420px]"
        style={{ color: 'rgba(230,197,135,0.09)', animation: 'mjaMandalaSpin 95s linear infinite' }}
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 6" />
        <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="200" cy="200" rx="178" ry="42" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="200" cy="200" rx="178" ry="42" stroke="currentColor" strokeWidth="1" transform="rotate(45 200 200)" />
        <ellipse cx="200" cy="200" rx="178" ry="42" stroke="currentColor" strokeWidth="1" transform="rotate(90 200 200)" />
        <ellipse cx="200" cy="200" rx="178" ry="42" stroke="currentColor" strokeWidth="1" transform="rotate(135 200 200)" />
      </svg>

      {/* Hanging Marigold/Jasmine Garlands & Lanterns (Fanush) */}
      <div className="pointer-events-none absolute top-0 left-3 z-20 flex gap-2">
        <div
          className="flex flex-col items-center"
          style={{ transformOrigin: 'top center', animation: 'mjaLanternSway 4.2s ease-in-out infinite' }}
        >
          <div className="h-8 w-px bg-[#E6C587]/70" />
          <div className="h-7 w-5 rounded-t-full rounded-b-lg border border-[#F7E7CE] bg-gradient-to-b from-[#FFE6A3] to-[#C88D55] shadow-[0_0_18px_rgba(230,197,135,0.6)]" />
        </div>
        <div
          className="flex flex-col items-center"
          style={{ transformOrigin: 'top center', animation: 'mjaLanternSway 5s ease-in-out infinite -1s' }}
        >
          <div className="h-3 w-px bg-[#E6C587]/60" />
          <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-amber-300 to-[#E89E1B] shadow-sm" />
          <span className="-mt-1 h-3 w-3 rounded-full bg-[#F7E7CE] shadow-sm" />
          <span className="-mt-1 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-orange-400 to-[#D84B63] shadow-sm" />
        </div>
      </div>
      <div className="pointer-events-none absolute top-0 right-3 z-20 flex gap-2">
        <div
          className="flex flex-col items-center"
          style={{ transformOrigin: 'top center', animation: 'mjaLanternSway 5s ease-in-out infinite -2s' }}
        >
          <div className="h-3 w-px bg-[#E6C587]/60" />
          <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-amber-300 to-[#E89E1B] shadow-sm" />
          <span className="-mt-1 h-3 w-3 rounded-full bg-[#F7E7CE] shadow-sm" />
          <span className="-mt-1 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-orange-400 to-[#D84B63] shadow-sm" />
        </div>
        <div
          className="flex flex-col items-center"
          style={{ transformOrigin: 'top center', animation: 'mjaLanternSway 4.8s ease-in-out infinite -1.5s' }}
        >
          <div className="h-10 w-px bg-[#E6C587]/70" />
          <div className="h-7 w-5 rounded-t-full rounded-b-lg border border-[#F7E7CE] bg-gradient-to-b from-[#FFE6A3] to-[#C88D55] shadow-[0_0_18px_rgba(230,197,135,0.6)]" />
        </div>
      </div>

      {/* Top Controls */}
      <div className="relative z-30 mb-4 flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={handleReplay}
          className={`flex items-center gap-1 rounded-full border border-[#E6C587]/65 bg-[#06211A]/90 px-3 py-1 text-[11px] font-semibold text-[#F7E7CE] shadow-md transition ${
            isOpen ? 'visible opacity-100' : 'invisible opacity-0'
          }`}
        >
          <RotateCcw className="h-3 w-3" />
          <span>{t.replayBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
          className="ml-auto flex items-center gap-1 rounded-full border border-[#E6C587]/70 bg-[#06211A]/90 px-3 py-1 text-[11px] font-semibold text-[#F7E7CE] shadow-md hover:bg-[#0F4235]"
        >
          <Languages className="h-3 w-3" />
          <span>{t.langBtn}</span>
        </button>
      </div>

      {/* Main Mughal Archway Stage */}
      <div className="relative z-10 mx-auto flex min-h-[540px] max-w-[360px] flex-col items-center justify-center">
        {!isOpen && (
          <div className="mb-4 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E6C587]">
              Mughal Jali Archway
            </p>
            <p className="mt-1 text-sm font-medium text-[#F7E7CE]">{t.closedSubtitle}</p>
          </div>
        )}

        {/* Scalloped Mughal Arch Frame */}
        <div
          className="relative w-full overflow-hidden rounded-t-[170px] rounded-b-3xl border-2 border-[#E6C587]/80 bg-[#092C23] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          style={{ minHeight: isOpen ? '560px' : '430px' }}
        >
          {/* Parting 3D Jali Lattice Double Doors */}
          <div
            onClick={handleOpen}
            className={`absolute inset-0 z-30 flex cursor-pointer overflow-hidden ${
              isOpen ? 'pointer-events-none' : ''
            }`}
          >
            {/* Left Jali Door */}
            <div
              className="mja-jali-pattern h-full w-1/2 border-r border-[#E6C587]/80 bg-[#07261E]/95 transition-transform duration-1000 ease-in-out"
              style={{
                transformOrigin: 'left center',
                transform: isOpen ? 'translateX(-100%) rotateY(75deg)' : 'translateX(0)',
              }}
            />
            {/* Right Jali Door */}
            <div
              className="mja-jali-pattern h-full w-1/2 border-l border-[#E6C587]/80 bg-[#07261E]/95 transition-transform duration-1000 ease-in-out"
              style={{
                transformOrigin: 'right center',
                transform: isOpen ? 'translateX(100%) rotateY(-75deg)' : 'translateX(0)',
              }}
            />

            {/* Center Copper/Gold Wax Seal */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpen();
              }}
              aria-label="Open Mughal Jali Archway"
              className={`absolute top-1/2 left-1/2 z-40 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#F7E7CE] text-[#06211A] transition-all duration-500 ${
                isOpen ? 'scale-125 opacity-0' : 'opacity-100'
              }`}
              style={{
                background:
                  'radial-gradient(circle at 30% 28%, #FFF2D1 0%, #E6C587 42%, #C88D55 82%, #8A5828 100%)',
                animation: isOpen ? 'none' : 'mjaSealPulse 2.6s ease-in-out infinite',
              }}
            >
              <span className="text-[10px] font-bold leading-tight">শুভ বিবাহ</span>
              <span className="my-0.5 h-px w-9 bg-[#06211A]/40" />
              <span className="font-serif text-lg font-bold italic leading-none">{initials}</span>
            </button>
          </div>

          {/* INSIDE ROYAL EMERALD INVITATION */}
          <div
            className={`px-4 pt-12 pb-6 text-center transition-all duration-700 ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <p className="text-sm font-semibold tracking-wide text-[#E6C587]">
              {event.religiousHeader?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم'}
            </p>
            <p className="mt-1 text-[11px] text-[#F7E7CE]/80">{t.bismillah}</p>

            <div className="mt-2.5 inline-block rounded-full border border-[#E6C587] bg-[#06211A] px-4 py-1 text-[#E6C587]">
              <span className="text-[11px] font-bold uppercase tracking-widest">
                {lang === 'bn' ? event.eventTitleBn || t.shubhoBibaho : event.eventTitle || t.shubhoBibaho}
              </span>
            </div>

            <p className="mx-auto mt-3.5 max-w-xs text-xs leading-relaxed text-[#F7E7CE]/85">
              {t.inviteIntro}
            </p>

            {/* Couple Names */}
            <div className="my-5 border-y border-[#E6C587]/45 py-3.5">
              <h1 className="font-serif text-3xl font-bold italic leading-tight text-[#FFE6A3]">
                {groomDisplay} &amp; {brideDisplay}
              </h1>
            </div>

            {/* Family Block */}
            <div className="space-y-2 rounded-2xl border border-[#E6C587]/45 bg-[#06211A]/70 p-3.5 text-xs">
              <div>
                <span className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#C88D55]">
                  {t.groomLabel}
                </span>
                <p className="mt-0.5 text-sm font-bold text-[#FFE6A3]">{groomDisplay}</p>
                {familyLine ? <p className="text-[11px] text-[#F7E7CE]/75">{familyLine}</p> : null}
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="h-px w-8 bg-[#E6C587]/45" />
                <span className="font-serif text-base italic text-[#E6C587]">&amp;</span>
                <span className="h-px w-8 bg-[#E6C587]/45" />
              </div>
              <div>
                <span className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#C88D55]">
                  {t.brideLabel}
                </span>
                <p className="mt-0.5 text-sm font-bold text-[#FFE6A3]">{brideDisplay}</p>
              </div>
            </div>

            {/* Date & Countdown */}
            <div className="mt-5 mb-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C88D55]">
                {t.saveTheDate}
              </p>
              <p className="mt-1 text-sm font-bold text-[#FFE6A3]">{dateDisplay}</p>
            </div>

            <div className="my-4">
              <p className="mb-2 text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#E6C587]">
                {t.countdownTitle}
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  [countdown.d, t.days],
                  [countdown.h, t.hours],
                  [countdown.m, t.mins],
                  [countdown.s, t.secs],
                ].map(([val, label]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-[#E6C587]/65 bg-[#06211A] px-1 py-2 text-[#FFE6A3]"
                  >
                    <span className="block text-lg font-bold tabular-nums leading-tight">{val}</span>
                    <span className="text-[8.5px] uppercase tracking-wider text-[#F7E7CE]/75">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ceremonies */}
            <div className="mt-5 text-left">
              <div className="mb-3 text-center">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#C88D55]">
                  {t.eventsSubtitle}
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-[#FFE6A3]">{t.eventsTitle}</h2>
              </div>
              <div className="space-y-2.5">
                {ceremonies.map((c) => (
                  <div
                    key={c.title}
                    className="rounded-2xl border border-[#E6C587]/45 bg-[#06211A]/80 p-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E6C587]/50 bg-[#0F4235] text-base">
                        {c.icon}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xs font-bold text-[#FFE6A3]">{c.title}</h3>
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#F7E7CE]/80">
                          <Calendar className="h-3 w-3 shrink-0 text-[#E6C587]" />
                          <span>{c.date}</span>
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#F7E7CE]/80">
                          <Clock className="h-3 w-3 shrink-0 text-[#E6C587]" />
                          <span>{c.time}</span>
                        </p>
                        <p className="mt-0.5 flex items-start gap-1 text-[11px] text-[#F7E7CE]/75">
                          <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-[#E6C587]" />
                          <span>{c.venue}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive RSVP */}
            <section className="mt-6 rounded-2xl border border-[#E6C587]/75 bg-[#06211A]/90 p-4 text-left">
              <div className="mb-3 text-center">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#C88D55]">
                  {t.rsvpSubtitle}
                </p>
                <h3 className="mt-0.5 text-base font-bold text-[#FFE6A3]">{t.rsvpTitle}</h3>
              </div>

              {!rsvpSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#E6C587]">
                      {t.guestNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Tariq Ahmed"
                      className="w-full rounded-xl border border-[#E6C587]/70 bg-[#F7E7CE] px-3 py-2 text-xs text-[#06211A] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAttendance('yes')}
                      className={`rounded-xl border py-1.5 text-[11px] font-bold transition ${
                        attendance === 'yes'
                          ? 'border-[#E6C587] bg-[#E6C587] text-[#06211A]'
                          : 'border-[#E6C587]/45 bg-[#0A3026] text-[#F7E7CE]'
                      }`}
                    >
                      {t.attendYes}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance('no')}
                      className={`rounded-xl border py-1.5 text-[11px] font-bold transition ${
                        attendance === 'no'
                          ? 'border-[#E6C587] bg-[#E6C587] text-[#06211A]'
                          : 'border-[#E6C587]/45 bg-[#0A3026] text-[#F7E7CE]'
                      }`}
                    >
                      {t.attendNo}
                    </button>
                  </div>
                  {attendance === 'yes' && (
                    <div className="flex items-center justify-between rounded-xl border border-[#E6C587]/50 bg-[#0A3026] px-2.5 py-1">
                      <button
                        type="button"
                        onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                        className="h-7 w-7 rounded-lg bg-[#E6C587]/20 font-bold text-[#FFE6A3]"
                      >
                        −
                      </button>
                      <span className="text-sm font-bold text-[#FFE6A3]">{guestCount}</span>
                      <button
                        type="button"
                        onClick={() => setGuestCount((c) => Math.min(12, c + 1))}
                        className="h-7 w-7 rounded-lg bg-[#E6C587]/20 font-bold text-[#FFE6A3]"
                      >
                        +
                      </button>
                    </div>
                  )}
                  <textarea
                    rows={2}
                    value={wishes}
                    onChange={(e) => setWishes(e.target.value)}
                    placeholder="Write your blessings..."
                    className="w-full resize-none rounded-xl border border-[#E6C587]/70 bg-[#F7E7CE] px-3 py-1.5 text-xs text-[#06211A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#C88D55] via-[#FFE6A3] to-[#C88D55] py-2.5 text-xs font-bold text-[#06211A] shadow-md"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{t.submitRsvp}</span>
                  </button>
                </form>
              ) : (
                <div className="space-y-2 py-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#E6C587] bg-[#E6C587]/20 text-xl">
                    🎊
                  </div>
                  <h4 className="text-base font-bold text-[#FFE6A3]">{t.thankYouTitle}</h4>
                  <p className="text-xs text-[#F7E7CE]/90">
                    {attendance === 'yes'
                      ? lang === 'bn'
                        ? `প্রিয় ${guestName}, ${guestCount} জন অতিথির জন্য আপনার উপস্থিতি নিশ্চিত হয়েছে।`
                        : `Dear ${guestName}, your RSVP for ${guestCount} guest(s) is confirmed!`
                      : lang === 'bn'
                      ? `প্রিয় ${guestName}, জানানোর জন্য ধন্যবাদ।`
                      : `Dear ${guestName}, thank you for letting us know!`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setRsvpSubmitted(false);
                      setGuestName('');
                      setWishes('');
                    }}
                    className="text-[11px] font-semibold text-[#E6C587] underline underline-offset-4"
                  >
                    {t.editRsvp}
                  </button>
                </div>
              )}
            </section>

            {/* Footer */}
            <footer className="mt-5 text-center">
              <p className="text-xs text-[#F7E7CE]/80">{t.footerQuote}</p>
              <p className="mt-1.5 font-serif text-xl font-bold italic text-[#FFE6A3]">
                {groomDisplay} &amp; {brideDisplay}
              </p>
            </footer>
          </div>
        </div>

        {!isOpen && (
          <p className="mt-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C587]/55 bg-[#06211A]/90 px-4 py-1.5 text-[11px] text-[#F7E7CE] shadow-lg animate-pulse">
              <Sparkles className="h-3 w-3 text-[#E6C587]" />
              {t.tapPrompt}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
