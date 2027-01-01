'use client';

import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Film,
  Lock,
  MailOpen,
  MapPin,
  Plus,
  RotateCcw,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';
import { AnimatedSkyLayer } from './AnimatedSkyLayer';
import { RoyalLotusExperience } from './RoyalLotusExperience';
import { BotanicalCurtainExperience } from './BotanicalCurtainExperience';
import { PearlArchExperience } from './PearlArchExperience';
import { EverAfterBurgundyExperience } from './EverAfterBurgundyExperience';
import { RoseGoldMughalExperience } from './RoseGoldMughalExperience';
import { BanglaIllustratedExperience } from './BanglaIllustratedExperience';
import { PaperCutGazeboExperience } from './PaperCutGazeboExperience';
import { CrimsonSatinCurtainExperience } from './CrimsonSatinCurtainExperience';
import { CrimsonTulipExperience } from './CrimsonTulipExperience';
import { RoyalCrimsonPalaceExperience } from './RoyalCrimsonPalaceExperience';
import { JamdaniRoyalScrollExperience } from './JamdaniRoyalScrollExperience';
import { MughalJaliArchwayExperience } from './MughalJaliArchwayExperience';
import { ShahiMahalPalaceExperience } from './ShahiMahalPalaceExperience';
import { CurzonHallVideoExperience } from './CurzonHallVideoExperience';
import { PotchitroScrollExperience } from './PotchitroScrollExperience';
import { NakshiKanthaExperience } from './NakshiKanthaExperience';
import { EngineerBlueprintExperience } from './EngineerBlueprintExperience';
import { PatralekhaVideoExperience } from './PatralekhaVideoExperience';
import { PatromoholVideoExperience } from './PatromoholVideoExperience';
import { PronoyVideoExperience } from './PronoyVideoExperience';
import { MehfilRoyalVideoExperience } from './MehfilRoyalVideoExperience';
import { KollyaniVideoExperience } from './KollyaniVideoExperience';
import { PorinoyVideoExperience } from './PorinoyVideoExperience';
import { ShornomoholVideoExperience } from './ShornomoholVideoExperience';
import { ShubhodristiVideoExperience } from './ShubhodristiVideoExperience';
import { MayurpankhiPremiumExperience } from './MayurpankhiPremiumExperience';
import { ShubhoBibahoPremiumExperience } from './ShubhoBibahoPremiumExperience';
import { ShilmohorPremiumExperience } from './ShilmohorPremiumExperience';
import { AltaPremiumExperience } from './AltaPremiumExperience';
import { MehrabPremiumExperience } from './MehrabPremiumExperience';
import {
  addEventVideo,
  getTemplateById,
  loadEventVideos,
  type GuestVideoItem,
  type InvitationTemplate,
  type StudioEventRecord,
} from '../lib/studioStore';

interface Props {
  event: StudioEventRecord;
  template?: InvitationTemplate;
  /** If true, renders full-screen mobile view (for /e/[eventId] on phones) or inside iPhone frame on desktop */
  standalone?: boolean;
  /** Initial passcode from URL query (?pass=...) */
  initialPasscode?: string | null;
  /** Host mode bypasses passcode gate & shows pending count */
  isHostPreview?: boolean;
  /** External key to reset envelope when user switches template in gallery */
  resetKey?: string;
  /** Optional initial language ('en' | 'bn') */
  initialLocale?: 'en' | 'bn';
  /** If true, renders full-bleed inside an iframe without the outer iPhone bezel */
  embedded?: boolean;
}

function getMonogram(groom: string, bride: string): string {
  const g = groom.trim()[0]?.toUpperCase() || 'A';
  const b = bride.trim()[0]?.toUpperCase() || 'L';
  return `${g}&${b}`;
}

