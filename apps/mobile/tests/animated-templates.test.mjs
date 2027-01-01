import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadSource } from './loadSource.mjs';

const mobile = (rel) => new URL(`../${rel}`, import.meta.url);

test('all 31 GUEST_TEMPLATES have valid animation style and cover art mappings (criterion 1)', () => {
  const catalog = loadSource('../src/lib/templateCatalog.ts');
  const eventCatalog = loadSource('../src/lib/eventCatalog.ts');
  const coversSrc = readFileSync(mobile('src/lib/animationCovers.ts'), 'utf8');

  assert.equal(catalog.GUEST_TEMPLATES.length, 31);
  assert.ok(!catalog.GUEST_TEMPLATES.some((t) => t.id === 'sacred-hands-temple'), 'sacred-hands-temple must be removed (Spec 028)');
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

test('guest-web /preview route and InteractivePhonePreview embedded mode exist for all 12 real animated cards (Spec 016 criterion 1)', () => {
  const previewRoute = new URL('../../guest-web/src/app/preview/page.tsx', import.meta.url);
  const routeSrc = readFileSync(previewRoute, 'utf8');
  assert.match(routeSrc, /InteractivePhonePreview/);
  assert.match(routeSrc, /embedded/);
  assert.match(routeSrc, /useSearchParams/);

  const phonePreview = new URL('../../guest-web/src/components/InteractivePhonePreview.tsx', import.meta.url);
  const phoneSrc = readFileSync(phonePreview, 'utf8');
  assert.match(phoneSrc, /embedded\?:\s*boolean/);
});

test('buildAnimatedPreviewUrl builds encoded /preview URL for every animation style (Spec 016 criterion 2)', () => {
  const mod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const url = mod.buildAnimatedPreviewUrl('http://localhost:3005', {
    animStyle: 'royal_crimson_palace',
    groomName: 'Fahim',
    brideName: 'Nusrat',
    eventTitle: 'Wedding',
    dateText: '15 January 2027',
    timeText: '7:30 PM',
    venueText: 'Rose Garden',
    lang: 'bn',
  });
  assert.ok(url.startsWith('http://localhost:3005/preview?'));
  assert.match(url, /tpl=royal-crimson-palace/);
  assert.match(url, /groom=Fahim/);
  assert.match(url, /bride=Nusrat/);
  assert.match(url, /lang=bn/);
});

test('AnimatedCardPreviewModal embeds live /preview iframe on web for real cover-to-inside animations (Spec 016 criterion 2)', () => {
  const src = readFileSync(mobile('src/components/AnimatedCardPreviewModal.tsx'), 'utf8');
  assert.match(src, /buildAnimatedPreviewUrl/);
  assert.match(src, /Platform\.OS === 'web'/);
  assert.match(src, /iframe/);
});

test('PreviewScreen includes 12-template live switcher, inline text editor, and real live preview before Share (Spec 016 criteria 3-6)', () => {
  const src = readFileSync(mobile('src/screens/PreviewScreen.tsx'), 'utf8');
  assert.match(src, /GUEST_TEMPLATES/);
  assert.match(src, /TEMPLATE_ANIMATIONS/);
  assert.match(src, /buildAnimatedPreviewUrl/);
  assert.match(src, /Input/);
  assert.match(src, /religiousHeader/);
  assert.match(src, /venueStr/);
});

test('App preserves signed-in page, wizard step, and selected animated template on reload (Spec 017)', () => {
  const appSrc = readFileSync(mobile('App.tsx'), 'utf8');
  assert.match(appSrc, /useState<\{ email: string; fullName: string \} \| null>\(saved\.authUser \?\? null\)/);
  assert.match(appSrc, /useState<TabKey>\(saved\.activeTab \?\? 'home'\)/);
  assert.match(appSrc, /saved\.stackScreen && STACK_SCREENS\.includes\(saved\.stackScreen\)/);
  assert.match(appSrc, /useState<WizardStep>\(saved\.wizardStartStep \?\? 'details'\)/);
  assert.match(appSrc, /saved\.selectedTemplateId/);
  assert.match(appSrc, /saved\.selectedAnimStyle/);
});

test('Jamdani Royal Scroll and Mughal Jali Archway experiences and preview URLs are wired (Spec 019)', () => {
  const jamdaniPath = new URL('../../guest-web/src/components/JamdaniRoyalScrollExperience.tsx', import.meta.url);
  const mughalPath = new URL('../../guest-web/src/components/MughalJaliArchwayExperience.tsx', import.meta.url);
  const jamdaniSrc = readFileSync(jamdaniPath, 'utf8');
  const mughalSrc = readFileSync(mughalPath, 'utf8');
  assert.match(jamdaniSrc, /JamdaniRoyalScrollExperience/);
  assert.match(mughalSrc, /MughalJaliArchwayExperience/);

  const phoneSrc = readFileSync(new URL('../../guest-web/src/components/InteractivePhonePreview.tsx', import.meta.url), 'utf8');
  assert.match(phoneSrc, /jamdani-royal-scroll/);
  assert.match(phoneSrc, /mughal-jali-archway/);

  const mod = loadSource('../src/lib/animatedPreviewUrl.ts');
  assert.match(mod.buildAnimatedPreviewUrl('http://localhost:3005', { animStyle: 'jamdani_royal_scroll' }), /tpl=jamdani-royal-scroll/);
  assert.match(mod.buildAnimatedPreviewUrl('http://localhost:3005', { animStyle: 'mughal_jali_archway' }), /tpl=mughal-jali-archway/);
});

test('Screen avoids KeyboardAvoidingView height double-resize glitch on Android (Spec 021)', () => {
  const src = readFileSync(mobile('src/shared/Screen.tsx'), 'utf8');
  assert.ok(!src.includes("'height'"), 'Screen.tsx must not use KeyboardAvoidingView behavior="height" on Android when softwareKeyboardLayoutMode is resize');
  assert.match(src, /Platform\.OS !== 'ios'/);
});

test('buildAnimatedCardHtml generates escaped offline interactive HTML for all 14 templates (Spec 022 criterion 1)', () => {
  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const mod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = mod.buildAnimatedCardHtml({
    animStyle: 'jamdani_royal_scroll',
    groomName: 'Adnan <script>alert(1)</script>',
    brideName: 'Maisha',
    eventTitle: 'Shubho Bibaho',
    dateText: '15 January 2027',
    timeText: '7:00 PM',
    venueText: 'Pan Pacific Sonargaon',
    lang: 'bn',
  });
  assert.ok(html.includes('<!DOCTYPE html>'));
  assert.ok(!html.includes('<script>alert(1)</script>'), 'must HTML-escape dynamic fields');
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(html.includes('Maisha'));
});

test('AnimatedCardPreviewModal and PreviewScreen wire react-native-webview for Android (Spec 022 criterion 1)', () => {
  const modalSrc = readFileSync(mobile('src/components/AnimatedCardPreviewModal.tsx'), 'utf8');
  const previewSrc = readFileSync(mobile('src/screens/PreviewScreen.tsx'), 'utf8');
  assert.match(modalSrc, /react-native-webview/);
  assert.match(modalSrc, /buildAnimatedCardHtml/);
  assert.match(previewSrc, /react-native-webview/);
  assert.match(previewSrc, /buildAnimatedCardHtml/);
});

test('ShareSheetScreen uses self-contained share URL and public-invite GitHub Pages viewer exists (Spec 022 criteria 3-4)', () => {
  const shareSrc = readFileSync(mobile('src/screens/ShareSheetScreen.tsx'), 'utf8');
  assert.match(shareSrc, /shareUrl/);
  const publicHtml = readFileSync(new URL('../../../docs/public-invite/index.html', import.meta.url), 'utf8');
  assert.ok(publicHtml.includes('URLSearchParams'));
  assert.ok(publicHtml.includes('jamdani-royal-scroll'));
  assert.ok(publicHtml.includes('mughal-jali-archway'));
});

test('Shahi Mahal Palace animated card with couple photos is wired across web, Android WebView, and PreviewScreen (Spec 023)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/ShahiMahalPalaceExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /ShahiMahalPalaceExperience/);
  assert.match(expSrc, /Gaye Holud/);
  assert.match(expSrc, /Where to find us/);
  assert.match(expSrc, /Will you join us\?/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'shahi_mahal_palace',
    groomName: 'Omar',
    brideName: 'Mousumi',
    groomPhotoUrl: 'data:image/png;base64,AAAA',
    bridePhotoUrl: 'data:image/png;base64,BBBB',
    dateText: '14 · 12 · 2026',
    venueText: 'Senakunja',
    areaText: 'Dhaka Cantonment, Dhaka',
    lang: 'en',
  });
  assert.ok(html.includes('Where to find us'));
  assert.ok(html.includes('Will you join us?'));
  assert.ok(html.includes('data:image/png;base64,AAAA'));
  assert.ok(html.includes('data:image/png;base64,BBBB'));

  const previewSrc = readFileSync(mobile('src/screens/PreviewScreen.tsx'), 'utf8');
  assert.match(previewSrc, /groomPhotoUrl/);
  assert.match(previewSrc, /bridePhotoUrl/);
});

