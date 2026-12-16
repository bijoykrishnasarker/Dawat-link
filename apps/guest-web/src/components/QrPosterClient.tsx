'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowLeft, Link2, Printer } from 'lucide-react';
import type { PublicInviteResponse } from '@dawatlink/contracts';

interface Props {
  invite: PublicInviteResponse;
  inviteUrl: string;
}

export function QrPosterClient({ invite, inviteUrl }: Props) {
  const [mode, setMode] = useState<'story' | 'qr'>('story');

  return (
    <main className="min-h-screen bg-[#FAF8F3] px-4 py-6 text-[#18221E] print:bg-white print:p-0">
      <div className="mx-auto max-w-[430px]">
        {/* Top Nav + Segmented Toggle (Screen 6) */}
        <div className="mb-4 flex items-center justify-between print:hidden">
          <Link
            href={`/i/${invite.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F5C44]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Invite
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F5C44] px-3.5 py-2 text-xs font-bold text-white"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
          </button>
        </div>

        {/* Exact Screen 6 Segmented Control */}
        <div className="mb-5 grid grid-cols-2 rounded-2xl bg-[#ECEAE3] p-1 print:hidden">
          <button
            type="button"
            onClick={() => setMode('story')}
            className={`min-h-[42px] rounded-xl text-xs font-bold transition ${
              mode === 'story' ? 'bg-[#0F5C44] text-white shadow-xs' : 'text-[#55635D]'
            }`}
          >
            WhatsApp / Story Card
          </button>
          <button
            type="button"
            onClick={() => setMode('qr')}
            className={`min-h-[42px] rounded-xl text-xs font-bold transition ${
              mode === 'qr' ? 'bg-[#0F5C44] text-white shadow-xs' : 'text-[#55635D]'
            }`}
          >
            Physical Venue QR
          </button>
        </div>

        {mode === 'story' ? (
          /* GUEST SCREEN 6 — 9:16 WhatsApp / Story Card */
          <section className="overflow-hidden rounded-[24px] border-2 border-[#C59B27] bg-[#0B4D38] p-4 shadow-xl">
            <div className="rounded-t-[150px] rounded-b-[18px] border-2 border-[#C59B27] bg-[#FFFDF7] px-5 py-10 text-center">
              <span className="inline-block rounded-full bg-[#E6F2EE] px-3.5 py-1 text-[11px] font-bold text-[#0F5C44]">
                Zero Scanning Needed
              </span>

              <p className="font-bangla mt-3 text-xs font-bold text-[#0F5C44]">
                বিসমিল্লাহির রাহমানির রাহিম
              </p>
              <p className="mt-2 text-[11px] font-bold tracking-[0.16em] text-[#8A6200] uppercase">
                YOU ARE CORDIALLY INVITED
              </p>

              <h1 className="font-display-en mt-2 text-4xl font-bold text-[#18221E]">
                {invite.hostNames.en}
              </h1>
              <p className="font-bangla mt-1 text-sm text-[#55635D]">{invite.title.bn}</p>

              {/* Dark Emerald Link Sticker Pill */}
              <div className="mt-6 rounded-2xl bg-[#0B4D38] px-4 py-3.5 text-white shadow-md">
                <p className="text-[10px] font-semibold tracking-wider text-[#C6E2D8] uppercase">
                  TAP LINK TO VIEW SCHEDULE &amp; RSVP
                </p>
                <p className="mt-1 flex items-center justify-center gap-1.5 text-sm font-bold">
                  <Link2 className="h-4 w-4 text-[#FBF4E2]" />
                  dawat.link/i/{invite.slug}
                </p>
              </div>

              {/* Forwarded Image Short Code Box */}
              <div className="mt-4 rounded-2xl border border-[#E5C76B] bg-[#FBF4E2] px-4 py-3">
                <p className="text-[10px] font-bold tracking-wider text-[#8A6200] uppercase">
                  FORWARDED AS AN IMAGE?
                </p>
                <p className="mt-1 text-xs text-[#18221E]">
                  Visit <strong>dawat.link</strong> &amp; enter code{' '}
                  <strong className="text-base font-extrabold text-[#0F5C44]">4829</strong>
                </p>
              </div>

              <p className="mt-5 text-xs font-bold text-[#18221E]">
                Holud · Akd · Walima · Google Maps
              </p>
              <p className="font-bangla mt-1 text-xs text-[#55635D]">
                অনুষ্ঠানসূচি, লোকেশন ও উপস্থিতি নিশ্চিত করতে লিংকে ট্যাপ করুন
              </p>

              <p className="mt-4 text-xs font-bold tracking-wider text-[#8A6200] uppercase">
                16 – 18 DECEMBER 2026 · DHAKA
              </p>
            </div>
          </section>
        ) : (
          /* Physical Venue QR Poster */
          <section className="rounded-[24px] border-4 border-[#C59B27] bg-white p-8 text-center shadow-lg">
            <p className="font-bangla text-xs font-bold text-[#0F5C44]">
              বিসমিল্লাহির রাহমানির রাহিম
            </p>
            <h1 className="font-display-en mt-2 text-3xl font-bold text-[#18221E]">
              {invite.hostNames.en}
            </h1>
            <p className="font-bangla mt-1 text-sm text-[#55635D]">{invite.title.bn}</p>

            <div className="mx-auto my-6 inline-block rounded-2xl border-2 border-[#0F5C44] bg-white p-5">
              <QRCodeSVG value={inviteUrl} size={210} bgColor="#FFFFFF" fgColor="#18221E" level="H" />
            </div>

            <p className="font-bangla text-sm font-bold text-[#18221E]">
              অনুষ্ঠানের সময়সূচি, গুগল ম্যাপ ও RSVP জানাতে QR কোডটি স্ক্যান করুন
            </p>
            <p className="mt-2 break-all text-xs font-bold text-[#0F5C44]">{inviteUrl}</p>
          </section>
        )}
      </div>
    </main>
  );
}
