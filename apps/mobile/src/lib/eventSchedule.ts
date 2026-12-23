import { eventKind, type EventId } from './eventKinds';

/** When and where one event of an invitation happens. */
export interface EventDetails {
  date: string;
  time: string;
  venue: string;
  area: string;
}

export interface ScheduleDraft {
  events: EventId[];
  /** The leading event: it names the invitation and fills the main date and venue fields. */
  event: EventId;
  schedule: Partial<Record<EventId, EventDetails>>;
  sameVenue: boolean;
  dateStr: string;
  timeStr: string;
  venueStr: string;
  landmarkStr: string;
}

const EMPTY: EventDetails = { date: '', time: '', venue: '', area: '' };
const CELEBRATION_ORDER: EventId[] = ['engagement', 'ashirbad', 'holud', 'nikah', 'biye', 'reception', 'walima', 'boubhat'];
const LEADING: EventId[] = ['biye', 'nikah', 'reception', 'walima', 'boubhat'];

const rank = (id: EventId) => {
  const position = CELEBRATION_ORDER.indexOf(id);
  return position < 0 ? CELEBRATION_ORDER.length : position;
};

/** The draft fields that follow from the chosen events. */
export function eventFields(chosen: EventId[]) {
  const events = [...new Set(chosen)].sort((a, b) => rank(a) - rank(b));
  const kind = eventKind(LEADING.find((id) => events.includes(id)) ?? events[0] ?? 'biye');
  const ceremonies = [...new Set(events.map((id) => eventKind(id).ceremony as string))];
  return { events, event: kind.id as EventId, category: kind.category as string, ceremonies };
}

function typedDetails(draft: ScheduleDraft, id: EventId): EventDetails {
  if (id !== draft.event) return draft.schedule[id] ?? EMPTY;
  return { date: draft.dateStr, time: draft.timeStr, venue: draft.venueStr, area: draft.landmarkStr };
}

export function detailsFor(draft: ScheduleDraft, id: EventId): EventDetails {
  const own = typedDetails(draft, id);
  if (!draft.sameVenue) return own;
  const { venue, area } = typedDetails(draft, draft.event);
  return { ...own, venue, area };
}

const mainFields = (details: EventDetails) => ({ dateStr: details.date, timeStr: details.time, venueStr: details.venue, landmarkStr: details.area });

export function changeDetails(draft: ScheduleDraft, id: EventId, changes: Partial<EventDetails>) {
  const next = { ...typedDetails(draft, id), ...changes };
  if (id === draft.event) return mainFields(next);
  return { schedule: { ...draft.schedule, [id]: next } };
}

/** Changes which events are invited to, moving what was typed with them. */
export function withEvents(draft: ScheduleDraft, chosen: EventId[]) {
  const fields = eventFields(chosen);
  const schedule = { ...draft.schedule, ...Object.fromEntries(draft.events.map((id) => [id, typedDetails(draft, id)])) };
  const carried = fields.events.includes(draft.event) ? EMPTY : typedDetails(draft, draft.event);
  return { ...fields, schedule, ...mainFields(schedule[fields.event] ?? carried) };
}

/** Which chosen event a card's greeting is written for: the leading one when the card fits it. */
export function cardEvent(cardEvents: EventId[], chosen: EventId[]): EventId {
  const main = eventFields(chosen).event;
  if (cardEvents.includes(main)) return main;
  return chosen.find((id) => cardEvents.includes(id)) ?? cardEvents[0]!;
}