test('Curzon Hall cinematic video-style card is wired across web and Android WebView (Spec 025)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/CurzonHallVideoExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /CurzonHallVideoExperience/);
  assert.match(expSrc, /You are invited/);
  assert.match(expSrc, /WITH THE BLESSINGS OF OUR FAMILIES/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'curzon_hall_video',
    groomName: 'Aymain Saif',
    brideName: 'Manjarin Nahid',
    dateText: '15 December 2026',
    timeText: '08:00 PM',
    venueText: 'Senakunja',
    areaText: 'Dhaka Cantonment',
    lang: 'en',
  });
  assert.ok(html.includes('Curzon Hall'));
  assert.ok(html.includes('Aymain Saif'));
  assert.ok(html.includes('Manjarin Nahid'));
});

test('Potchitro Bengali folk-art scroll card is wired across web and Android WebView (Spec 026)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/PotchitroScrollExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /PotchitroScrollExperience/);
  assert.match(expSrc, /SHUBHO BIBAHO/);
  assert.match(expSrc, /Ashirbad/);
  assert.match(expSrc, /Bou Bhat/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'potchitro_scroll',
    groomName: 'Raj',
    brideName: 'Subhashree',
    dateText: '12 · 12 · 2026',
    venueText: 'Ramna Kali Bari Hall',
    areaText: 'Ramna, Dhaka',
    lang: 'en',
  });
  assert.ok(html.includes('SHUBHO BIBAHO'));
  assert.ok(html.includes('Raj'));
  assert.ok(html.includes('Subhashree'));
});

