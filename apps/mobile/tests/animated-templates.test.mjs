import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadSource } from './loadSource.mjs';

const mobile = (rel) => new URL(`../${rel}`, import.meta.url);

test('all 12 GUEST_TEMPLATES have valid animation style and cover art mappings (criterion 1)', () => {
  const catalog = loadSource('../src/lib/templateCatalog.ts');
  const eventCatalog = loadSource('../src/lib/eventCatalog.ts');
  const coversSrc = readFileSync(mobile('src/lib/animationCovers.ts'), 'utf8');

  assert.equal(catalog.GUEST_TEMPLATES.length, 12);
  for (const tpl of catalog.GUEST_TEMPLATES) {
    const animKey = eventCatalog.TEMPLATE_ANIMATIONS[tpl.id];
    assert.ok(animKey, `missing TEMPLATE_ANIMATIONS entry for ${tpl.id}`);
    assert.ok(coversSrc.includes(`${animKey}:`), `missing ANIMATION_COVERS entry for ${animKey}`);
  }
});

test('TemplatesScreen renders GUEST_TEMPLATES and keeps remoteCards/printed commented out (criteria 1, 2, 3)', () => {
  const src = readFileSync(mobile('src/screens/TemplatesScreen.tsx'), 'utf8');
  assert.match(src, /GUEST_TEMPLATES/);
  assert.match(src, /AnimatedCardPreviewModal/);
  assert.match(src, /\/\*[\s\S]*remoteCards[\s\S]*\*\//, 'remoteCards grid block must be commented out, not deleted');
  assert.match(src, /\/\*[\s\S]*printed\.map[\s\S]*\*\//, 'printed.map grid block must be commented out, not deleted');
});

test('AnimatedCardPreviewModal supports onUseTemplate callback (criterion 3)', () => {
  const src = readFileSync(mobile('src/components/AnimatedCardPreviewModal.tsx'), 'utf8');
  assert.match(src, /onUseTemplate\?:\s*\(\)\s*=>\s*void/);
});

test('AnimatedCardPreviewModal fits cover image inside frame without bare absoluteFillObject cropping', () => {
  const src = readFileSync(mobile('src/components/AnimatedCardPreviewModal.tsx'), 'utf8');
  assert.ok(!src.includes('style={StyleSheet.absoluteFillObject}'), 'Image must use explicit 100% width/height style instead of bare absoluteFillObject');
  assert.match(src, /fullStageImage/);
  assert.match(src, /resizeMode="contain"/);
});

test('CreateEventWizard wires onSelectGuestTemplate and CardThumb resolves animated template titles', () => {
  const wizardSrc = readFileSync(mobile('src/screens/CreateEventWizard.tsx'), 'utf8');
  assert.match(wizardSrc, /onSelectGuestTemplate=/);
  const thumbSrc = readFileSync(mobile('src/screens/create/CardThumb.tsx'), 'utf8');
  assert.match(thumbSrc, /GUEST_TEMPLATES/);
  const appSrc = readFileSync(mobile('App.tsx'), 'utf8');
  assert.match(appSrc, /onSignedIn=\{\(user\)\s*=>\s*\{[\s\S]*setStackScreen\('tabs'\)[\s\S]*setActiveTab\('home'\)/);
});

test('PreviewScreen launches AnimatedCardPreviewModal with user draft details (Spec 015)', () => {
  const src = readFileSync(mobile('src/screens/PreviewScreen.tsx'), 'utf8');
  assert.match(src, /AnimatedCardPreviewModal/);
  assert.match(src, /draft\.animStyle/);
});
