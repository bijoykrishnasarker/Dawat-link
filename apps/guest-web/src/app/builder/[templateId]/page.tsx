'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Film,
  Save,
  Trash2,
} from 'lucide-react';
import { InteractivePhonePreview } from '../../../components/InteractivePhonePreview';
import {
  SEEDED_EVENTS,
  deleteEventVideo,
  getTemplateById,
  loadEventVideos,
  loadStudioEvents,
  saveStudioEvent,
  toggleVideoApproval,
  type GuestVideoItem,
  type StudioEventRecord,
} from '../../../lib/studioStore';

function slugify(raw: string): string {
  return (
    raw
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 42) || `event-${Date.now().toString().slice(-4)}`
  );
}

export default function BuilderPage() {
  const params = useParams<{ templateId: string }>();
  const templateId = params?.templateId || 'lavender-cloud';
  const template = getTemplateById(templateId);

  const [eventId, setEventId] = useState('rafi-weds-nusrat');
  const [groomName, setGroomName] = useState('Rafiul');
  const [brideName, setBrideName] = useState('Nusrat');
  const [eventTitle, setEventTitle] = useState('Wedding Celebration');
  const [religiousHeader, setReligiousHeader] = useState('');
  const [dateDisplay, setDateDisplay] = useState('Friday, 18 December 2026 · 7:00 PM');
  const [dateIso, setDateIso] = useState('2026-12-18T19:00:00+06:00');
  const [venueName, setVenueName] = useState('Radisson Blu Water Garden');
  const [venueAddress, setVenueAddress] = useState('Airport Road, Dhaka Cantonment, Dhaka 1206');
  const [mapsQuery, setMapsQuery] = useState('Radisson Blu Dhaka Water Garden');
  const [passcode, setPasscode] = useState('RN2026');
  const [primaryColor, setPrimaryColor] = useState(template.primaryColor);
  const [accentColor, setAccentColor] = useState(template.accentColor);

  const [videos, setVideos] = useState<GuestVideoItem[]>([]);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const existing = loadStudioEvents().find((e) => e.id === eventId) ?? SEEDED_EVENTS[0];
    setGroomName(existing.groomName);
    setBrideName(existing.brideName);
    setEventTitle(existing.eventTitle);
    setReligiousHeader(existing.religiousHeader || '');
    setDateDisplay(existing.dateDisplay);
    setDateIso(existing.dateIso);
    setVenueName(existing.venueName);
    setVenueAddress(existing.venueAddress);
    setMapsQuery(existing.mapsQuery);
    setPasscode(existing.passcode);
    setVideos(loadEventVideos(existing.id, true));
  }, []);

  useEffect(() => {
    setVideos(loadEventVideos(eventId, true));
  }, [eventId]);

  const liveEvent: StudioEventRecord = {
    ...SEEDED_EVENTS[0],
    id: slugify(eventId),
    templateId: template.id,
    groomName: groomName.trim() || 'Groom',
    brideName: brideName.trim() || 'Bride',
    eventTitle: eventTitle.trim() || 'Wedding Celebration',
    eventTitleBn: 'শুভ বিবাহ ও সংবর্ধনা',
    religiousHeader: religiousHeader.trim() || undefined,
    dateIso,
    dateDisplay,
    venueName: venueName.trim() || 'Dhaka Venue',
    venueAddress: venueAddress.trim() || 'Dhaka, Bangladesh',
    mapsQuery: mapsQuery.trim() || venueName.trim() || 'Dhaka',
    passcode: passcode.trim().toUpperCase() || 'DAWAT26',
    primaryColor,
    accentColor,
  };

  const guestPath = `/e/${liveEvent.id}`;

  function handleSave() {
    saveStudioEvent(liveEvent);
    setEventId(liveEvent.id);
    setSavedNotice(`Saved! Live guest link ready at ${guestPath}`);
    setTimeout(() => setSavedNotice(null), 3500);
  }

  function handleCopyGuestLink() {
    saveStudioEvent(liveEvent);
    const fullUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${guestPath}`
        : guestPath;
    navigator.clipboard?.writeText(fullUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  }

  function handleToggleApprove(vidId: string) {
    const updated = toggleVideoApproval(liveEvent.id, vidId);
    setVideos(updated);
  }

  function handleDeleteVideo(vidId: string) {
    const updated = deleteEventVideo(liveEvent.id, vidId);
    setVideos(updated);
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#18221E]">
      {/* Top Builder Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E2DFD7] bg-[#FAF8F3]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2DFD7] bg-white hover:bg-[#F5F2EA]"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="text-sm font-extrabold sm:text-base">
                Builder · {template.name}
              </h1>
              <p className="text-[11px] text-[#55635D]">
                Customize names, date, venue, passcode &amp; guest videos
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0F5C44] bg-white px-3.5 py-2 text-xs font-bold text-[#0F5C44] hover:bg-[#E6F2EE]"
            >
              <Save className="h-3.5 w-3.5" />
              Save
            </button>
            <button
              type="button"
              onClick={handleCopyGuestLink}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F5C44] px-4 py-2 text-xs font-bold text-white hover:bg-[#0A4231]"
            >
              {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedLink ? 'Guest Link Copied!' : 'Copy Guest Link'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_400px]">
        {/* Left: Builder Editor + Guest Video Moderation */}
        <div className="space-y-6">
          {savedNotice && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
              ✓ {savedNotice}
            </div>
          )}

          {/* Event Details Form */}
          <section className="rounded-3xl border border-[#E2DFD7] bg-white p-5 shadow-xs">
            <h2 className="text-base font-extrabold">1. Couple, Date &amp; Venue</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#55635D]">Groom Name</label>
                <input
                  type="text"
                  value={groomName}
                  onChange={(e) => setGroomName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#D4CFC3] px-3 py-2 text-sm outline-none focus:border-[#0F5C44]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#55635D]">Bride Name</label>
                <input
                  type="text"
                  value={brideName}
                  onChange={(e) => setBrideName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#D4CFC3] px-3 py-2 text-sm outline-none focus:border-[#0F5C44]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#55635D]">Event Slug (URL)</label>
                <input
                  type="text"
                  value={eventId}
                  onChange={(e) => setEventId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#D4CFC3] px-3 py-2 text-sm outline-none focus:border-[#0F5C44]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#55635D]">
                  Event Passcode (Scopes Guest Videos)
                </label>
                <input
                  type="text"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value.toUpperCase())}
                  className="mt-1 w-full rounded-xl border border-[#D4CFC3] px-3 py-2 text-sm font-bold tracking-widest uppercase outline-none focus:border-[#0F5C44]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#55635D]">
                  Blessing / Religious Header (Optional — leave blank if not needed)
                </label>
                <input
                  type="text"
                  value={religiousHeader}
                  onChange={(e) => setReligiousHeader(e.target.value)}
                  placeholder="Optional (e.g. বিসমিল্লাহির রাহমানির রাহিম or ॐ)"
                  className="mt-1 w-full rounded-xl border border-[#D4CFC3] px-3 py-2 text-sm outline-none focus:border-[#0F5C44]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#55635D]">Date &amp; Time Display</label>
                <input
                  type="text"
                  value={dateDisplay}
                  onChange={(e) => setDateDisplay(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#D4CFC3] px-3 py-2 text-sm outline-none focus:border-[#0F5C44]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#55635D]">Venue Name</label>
                <input
                  type="text"
                  value={venueName}
                  onChange={(e) => setVenueName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#D4CFC3] px-3 py-2 text-sm outline-none focus:border-[#0F5C44]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#55635D]">Google Maps Search Query</label>
                <input
                  type="text"
                  value={mapsQuery}
                  onChange={(e) => setMapsQuery(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#D4CFC3] px-3 py-2 text-sm outline-none focus:border-[#0F5C44]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#55635D]">Full Venue Address</label>
                <input
                  type="text"
                  value={venueAddress}
                  onChange={(e) => setVenueAddress(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#D4CFC3] px-3 py-2 text-sm outline-none focus:border-[#0F5C44]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#55635D]">Primary Theme Color</label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="h-9 w-12 cursor-pointer rounded-lg border border-[#D4CFC3]"
                  />
                  <span className="text-xs font-mono text-[#55635D]">{primaryColor}</span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#55635D]">Accent Color</label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="h-9 w-12 cursor-pointer rounded-lg border border-[#D4CFC3]"
                  />
                  <span className="text-xs font-mono text-[#55635D]">{accentColor}</span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F5F2EA] p-3.5">
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold text-[#55635D]">Shareable Guest Link</p>
                <p className="truncate font-mono text-xs font-bold text-[#0F5C44]">{guestPath}</p>
              </div>
              <Link
                href={guestPath}
                onClick={handleSave}
                className="inline-flex items-center gap-1 rounded-xl bg-[#18221E] px-3.5 py-2 text-xs font-bold text-white hover:bg-black"
              >
                Open Guest View
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>

          {/* Guest Video Wall Moderation (Strictly Scoped to this Event) */}
          <section className="rounded-3xl border border-[#E2DFD7] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="flex items-center gap-2 text-base font-extrabold">
                  <Film className="h-4 w-4 text-[#0F5C44]" />
                  2. Guest Video Wall Moderation
                </h2>
                <p className="mt-0.5 text-xs text-[#55635D]">
                  Showing ONLY videos scoped to <span className="font-mono font-bold">{liveEvent.id}</span>. Approve or hide guest wish videos below.
                </p>
              </div>
              <span className="rounded-full bg-[#E6F2EE] px-3 py-1 text-xs font-bold text-[#0F5C44]">
                {videos.length} Videos
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {videos.length === 0 ? (
                <p className="rounded-2xl bg-[#FAF8F3] p-4 text-center text-xs text-[#55635D]">
                  No wish videos uploaded for this event yet. Guests can upload from the Videos tab inside the iPhone!
                </p>
              ) : (
                videos.map((v) => (
                  <div
                    key={v.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2DFD7] p-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold">{v.guestName}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            v.approved
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {v.approved ? 'Approved' : 'Pending Approval'}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#55635D]">{v.caption}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleApprove(v.id)}
                        className="rounded-xl border border-[#D4CFC3] px-3 py-1.5 text-xs font-bold hover:bg-[#F5F2EA]"
                      >
                        {v.approved ? 'Hide' : 'Approve ✓'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteVideo(v.id)}
                        aria-label="Delete video"
                        className="rounded-xl border border-rose-200 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Right: Live Interactive iPhone Preview */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <p className="mb-3 px-2 text-xs font-extrabold text-[#18221E]">
            Live iPhone Preview (Updates as you edit)
          </p>
          <InteractivePhonePreview
            event={liveEvent}
            template={template}
            isHostPreview
          />
        </aside>
      </main>
    </div>
  );
}
