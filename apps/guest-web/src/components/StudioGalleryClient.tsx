'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Sparkles } from 'lucide-react';
import { InteractivePhonePreview } from './InteractivePhonePreview';
import {
  SEEDED_EVENTS,
  STUDIO_TEMPLATES,
  loadStudioEvents,
  type InvitationTemplate,
  type StudioEventRecord,
} from '../lib/studioStore';

export function StudioGalleryClient() {
  const [selectedTemplate, setSelectedTemplate] = useState<InvitationTemplate>(
    STUDIO_TEMPLATES[0]
  );
  const [events, setEvents] = useState<StudioEventRecord[]>(SEEDED_EVENTS);
  const [activeEventId, setActiveEventId] = useState<string>(SEEDED_EVENTS[0].id);

  useEffect(() => {
    setEvents(loadStudioEvents());
  }, []);

  const activeEvent =
    events.find((e) => e.id === activeEventId) ?? SEEDED_EVENTS[0];

  const previewEvent: StudioEventRecord = {
    ...activeEvent,
    templateId: selectedTemplate.id,
    primaryColor: selectedTemplate.primaryColor,
    accentColor: selectedTemplate.accentColor,
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#18221E]">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-40 border-b border-[#E2DFD7] bg-[#FAF8F3]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C59B27] bg-[#0F5C44] text-base font-extrabold text-white">
              D
            </span>
            <div>
              <h1 className="text-base font-extrabold tracking-tight">DawatLink Studio</h1>
              <p className="text-[11px] text-[#55635D]">
                Animated Digital Invitations &amp; Private Guest Video Wall
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/e/${activeEvent.id}?pass=${encodeURIComponent(activeEvent.passcode)}`}
              className="hidden items-center gap-1.5 rounded-full border border-[#D4CFC3] bg-white px-3.5 py-2 text-xs font-bold text-[#18221E] hover:bg-[#F5F2EA] sm:inline-flex"
            >
              Open Guest Link
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`/builder/${selectedTemplate.id}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F5C44] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#0A4231]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Select &amp; Build
            </Link>
          </div>
        </div>
      </header>

      {/* Two-Layer Main Layout: Outer Template Gallery (Left) + Inner Interactive iPhone UI (Right) */}
      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_400px]">
        {/* LAYER 1: OUTER TEMPLATE SELECTION GALLERY */}
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F2EE] px-3 py-1 text-[11px] font-bold text-[#0F5C44]">
                ✦ Step 1 · Choose Your Invitation Design
              </span>
              <h2 className="font-display-en mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Curated Invitation Templates
              </h2>
              <p className="mt-1 text-sm text-[#55635D]">
                Pick a card design below to preview its animated wax-seal envelope, painted sky,
                Google Map, RSVP &amp; private Guest Video Wall live inside the iPhone.
              </p>
            </div>

            {/* Sample Event Switcher for Live Preview */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-[#55635D]">Sample Event:</span>
              {events.slice(0, 3).map((evt) => (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => setActiveEventId(evt.id)}
                  className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                    activeEventId === evt.id
                      ? 'border-[#0F5C44] bg-[#0F5C44] text-white'
                      : 'border-[#E2DFD7] bg-white text-[#18221E] hover:bg-[#F5F2EA]'
                  }`}
                >
                  {evt.groomName} &amp; {evt.brideName}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Card Thumbnail Grid (formatted cleanly like the 2nd reference screenshot) */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {STUDIO_TEMPLATES.map((tpl) => {
              const isSelected = selectedTemplate.id === tpl.id;
              return (
                <div
                  key={tpl.id}
                  className={`group flex flex-col overflow-hidden rounded-3xl border bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md ${
                    isSelected
                      ? 'border-[#0F5C44] ring-2 ring-[#0F5C44]/20'
                      : 'border-[#E2DFD7]'
                  }`}
                >
                  {/* Clean Visual Card Thumbnail with Top-Left Free/Premium Pill */}
                  <button
                    type="button"
                    onClick={() => setSelectedTemplate(tpl)}
                    className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#F5F2EA] text-left"
                  >
                    <img
                      src={tpl.thumbnailUrl}
                      alt={tpl.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold shadow-xs ${
                        tpl.tier === 'Free'
                          ? 'bg-[#E6F2EE] text-[#0F5C44]'
                          : 'border border-[#E5C76B] bg-[#FBF4E2] text-[#8A6200]'
                      }`}
                    >
                      {tpl.tier}
                    </span>
                    <span className="absolute right-3 bottom-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                      {tpl.styleTag}
                    </span>
                  </button>

                  {/* Card Details & Actions */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="text-base font-extrabold text-[#18221E]">{tpl.name}</h3>
                      <p className="mt-0.5 text-xs text-[#55635D]">{tpl.subtitle}</p>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedTemplate(tpl)}
                        className={`flex-1 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                          isSelected
                            ? 'border-[#0F5C44] bg-[#E6F2EE] text-[#0F5C44]'
                            : 'border-[#D4CFC3] bg-white text-[#18221E] hover:bg-[#F5F2EA]'
                        }`}
                      >
                        {isSelected ? '✓ In Phone' : 'Preview in Phone'}
                      </button>
                      <Link
                        href={`/builder/${tpl.id}`}
                        className="flex-1 rounded-xl bg-[#0F5C44] px-3 py-2 text-center text-xs font-bold text-white transition hover:bg-[#0A4231]"
                      >
                        Select &amp; Build
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* LAYER 2: INNER INTERACTIVE IPHONE UI */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="mb-3 flex items-center justify-between px-2">
            <div>
              <p className="text-xs font-extrabold text-[#18221E]">
                Live Interactive iPhone Preview
              </p>
              <p className="text-[11px] text-[#55635D]">
                Tap the wax seal · Switch Invite / Guest Videos below
              </p>
            </div>
            <Link
              href="/admin"
              className="text-[11px] font-bold text-[#0F5C44] underline"
            >
              Admin
            </Link>
          </div>

          <InteractivePhonePreview
            event={previewEvent}
            template={selectedTemplate}
            isHostPreview
            resetKey={`${selectedTemplate.id}-${activeEvent.id}`}
          />
        </aside>
      </main>
    </div>
  );
}
