import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { loadSource } from './loadSource.mjs';

const cards = '../src/cards/';
const load = (file, stubs) => loadSource(`${cards}${file}`, stubs);
const wording = () => load('wording.ts');
const content = () => load('card-content.ts', { './wording': wording() });
const design = () => load('designs/mughal-bagh.ts').MUGHAL_BAGH;
const layout = () => load('card-layout.ts');

// Stands in for the browser: every character is half the font size wide.
const measure = (text, font) => ({ width: [...text].length * font.size * 0.5, ascent: font.size * 0.8, descent: font.size * 0.2 });

const SIDES = ['front', 'back', 'digital'];
const TRADITIONS = ['muslim', 'hindu', 'christian', 'buddhist', 'universal'];
const sample = (tradition = 'muslim') => content().cardContent(content().SAMPLE_DETAILS, tradition, { url: 'https://dawat.link/nf', label: 'dawat.link/nf' });
const textOf = (plan) => plan.ops.filter((op) => op.kind === 'text').map((op) => op.text);

test('backgrounds and printed photos are the canvas files, unchanged (criteria 1 and 4)', () => {
  const hashes = {
    front: '2d451acd44111b243bfff3dd59932f83604d00872e05420c96c3b065b924bd78',
    back: 'ab83729c9696d6e8cb6c749dee17a1690267173378cf01d453a0c5b0c374fcd3',
    digital: '0d0b36519997bd1fb7f5a58027513eb7113b2ee2b199b4eadeebe314934c0e0d',
    'printed-set': '73632a41799b1465c9ea677ee42e1964f7087c20bd2bc4504fdc01fcf134fd92',
    'printed-detail': '96e5df8b8d77d3eb1ed46fed88c56291e929dc6756236d67c5fae966f6d38d94',
  };
  for (const [name, hash] of Object.entries(hashes)) {
    const bytes = readFileSync(new URL(`../assets/cards/mughal-bagh/${name}.jpg`, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, name);
  }
});

test('a design is data with the board sizes and text areas (criteria 2 and 6)', () => {
  const mughal = design();
  assert.deepEqual([mughal.front.width, mughal.front.height], [500, 700]);
  assert.deepEqual(mughal.front.area, { left: 96, right: 96, top: 146, bottom: 140 });
  assert.deepEqual(mughal.back.area, { left: 50, right: 50, top: 92, bottom: 48 });
  assert.deepEqual([mughal.digital.width, mughal.digital.height], [540, 960]);
  assert.deepEqual(mughal.digital.area, { left: 90, right: 90, top: 172, bottom: 150 });
});

test('a tradition changes the wording and nothing else (criteria 2 and 3)', () => {
  const muslim = textOf(layout().layoutCard(design().front, sample('muslim'), measure));
  assert.ok(muslim.includes('বিসমিল্লাহির রাহমানির রাহিম') && muslim.includes('শুভ নিকাহ'));
  const hindu = textOf(layout().layoutCard(design().front, sample('hindu'), measure));
  assert.ok(hindu.includes('শ্রীশ্রী প্রজাপতয়ে নমঃ') && hindu.includes('শুভ বিবাহ'));
  assert.deepEqual(muslim.slice(2), hindu.slice(2));
  assert.deepEqual(TRADITIONS.map((id) => sample(id).events.map((event) => event.name).join()), [
    'গায়ে হলুদ,আকদ,ওয়ালিমা',
    'গায়ে হলুদ,বিবাহ,বৌভাত',
    'গায়ে হলুদ,পবিত্র বিবাহ,রিসেপশন',
    'গায়ে হলুদ,মঙ্গল পরিণয়,বৌভাত',
    'গায়ে হলুদ,বিয়ে,রিসেপশন',
  ]);
});

test('the sample details read exactly as on the boards (criterion 6)', () => {
  const words = sample();
  assert.deepEqual(words.text.dateTime, ['শুক্রবার, ১৫ জানুয়ারি ২০২৭', 'সন্ধ্যা ৭:৩০']);
  assert.deepEqual(words.events.map((event) => event.when), ['১৪ জানুয়ারি, বিকেল ৫টা', '১৫ জানুয়ারি, সন্ধ্যা ৭:৩০', '১৬ জানুয়ারি, রাত ৮টা']);
  assert.deepEqual(words.text.replyEnglish, ['Kindly reply by 5 January 2027']);
  assert.deepEqual(words.text.replyBy, ['উত্তর জানান', '৫ জানুয়ারির মধ্যে']);
  assert.deepEqual(words.text.venueOneLine, ['রোজ গার্ডেন কনভেনশন হল, ধানমন্ডি, ঢাকা']);
});

test('typed details reach all three sides (criterion 5)', () => {
  const details = { ...content().SAMPLE_DETAILS, bride: 'তাসনিম', venueName: 'সেনা কুঞ্জ' };
  const words = content().cardContent(details, 'muslim', null);
  for (const side of SIDES) {
    const text = textOf(layout().layoutCard(design()[side], words, measure)).join(' ');
    assert.match(text, /সেনা কুঞ্জ/, side);
    if (side !== 'back') assert.match(text, /তাসনিম/, side);
  }
});

test('long text shrinks to stay inside the text area without overlapping (criterion 7)', () => {
  const long = 'অত্যন্ত দীর্ঘ নাম '.repeat(5);
  const details = { ...content().SAMPLE_DETAILS, bride: long, groom: long, venueName: long, venueArea: long };
  details.events = details.events.map((event) => ({ ...event, name: long }));
  const words = content().cardContent(details, 'muslim', null);
  for (const side of SIDES) {
    const board = design()[side];
    const plan = layout().layoutCard(board, words, measure);
    let previousBottom = board.area.top - 0.01;
    for (const row of plan.rows) {
      assert.ok(row.top >= previousBottom - 0.01, `${side} rows overlap`);
      assert.ok(row.left >= board.area.left - 0.01 && row.right <= board.width - board.area.right + 0.01, `${side} too wide`);
      previousBottom = row.bottom;
    }
    assert.ok(previousBottom <= board.height - board.area.bottom + 0.01, `${side} too tall`);
    assert.equal(plan.isTooLong, true, side);
  }
});

test('the card carries the wedding link and never the sample one (criterion 8)', () => {
  const link = content().weddingLink('https://dawatlink.example', 'nusrat-fahim');
  assert.deepEqual(link, { url: 'https://dawatlink.example/e/nusrat-fahim', label: 'dawatlink.example/e/nusrat-fahim' });
  const words = content().cardContent(content().SAMPLE_DETAILS, 'muslim', link);
  for (const side of ['back', 'digital']) {
    const plan = layout().layoutCard(design()[side], words, measure);
    assert.ok(textOf(plan).includes(link.label));
    assert.ok(!textOf(plan).includes('dawat.link/nf'));
  }
  assert.equal(layout().layoutCard(design().back, words, measure).ops.find((op) => op.kind === 'qr').url, link.url);
});

test('download is blocked without a link or with missing details (criterion 9)', () => {
  const { downloadBlock, SAMPLE_DETAILS, EMPTY_DETAILS, weddingLink } = content();
  assert.equal(weddingLink('https://dawatlink.example', ''), null);
  assert.equal(downloadBlock(SAMPLE_DETAILS, null), 'link');
  assert.equal(downloadBlock(EMPTY_DETAILS, { url: 'x', label: 'x' }), 'details');
  assert.equal(downloadBlock(SAMPLE_DETAILS, { url: 'x', label: 'x' }), null);
  const words = content().cardContent(SAMPLE_DETAILS, 'muslim', null);
  assert.equal(layout().layoutCard(design().back, words, measure).ops.some((op) => op.kind === 'qr'), false);
});

test('downloads are 1080 x 1920 and two 5 x 7 in pages at 300 dpi (criteria 10 and 11)', () => {
  const { outputSize } = load('card-painter.ts');
  assert.deepEqual(outputSize(design().digital), { width: 1080, height: 1920, scale: 2 });
  assert.deepEqual(outputSize(design().front), { width: 1500, height: 2100, scale: 3 });
  const { buildCardPdf } = load('card-pdf.ts');
  const page = { jpeg: new Uint8Array([0xff, 0xd8, 0xff, 0xd9]), width: 1500, height: 2100 };
  const pdf = Buffer.from(buildCardPdf([page, page])).toString('latin1');
  assert.ok(pdf.startsWith('%PDF-1.4'));
  assert.equal(pdf.match(/\/MediaBox \[0 0 360 504\]/g).length, 2);
  assert.equal(pdf.match(/\/Width 1500 \/Height 2100/g).length, 2);
  const xref = Number(pdf.match(/startxref\n(\d+)/)[1]);
  assert.equal(pdf.slice(xref, xref + 4), 'xref');
});

test('lines beside artwork stay inside their narrower limit (criterion 7)', () => {
  const long = 'অত্যন্ত দীর্ঘ স্থানের নাম '.repeat(4);
  const details = { ...content().SAMPLE_DETAILS, venueName: long, venueArea: long };
  const link = { url: 'https://x', label: 'app.dawatlink.example/e/tasnim-and-abdullah' };
  const words = content().cardContent(details, 'muslim', link);
  const widthOf = (side, text) => {
    const op = layout().layoutCard(design()[side], words, measure).ops.find((item) => item.kind === 'text' && item.text === text);
    return measure(op.text, op.font).width;
  };
  assert.ok(widthOf('front', long.trim()) <= 240.01);
  assert.ok(widthOf('digital', link.label) <= 195.01);
  assert.ok(widthOf('back', `${long.trim()}, ${long.trim()}`) <= 360.01);
  const box = layout().layoutCard(design().back, words, measure).ops.find((op) => op.kind === 'box');
  assert.ok(box.width <= 300.01);
});
