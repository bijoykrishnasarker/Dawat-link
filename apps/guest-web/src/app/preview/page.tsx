'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { InteractivePhonePreview } from '../../components/InteractivePhonePreview';
import {
  SEEDED_EVENTS,
  getTemplateById,
  type StudioEventRecord,
} from '../../lib/studioStore';

function LivePreviewContent() {
  const params = useSearchParams();
  const tplId = params.get('tpl') || 'royal-lotus-nikkah';
  const lang = params.get('lang') === 'bn' ? 'bn' : 'en';
  const template = getTemplateById(tplId);

  const groomName = params.get('groom')?.trim() || 'Fahim';
  const brideName = params.get('bride')?.trim() || 'Nusrat';
  const eventTitle = params.get('title')?.trim() || 'Wedding Celebration';
  const religiousHeader = params.get('header')?.trim() || undefined;
  const hostFamilyLine = params.get('parents')?.trim() || SEEDED_EVENTS[0].hostFamilyLine;
  const dateDisplay = params.get('date')?.trim() || '15 January 2027';
  const timeDisplay = params.get('time')?.trim() || '7:30 PM';
  const venueName = params.get('venue')?.trim() || 'Rose Garden Convention Hall';
  const venueAddress = params.get('area')?.trim() || 'Dhanmondi, Dhaka';
  const mapsQuery = params.get('maps')?.trim() || `${venueName}, ${venueAddress}`;
  const groomPhotoUrl = params.get('groomPhoto')?.trim() || undefined;
  const bridePhotoUrl = params.get('bridePhoto')?.trim() || undefined;

  const event: StudioEventRecord = {
    ...SEEDED_EVENTS[0],
    id: 'live-preview',
    templateId: template.id,
    groomName,
    brideName,
    groomPhotoUrl,
    bridePhotoUrl,
    eventTitle,
    eventTitleBn: lang === 'bn' ? eventTitle : 'শুভ বিবাহ',
    religiousHeader,
    hostFamilyLine,
    dateDisplay,
    timeDisplay,
    venueName,
    venueAddress,
    mapsQuery,
    primaryColor: template.primaryColor,
    accentColor: template.accentColor,
  };

  return (
    <main className="h-screen w-full overflow-hidden bg-[#1A1A1F]">
      <InteractivePhonePreview
        event={event}
        template={template}
        standalone
        embedded
        isHostPreview
        resetKey={template.id}
        initialLocale={lang}
      />
    </main>
  );
}

export default function LivePreviewPage() {
  return (
    <Suspense fallback={<div className="h-screen w-full bg-[#1A1A1F]" />}>
      <LivePreviewContent />
    </Suspense>
  );
}