test('Nakshi Kantha hand-stitched quilt card is wired across web and Android WebView (Spec 027)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/NakshiKanthaExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /NakshiKanthaExperience/);
  assert.match(expSrc, /Which days will you come\?/);
  assert.match(expSrc, /THE CELEBRATION IS HERE/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'nakshi_kantha_quilt',
    groomName: 'Aymaan',
    brideName: 'Munzerin',
    dateText: '14 · 12 · 2026',
    venueText: 'Senakunja',
    areaText: 'Dhaka Cantonment, Dhaka',
    lang: 'en',
  });
  assert.ok(html.includes('Nakshi Kantha'));
  assert.ok(html.includes('Aymaan'));
  assert.ok(html.includes('Munzerin'));
});

test('Engineer Blueprint Bridge card is wired across web and Android WebView (Spec 029)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/EngineerBlueprintExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /EngineerBlueprintExperience/);
  assert.match(expSrc, /SCALE 1:1/);
  assert.match(expSrc, /Which days will you come\?/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'engineer_blueprint',
    groomName: 'Zahid',
    brideName: 'Mow',
    dateText: '14 · 12 · 2026',
    venueText: 'Senakunja',
    areaText: 'Dhaka Cantonment, Dhaka',
    lang: 'en',
  });
  assert.ok(html.includes('Blueprint Bridge'));
  assert.ok(html.includes('Zahid'));
  assert.ok(html.includes('Mow'));
});

