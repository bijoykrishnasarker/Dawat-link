import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadSource } from './loadSource.mjs';

const kinds = loadSource('../src/lib/eventKinds.ts');
const { eventFields, detailsFor, changeDetails, withEvents } = loadSource('../src/lib/eventSchedule.ts', { './eventKinds': kinds });

const blank = () => ({ ...eventFields(['biye']), schedule: {}, sameVenue: false, dateStr: '', timeStr: '', venueStr: '', landmarkStr: '' });
const apply = (draft, changes) => ({ ...draft, ...changes });

test('several events are put in celebration order, and the wedding leads (criterion 15)', () => {
  const fields = eventFields(['boubhat', 'biye', 'holud']);
  assert.deepEqual(fields.events, ['holud', 'biye', 'boubhat']);
  assert.equal(fields.event, 'biye');
  assert.equal(fields.category, 'wedding');
  assert.deepEqual(fields.ceremonies, ['holud', 'nikah', 'walima']);
});

test('two events sharing a ceremony list it once', () => {
  assert.deepEqual(eventFields(['nikah', 'biye']).ceremonies, ['nikah']);
});

test('each event keeps its own date and venue (criterion 16)', () => {
  let draft = apply(blank(), eventFields(['holud', 'biye']));
  draft = apply(draft, changeDetails(draft, 'holud', { date: '14 January', venue: 'Home' }));
  draft = apply(draft, changeDetails(draft, 'biye', { date: '15 January', venue: 'Rose Garden' }));
  assert.equal(detailsFor(draft, 'holud').venue, 'Home');
  assert.equal(detailsFor(draft, 'biye').venue, 'Rose Garden');
  assert.equal(draft.dateStr, '15 January', 'the leading event fills the main fields');
});

test('"same venue for all" shows the leading venue everywhere, with each date kept', () => {
  let draft = apply(blank(), eventFields(['holud', 'biye']));
  draft = apply(draft, changeDetails(draft, 'holud', { date: '14 January' }));
  draft = apply(draft, changeDetails(draft, 'biye', { venue: 'Rose Garden', area: 'Dhaka' }));
  draft.sameVenue = true;
  assert.deepEqual(detailsFor(draft, 'holud'), { date: '14 January', time: '', venue: 'Rose Garden', area: 'Dhaka' });
});

test('adding or removing events keeps what was typed', () => {
  let draft = apply(blank(), { dateStr: '15 January', venueStr: 'Rose Garden' });
  draft = apply(draft, withEvents(draft, ['holud', 'biye']));
  draft = apply(draft, changeDetails(draft, 'holud', { date: '14 January' }));
  assert.equal(detailsFor(draft, 'biye').date, '15 January');
  draft = apply(draft, withEvents(draft, ['holud']));
  assert.equal(draft.dateStr, '14 January');
});
