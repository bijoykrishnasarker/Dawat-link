import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const root = new URL('../../../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const list = (path) => (existsSync(new URL(path, root)) ? readdirSync(new URL(path, root), { recursive: true }) : []);

const SHARED = ['Button', 'Input', 'Chip', 'Pill', 'ListRow', 'TabBar', 'TopBar', 'MaroonHeader', 'CardArt'];
const SCREENS = [
  'PersonalizeCountryScreen', 'PersonalizeTraditionScreen', 'PersonalizeOccasionScreen', 'TemplatesScreen',
  'DetailsScreen', 'VenueScreen', 'PreviewScreen', 'ShareSheetScreen', 'PrintScreen', 'DashboardScreen',
  'AddFamilyScreen', 'WelcomeSignInScreen', 'HomeScreen', 'ProfileScreen', 'CreditsScreen', 'AiStudioScreen',
];

test('every shared piece exists (criterion 1)', () => {
  for (const name of SHARED) assert.ok(existsSync(new URL(`apps/mobile/src/shared/${name}.tsx`, root)), name);
});

test('every canvas screen has a screen file (criterion 2)', () => {
  for (const name of SCREENS) assert.ok(existsSync(new URL(`apps/mobile/src/screens/${name}.tsx`, root)), name);
});

test('the three RSVP pages are web pages hidden in production (criteria 3 and 5)', () => {
  const pages = list('apps/guest-web/src/app/rsvp').filter((file) => String(file).endsWith('page.tsx'));
  assert.equal(pages.length, 3);
  assert.match(read('apps/guest-web/src/app/rsvp/layout.tsx'), /notFound\(\)/);
});

test('ornaments are the artboard SVGs, unchanged (criterion 4)', () => {
  const artboards = list('docs/design/screens').filter((f) => String(f).endsWith('.dc.html')).map((f) => read(`docs/design/screens/${f}`));
  const targets = Object.keys(JSON.parse(read('scripts/ornaments.json')));
  for (const target of targets) {
    const entries = [...read(target).matchAll(/^ {2}(\w+): (".*"),$/gm)];
    assert.ok(entries.length > 0, `${target} has no ornaments`);
    for (const [, name, literal] of entries) {
      assert.ok(artboards.some((board) => board.includes(JSON.parse(literal))), `${name} differs from the canvas`);
    }
  }
});

test('screens and shared pieces take colours and fonts from tokens (criterion 9)', () => {
  const offenders = [];
  for (const folder of ['apps/mobile/src/screens', 'apps/mobile/src/shared']) {
    for (const file of list(folder).map(String).filter((f) => f.endsWith('.tsx'))) {
      const source = read(`${folder}/${file}`);
      if (/['"]#[0-9a-fA-F]{3,8}['"]|rgba?\(|fontFamily:\s*['"]/.test(source)) offenders.push(file);
    }
  }
  assert.deepEqual(offenders, []);
});

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

test('text colour pairs reach 4.5:1 (criterion 8)', () => {
  const source = read('packages/design-tokens/src/tokens.ts');
  const color = (name) => source.match(new RegExp(`\\b${name}: '(#[0-9A-Fa-f]{6})'`))[1];
  const pairs = [
    ['ink', 'canvas'], ['muted', 'canvas'], ['faint', 'canvas'], ['muted', 'surfaceMuted'], ['brand', 'canvas'],
    ['brand', 'brandSoft'], ['canvas', 'brand'], ['canvas', 'selected'], ['headerInk', 'header'],
    ['headerAccent', 'header'], ['success', 'successSoft'], ['goldText', 'goldSoft'], ['info', 'infoSoft'],
    ['onGold', 'goldAccent'],
  ];
  const failures = pairs.filter(([text, ground]) => {
    const [light, dark] = [luminance(color(text)), luminance(color(ground))].sort((a, b) => b - a);
    return (light + 0.05) / (dark + 0.05) < 4.5;
  });
  assert.deepEqual(failures, []);
});