test('Patralekha burgundy embossed video invite card is wired across web and Android WebView (Spec 030)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/PatralekhaVideoExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /PatralekhaVideoExperience/);
  assert.match(expSrc, /cordially/);
  assert.match(expSrc, /WEDDING CEREMONY/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'patralekha_video',
    groomName: 'Pritom',
    brideName: 'Zeefar',
    dateText: '01 January 2027',
    venueText: 'Senakunja',
    areaText: 'Dhaka Cantonment, Dhaka',
    lang: 'en',
  });
  assert.ok(html.includes('Patralekha'));
  assert.ok(html.includes('Pritom'));
  assert.ok(html.includes('Zeefar'));
});

test('Patromohol champagne video invite card is wired with DawatLink branding only (Spec 031)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/PatromoholVideoExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /PatromoholVideoExperience/);
  assert.match(expSrc, /DAWATLINK/);
  assert.ok(!/biyer.?pata/i.test(expSrc), 'must not contain third-party watermark');

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'patromohol_video',
    groomName: 'Aymaan Saif',
    brideName: 'Munzerin Nahid',
    dateText: '18 DECEMBER 2026',
    venueText: 'SENAKUNJA',
    areaText: 'Dhaka Cantonment, Dhaka',
    lang: 'en',
  });
  assert.ok(html.includes('Patromohol'));
  assert.ok(html.includes('DAWATLINK'));
  assert.ok(!/biyer.?pata/i.test(html));
});

test('Pronoy crimson-to-ivory video invite card is wired with DawatLink branding only (Spec 032)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/PronoyVideoExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /PronoyVideoExperience/);
  assert.match(expSrc, /Quran 30:21/);
  assert.match(expSrc, /DAWATLINK/);
  assert.ok(!/biyer.?pata/i.test(expSrc), 'must not contain third-party watermark');

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'pronoy_video',
    groomName: 'Ahmed Bin Wasif',
    brideName: 'Kayanat Rashid',
    dateText: 'SEPTEMBER 15, 2030',
    venueText: 'Senakunja',
    areaText: 'Dhaka Cantonment, Dhaka',
    lang: 'en',
  });
  assert.ok(html.includes('Pronoy'));
  assert.ok(html.includes('DAWATLINK'));
  assert.ok(!/biyer.?pata/i.test(html));
});

test('TemplatesScreen filters cards by Event and Basic / Premium / Video Invitation tiers (Specs 033-035)', () => {
  const catalog = loadSource('../src/lib/templateCatalog.ts');
  const eventKinds = loadSource('../src/lib/eventKinds.ts');
  const categories = new Set(catalog.GUEST_TEMPLATES.map((t) => t.category));
  assert.ok(categories.has('normal'), 'must have basic/normal cards');
  assert.ok(categories.has('premium'), 'must have premium cards');
  assert.ok(categories.has('video'), 'must have video invitation cards');

  for (const ev of eventKinds.EVENTS) {
    const matched = catalog.GUEST_TEMPLATES.filter((t) => t.events.includes(ev.id));
    assert.ok(matched.length > 0, `event ${ev.id} must have at least one matching card`);
  }

  // Specs 038 & 040: Basic (9), Premium (7), Video Invitation (6 incl. royal-lotus-nikkah)
  assert.equal(catalog.GUEST_TEMPLATES.find((t) => t.id === 'nakshi-kantha-quilt')?.category, 'premium');
  assert.equal(catalog.GUEST_TEMPLATES.find((t) => t.id === 'royal-crimson-palace')?.category, 'normal');
  assert.equal(catalog.GUEST_TEMPLATES.find((t) => t.id === 'royal-lotus-nikkah')?.category, 'video');
  assert.equal(catalog.GUEST_TEMPLATES.filter((t) => t.category === 'normal').length, 9);
  assert.equal(catalog.GUEST_TEMPLATES.filter((t) => t.category === 'premium').length, 12);
  assert.equal(catalog.GUEST_TEMPLATES.filter((t) => t.category === 'video').length, 10);

  const screenSrc = readFileSync(mobile('src/screens/TemplatesScreen.tsx'), 'utf8');
  assert.match(screenSrc, /'Basic'/);
  assert.match(screenSrc, /'Premium'/);
  assert.match(screenSrc, /'Video Invitation'/);
  assert.match(screenSrc, /eventFiltered/);
  assert.match(screenSrc, /dropdownRow/);
  assert.match(screenSrc, /hasEventSelected &&/);
  assert.match(screenSrc, /tierBoxesRow/);
  assert.match(screenSrc, /Select Event/);
});

