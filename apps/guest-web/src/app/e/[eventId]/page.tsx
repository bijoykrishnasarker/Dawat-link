'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { InteractivePhonePreview } from '../../../components/InteractivePhonePreview';
import {
  SEEDED_EVENTS,
  getStudioEventById,
  getTemplateById,
  type StudioEventRecord,
} from '../../../lib/studioStore';

function splitHostNames(raw: string): { groom: string; bride: string } {
  const parts = raw
    .split(/\s*(?:&|\+|ও|\bwith\b)\s*/i)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return { groom: parts[0], bride: parts[1] };
  }
  return { groom: raw || 'Groom', bride: '' };
}

export default function GuestEventPage() {
  const params = useParams<{ eventId: string }>();
  const searchParams = useSearchParams();
  const eventId = params?.eventId || 'custom-wedding-invite';
  const tplParam = searchParams.get('tpl');
  const langParam = searchParams.get('lang') === 'bn' ? 'bn' : 'en';

  const [event, setEvent] = useState<StudioEventRecord>(
    SEEDED_EVENTS.find((e) => e.id === eventId) ?? SEEDED_EVENTS[0]
  );
  const [selectedTplId, setSelectedTplId] = useState<string>(
    tplParam ||
      (SEEDED_EVENTS.find((e) => e.id === eventId)?.templateId ?? 'royal-lotus-nikkah')
  );

  useEffect(() => {
    const localFound = getStudioEventById(eventId);
    if (localFound) {
      setEvent(localFound);
      if (!tplParam) setSelectedTplId(localFound.templateId);
      return;
    }

    // Fetch live event published from Mobile App / Fastify API
    fetch(`/api/v1/public/invites/${encodeURIComponent(eventId)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const data = json?.data;
        if (!data) return;
        const names = splitHostNames(data.hostNames?.en || eventId);
        const firstSub = data.subEvents?.[0];
        const dateIso = firstSub?.startsAt || new Date().toISOString();
        setEvent({
          ...SEEDED_EVENTS[0],
          id: eventId,
          templateId: tplParam || 'royal-lotus-nikkah',
          groomName: names.groom,
          brideName: names.bride,
          eventTitle: data.title?.en || 'Wedding Celebration',
          eventTitleBn: data.title?.bn || 'শুভ বিবাহ',
          religiousHeader: data.religiousHeader || undefined,
          hostFamilyLine:
            data.hostFamilyLine ||
            SEEDED_EVENTS[0].hostFamilyLine,
          dateIso,
          dateDisplay:
            data.dateDisplay ||
            new Intl.DateTimeFormat('en-GB', {
              weekday: 'short',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            }).format(new Date(dateIso)),
          timeDisplay:
            data.timeDisplay ||
            new Intl.DateTimeFormat('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            }).format(new Date(dateIso)),
          venueName: firstSub?.venueName?.en || 'Dhaka',
          venueAddress: firstSub?.landmarkNote?.en || 'Dhaka, Bangladesh',
          mapsQuery: firstSub?.googleMapsUrl || firstSub?.venueName?.en || 'Dhaka',
        });
      })
      .catch(() => {
        // Keep seeded fallback if API unreachable
      });
  }, [eventId, tplParam]);

  const template = getTemplateById(selectedTplId);
  const themedEvent: StudioEventRecord = {
    ...event,
    templateId: template.id,
    primaryColor: template.primaryColor,
    accentColor: template.accentColor,
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#1E1A2B] via-[#2B2440] to-[#171422] px-4 py-6">
      <InteractivePhonePreview
        event={themedEvent}
        template={template}
        standalone
        initialLocale={langParam}
        resetKey={`${event.id}-${selectedTplId}-${langParam}`}
      />
    </div>
  );
}