export function InteractivePhonePreview({
  event,
  template: templateProp,
  standalone = false,
  initialPasscode = null,
  isHostPreview = false,
  resetKey,
  initialLocale = 'en',
  embedded = false,
}: Props) {
  const template = templateProp ?? getTemplateById(event.templateId);
  const primary = event.primaryColor || template.primaryColor;
  const accent = event.accentColor || template.accentColor;

  const [locale, setLocale] = useState<'en' | 'bn'>(initialLocale);
  const [muted, setMuted] = useState(true);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [lotusResetTick, setLotusResetTick] = useState(0);
  const [activeTab, setActiveTab] = useState<'invite' | 'videos'>('invite');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // RSVP state
  const [rsvpChoice, setRsvpChoice] = useState<'accept' | 'decline'>('accept');
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpDietary, setRsvpDietary] = useState('');
  const [rsvpMessage, setRsvpMessage] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  // Event Videos state (strictly scoped by event.id — direct link access, no passcode needed)
  const [videos, setVideos] = useState<GuestVideoItem[]>([]);
  const [videoIdx, setVideoIdx] = useState(0);
  const [passInput, setPassInput] = useState(initialPasscode ?? '');
  const [unlocked, setUnlocked] = useState(true);
  const [passError, setPassError] = useState(false);

  // Upload wish video drawer
  const [showUpload, setShowUpload] = useState(false);
  const [uploadGuestName, setUploadGuestName] = useState('');
  const [uploadCaption, setUploadCaption] = useState('');
  const [uploadFileUrl, setUploadFileUrl] = useState<string | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  useEffect(() => {
    setEnvelopeOpen(false);
    setActiveTab('invite');
    setRsvpSent(false);
  }, [resetKey, event.id, template.id]);

  useEffect(() => {
    const loaded = loadEventVideos(event.id, false);
    setVideos(loaded);
    setVideoIdx(0);
  }, [event.id, activeTab]);

  useEffect(() => {
    if (isHostPreview || !event.passcode) {
      setUnlocked(true);
    } else if (
      (initialPasscode ?? '').trim().toUpperCase() === event.passcode.trim().toUpperCase()
    ) {
      setUnlocked(true);
    }
  }, [event.passcode, initialPasscode, isHostPreview]);

  const monogram = getMonogram(event.groomName, event.brideName);
  const rawMaps = (event.mapsQuery || '').trim();
  const mapsQuery = encodeURIComponent(
    rawMaps || `${event.venueName} ${event.venueAddress}`
  );
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${mapsQuery}&output=embed`;
  const mapsDirectUrl =
    rawMaps.startsWith('http://') || rawMaps.startsWith('https://')
      ? rawMaps
      : `https://maps.google.com/?q=${mapsQuery}`;

  function handleUnlockVideos(e: React.FormEvent) {
    e.preventDefault();
    if (passInput.trim().toUpperCase() === event.passcode.trim().toUpperCase()) {
      setUnlocked(true);
      setPassError(false);
    } else {
      setPassError(true);
    }
  }

  function handleFilePick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setUploadFileUrl(blobUrl);
  }

  function handleSubmitVideo(e: React.FormEvent) {
    e.preventDefault();
    if (!uploadGuestName.trim()) return;
    const newItem: GuestVideoItem = {
      id: `vid-${Date.now()}`,
      eventId: event.id,
      guestName: uploadGuestName.trim(),
      caption: uploadCaption.trim() || 'Wishing you a lifetime of love & blessings! ✨',
      videoUrl:
        uploadFileUrl ||
        'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      posterUrl: template.heroSkyUrl,
      durationLabel: '0:10',
      approved: isHostPreview, // Host uploads auto-approve; guest uploads await host moderation
      createdAt: new Date().toISOString(),
    };
    addEventVideo(newItem);
    setVideos(loadEventVideos(event.id, false));
    setUploadGuestName('');
    setUploadCaption('');
    setUploadFileUrl(null);
    setShowUpload(false);
    setUploadNotice(
      isHostPreview
        ? 'Video added to this event wall!'
        : 'Wish video submitted! It will appear once approved by the host.'
    );
    setTimeout(() => setUploadNotice(null), 4000);
  }

  function handleDownloadIcs() {
    const start = new Date(event.dateIso);
    const fmt = (d: Date) =>
      d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${event.groomName} & ${event.brideName} - ${event.eventTitle}`,
      `LOCATION:${event.venueName}, ${event.venueAddress}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const currentVideo = videos[videoIdx] ?? null;

  return (
    <div
      className={
        embedded
          ? 'flex h-screen w-full flex-col overflow-hidden'
          : `mx-auto flex flex-col items-center ${
              standalone ? 'w-full max-w-[430px]' : 'w-[356px] sm:w-[376px]'
            }`
      }
    >
      {/* Realistic Vertical iPhone Frame (or full-bleed embedded stage) */}
      <div
        className={
          embedded
            ? 'relative flex h-full w-full flex-col overflow-hidden bg-[#1A1A1F]'
            : 'relative flex h-[740px] w-full flex-col overflow-hidden rounded-[50px] border-[10px] border-[#1A1A1F] bg-[#1A1A1F] shadow-[0_28px_70px_rgba(15,23,42,0.34)] ring-1 ring-white/15'
        }
      >
        {/* Top iOS Status Bar + Dynamic Island */}
        {!embedded && (
        <div className="pointer-events-none absolute top-0 right-0 left-0 z-30 flex items-center justify-between px-6 pt-2.5 pb-1 text-[11px] font-semibold text-[#1E1B2E]">
          <span>10:17</span>
          <div className="h-[24px] w-[96px] rounded-full bg-[#09090B] shadow-inner" />
          <div className="flex items-center gap-1 text-[10px]">
            <span>5G</span>
            <span className="inline-block rounded-xs border border-current px-1 text-[9px] leading-tight">
              89
            </span>
          </div>
        </div>
        )}

        {/* Floating Top-Right Language Pill (EN / বাংলা) */}
        {envelopeOpen && (
          <div className="absolute top-11 right-3.5 z-30 flex items-center gap-0.5 rounded-full border border-white/60 bg-white/80 p-0.5 shadow-sm backdrop-blur-md">
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition ${
                locale === 'en' ? 'text-white' : 'text-[#4B3975]'
              }`}
              style={locale === 'en' ? { backgroundColor: primary } : undefined}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale('bn')}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition ${
                locale === 'bn' ? 'text-white' : 'text-[#4B3975]'
              }`}
              style={locale === 'bn' ? { backgroundColor: primary } : undefined}
            >
              বাংলা
            </button>
          </div>
        )}

        {/* Floating Bottom-Right Sound Toggle */}
        {envelopeOpen && (
          <button
            type="button"
            aria-label="Toggle Sound"
            onClick={() => setMuted((m) => !m)}
            className="absolute right-3.5 bottom-[64px] z-30 flex h-9 w-9 items-center justify-center rounded-full text-white shadow-lg transition hover:scale-105"
            style={{ backgroundColor: primary }}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        )}

        {/* Inner Scrollable Viewport */}
        <div
          className="relative flex-1 overflow-y-auto overflow-x-hidden rounded-[40px] scroll-smooth"
          style={{ backgroundColor: template.surfaceBg }}
        >
          {template.id === 'mehrab-premium' ? (
            <MehrabPremiumExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'alta-premium' ? (
            <AltaPremiumExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'shilmohor-premium' ? (
            <ShilmohorPremiumExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'shubho-bibaho-premium' ? (
            <ShubhoBibahoPremiumExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'mayurpankhi-premium' ? (
            <MayurpankhiPremiumExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'shubhodristi-video' ? (
            <ShubhodristiVideoExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'shornomohol-video' ? (
            <ShornomoholVideoExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'porinoy-video' ? (
            <PorinoyVideoExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'kollyani-video' ? (
            <KollyaniVideoExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'mehfil-royal-video' ? (
            <MehfilRoyalVideoExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'pronoy-video' ? (
            <PronoyVideoExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'patromohol-video' ? (
            <PatromoholVideoExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'patralekha-video' ? (
            <PatralekhaVideoExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'engineer-blueprint' ? (
            <EngineerBlueprintExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'nakshi-kantha-quilt' ? (
            <NakshiKanthaExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'potchitro-scroll' ? (
            <PotchitroScrollExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'curzon-hall-video' ? (
            <CurzonHallVideoExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'shahi-mahal-palace' ? (
            <ShahiMahalPalaceExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'jamdani-royal-scroll' ? (
            <JamdaniRoyalScrollExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'mughal-jali-archway' ? (
            <MughalJaliArchwayExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'royal-crimson-palace' ? (
            <RoyalCrimsonPalaceExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'crimson-tulip-olive' ? (
            <CrimsonTulipExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'crimson-satin-curtain' ? (
            <CrimsonSatinCurtainExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'paper-cut-gazebo' ? (
            <PaperCutGazeboExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'bangla-illustrated' ? (
            <BanglaIllustratedExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'rose-gold-mughal' ? (
            <RoseGoldMughalExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'ever-after-burgundy' ? (
            <EverAfterBurgundyExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'pearl-arch-linen' ? (
            <PearlArchExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'botanical-curtain-olive' ? (
            <BotanicalCurtainExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : template.id === 'royal-lotus-nikkah' ? (
            <RoyalLotusExperience
              event={event}
              locale={locale}
              onOpenedChange={(opened) => setEnvelopeOpen(opened)}
              resetTrigger={lotusResetTick}
            />
          ) : !envelopeOpen ? (
            <button
              type="button"
              onClick={() => setEnvelopeOpen(true)}
              aria-label="Tap wax seal to open invitation"
              className="relative flex h-full min-h-[650px] w-full flex-col items-center justify-center bg-cover bg-center focus:outline-none"
              style={{ backgroundImage: `url('${template.envelopeBgUrl}')` }}
            >
              <div className="absolute inset-0 bg-black/5" />
              <div
                className="animate-wax-pulse relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/80 shadow-[0_14px_34px_rgba(30,20,50,0.32)]"
                style={{ backgroundColor: template.sealBg }}
              >
                <span
                  className="font-display-en text-2xl font-bold italic tracking-wide"
                  style={{ color: template.sealInk }}
                >
                  {monogram}
                </span>
              </div>
              <span className="relative z-10 mt-6 rounded-full bg-white/75 px-3.5 py-1 text-[10px] font-bold tracking-wider uppercase text-[#2B1F47] shadow-xs backdrop-blur-xs">
                Tap Wax Seal to Open ✨
              </span>
            </button>
          ) : activeTab === 'videos' ? (
            /* =============================================================== */
            /* LAYER B: GUEST VIDEO WALL TAB (Strictly Scoped by eventId)      */
            /* =============================================================== */
            <div className="flex min-h-full flex-col bg-[#12101B] pt-12 pb-20 text-white">
              <div className="flex items-center justify-between px-4 pb-3">
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-[#E5A4BF]">
                    Event Video Wall
                  </p>
                  <h3 className="font-display-en text-base font-bold">
                    {event.groomName} &amp; {event.brideName}
                  </h3>
                </div>
                {unlocked && (
                  <button
                    type="button"
                    onClick={() => setShowUpload(true)}
                    className="flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold text-white shadow-sm"
                    style={{ backgroundColor: primary }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Wish
                  </button>
                )}
              </div>

              {uploadNotice && (
                <div className="mx-4 mb-3 rounded-xl border border-emerald-400/40 bg-emerald-950/70 px-3 py-2 text-[11px] font-semibold text-emerald-200">
                  ✓ {uploadNotice}
                </div>
              )}

              {!unlocked ? (
                <form
                  onSubmit={handleUnlockVideos}
                  className="m-4 flex flex-1 flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/5 p-6 text-center"
                >
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                    <Lock className="h-5 w-5 text-[#E5A4BF]" />
                  </div>
                  <h4 className="text-sm font-bold">Private Event Video Wall</h4>
                  <p className="mt-1 text-[11px] text-white/70">
                    Videos are strictly scoped to this event. Enter your invite passcode to view
                    or upload wishes.
                  </p>
                  <input
                    type="text"
                    value={passInput}
                    onChange={(e) => setPassInput(e.target.value)}
                    placeholder={`Passcode (e.g. ${event.passcode})`}
                    className="mt-4 w-full rounded-xl border border-white/20 bg-black/40 px-3 py-2 text-center text-xs font-bold tracking-widest text-white uppercase outline-none focus:border-[#E5A4BF]"
                  />
                  {passError && (
                    <p className="mt-2 text-[11px] text-rose-300">
                      Incorrect passcode for this event.
                    </p>
                  )}
                  <button
                    type="submit"
                    className="mt-3 w-full rounded-full py-2.5 text-xs font-bold text-white"
                    style={{ backgroundColor: primary }}
                  >
                    Unlock Event Videos
                  </button>
                </form>
              ) : currentVideo ? (
                <div className="relative mx-3 flex-1 overflow-hidden rounded-3xl border border-white/15 bg-black">
                  {/* Story Progress Bars */}
                  <div className="absolute top-2.5 right-3 left-3 z-20 flex gap-1">
                    {videos.map((v, i) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setVideoIdx(i)}
                        className="h-1 flex-1 rounded-full bg-white/30"
                      >
                        <div
                          className="h-full rounded-full bg-white transition-all"
                          style={{ width: i <= videoIdx ? '100%' : '0%' }}
                        />
                      </button>
                    ))}
                  </div>

                  {/* Vertical Reel Player */}
                  <video
                    key={currentVideo.id}
                    src={currentVideo.videoUrl}
                    poster={currentVideo.posterUrl}
                    autoPlay
                    loop
                    playsInline
                    muted={muted}
                    className="h-[490px] w-full object-cover"
                  />

                  {/* Prev / Next Navigation */}
                  {videos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setVideoIdx((i) => (i - 1 + videos.length) % videos.length)
                        }
                        className="absolute top-1/2 left-2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setVideoIdx((i) => (i + 1) % videos.length)}
                        className="absolute top-1/2 right-2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}

                  {/* Bottom Caption Overlay */}
                  <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-12">
                    <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold backdrop-blur-xs">
                      {videoIdx + 1} / {videos.length} · {currentVideo.durationLabel}
                    </span>
                    <p className="mt-1.5 text-sm font-bold">{currentVideo.guestName}</p>
                    <p className="mt-0.5 text-xs text-white/85">{currentVideo.caption}</p>
                  </div>
                </div>
              ) : (
                <div className="m-4 flex flex-1 flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/5 p-6 text-center">
                  <Film className="mb-2 h-8 w-8 text-[#E5A4BF]" />
                  <p className="text-sm font-bold">No approved wish videos yet</p>
                  <p className="mt-1 text-xs text-white/70">
                    Be the first guest to record or upload a blessing for {event.groomName} &amp;{' '}
                    {event.brideName}!
                  </p>
                </div>
              )}

              {/* Upload Wish Video Modal Drawer inside Phone */}
              {showUpload && (
                <div className="absolute inset-0 z-40 flex items-end bg-black/70 p-3 backdrop-blur-xs">
                  <form
                    onSubmit={handleSubmitVideo}
                    className="w-full rounded-3xl bg-[#1E1A2B] p-4 text-white shadow-2xl"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="text-sm font-bold">Upload Wish Video</h4>
                      <button
                        type="button"
                        onClick={() => setShowUpload(false)}
                        className="rounded-full bg-white/10 p-1"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      value={uploadGuestName}
                      onChange={(e) => setUploadGuestName(e.target.value)}
                      placeholder="Your Name (e.g. Tanvir Bhai)"
                      className="mb-2.5 w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white outline-none"
                    />
                    <input
                      type="text"
                      value={uploadCaption}
                      onChange={(e) => setUploadCaption(e.target.value)}
                      placeholder="Short blessing caption..."
                      className="mb-2.5 w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white outline-none"
                    />
                    <label className="mb-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#E5A4BF]/60 bg-white/5 py-3 text-xs font-semibold text-[#E5A4BF]">
                      <Upload className="h-4 w-4" />
                      {uploadFileUrl ? 'Video Selected ✓' : 'Pick / Record Short Video'}
                      <input
                        type="file"
                        accept="video/*"
                        onChange={handleFilePick}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="submit"
                      className="w-full rounded-full py-2.5 text-xs font-bold text-white"
                      style={{ backgroundColor: primary }}
                    >
                      Submit Wish Video
                    </button>
                  </form>
                </div>
              )}
            </div>
          ) : (
            /* =============================================================== */
            /* LAYER C: FULL INVITATION FLOW (Live Animated Sky across full page) */
            /* =============================================================== */
            <div className="relative pb-20" style={{ color: template.inkColor }}>
              {/* Full-Page Sticky Animated Sky: Drifting Clouds + Flying Flapping Doves + Sparkles */}
              <AnimatedSkyLayer skyImageUrl={template.heroSkyUrl} />

              <div className="relative z-10">
                {/* 1. Hero & Couple floating directly over Live Animated Sky */}
                <section className="relative flex min-h-[590px] flex-col items-center justify-center px-6 pt-16 pb-12 text-center">
                  <div className="relative z-10 w-full px-2 py-4">
                    <p
                      className="reveal-seq-1 text-[10px] font-bold tracking-[0.22em] uppercase drop-shadow-xs"
                      style={{ color: primary }}
                    >
                      {locale === 'bn'
                        ? 'পরম করুণাময়ের নামে · সাদর আমন্ত্রণ'
                        : 'WE JOYFULLY INVITE YOU TO OUR WEDDING'}
                    </p>
                    <h1 className="reveal-seq-2 font-display-en mt-4 text-5xl font-bold italic drop-shadow-xs">
                      {event.groomName}
                    </h1>
                    <p
                      className="reveal-seq-3 my-1.5 text-xl font-bold"
                      style={{ color: primary }}
                    >
                      &amp;
                    </p>
                    <h1 className="reveal-seq-4 font-display-en text-5xl font-bold italic drop-shadow-xs">
                      {event.brideName}
                    </h1>
                    <p className="reveal-seq-4 mt-5 text-xs font-bold opacity-90">
                      {event.dateDisplay}
                    </p>
                    <p className="reveal-seq-4 mt-1 text-[11px] font-semibold opacity-80">
                      {event.venueName}
                    </p>
                  </div>
                </section>

              {/* 2. Countdown Section */}
              <section className="px-5 py-8 text-center">
                <h2
                  className="font-display-en text-3xl font-bold italic"
                  style={{ color: primary }}
                >
                  {locale === 'bn' ? 'কাউন্টডাউন' : 'Countdown'}
                </h2>
                <p className="mt-1 text-[9.5px] font-bold tracking-[0.2em] uppercase opacity-70">
                  {locale === 'bn'
                    ? 'আমাদের বিশেষ দিনের অপেক্ষায়'
                    : 'TO THE MOST SPECIAL DAY OF OUR LIVES'}
                </p>
                <CountdownTimer
                  targetIso={event.dateIso}
                  locale={locale}
                  primaryColor={primary}
                />
              </section>

              {/* 3. The Venue + Embedded Google Map + Directions & Calendar */}
              <section
                className="mx-3 overflow-hidden rounded-3xl border border-black/10 bg-cover bg-bottom pb-14 shadow-sm"
                style={{ backgroundImage: `url('${template.venueBgUrl}')` }}
              >
                <div className="h-40 w-full bg-[#E5E0EE]">
                  <iframe
                    title="Venue Google Map"
                    src={mapsEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="bg-white/75 p-4 text-center backdrop-blur-xs">
                  <h3
                    className="font-display-en text-2xl font-bold italic"
                    style={{ color: primary }}
                  >
                    {event.venueName}
                  </h3>
                  <p className="mt-1 text-[11px] opacity-80">{event.venueAddress}</p>
                  <div className="mt-3.5 flex flex-col gap-2">
                    <a
                      href={mapsDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-full text-[11px] font-bold tracking-wider text-white uppercase shadow-xs"
                      style={{ backgroundColor: primary }}
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      {locale === 'bn' ? 'গুগল ম্যাপস ডিরেকশন' : 'GET DIRECTIONS'}
                    </a>
                    <button
                      type="button"
                      onClick={handleDownloadIcs}
                      className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border bg-white/90 text-[11px] font-bold tracking-wider uppercase"
                      style={{ borderColor: primary, color: primary }}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {locale === 'bn' ? 'ক্যালেন্ডারে সেভ করুন' : 'ADD TO CALENDAR'}
                    </button>
                  </div>
                </div>
              </section>

              {/* 4. Wedding Day Vertical Schedule (blended seamlessly on sky) */}
              <section className="px-6 py-9 text-center">
                <h2
                  className="font-display-en text-3xl font-bold italic"
                  style={{ color: primary }}
                >
                  {locale === 'bn' ? 'অনুষ্ঠানসূচি' : 'Wedding Day'}
                </h2>
                <div className="mt-5 space-y-5 border-l border-dashed pl-4 text-left" style={{ borderColor: primary }}>
                  {event.timeline.map((item) => (
                    <div key={`${item.time}-${item.title}`} className="py-0.5">
                      <span
                        className="text-[10px] font-extrabold tracking-[0.18em] uppercase"
                        style={{ color: primary }}
                      >
                        {item.time}
                      </span>
                      <p className="font-display-en mt-0.5 text-lg font-bold italic">
                        {locale === 'bn' ? item.titleBn : item.title}
                      </p>
                      <p className="text-[11px] opacity-80">{item.note}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Our Love Story (seamless editorial typography directly over sky) */}
              <section className="px-6 py-8 text-center">
                <h2
                  className="font-display-en text-3xl font-bold italic"
                  style={{ color: primary }}
                >
                  {locale === 'bn' ? 'আমাদের গল্প' : 'Our Love Story'}
                </h2>
                <p className="mt-0.5 text-[9.5px] font-bold tracking-[0.22em] uppercase opacity-75">
                  {locale === 'bn' ? 'যেভাবে সব শুরু হয়েছিল' : 'HOW IT ALL BEGAN'}
                </p>
                <div className="mt-6 space-y-6 text-left">
                  {event.loveStory.map((m, i) => (
                    <div
                      key={m.title}
                      className={`border-b border-dashed border-black/15 pb-5 last:border-b-0 ${
                        i % 2 === 1 ? 'text-right' : 'text-left'
                      }`}
                    >
                      <span
                        className="text-[10px] font-bold tracking-[0.16em] uppercase"
                        style={{ color: primary }}
                      >
                        {m.date}
                      </span>
                      <h4
                        className="font-display-en mt-0.5 text-xl font-bold italic"
                        style={{ color: primary }}
                      >
                        {locale === 'bn' ? m.titleBn : m.title}
                      </h4>
                      <p className="mt-1 text-[11.5px] leading-relaxed opacity-85">
                        {m.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Q&A Accordions (soft glass blend) */}
              <section className="px-5 py-7">
                <h2
                  className="font-display-en text-center text-2xl font-bold italic"
                  style={{ color: primary }}
                >
                  {locale === 'bn' ? 'প্রশ্ন ও উত্তর (Q&A)' : 'Questions & Answers'}
                </h2>
                <div className="mt-4 divide-y divide-black/10 border-t border-b border-black/10">
                  {event.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.q}>
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="flex w-full items-center justify-between py-3 text-left text-xs font-bold"
                        >
                          <span>{locale === 'bn' ? faq.qBn : faq.q}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition ${isOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                        {isOpen && (
                          <div className="pb-3 text-[11.5px] leading-relaxed opacity-85">
                            {locale === 'bn' ? faq.aBn : faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 7. Minimalist Underline RSVP Form (blended seamlessly into sky) */}
              <section className="px-6 py-8">
                <h2
                  className="font-display-en text-center text-3xl font-bold italic"
                  style={{ color: primary }}
                >
                  {locale === 'bn' ? 'উপস্থিতি নিশ্চিত করুন' : 'Confirm Your Presence'}
                </h2>
                <p className="mt-1 text-center text-[9.5px] font-bold tracking-[0.18em] uppercase opacity-65">
                  {locale === 'bn' ? 'অনুগ্রহ করে RSVP পাঠান' : 'KINDLY RESPOND BELOW'}
                </p>

                {rsvpSent ? (
                  <div className="mt-5 rounded-2xl bg-emerald-50 p-4 text-center text-emerald-900">
                    <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white">
                      <Check className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-bold">Thank you, {rsvpName || 'Guest'}!</p>
                    <p className="mt-1 text-xs">
                      Your RSVP ({rsvpChoice === 'accept' ? 'Joyfully Accept' : 'Declined'}) has
                      been recorded.
                    </p>
                    <button
                      type="button"
                      onClick={() => setRsvpSent(false)}
                      className="mt-3 text-xs font-bold underline"
                    >
                      Edit Response
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setRsvpSent(true);
                    }}
                    className="mt-5 space-y-4 text-left"
                  >
                    <div>
                      <p className="text-[10px] font-bold tracking-wider uppercase opacity-70">
                        WILL YOU BE ATTENDING?
                      </p>
                      <div className="mt-2 space-y-1.5">
                        <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
                          <input
                            type="radio"
                            checked={rsvpChoice === 'accept'}
                            onChange={() => setRsvpChoice('accept')}
                          />
                          Joyfully Accept
                        </label>
                        <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
                          <input
                            type="radio"
                            checked={rsvpChoice === 'decline'}
                            onChange={() => setRsvpChoice('decline')}
                          />
                          Regretfully Decline
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold tracking-wider uppercase opacity-70">
                        YOUR FULL NAME
                      </label>
                      <input
                        type="text"
                        required
                        value={rsvpName}
                        onChange={(e) => setRsvpName(e.target.value)}
                        placeholder="e.g. Tanvir Ahmed"
                        className="mt-1 w-full border-b border-black/25 bg-transparent py-1.5 text-xs outline-none focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold tracking-wider uppercase opacity-70">
                        NUMBER OF GUESTS
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={12}
                        value={rsvpGuests}
                        onChange={(e) => setRsvpGuests(e.target.value)}
                        className="mt-1 w-full border-b border-black/25 bg-transparent py-1.5 text-xs outline-none focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold tracking-wider uppercase opacity-70">
                        DIETARY RESTRICTIONS
                      </label>
                      <input
                        type="text"
                        value={rsvpDietary}
                        onChange={(e) => setRsvpDietary(e.target.value)}
                        placeholder="Vegetarian, allergies, none..."
                        className="mt-1 w-full border-b border-black/25 bg-transparent py-1.5 text-xs outline-none focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold tracking-wider uppercase opacity-70">
                        MESSAGE (OPTIONAL)
                      </label>
                      <input
                        type="text"
                        value={rsvpMessage}
                        onChange={(e) => setRsvpMessage(e.target.value)}
                        placeholder="Write your blessings..."
                        className="mt-1 w-full border-b border-black/25 bg-transparent py-1.5 text-xs outline-none focus:border-black"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full py-3 text-xs font-bold tracking-widest text-white uppercase shadow-md"
                      style={{ backgroundColor: primary }}
                    >
                      SEND RSVP
                    </button>
                  </form>
                )}
              </section>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Safari-Style Translucent URL Bar (or floating replay chip when embedded) */}
        {embedded ? (
          <button
            type="button"
            title="Replay Cover Envelope"
            onClick={() => {
              setEnvelopeOpen(false);
              setActiveTab('invite');
              setLotusResetTick((t) => t + 1);
            }}
            className="absolute right-3 bottom-3 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white shadow-md backdrop-blur-md transition hover:bg-black/75"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        ) : (
        <div className="z-30 flex items-center justify-between gap-2 border-t border-white/15 bg-[#1C1B22]/90 px-3.5 py-2.5 text-white backdrop-blur-md">
          <button
            type="button"
            title="Replay Cover Envelope"
            onClick={() => {
              setEnvelopeOpen(false);
              setActiveTab('invite');
              setLotusResetTick((t) => t + 1);
            }}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          {/* Clean Center Safari URL Pill */}
          <div className="flex flex-1 items-center justify-center rounded-full bg-white/12 px-3 py-1.5 text-[10.5px] font-semibold text-white/90">
            <span className="truncate">dawat.link/e/{event.id}</span>
          </div>

          <div className="w-7" />
        </div>
        )}
      </div>
    </div>
  );
}