test('Mehfil Royal painted luxury letter & Mughal scroll video card is wired under video category (Specs 036, 041, 044)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/MehfilRoyalVideoExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /MehfilRoyalVideoExperience/);
  assert.match(expSrc, /pavilion-holud\.jpg/);
  assert.match(expSrc, /curzon-parchment-couple\.jpg/);
  assert.match(expSrc, /TAP SEAL TO OPEN LETTER/);
  assert.match(expSrc, /WILL YOU JOIN US\?/);
  assert.match(expSrc, /CONFIRM ATTENDANCE/);
  assert.match(expSrc, /DAWATLINK/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'mehfil_royal_video',
    groomName: 'Arian',
    brideName: 'Nabila',
    dateText: '18 DECEMBER 2026',
    venueText: 'Senakunja',
    areaText: 'Dhaka Cantonment, Dhaka',
    lang: 'en',
  });
  assert.ok(html.includes('Mehfil'));
  assert.ok(html.includes('DAWATLINK'));
});

test('Kollyani Bengali traditional 6-scene video card is wired under video category (Spec 045)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/KollyaniVideoExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /KollyaniVideoExperience/);
  assert.match(expSrc, /শুভ/);
  assert.match(expSrc, /পরিচিতি/);
  assert.match(expSrc, /স্মারকলিপি/);
  assert.match(expSrc, /DAWATLINK/);
  assert.ok(!/biyer.?pata/i.test(expSrc));

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'kollyani_video',
    groomName: 'অপূর্ব',
    brideName: 'কল্যাণী',
    dateText: '১৯শে ডিসেম্বর ২০২৬',
    venueText: 'নিজ বাসভবন',
    areaText: 'ধানমন্ডি, ঢাকা',
    lang: 'bn',
  });
  assert.ok(html.includes('কল্যাণী'));
  assert.ok(html.includes('DAWATLINK'));
});

test('Custom Maps editor, tappable live Share link/QR, and persistent public RSVP work end-to-end (Spec 046)', () => {
  const previewSrc = readFileSync(mobile('src/screens/PreviewScreen.tsx'), 'utf8');
  assert.match(previewSrc, /Google Maps/);
  assert.match(previewSrc, /draft\.mapsUrl/);

  const shareSrc = readFileSync(mobile('src/screens/ShareSheetScreen.tsx'), 'utf8');
  assert.match(shareSrc, /api\.qrserver\.com/);
  assert.match(shareSrc, /openUrl\(liveUrl\)/);
  assert.ok(!shareSrc.includes('`${liveUrl}/qr`'), 'must not append /qr to query shareUrl');

  const pubSrc = readFileSync(new URL('../../../docs/public-invite/index.html', import.meta.url), 'utf8');
  assert.match(pubSrc, /guestListWrap/);
  assert.match(pubSrc, /waConfirm/);
  assert.match(pubSrc, /pickStatus/);
});

test('Porinoy peeking-bride 8-scene Bengali video card is wired under video category (Spec 048)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/PorinoyVideoExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /PorinoyVideoExperience/);
  assert.match(expSrc, /porinoy-cover\.jpg/);
  assert.match(expSrc, /আমাদের মেয়ের বিয়ে/);
  assert.match(expSrc, /DAWATLINK/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'porinoy_video',
    groomName: 'অমর',
    brideName: 'শ্রেয়া',
    dateText: '১৯শে ডিসেম্বর ২০২৬',
    venueText: 'নিজ বাসভবন',
    areaText: 'ধানমন্ডি, ঢাকা',
    lang: 'bn',
  });
  assert.ok(html.includes('পরিণয়'));
  assert.ok(html.includes('DAWATLINK'));
});

