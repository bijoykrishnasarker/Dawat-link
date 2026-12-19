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

export default function GuestEventPage() {
  const params = useParams<{ eventId: string }>();
  const searchParams = useSearchParams();
  const eventId = params?.eventId || 'rafi-weds-nusrat';
  const passParam = searchParams.get('pass');

  const [event, setEvent] = useState<StudioEventRecord>(
    SEEDED_EVENTS.find((e) => e.id === eventId) ?? SEEDED_EVENTS[0]
  );

  useEffect(() => {
    const found = getStudioEventById(eventId);
    if (found) setEvent(found);
  }, [eventId]);

  const template = getTemplateById(event.templateId);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#1E1A2B] via-[#2B2440] to-[#171422] px-4 py-8">
      <div className="mb-4 flex w-full max-w-[430px] items-center justify-between text-xs text-white/80">
        <span className="font-bold">
          DawatLink · {event.groomName} &amp; {event.brideName}
        </span>
        <Link href="/" className="underline hover:text-white">
          All Templates
        </Link>
      </div>

      <InteractivePhonePreview
        event={event}
        template={template}
        standalone
        initialPasscode={passParam}
      />
    </div>
  );
}
