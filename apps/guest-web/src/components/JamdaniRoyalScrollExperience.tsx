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
    replayBtn: 'Replay Scroll',
    closedSubtitle: 'রাজকীয় বিবাহের আমন্ত্রণপত্র',
    tapPrompt: 'স্ক্রলটি খুলতে সিলে ক্লিক করুন • Tap Seal to Unroll',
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
    replayBtn: 'Replay Scroll',
    closedSubtitle: 'Royal Wedding Invitation',
    tapPrompt: 'Tap the Gold Wax Seal to Unroll the Scroll',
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

export function JamdaniRoyalScrollExperience({
  event,
  locale,
  onOpenedChange,
  resetTrigger = 0,
}: Props) {
  const [lang, setLang] = useState<'en' | 'bn'>(locale);
  const [isOpen, setIsOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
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

  // Ambient falling golden shimmer dust & crimson rose petals
  useEffect(() => {
    const canvas = ambientCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const updateSize = () => {
      const parent = canvas.parentElement;
      canvas.width = parent ? parent.clientWidth : window.innerWidth;
      canvas.height = parent ? parent.clientHeight : window.innerHeight;
    };
    updateSize();
    window.addEventListener('resize', updateSize);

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
    for (let i = 0; i < 34; i++) {
      particles.push({
        type: 'dust',
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.2 + 0.8,
        vy: Math.random() * 0.42 + 0.16,
        vx: (Math.random() - 0.5) * 0.24,
        alpha: Math.random() * 0.55 + 0.25,
        phase: Math.random() * Math.PI * 2,
      });
    }
    for (let i = 0; i < 12; i++) {
      particles.push({
        type: 'petal',
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        w: Math.random() * 8 + 6,
        h: Math.random() * 5 + 3.5,
        vy: Math.random() * 0.62 + 0.32,
        vx: (Math.random() - 0.5) * 0.4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.018,
        swayPhase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.35 + 0.25,
        color: i % 2 === 0 ? '#9E1F36' : '#C4384E',
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        if (p.type === 'dust') {
          p.phase += 0.025;
          p.y += p.vy;
          p.x += p.vx + Math.sin(p.phase) * 0.2;
          if (p.y > canvas.height + 10) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
          }
          ctx.save();
          ctx.globalAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 1.4));
          ctx.fillStyle = '#F3E5AB';
          ctx.shadowColor = '#D4AF37';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          p.swayPhase += 0.015;
          p.y += p.vy;
          p.x += p.vx + Math.sin(p.swayPhase) * 0.45;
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
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  // Live countdown timer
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

  const launchGoldConfetti = (count = 65) => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const parent = canvas.parentElement;
    canvas.width = parent ? parent.clientWidth : window.innerWidth;
    canvas.height = parent ? parent.clientHeight : window.innerHeight;

    const colors = ['#D4AF37', '#F3E5AB', '#FFF5C8', '#FAF3E0', '#751524'];
    const pieces = Array.from({ length: count }, () => ({
      x: canvas.width / 2,
      y: canvas.height * 0.35,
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
    setTilt({ rx: 0, ry: 0 });
    onOpenedChange?.(true);
    launchGoldConfetti(55);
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
    if (attendance === 'yes') launchGoldConfetti(85);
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
      badgeBg: 'bg-amber-100 border-[#D4AF37]/50',
    },
    {
      icon: '💍',
      title: lang === 'bn' ? 'আকদ ও নিকাহ (Akdh & Nikah)' : 'Akdh & Nikah',
      date: dateDisplay,
      time: timeDisplay,
      venue: `${venueMain}, ${venueArea}`,
      badgeBg: 'bg-[#5B0F1A]/10 border-[#5B0F1A]/30',
    },
    {
      icon: '✨',
      title: lang === 'bn' ? 'বৌভাত / ওয়ালিমা (Walima)' : 'Walima / Reception',
      date: dateDisplay,
      time: timeDisplay,
      venue: `${venueMain}, ${venueArea}`,
      badgeBg: 'bg-[#F3E5AB]/40 border-[#D4AF37]',
    },
  ];

  return (
    <div
      ref={rootRef}
      className="relative min-h-[680px] w-full overflow-x-hidden py-10 px-3 sm:px-5"
      style={{
        backgroundColor: '#240409',
        backgroundImage:
          'radial-gradient(circle at 50% 18%, rgba(212,175,55,0.20) 0%, transparent 45%), radial-gradient(circle at 18% 12%, rgba(168,32,52,0.42) 0%, transparent 48%), radial-gradient(circle at 84% 85%, rgba(145,24,42,0.40) 0%, transparent 52%), radial-gradient(circle at 50% 50%, #5B0F1A 0%, #3D0810 52%, #1E0307 100%)',
        color: '#FAF3E0',
      }}
    >
      <style>{`
        @keyframes jrsSpinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes jrsSpinRev { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes jrsTassel { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
        @keyframes jrsSealPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(212,175,55,0.65), 0 10px 26px rgba(0,0,0,0.7); transform: scale(1); }
          50% { box-shadow: 0 0 0 14px rgba(212,175,55,0), 0 12px 30px rgba(212,175,55,0.5); transform: scale(1.05); }
        }
        .jrs-weave {
          background-image: url("data:image/svg+xml,%3Csvg width='96' height='96' viewBox='0 0 96 96' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23D4AF37' stroke-opacity='0.28' stroke-width='0.75'%3E%3Cpath d='M48 4 L92 48 L48 92 L4 48 Z'/%3E%3Cpath d='M48 16 L80 48 L48 80 L16 48 Z' stroke-dasharray='2 2'/%3E%3Ccircle cx='48' cy='48' r='3' fill='%23F3E5AB' fill-opacity='0.22'/%3E%3C/g%3E%3C/svg%3E");
          background-size: 96px 96px;
        }
        .jrs-parchment-pat {
          background-image: url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23D4AF37' stroke-opacity='0.2' stroke-width='0.8'%3E%3Cpath d='M24 2 L46 24 L24 46 L2 24 Z'/%3E%3Cpath d='M24 10 L38 24 L24 38 L10 24 Z'/%3E%3Ccircle cx='24' cy='24' r='2.5' fill='%235B0F1A' fill-opacity='0.18'/%3E%3C/g%3E%3C/svg%3E");
          background-size: 48px 48px;
        }
        .jrs-border-strip {
          height: 12px;
          width: 100%;
          background-image: url("data:image/svg+xml,%3Csvg width='28' height='14' viewBox='0 0 28 14' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 7 L7 0 L14 7 L7 14 Z M14 7 L21 0 L28 7 L21 14 Z' fill='%235B0F1A'/%3E%3Ccircle cx='7' cy='7' r='2' fill='%23D4AF37'/%3E%3Ccircle cx='21' cy='7' r='2' fill='%23D4AF37'/%3E%3C/svg%3E");
          background-repeat: repeat-x;
          background-position: center;
        }
      `}</style>

      {/* Layered Jamdani Weave & Mandalas */}
      <div className="jrs-weave pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute inset-2 rounded-xl border border-[#D4AF37]/35 shadow-[inset_0_0_0_4px_rgba(36,4,9,0.35),inset_0_0_0_5px_rgba(243,229,171,0.2)]" />

      <svg
        className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 text-[#D4AF37]/[0.16]"
        style={{ animation: 'jrsSpinSlow 95s linear infinite' }}
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 5" />
        <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="200" cy="200" rx="175" ry="40" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="200" cy="200" rx="175" ry="40" stroke="currentColor" strokeWidth="1" transform="rotate(45 200 200)" />
        <ellipse cx="200" cy="200" rx="175" ry="40" stroke="currentColor" strokeWidth="1" transform="rotate(90 200 200)" />
        <ellipse cx="200" cy="200" rx="175" ry="40" stroke="currentColor" strokeWidth="1" transform="rotate(135 200 200)" />
      </svg>

      <svg
        className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 text-[#D4AF37]/[0.15]"
        style={{ animation: 'jrsSpinRev 115s linear infinite' }}
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
        <ellipse cx="200" cy="200" rx="175" ry="38" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="200" cy="200" rx="175" ry="38" stroke="currentColor" strokeWidth="1" transform="rotate(60 200 200)" />
        <ellipse cx="200" cy="200" rx="175" ry="38" stroke="currentColor" strokeWidth="1" transform="rotate(120 200 200)" />
      </svg>

      {/* Ambient Dust & Petals + Confetti Canvases */}
      <canvas ref={ambientCanvasRef} className="pointer-events-none absolute inset-0 z-[1]" />
      <canvas ref={confettiCanvasRef} className="pointer-events-none absolute inset-0 z-40" />

      {/* Top Controls (Replay & Language) */}
      <div className="relative z-30 mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={handleReplay}
          className={`flex items-center gap-1 rounded-full border border-[#D4AF37]/70 bg-[#3D0810]/90 px-3 py-1 text-[11px] font-semibold text-[#F3E5AB] shadow-md transition ${
            isOpen ? 'visible opacity-100' : 'invisible opacity-0'
          }`}
        >
          <RotateCcw className="h-3 w-3" />
          <span>{t.replayBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
          className="ml-auto flex items-center gap-1 rounded-full border border-[#D4AF37]/75 bg-[#3D0810]/90 px-3 py-1 text-[11px] font-semibold text-[#F3E5AB] shadow-md hover:bg-[#5B0F1A]"
        >
          <Languages className="h-3 w-3" />
          <span>{t.langBtn}</span>
        </button>
      </div>

      {/* Main 3D Scroll Stage */}
      <div className="relative z-10 mx-auto flex min-h-[540px] max-w-[360px] flex-col items-center justify-center">
        {!isOpen && (
          <div className="mb-5 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
              Jamdani Royal Scroll
            </p>
            <p className="mt-1 text-sm font-medium text-[#F3E5AB]">{t.closedSubtitle}</p>
          </div>
        )}

        <div
          className="relative w-full transition-transform duration-200"
          style={{
            transform: isOpen ? 'none' : `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
          onMouseMove={(e) => {
            if (isOpen) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            setTilt({ rx: -y * 8, ry: x * 10 });
          }}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        >
          {/* TOP GOLD ROLLER + TASSELS */}
          <div
            className="relative z-20 -mx-2.5 flex h-6 items-center justify-between rounded-full shadow-[0_8px_18px_rgba(0,0,0,0.65)]"
            style={{
              background:
                'linear-gradient(180deg, #7A5C12 0%, #D4AF37 22%, #FFF4C4 45%, #D4AF37 68%, #6E510E 100%)',
            }}
          >
            <div className="h-8 w-5 rounded-md border border-[#FFF4C4] bg-gradient-to-b from-[#6B4E0F] via-[#F3E5AB] to-[#543D0B] shadow-md" />
            <div className="flex items-center gap-1.5 opacity-60">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3D0810]" />
              <span className="h-px w-12 bg-[#3D0810]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#3D0810]" />
            </div>
            <div className="h-8 w-5 rounded-md border border-[#FFF4C4] bg-gradient-to-b from-[#6B4E0F] via-[#F3E5AB] to-[#543D0B] shadow-md" />

            {/* Left & Right Swaying Tassels */}
            <div
              className="pointer-events-none absolute top-6 left-4 flex flex-col items-center"
              style={{ transformOrigin: 'top center', animation: 'jrsTassel 4s ease-in-out infinite' }}
            >
              <div className="h-4 w-0.5 bg-gradient-to-b from-[#F3E5AB] to-[#D4AF37]" />
              <div className="h-2 w-2 rounded-full border border-[#5B0F1A] bg-[#F3E5AB]" />
              <div className="h-5 w-3 rounded-b-lg bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#9A7B23] shadow-sm" />
            </div>
            <div
              className="pointer-events-none absolute top-6 right-4 flex flex-col items-center"
              style={{ transformOrigin: 'top center', animation: 'jrsTassel 4.6s ease-in-out infinite -1.8s' }}
            >
              <div className="h-4 w-0.5 bg-gradient-to-b from-[#F3E5AB] to-[#D4AF37]" />
              <div className="h-2 w-2 rounded-full border border-[#5B0F1A] bg-[#F3E5AB]" />
              <div className="h-5 w-3 rounded-b-lg bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#9A7B23] shadow-sm" />
            </div>
          </div>

          {/* PARCHMENT BODY (UNROLLS VERTICALLY) */}
          <div
            className="jrs-parchment-pat relative w-full overflow-hidden border-x-2 border-[#D4AF37] bg-[#FAF3E0] transition-[max-height] duration-[1300ms] ease-out"
            style={{ maxHeight: isOpen ? '3200px' : '114px' }}
          >
            {/* Closed Ribbon & Gold Wax Seal Overlay */}
            <div
              onClick={handleOpen}
              className={`absolute inset-0 z-30 flex cursor-pointer flex-col items-center justify-center bg-gradient-to-b from-[#5B0F1A]/95 via-[#3D0810]/98 to-[#5B0F1A]/95 transition-all duration-500 ${
                isOpen ? 'pointer-events-none invisible scale-110 opacity-0' : 'opacity-100'
              }`}
            >
              <div
                className="absolute right-0 left-0 top-1/2 h-5 -translate-y-1/2 shadow-md"
                style={{
                  background:
                    'linear-gradient(180deg, #8F6D14 0%, #F3E5AB 30%, #D4AF37 65%, #75580F 100%)',
                }}
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpen();
                }}
                aria-label="Open Royal Scroll"
                className="relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-[#FFF4C4] text-[#3D0810]"
                style={{
                  background:
                    'radial-gradient(circle at 30% 28%, #FFF5C8 0%, #F3E5AB 24%, #D4AF37 60%, #8C6A12 100%)',
                  animation: 'jrsSealPulse 2.6s ease-in-out infinite',
                }}
              >
                <span className="text-[10px] font-bold leading-tight">শুভ বিবাহ</span>
                <span className="my-0.5 h-px w-8 bg-[#3D0810]/45" />
                <span className="font-serif text-base font-bold italic leading-none">{initials}</span>
              </button>
            </div>

            {/* UNROLLED INVITATION CONTENT */}
            <div
              className={`text-[#2E0A10] transition-all duration-700 ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <div className="jrs-border-strip mt-2.5" />

              <div className="px-4 py-6 text-center">
                {/* Jamdani Diamond Motif */}
                <div className="mb-3 flex justify-center">
                  <svg className="h-7 w-24" viewBox="0 0 120 32" fill="none">
                    <path d="M0 16 H40 M80 16 H120" stroke="#D4AF37" strokeWidth="1.2" />
                    <path d="M60 2 L74 16 L60 30 L46 16 Z" fill="#5B0F1A" stroke="#D4AF37" strokeWidth="1.5" />
                    <path d="M60 8 L68 16 L60 24 L52 16 Z" fill="#D4AF37" />
                    <circle cx="60" cy="16" r="2.5" fill="#5B0F1A" />
                  </svg>
                </div>

                {/* Bismillah / Religious Header */}
                <p className="text-sm font-semibold tracking-wide text-[#5B0F1A]">
                  {event.religiousHeader?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم'}
                </p>
                <p className="mt-1 text-[11px] text-[#751524]/90">{t.bismillah}</p>

                <div className="mt-2.5 inline-block rounded-full border border-[#D4AF37] bg-[#5B0F1A] px-4 py-1 text-[#F3E5AB] shadow-xs">
                  <span className="text-[11px] font-bold uppercase tracking-widest">
                    {lang === 'bn' ? event.eventTitleBn || t.shubhoBibaho : event.eventTitle || t.shubhoBibaho}
                  </span>
                </div>

                <p className="mx-auto mt-4 max-w-xs text-xs leading-relaxed text-[#2E0A10]/85">
                  {t.inviteIntro}
                </p>

                {/* Couple Names */}
                <div className="my-5 border-y border-[#D4AF37]/60 py-3.5">
                  <h1 className="font-serif text-3xl font-bold italic leading-tight text-[#5B0F1A]">
                    {groomDisplay} &amp; {brideDisplay}
                  </h1>
                </div>

                {/* Family Blessings Block */}
                <div className="space-y-2.5 rounded-2xl border border-[#D4AF37]/65 bg-[#F2E5C6]/75 p-3.5 text-xs shadow-inner">
                  <div>
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#9A7B23]">
                      {t.groomLabel}
                    </span>
                    <p className="mt-0.5 text-sm font-bold text-[#5B0F1A]">{groomDisplay}</p>
                    {familyLine ? (
                      <p className="text-[11px] text-[#2E0A10]/75">{familyLine}</p>
                    ) : null}
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="h-px w-8 bg-[#D4AF37]/60" />
                    <span className="font-serif text-base italic text-[#5B0F1A]">&amp;</span>
                    <span className="h-px w-8 bg-[#D4AF37]/60" />
                  </div>
                  <div>
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#9A7B23]">
                      {t.brideLabel}
                    </span>
                    <p className="mt-0.5 text-sm font-bold text-[#5B0F1A]">{brideDisplay}</p>
                  </div>
                </div>

                {/* Save The Date */}
                <div className="mt-5 mb-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9A7B23]">
                    {t.saveTheDate}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#5B0F1A]">{dateDisplay}</p>
                </div>

                {/* Live Countdown */}
                <div className="my-5">
                  <p className="mb-2 text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#751524]">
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
                        className="rounded-xl border border-[#D4AF37] bg-[#5B0F1A] px-1 py-2 text-[#F3E5AB] shadow-sm"
                      >
                        <span className="block text-lg font-bold tabular-nums leading-tight">{val}</span>
                        <span className="text-[8.5px] uppercase tracking-wider text-[#FAF3E0]/80">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ceremonies Timeline */}
                <div className="mt-6 text-left">
                  <div className="mb-3 text-center">
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#9A7B23]">
                      {t.eventsSubtitle}
                    </p>
                    <h2 className="mt-0.5 text-lg font-bold text-[#5B0F1A]">{t.eventsTitle}</h2>
                  </div>

                  <div className="space-y-2.5">
                    {ceremonies.map((c) => (
                      <div
                        key={c.title}
                        className="rounded-2xl border border-[#D4AF37]/75 bg-white/90 p-3 shadow-xs"
                      >
                        <div className="flex items-start gap-2.5">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-base ${c.badgeBg}`}
                          >
                            {c.icon}
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-xs font-bold text-[#5B0F1A]">{c.title}</h3>
                            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#2E0A10]/80">
                              <Calendar className="h-3 w-3 shrink-0 text-[#9A7B23]" />
                              <span>{c.date}</span>
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#2E0A10]/80">
                              <Clock className="h-3 w-3 shrink-0 text-[#9A7B23]" />
                              <span>{c.time}</span>
                            </p>
                            <p className="mt-0.5 flex items-start gap-1 text-[11px] text-[#2E0A10]/75">
                              <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-[#9A7B23]" />
                              <span>{c.venue}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive RSVP Form */}
                <section className="mt-6 rounded-2xl border-2 border-[#D4AF37] bg-[#5B0F1A] p-4 text-left text-[#FAF3E0] shadow-lg">
                  <div className="mb-3 text-center">
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#F3E5AB]/80">
                      {t.rsvpSubtitle}
                    </p>
                    <h3 className="mt-0.5 text-base font-bold text-[#F3E5AB]">{t.rsvpTitle}</h3>
                  </div>

                  {!rsvpSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-2.5">
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-[#F3E5AB]">
                          {t.guestNameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="e.g. Tariq Ahmed"
                          className="w-full rounded-xl border border-[#D4AF37] bg-[#FAF3E0] px-3 py-2 text-xs text-[#2E0A10] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-[#F3E5AB]">
                          {t.attendanceLabel}
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            type="button"
                            onClick={() => setAttendance('yes')}
                            className={`rounded-xl border py-1.5 text-[11px] font-bold transition ${
                              attendance === 'yes'
                                ? 'border-[#D4AF37] bg-[#D4AF37] text-[#3D0810]'
                                : 'border-[#D4AF37]/50 bg-[#3D0810]/60 text-[#F3E5AB]'
                            }`}
                          >
                            {t.attendYes}
                          </button>
                          <button
                            type="button"
                            onClick={() => setAttendance('no')}
                            className={`rounded-xl border py-1.5 text-[11px] font-bold transition ${
                              attendance === 'no'
                                ? 'border-[#D4AF37] bg-[#D4AF37] text-[#3D0810]'
                                : 'border-[#D4AF37]/50 bg-[#3D0810]/60 text-[#F3E5AB]'
                            }`}
                          >
                            {t.attendNo}
                          </button>
                        </div>
                      </div>

                      {attendance === 'yes' && (
                        <div>
                          <label className="mb-1 block text-[11px] font-semibold text-[#F3E5AB]">
                            {t.guestCountLabel}
                          </label>
                          <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/60 bg-[#3D0810]/70 px-2.5 py-1">
                            <button
                              type="button"
                              onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                              className="h-7 w-7 rounded-lg bg-[#D4AF37]/20 font-bold text-[#F3E5AB]"
                            >
                              −
                            </button>
                            <span className="text-sm font-bold text-[#F3E5AB]">{guestCount}</span>
                            <button
                              type="button"
                              onClick={() => setGuestCount((c) => Math.min(12, c + 1))}
                              className="h-7 w-7 rounded-lg bg-[#D4AF37]/20 font-bold text-[#F3E5AB]"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-[#F3E5AB]">
                          {t.wishesLabel}
                        </label>
                        <textarea
                          rows={2}
                          value={wishes}
                          onChange={(e) => setWishes(e.target.value)}
                          placeholder="Write your blessings..."
                          className="w-full resize-none rounded-xl border border-[#D4AF37] bg-[#FAF3E0] px-3 py-1.5 text-xs text-[#2E0A10] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#9A7B23] via-[#F3E5AB] to-[#9A7B23] py-2.5 text-xs font-bold text-[#3D0810] shadow-md"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>{t.submitRsvp}</span>
                      </button>
                    </form>
                  ) : (
                    <div className="space-y-2 py-4 text-center">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#D4AF37]/20 text-xl">
                        🎊
                      </div>
                      <h4 className="text-base font-bold text-[#F3E5AB]">{t.thankYouTitle}</h4>
                      <p className="text-xs text-[#FAF3E0]/90">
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
                        className="text-[11px] font-semibold text-[#D4AF37] underline underline-offset-4"
                      >
                        {t.editRsvp}
                      </button>
                    </div>
                  )}
                </section>

                {/* Footer */}
                <footer className="mt-6 text-center">
                  <p className="text-xs text-[#2E0A10]/80">{t.footerQuote}</p>
                  <p className="mt-1.5 font-serif text-xl font-bold italic text-[#5B0F1A]">
                    {groomDisplay} &amp; {brideDisplay}
                  </p>
                </footer>
              </div>

              <div className="jrs-border-strip mb-2.5" />
            </div>
          </div>

          {/* BOTTOM GOLD ROLLER */}
          <div
            className="relative z-20 -mx-2.5 flex h-6 items-center justify-between rounded-full shadow-[0_8px_18px_rgba(0,0,0,0.65)]"
            style={{
              background:
                'linear-gradient(180deg, #7A5C12 0%, #D4AF37 22%, #FFF4C4 45%, #D4AF37 68%, #6E510E 100%)',
            }}
          >
            <div className="h-8 w-5 rounded-md border border-[#FFF4C4] bg-gradient-to-b from-[#6B4E0F] via-[#F3E5AB] to-[#543D0B] shadow-md" />
            <div className="flex items-center gap-1.5 opacity-60">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3D0810]" />
              <span className="h-px w-12 bg-[#3D0810]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#3D0810]" />
            </div>
            <div className="h-8 w-5 rounded-md border border-[#FFF4C4] bg-gradient-to-b from-[#6B4E0F] via-[#F3E5AB] to-[#543D0B] shadow-md" />
          </div>
        </div>

        {/* Tap Prompt while closed */}
        {!isOpen && (
          <p className="mt-10 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/55 bg-[#3D0810]/85 px-4 py-1.5 text-[11px] text-[#F3E5AB] shadow-lg animate-pulse">
              <Sparkles className="h-3 w-3 text-[#D4AF37]" />
              {t.tapPrompt}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