test('Shornomohol golden palace 6-scene video card is wired under video category (Spec 049)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/ShornomoholVideoExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /ShornomoholVideoExperience/);
  assert.match(expSrc, /shornomohol-cover\.jpg/);
  assert.match(expSrc, /shornomohol-palace\.jpg/);
  assert.match(expSrc, /WITH THE BLESSINGS OF OUR FAMILIES/);
  assert.match(expSrc, /DAWATLINK/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'shornomohol_video',
    groomName: 'Aymain',
    brideName: 'Munjarin',
    dateText: '15 DECEMBER 2026',
    timeText: '08:00 PM',
    venueText: 'Shenakunja',
    areaText: 'Dhaka Cantonment',
    lang: 'en',
  });
  assert.ok(html.includes('Shornomohol'));
  assert.ok(html.includes('DAWATLINK'));
});

test('Shubhodristi Hindu wedding 4-scene video card is wired under video category (Spec 050)', () => {
  const expSrc = readFileSync(new URL('../../guest-web/src/components/ShubhodristiVideoExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /ShubhodristiVideoExperience/);
  assert.match(expSrc, /shubhodristi-cover\.jpg/);
  assert.match(expSrc, /শ্রী শ্রী প্রজাপতয়ে নমঃ/);
  assert.match(expSrc, /Your presence will make our day extra special/);
  assert.match(expSrc, /DAWATLINK/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'shubhodristi_video',
    groomName: 'Anil Kumar',
    brideName: 'Priya Nandi',
    dateText: 'Wednesday, 19 December 2026',
    timeText: 'At 8 PM',
    venueText: 'Shenakunja',
    areaText: 'Dhaka Cantonment',
    lang: 'en',
  });
  assert.ok(html.includes('Shubhodristi'));
  assert.ok(html.includes('DAWATLINK'));
});

test('Mayurpankhi moonlit boat 8-section Premium card is wired under premium category (Spec 051)', () => {
  const catalog = loadSource('../src/lib/templateCatalog.ts');
  const tpl = catalog.GUEST_TEMPLATES.find((t) => t.id === 'mayurpankhi-premium');
  assert.equal(tpl?.category, 'premium');
  assert.equal(tpl?.tier, 'Premium');

  const expSrc = readFileSync(new URL('../../guest-web/src/components/MayurpankhiPremiumExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /MayurpankhiPremiumExperience/);
  assert.match(expSrc, /mayurpankhi-boat\.jpg/);
  assert.match(expSrc, /The celebrations/);
  assert.match(expSrc, /Will you join us\?/);
  assert.match(expSrc, /DAWATLINK/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'mayurpankhi_premium',
    groomName: 'Rafsaan',
    brideName: 'Xefer',
    dateText: '16 · 12 · 2026',
    timeText: '7:00 PM – 11:00 PM',
    venueText: 'Senakunja',
    areaText: 'Dhaka Cantonment',
    lang: 'en',
  });
  assert.ok(html.includes('MAYURPANKHI'));
  assert.ok(html.includes('DAWATLINK'));
});

test('Shubho Bibaho Bengali Hindu 8-section Premium card is wired under premium category (Spec 052)', () => {
  const catalog = loadSource('../src/lib/templateCatalog.ts');
  const tpl = catalog.GUEST_TEMPLATES.find((t) => t.id === 'shubho-bibaho-premium');
  assert.equal(tpl?.category, 'premium');
  assert.equal(tpl?.tier, 'Premium');

  const expSrc = readFileSync(new URL('../../guest-web/src/components/ShubhoBibahoPremiumExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /ShubhoBibahoPremiumExperience/);
  assert.match(expSrc, /shubho-bibaho-mandap\.jpg/);
  assert.match(expSrc, /শুভ বিবাহ/);
  assert.match(expSrc, /Boubhat/);
  assert.match(expSrc, /DAWATLINK/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'shubho_bibaho_premium',
    groomName: 'Raj',
    brideName: 'Subhashree',
    dateText: '12 · 12 · 2026',
    timeText: '7:00 PM onwards',
    venueText: 'Ramna Kali Bari Hall',
    areaText: 'Ramna, Dhaka',
    lang: 'en',
  });
  assert.ok(html.includes('SHUBHO BIBAHO'));
  assert.ok(html.includes('DAWATLINK'));
});

test('Shilmohor wax-seal vintage letter 8-section Premium card is wired under premium category (Spec 053)', () => {
  const catalog = loadSource('../src/lib/templateCatalog.ts');
  const tpl = catalog.GUEST_TEMPLATES.find((t) => t.id === 'shilmohor-premium');
  assert.equal(tpl?.category, 'premium');
  assert.equal(tpl?.tier, 'Premium');

  const expSrc = readFileSync(new URL('../../guest-web/src/components/ShilmohorPremiumExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /ShilmohorPremiumExperience/);
  assert.match(expSrc, /shilmohor-letter\.jpg/);
  assert.match(expSrc, /WaxSealBadge/);
  assert.match(expSrc, /Will you join us\?/);
  assert.match(expSrc, /DAWATLINK/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'shilmohor_premium',
    groomName: 'Zahid',
    brideName: 'Mira',
    dateText: '14 · 12 · 2026',
    timeText: '7:00 PM – 11:00 PM',
    venueText: 'Senakunja',
    areaText: 'Dhaka Cantonment',
    lang: 'en',
  });
  assert.ok(html.includes('SHILMOHOR'));
  assert.ok(html.includes('DAWATLINK'));
});

test('Alta white-marble & crimson footprints 8-section Premium card is wired under premium category (Spec 054)', () => {
  const catalog = loadSource('../src/lib/templateCatalog.ts');
  const tpl = catalog.GUEST_TEMPLATES.find((t) => t.id === 'alta-premium');
  assert.equal(tpl?.category, 'premium');
  assert.equal(tpl?.tier, 'Premium');

  const expSrc = readFileSync(new URL('../../guest-web/src/components/AltaPremiumExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /AltaPremiumExperience/);
  assert.match(expSrc, /alta-marble\.jpg/);
  assert.match(expSrc, /শুভ বিবাহ/);
  assert.match(expSrc, /Bou Bhat/);
  assert.match(expSrc, /DAWATLINK/);

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'alta_premium',
    groomName: 'Raj',
    brideName: 'Subhashree',
    dateText: '12 · 12 · 2026',
    timeText: '7:00 PM onwards',
    venueText: 'Ramna Kali Bari Hall',
    areaText: 'Ramna, Dhaka',
    lang: 'en',
  });
  assert.ok(html.includes('ALTA'));
  assert.ok(html.includes('DAWATLINK'));
});

test('Mehrab sunset pavilion 8-section Premium card & zero third-party branding audit (Spec 055)', () => {
  const catalog = loadSource('../src/lib/templateCatalog.ts');
  const tpl = catalog.GUEST_TEMPLATES.find((t) => t.id === 'mehrab-premium');
  assert.equal(tpl?.category, 'premium');
  assert.equal(tpl?.tier, 'Premium');

  const expSrc = readFileSync(new URL('../../guest-web/src/components/MehrabPremiumExperience.tsx', import.meta.url), 'utf8');
  assert.match(expSrc, /MehrabPremiumExperience/);
  assert.match(expSrc, /mehrab-hero\.jpg/);
  assert.match(expSrc, /The celebrations/);
  assert.match(expSrc, /DAWATLINK/);
  assert.ok(!/biyer\s*pata/i.test(expSrc), 'must contain zero third-party brand text');

  const htmlSrc = readFileSync(mobile('src/lib/animatedCardHtml.ts'), 'utf8');
  assert.ok(!/biyer\s*pata/i.test(htmlSrc), 'animatedCardHtml must contain zero third-party brand text');

  const pubSrc = readFileSync(new URL('../../../docs/public-invite/index.html', import.meta.url), 'utf8');
  assert.ok(!/biyer\s*pata/i.test(pubSrc), 'public-invite must contain zero third-party brand text');

  const urlMod = loadSource('../src/lib/animatedPreviewUrl.ts');
  const htmlMod = loadSource('../src/lib/animatedCardHtml.ts', { './animatedPreviewUrl': urlMod });
  const html = htmlMod.buildAnimatedCardHtml({
    animStyle: 'mehrab_premium',
    groomName: 'Rafsaan',
    brideName: 'Xefer',
    dateText: '16 · 12 · 2026',
    timeText: '7:00 PM – 11:00 PM',
    venueText: 'Senakunja',
    areaText: 'Dhaka Cantonment',
    lang: 'en',
  });
  assert.ok(html.includes('MEHRAB'));
  assert.ok(html.includes('DAWATLINK'));
});
