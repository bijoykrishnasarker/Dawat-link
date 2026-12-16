function formatIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export interface IcsSubEvent {
  id: string;
  titleEn: string;
  startsAt: Date;
  endsAt: Date | null;
  venueNameEn: string;
  landmarkNoteEn: string;
  googleMapsUrl: string | null;
}

export function generateCalendarIcs(
  eventSlug: string,
  eventTitleEn: string,
  subEvents: IcsSubEvent[]
): string {
  const nowStamp = formatIcsUtc(new Date());
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DawatLink//Event Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];

  for (const sub of subEvents) {
    const end = sub.endsAt ?? new Date(sub.startsAt.getTime() + 3 * 60 * 60 * 1000);
    const descriptionParts = [
      eventTitleEn,
      sub.landmarkNoteEn ? `Landmark: ${sub.landmarkNoteEn}` : '',
      sub.googleMapsUrl ? `Map: ${sub.googleMapsUrl}` : '',
    ].filter(Boolean);

    lines.push(
      'BEGIN:VEVENT',
      `UID:${sub.id}@dawat.link`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART:${formatIcsUtc(sub.startsAt)}`,
      `DTEND:${formatIcsUtc(end)}`,
      `SUMMARY:${escapeIcsText(`${eventTitleEn} — ${sub.titleEn}`)}`,
      `LOCATION:${escapeIcsText(sub.venueNameEn)}`,
      `DESCRIPTION:${escapeIcsText(descriptionParts.join('\n'))}`,
      `URL:https://dawat.link/i/${eventSlug}`,
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');
  return `${lines.join('\r\n')}\r\n`;
}
