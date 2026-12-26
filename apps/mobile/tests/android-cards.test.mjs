import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadSource } from './loadSource.mjs';

const mobile = (rel) => new URL(`../${rel}`, import.meta.url);
const load = (rel, stubs) => loadSource(`../src/${rel}`, stubs);

test('Android save-cards enables downloads natively (criteria 6 and 7)', () => {
  const src = readFileSync(mobile('src/cards/save-cards.ts'), 'utf8');
  assert.match(src, /export const canDownload = true/);
  assert.ok(!src.includes('Downloads are not built for Android yet'));
});

test('card-svg-markup builds escaped SVG and 2-page 5x7 print PDF HTML (criteria 4, 5, 7)', () => {
  const wording = load('cards/wording.ts');
  const contentMod = load('cards/card-content.ts', { './wording': wording });
  const layout = load('cards/card-layout.ts');
  const mughal = load('cards/designs/mughal-bagh.ts');
  const catalog = load('cards/designs/catalog.ts', { './mughal-bagh': mughal });
  const qrMod = { qrMatrix: () => [[true, false], [false, true]] };
  const markup = load('cards/card-svg-markup.ts', {
    './card-layout': layout,
    './designs/catalog': catalog,
    './qr-matrix': qrMod,
  });

  const details = {
    ...contentMod.SAMPLE_DETAILS,
    bride: 'Amina <script>alert(1)</script>',
    groom: 'Zaid & Co',
  };
  const card = contentMod.cardContent(details, 'universal', {
    url: 'https://dawat.link/i/amina-zaid',
    label: 'dawat.link/i/amina-zaid',
  });

  const html = markup.buildPrintPdfHtml(card, 'mughal-bagh', {
    frontArtUri: 'data:image/jpeg;base64,AAA',
    backArtUri: 'data:image/jpeg;base64,BBB',
  });

  assert.match(html, /@page\s*\{\s*size:\s*5in 7in;\s*margin:\s*0;\s*\}/);
  assert.equal((html.match(/class="page"/g) ?? []).length, 2);
  assert.ok(!html.includes('<script>alert(1)</script>'), 'raw script tag must be escaped');
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(html.includes('&amp;'));
  assert.ok(html.includes('<path d="M'), 'QR vector path must be rendered');
});

test('card-assets bundles local offline artwork for all dynamic card designs (criterion 4)', () => {
  const src = readFileSync(mobile('src/cards/card-assets.ts'), 'utf8');
  assert.match(src, /export function getLocalCardArt/);
  for (const id of [
    'mughal-bagh',
    'lal-paar',
    'rickshaw-art',
    'jamdani-biye',
    'alpona-biye',
    'golap-bouquet',
    'lily-doves',
    'padma-pond',
    'royal-elephants',
    'stained-glass',
    'golden-tree',
    'navy-monogram',
    'moyur-holud',
  ]) {
    assert.ok(src.includes(`../../assets/cards/${id}/front.jpg`), `missing bundled front art for ${id}`);
  }
});

test('device-storage persists and restores JSON state across simulated restarts (criterion 2)', async () => {
  const backing = new Map();
  const storage = load('lib/device-storage.ts', {
    'react-native': { Platform: { OS: 'android' } },
    '@react-native-async-storage/async-storage': {
      default: {
        getItem: async (k) => backing.get(k) ?? null,
        setItem: async (k, v) => {
          backing.set(k, v);
        },
        removeItem: async (k) => {
          backing.delete(k);
        },
      },
    },
  });

  await storage.writeStoredJson('session_key', { email: 'host@dawat.link', locale: 'bn' });
  const restored = await storage.readStoredJson('session_key');
  assert.deepEqual(restored, { email: 'host@dawat.link', locale: 'bn' });
});

test('app.json has production DawatLink icon, splash, versionCode, and keyboard resize (criteria 1 and 9)', () => {
  const appJson = JSON.parse(readFileSync(mobile('app.json'), 'utf8'));
  assert.equal(appJson.expo.name, 'DawatLink');
  assert.equal(appJson.expo.android.package, 'link.dawat.app');
  assert.ok(appJson.expo.icon, 'expo.icon is required');
  assert.ok(appJson.expo.android.adaptiveIcon?.foregroundImage, 'adaptiveIcon.foregroundImage is required');
  assert.ok(appJson.expo.splash?.image, 'splash.image is required');
  assert.ok(Number(appJson.expo.android.versionCode) >= 2, 'versionCode must be >= 2');
  assert.equal(appJson.expo.android.softwareKeyboardLayoutMode, 'resize');
});
