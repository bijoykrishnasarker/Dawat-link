import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { loadSource } from './loadSource.mjs';

const { EVENTS } = loadSource('../src/lib/eventKinds.ts');
const { PRINTED_CARDS, cardsFor } = loadSource('../src/lib/templateCatalog.ts');
const contracts = readFileSync(new URL('../../../packages/contracts/src/dto.ts', import.meta.url), 'utf8');
const enumValues = (name) => contracts.split(`${name} = z.enum([`)[1].split(']')[0].match(/[a-z_]+/g);

const LISTED = ['Gaye Holud', 'Akd / Nikah', 'Biye reception', 'Walima', 'Engagement', 'Aqiqah', 'Birthday', 'Milad mahfil', 'Anniversary', 'Ashirbad', 'Biye', 'Bou Bhat', 'Annaprashan', 'Upanayan', 'Griha Pravesh'];

test('the drop-down lists the owner\'s events', () => {
  assert.deepEqual(EVENTS.map((event) => event.en), LISTED);
});

test('every event has a card, and every card an event', () => {
  for (const event of EVENTS) assert.ok(cardsFor(event.id).length > 0, `${event.en} has no card`);
  for (const card of PRINTED_CARDS) assert.ok(card.events.length > 0, `${card.title} has no event`);
});

test('the server accepts every event type and ceremony', () => {
  const categories = enumValues('EventCategorySchema');
  const ceremonies = enumValues('SubEventTypeSchema');
  for (const event of EVENTS) {
    assert.ok(categories.includes(event.category), `category ${event.category}`);
    assert.ok(ceremonies.includes(event.ceremony), `ceremony ${event.ceremony}`);
  }
});
