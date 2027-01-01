import { studioTemplateIdFor, type AnimatedPreviewUrlParams } from './animatedPreviewUrl';

interface CardThemeDef {
  id: string;
  name: string;
  mechanism: 'scroll' | 'doors' | 'curtain' | 'envelope';
  bg: string;
  bg2: string;
  cardBg: string;
  ink: string;
  accent: string;
  sealBg: string;
  sealInk: string;
  particle: string;
  coverTagBn: string;
  coverTagEn: string;
  tapBn: string;
  tapEn: string;
  badgeSymbol: string;
}

const THEMES: Record<string, CardThemeDef> = {
  'jamdani-royal-scroll': {
    id: 'jamdani-royal-scroll',
    name: 'Jamdani Royal Scroll',
    mechanism: 'scroll',
    bg: '#3D0810',
    bg2: '#5B0F1A',
    cardBg: '#FAF3E0',
    ink: '#3D0810',
    accent: '#D4AF37',
    sealBg: '#D4AF37',
    sealInk: '#3D0810',
    particle: '✦',
    coverTagBn: 'রাজকীয় জামদানি স্ক্রল',
    coverTagEn: 'Jamdani Royal Scroll',
    tapBn: 'স্ক্রল খুলতে সিলে ক্লিক করুন',
    tapEn: 'Tap Gold Seal to Unroll Scroll',
    badgeSymbol: '⚜️',
  },
  'mughal-jali-archway': {
    id: 'mughal-jali-archway',
    name: 'Mughal Jali Archway',
    mechanism: 'doors',
    bg: '#06211A',
    bg2: '#0F4235',
    cardBg: '#092C23',
    ink: '#F7E7CE',
    accent: '#E6C587',
    sealBg: '#E6C587',
    sealInk: '#06211A',
    particle: '🌼',
    coverTagBn: 'মুঘল শাহী জালি দরজা',
    coverTagEn: 'Mughal Jali Archway',
    tapBn: 'জালি দরজা খুলতে সিলে ক্লিক করুন',
    tapEn: 'Tap Copper Seal to Open Archway',
    badgeSymbol: '🕌',
  },
  'royal-crimson-palace': {
    id: 'royal-crimson-palace',
    name: 'Royal Crimson Palace',
    mechanism: 'curtain',
    bg: '#42050B',
    bg2: '#7A0D18',
    cardBg: '#5B0A13',
    ink: '#FAF0E1',
    accent: '#E8C574',
    sealBg: '#E8C574',
    sealInk: '#42050B',
    particle: '✦',
    coverTagBn: 'রাজকীয় প্রাসাদ আমন্ত্রণ',
    coverTagEn: 'Royal Crimson Palace',
    tapBn: 'পর্দা সরাতে সিলে ক্লিক করুন',
    tapEn: 'Tap Seal to Part Palace Curtains',
    badgeSymbol: '👑',
  },
  'crimson-tulip-olive': {
    id: 'crimson-tulip-olive',
    name: 'Crimson Tulip & Olive Envelope',
    mechanism: 'envelope',
    bg: '#6B7B4E',
    bg2: '#98A776',
    cardBg: '#FCF8F4',
    ink: '#4B3A40',
    accent: '#8B2645',
    sealBg: '#4F5E34',
    sealInk: '#F7F9F1',
    particle: '🌷',
    coverTagBn: 'টিউলিপ ও অলিভ খাম',
    coverTagEn: 'Crimson Tulip Envelope',
    tapBn: 'খাম খুলতে সিলে ক্লিক করুন',
    tapEn: 'Tap Olive Seal to Open',
    badgeSymbol: '🌷',
  },
  'crimson-satin-curtain': {
    id: 'crimson-satin-curtain',
    name: 'Crimson Satin Curtain',
    mechanism: 'curtain',
    bg: '#4B0516',
    bg2: '#7B112B',
    cardBg: '#FAF3E9',
    ink: '#6B0C23',
    accent: '#D6AE68',
    sealBg: '#FAF3E9',
    sealInk: '#6B0C23',
    particle: '🌹',
    coverTagBn: 'সাটিন পর্দা ও আইভরি আর্চ',
    coverTagEn: 'Crimson Satin Curtain',
    tapBn: 'পর্দা সরাতে ট্যাপ করুন',
    tapEn: 'Tap Crest to Part Curtains',
    badgeSymbol: '🎭',
  },
  'paper-cut-gazebo': {
    id: 'paper-cut-gazebo',
    name: 'Paper-Cut Gazebo',
    mechanism: 'doors',
    bg: '#D5C3B0',
    bg2: '#EFE5DA',
    cardBg: '#FBF7F2',
    ink: '#4B382D',
    accent: '#5A6F88',
    sealBg: '#5A6F88',
    sealInk: '#FAF5EE',
    particle: '✦',
    coverTagBn: 'থ্রিডি পেপার-কাট গেজেবো',
    coverTagEn: '3D Paper-Cut Gazebo',
    tapBn: 'আর্চ খুলতে সিলে ট্যাপ করুন',
    tapEn: 'Tap Slate Bow to Open Arch',
    badgeSymbol: '🏛️',
  },
  'bangla-illustrated': {
    id: 'bangla-illustrated',
    name: 'Bangla Illustrated & Wax Seal',
    mechanism: 'envelope',
    bg: '#F2E7D8',
    bg2: '#FBF7F2',
    cardBg: '#FFFDF9',
    ink: '#7A1F2B',
    accent: '#C49A45',
    sealBg: '#8B2230',
    sealInk: '#FDF3E7',
    particle: '❀',
    coverTagBn: 'একটা দাওয়াত আছে',
    coverTagEn: 'You Have an Invitation',
    tapBn: 'সিলটা ছুঁয়ে খুলুন ✦',
    tapEn: 'Tap Wax Seal to Open ✦',
    badgeSymbol: '💌',
  },
  'rose-gold-mughal': {
    id: 'rose-gold-mughal',
    name: 'Rose Gold Mughal Tassel',
    mechanism: 'scroll',
    bg: '#9E3E50',
    bg2: '#C96878',
    cardBg: '#FFF6F4',
    ink: '#7A2738',
    accent: '#E8B4A0',
    sealBg: '#F0C8B8',
    sealInk: '#7A2738',
    particle: '🌸',
    coverTagBn: 'রোজ গোল্ড মুঘল ট্যাসেল',
    coverTagEn: 'Rose Gold Mughal Tassel',
    tapBn: 'খুলতে সিলে ক্লিক করুন',
    tapEn: 'Tap Rose Gold Seal to Open',
    badgeSymbol: '🎀',
  },
  'ever-after-burgundy': {
    id: 'ever-after-burgundy',
    name: 'Ever After Burgundy & Gold',
    mechanism: 'doors',
    bg: '#2F1016',
    bg2: '#4A1C24',
    cardBg: '#3D151D',
    ink: '#F4ECE6',
    accent: '#D4AF7A',
    sealBg: '#D4AF7A',
    sealInk: '#3A141B',
    particle: '✦',
    coverTagBn: 'বার্গান্ডি ভেলভেট পকেটফোল্ড',
    coverTagEn: 'Ever After Burgundy',
    tapBn: 'দরজা খুলতে সিলে ক্লিক করুন',
    tapEn: 'Tap Gold Seal to Open',
    badgeSymbol: '🍷',
  },
  'pearl-arch-linen': {
    id: 'pearl-arch-linen',
    name: 'Pearl Arch & Floral Linen',
    mechanism: 'envelope',
    bg: '#E8DDD0',
    bg2: '#F6F1EA',
    cardBg: '#FFFDFB',
    ink: '#8C2D3A',
    accent: '#C97A84',
    sealBg: '#9E3B47',
    sealInk: '#FFFFFF',
    particle: '🌸',
    coverTagBn: 'পার্ল আর্চ ও ফ্লোরাল লিনেন',
    coverTagEn: 'Pearl Arch & Linen',
    tapBn: 'খাম খুলতে ট্যাপ করুন',
    tapEn: 'Tap Pearl Seal to Open',
    badgeSymbol: '🦪',
  },
  'botanical-curtain-olive': {
    id: 'botanical-curtain-olive',
    name: 'Botanical Curtain & Olive Seal',
    mechanism: 'curtain',
    bg: '#E6D6D8',
    bg2: '#F4E7E9',
    cardBg: '#FCF7F6',
    ink: '#4A3B3D',
    accent: '#5B7044',
    sealBg: '#6E7A4B',
    sealInk: '#FFFFFF',
    particle: '🌿',
    coverTagBn: 'বোটানিক্যাল কার্টেন ও অলিভ সিল',
    coverTagEn: 'Botanical Curtain',
    tapBn: 'পর্দা সরাতে সিলে ক্লিক করুন',
    tapEn: 'Tap Olive Seal to Open',
    badgeSymbol: '🌿',
  },
  'royal-lotus-nikkah': {
    id: 'royal-lotus-nikkah',
    name: 'Royal Lotus Biye',
    mechanism: 'doors',
    bg: '#E8DFD3',
    bg2: '#F5F1EB',
    cardBg: '#FFFDF8',
    ink: '#8B3A3A',
    accent: '#B8925A',
    sealBg: '#B8925A',
    sealInk: '#FFFDF7',
    particle: '🪷',
    coverTagBn: 'রয়্যাল লোটাস বিয়ে',
    coverTagEn: 'Royal Lotus Biye',
    tapBn: 'লোটাস সিলে ট্যাপ করুন ✦',
    tapEn: 'Tap Lotus Seal to Open ✦',
    badgeSymbol: '🪷',
  },
  'lavender-cloud': {
    id: 'lavender-cloud',
    name: 'Lavender Cloud & Wax Seal',
    mechanism: 'envelope',
    bg: '#9E8CC9',
    bg2: '#D8CEF2',
    cardBg: '#FAF6FF',
    ink: '#2B1F47',
    accent: '#6B4EAE',
    sealBg: '#F6CFE0',
    sealInk: '#6E3552',
    particle: '🕊️',
    coverTagBn: 'ল্যাভেন্ডার ক্লাউড ও ওয়াক্স সিল',
    coverTagEn: 'Dreamy Lavender Cloud',
    tapBn: 'খাম খুলতে সিলে ক্লিক করুন',
    tapEn: 'Tap Wax Seal to Open',
    badgeSymbol: '🕊️',
  },
};

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildAnimatedCardHtml(params: AnimatedPreviewUrlParams): string {
  const tplId = studioTemplateIdFor(params.animStyle);
  if (tplId === 'mehrab-premium') {
    return buildMehrabPremiumHtml(params);
  }
  if (tplId === 'alta-premium') {
    return buildAltaPremiumHtml(params);
  }
  if (tplId === 'shilmohor-premium') {
    return buildShilmohorPremiumHtml(params);
  }
  if (tplId === 'shubho-bibaho-premium') {
    return buildShubhoBibahoPremiumHtml(params);
  }
  if (tplId === 'mayurpankhi-premium') {
    return buildMayurpankhiPremiumHtml(params);
  }
  if (tplId === 'shubhodristi-video') {
    return buildShubhodristiVideoHtml(params);
  }
  if (tplId === 'shornomohol-video') {
    return buildShornomoholVideoHtml(params);
  }
  if (tplId === 'porinoy-video') {
    return buildPorinoyVideoHtml(params);
  }
  if (tplId === 'kollyani-video') {
    return buildKollyaniVideoHtml(params);
  }
  if (tplId === 'mehfil-royal-video') {
    return buildMehfilRoyalVideoHtml(params);
  }
  if (tplId === 'pronoy-video') {
    return buildPronoyVideoHtml(params);
  }
  if (tplId === 'patromohol-video') {
    return buildPatromoholVideoHtml(params);
  }
  if (tplId === 'patralekha-video') {
    return buildPatralekhaVideoHtml(params);
  }
  if (tplId === 'engineer-blueprint') {
    return buildEngineerBlueprintHtml(params);
  }
  if (tplId === 'nakshi-kantha-quilt') {
    return buildNakshiKanthaHtml(params);
  }
  if (tplId === 'potchitro-scroll') {
    return buildPotchitroHtml(params);
  }
  if (tplId === 'curzon-hall-video') {
    return buildCurzonHallHtml(params);
  }
  if (tplId === 'shahi-mahal-palace') {
    return buildShahiMahalHtml(params);
  }
  const theme = THEMES[tplId] ?? THEMES['jamdani-royal-scroll']!;
  const lang = params.lang === 'en' ? 'en' : 'bn';
  const groom = escapeHtml(params.groomName?.trim() || (lang === 'bn' ? 'আদনান' : 'Adnan'));
  const bride = escapeHtml(params.brideName?.trim() || (lang === 'bn' ? 'মাইশা' : 'Maisha'));
  const initials = escapeHtml(
    `${(params.groomName?.trim() || 'A')[0]?.toUpperCase() || 'A'} & ${(params.brideName?.trim() || 'M')[0]?.toUpperCase() || 'M'}`
  );
  const eventTitle = escapeHtml(params.eventTitle?.trim() || (lang === 'bn' ? 'শুভ বিবাহ' : 'Wedding Celebration'));
  const headerText = escapeHtml(params.headerText?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم');
  const parentsText = escapeHtml(
    params.parentsText?.trim() ||
      (lang === 'bn'
        ? 'পরিবারের সবার ভালোবাসা ও দোয়াসহ সাদর আমন্ত্রণ'
        : 'Together with our families, we warmly invite you')
  );
  const dateText = escapeHtml(params.dateText?.trim() || (lang === 'bn' ? 'শুক্রবার, ১৫ জানুয়ারি ২০২৭' : 'Friday, 15 January 2027'));
  const timeText = escapeHtml(params.timeText?.trim() || (lang === 'bn' ? 'সন্ধ্যা ৭:৩০' : '7:30 PM'));
  const venueText = escapeHtml(params.venueText?.trim() || 'Rose Garden Convention Hall');
  const areaText = escapeHtml(params.areaText?.trim() || 'Dhaka, Bangladesh');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() && /^https?:\/\//i.test(params.mapsUrl.trim())
      ? params.mapsUrl.trim()
      : `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Dhaka'} ${params.areaText || ''}`.trim())}`
  );

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — ${theme.name}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  html, body { height: 100%; width: 100%; overflow-x: hidden; font-family: Georgia, "Noto Serif Bengali", serif; }
  body {
    background: radial-gradient(circle at 50% 18%, ${theme.accent}33 0%, transparent 52%),
                linear-gradient(170deg, ${theme.bg2} 0%, ${theme.bg} 100%);
    color: ${theme.ink};
    min-height: 100%;
    padding: 12px 12px 28px;
  }
  .topbar {
    display: flex; justify-content: space-between; align-items: center;
    position: sticky; top: 0; z-index: 50; padding-bottom: 8px;
  }
  .pill {
    border: 1px solid ${theme.accent}99; background: rgba(15,10,12,0.72);
    color: #fff; font-size: 11px; font-weight: 700; padding: 5px 11px;
    border-radius: 999px; cursor: pointer; backdrop-filter: blur(6px);
  }
  .pill.hidden { visibility: hidden; opacity: 0; }
  .stage { max-width: 380px; margin: 4px auto 0; position: relative; }
  .cover-title { text-align: center; margin-bottom: 12px; color: #FFF8E7; text-shadow: 0 1px 6px rgba(0,0,0,0.4); }
  .cover-title small { display: block; font-size: 10px; letter-spacing: 2.5px; text-transform: uppercase; color: ${theme.accent}; font-weight: 700; }
  .cover-title strong { font-size: 15px; }

  /* Metallic rollers for scroll templates */
  .roller {
    height: 22px; margin: 0 -8px; border-radius: 999px; position: relative; z-index: 20;
    background: linear-gradient(180deg, #7A5C12 0%, ${theme.accent} 25%, #FFF4C4 48%, ${theme.accent} 72%, #6E510E 100%);
    box-shadow: 0 6px 16px rgba(0,0,0,0.45);
    display: flex; align-items: center; justify-content: space-between; padding: 0 4px;
  }
  .finial { width: 16px; height: 28px; border-radius: 6px; background: linear-gradient(180deg, #6B4E0F, #FFF4C4, #6B4E0F); border: 1px solid #FFF4C4; }
  .tassel { position: absolute; top: 20px; width: 10px; height: 26px; border-radius: 0 0 8px 8px;
    background: linear-gradient(90deg, ${theme.accent}, #FFF4C4, #9A7B23); transform-origin: top center;
    animation: sway 3.8s ease-in-out infinite; }
  .tassel.l { left: 16px; } .tassel.r { right: 16px; animation-delay: -1.6s; }

  /* Hanging lanterns for Mughal Jali */
  .lanterns { display: flex; justify-content: space-between; padding: 0 12px; margin-bottom: -14px; position: relative; z-index: 25; pointer-events: none; }
  .lantern { width: 18px; height: 28px; border-radius: 12px 12px 6px 6px;
    background: linear-gradient(180deg, #FFE6A3, #C88D55); border: 1.5px solid #FFF4D4;
    box-shadow: 0 0 16px ${theme.accent}AA; animation: sway 4.2s ease-in-out infinite; }

  /* Card container */
  .card-shell {
    position: relative; width: 100%; border-radius: ${theme.mechanism === 'doors' ? '160px 160px 22px 22px' : '18px'};
    border: 2px solid ${theme.accent}; background: ${theme.cardBg};
    box-shadow: 0 18px 46px rgba(0,0,0,0.45); overflow: hidden;
    transition: max-height 1.1s cubic-bezier(0.22,1,0.36,1), min-height 0.8s ease;
    min-height: ${theme.mechanism === 'scroll' ? '136px' : '380px'};
    max-height: ${theme.mechanism === 'scroll' ? '140px' : '420px'};
  }
  .card-shell.open { max-height: 2800px; min-height: 480px; }

  /* Cover Overlay (Envelope / Doors / Curtains / Scroll Ribbon) */
  .cover-overlay {
    position: absolute; inset: 0; z-index: 30; display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: opacity 0.6s ease, visibility 0.6s ease;
  }
  .card-shell.open .cover-overlay { pointer-events: none; }
  .panel {
    position: absolute; top: 0; bottom: 0; width: 50%;
    background: linear-gradient(160deg, ${theme.bg2}, ${theme.bg});
    transition: transform 0.95s cubic-bezier(0.22,1,0.36,1), opacity 0.8s ease;
    border-color: ${theme.accent}88;
  }
  .panel.left { left: 0; border-right: 1px solid ${theme.accent}88; transform-origin: left center; }
  .panel.right { right: 0; border-left: 1px solid ${theme.accent}88; transform-origin: right center; }
  .card-shell.open .panel.left { transform: translateX(-102%); opacity: 0.2; }
  .card-shell.open .panel.right { transform: translateX(102%); opacity: 0.2; }

  .flap {
    position: absolute; inset: 0; background: linear-gradient(160deg, ${theme.bg2}, ${theme.bg});
    transition: transform 0.85s ease, opacity 0.7s ease; transform-origin: top center;
  }
  .card-shell.open .flap { transform: scaleY(0.1) translateY(-100%); opacity: 0; }
  .ribbon {
    position: absolute; left: 0; right: 0; top: 50%; height: 20px; transform: translateY(-50%);
    background: linear-gradient(180deg, #8F6D14, #FFF2BD, ${theme.accent}, #75580F);
    transition: opacity 0.5s ease;
  }
  .card-shell.open .ribbon { opacity: 0; }

  .seal {
    position: relative; z-index: 35; width: 88px; height: 88px; border-radius: 50%;
    background: radial-gradient(circle at 30% 28%, #FFF7D6 0%, ${theme.sealBg} 58%, ${theme.bg} 145%);
    border: 2.5px solid #FFF4D2; color: ${theme.sealInk};
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    box-shadow: 0 10px 26px rgba(0,0,0,0.45);
    animation: pulse 2.4s ease-in-out infinite;
    transition: transform 0.5s ease, opacity 0.5s ease;
  }
  .card-shell.open .seal { transform: scale(1.25); opacity: 0; }
  .seal small { font-size: 9.5px; font-weight: 700; }
  .seal b { font-size: 16px; font-style: italic; margin-top: 2px; }

  /* Inside Invitation */
  .inside {
    padding: 26px 18px 24px; text-align: center; opacity: 0; transform: translateY(16px);
    transition: opacity 0.75s ease 0.35s, transform 0.75s ease 0.35s;
  }
  .card-shell.open .inside { opacity: 1; transform: translateY(0); }
  .motif { font-size: 22px; margin-bottom: 6px; }
  .bismillah { font-size: 14px; font-weight: 700; color: ${theme.accent}; letter-spacing: 0.5px; }
  .badge {
    display: inline-block; margin-top: 10px; padding: 4px 14px; border-radius: 999px;
    border: 1px solid ${theme.accent}; background: ${theme.accent}22;
    font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase;
  }
  .names {
    margin: 16px 0; padding: 14px 6px; border-top: 1px solid ${theme.accent}66; border-bottom: 1px solid ${theme.accent}66;
    font-size: 28px; font-weight: 700; font-style: italic; line-height: 1.25;
  }
  .parents { font-size: 12px; opacity: 0.86; line-height: 1.5; margin-bottom: 14px; }
  .date-box {
    border: 1px solid ${theme.accent}88; border-radius: 14px; padding: 12px;
    background: ${theme.accent}14; margin-bottom: 14px;
  }
  .date-box .lbl { font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: ${theme.accent}; font-weight: 700; }
  .date-box .val { font-size: 14px; font-weight: 700; margin-top: 4px; }
  .cd-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 14px 0; }
  .cd-cell {
    border-radius: 12px; padding: 8px 4px; border: 1px solid ${theme.accent}88;
    background: ${theme.bg2}; color: #FFF8E7;
  }
  .cd-cell b { display: block; font-size: 17px; }
  .cd-cell span { font-size: 9px; opacity: 0.85; }
  .ceremony {
    text-align: left; border-radius: 14px; border: 1px solid ${theme.accent}55;
    padding: 10px 12px; margin-bottom: 8px; background: ${theme.accent}10;
  }
  .ceremony h4 { font-size: 13px; color: ${theme.accent}; margin-bottom: 3px; }
  .ceremony p { font-size: 11.5px; opacity: 0.88; line-height: 1.4; }
  .map-btn {
    display: inline-block; margin-top: 8px; padding: 9px 18px; border-radius: 999px;
    background: ${theme.accent}; color: ${theme.sealInk}; font-size: 12px; font-weight: 700;
    text-decoration: none;
  }
  .rsvp {
    margin-top: 16px; border-radius: 16px; border: 1.5px solid ${theme.accent};
    padding: 14px; background: ${theme.bg2}; color: #FFF8E7; text-align: left;
  }
  .rsvp h3 { text-align: center; font-size: 14px; color: ${theme.accent}; margin-bottom: 10px; }
  .rsvp input, .rsvp textarea {
    width: 100%; border-radius: 10px; border: 1px solid ${theme.accent}99;
    padding: 8px 10px; font-size: 12px; margin-bottom: 8px; background: #FFFDF8; color: #221814;
  }
  .rsvp button.submit {
    width: 100%; border: none; border-radius: 10px; padding: 10px; font-size: 12px; font-weight: 700;
    background: ${theme.accent}; color: ${theme.sealInk}; cursor: pointer;
  }
  .tap-hint {
    text-align: center; margin-top: 14px;
  }
  .tap-hint span {
    display: inline-block; padding: 6px 14px; border-radius: 999px;
    background: rgba(15,10,12,0.72); border: 1px solid ${theme.accent}88;
    color: #FFF8E7; font-size: 11px; font-weight: 600; animation: pulse 2.2s infinite;
  }
  .tap-hint.hidden { display: none; }
  #fx { position: fixed; inset: 0; pointer-events: none; z-index: 60; }
  @keyframes sway { 0%,100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
  @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.06); } }
</style>
</head>
<body>
<canvas id="fx"></canvas>
<div class="topbar">
  <button id="replayBtn" class="pill hidden" onclick="replay()">↺ <span id="replayTxt">Replay</span></button>
  <button class="pill" onclick="toggleLang()" id="langBtn">${lang === 'bn' ? 'English' : 'বাংলা'}</button>
</div>

<div class="stage">
  <div class="cover-title" id="coverTitle">
    <small>${escapeHtml(theme.name)}</small>
    <strong id="coverSub">${lang === 'bn' ? theme.coverTagBn : theme.coverTagEn}</strong>
  </div>

  ${theme.mechanism === 'doors' && theme.id === 'mughal-jali-archway' ? '<div class="lanterns"><div class="lantern"></div><div class="lantern"></div></div>' : ''}
  ${theme.mechanism === 'scroll' ? '<div class="roller"><div class="finial"></div><div class="finial"></div><div class="tassel l"></div><div class="tassel r"></div></div>' : ''}

  <div class="card-shell" id="shell">
    <div class="cover-overlay" onclick="openCard()">
      ${
        theme.mechanism === 'doors' || theme.mechanism === 'curtain'
          ? '<div class="panel left"></div><div class="panel right"></div>'
          : '<div class="flap"></div>'
      }
      ${theme.mechanism === 'scroll' ? '<div class="ribbon"></div>' : ''}
      <div class="seal">
        <small id="sealTop">${lang === 'bn' ? 'শুভ বিবাহ' : 'INVITE'}</small>
        <b>${initials}</b>
      </div>
    </div>

    <div class="inside">
      <div class="motif">${theme.badgeSymbol}</div>
      <div class="bismillah">${headerText}</div>
      <div class="badge" id="evBadge">${eventTitle}</div>
      <div class="names">${groom} &amp; ${bride}</div>
      <p class="parents">${parentsText}</p>

      <div class="date-box">
        <div class="lbl" id="stdLbl">${lang === 'bn' ? 'তারিখ ও সময়' : 'SAVE THE DATE'}</div>
        <div class="val">${dateText} · ${timeText}</div>
        <div class="val" style="font-size:12px;opacity:0.85;margin-top:4px;">📍 ${venueText}, ${areaText}</div>
        <a class="map-btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer" id="mapLbl">${lang === 'bn' ? 'ম্যাপে দেখুন' : 'Open Google Maps'}</a>
      </div>

      <div class="cd-grid">
        <div class="cd-cell"><b id="d">00</b><span id="dL">${lang === 'bn' ? 'দিন' : 'Days'}</span></div>
        <div class="cd-cell"><b id="h">00</b><span id="hL">${lang === 'bn' ? 'ঘণ্টা' : 'Hours'}</span></div>
        <div class="cd-cell"><b id="m">00</b><span id="mL">${lang === 'bn' ? 'মিনিট' : 'Mins'}</span></div>
        <div class="cd-cell"><b id="s">00</b><span id="sL">${lang === 'bn' ? 'সেকেন্ড' : 'Secs'}</span></div>
      </div>

      <div class="ceremony">
        <h4 id="c1T">${lang === 'bn' ? '🌼 গায়ে হলুদ' : '🌼 Gaye Holud'}</h4>
        <p>${dateText} · ${venueText}</p>
      </div>
      <div class="ceremony">
        <h4 id="c2T">${lang === 'bn' ? '💍 শুভ বিবাহ ও আকদ' : '💍 Wedding &amp; Akdh'}</h4>
        <p>${dateText} · ${timeText} · ${venueText}, ${areaText}</p>
      </div>
      <div class="ceremony">
        <h4 id="c3T">${lang === 'bn' ? '✨ বৌভাত / রিসেপশন' : '✨ Walima / Reception'}</h4>
        <p>${dateText} · ${venueText}, ${areaText}</p>
      </div>

      <div class="rsvp">
        <h3 id="rsvpT">${lang === 'bn' ? 'উপস্থিতি নিশ্চিত করুন (RSVP)' : 'Confirm Your RSVP'}</h3>
        <form id="rsvpForm" onsubmit="submitRsvp(event)">
          <input id="rName" required placeholder="${lang === 'bn' ? 'আপনার নাম *' : 'Your Name *'}" />
          <input id="rCount" type="number" min="1" max="12" value="2" />
          <textarea id="rMsg" rows="2" placeholder="${lang === 'bn' ? 'দোয়া ও শুভেচ্ছা...' : 'Blessings & wishes...'}"></textarea>
          <button type="submit" class="submit" id="rBtn">${lang === 'bn' ? 'পাঠিয়ে দিন ✓' : 'Confirm RSVP ✓'}</button>
        </form>
        <div id="rDone" style="display:none;text-align:center;padding:8px 0;font-size:12px;"></div>
      </div>
    </div>
  </div>

  ${theme.mechanism === 'scroll' ? '<div class="roller"><div class="finial"></div><div class="finial"></div></div>' : ''}

  <div class="tap-hint" id="tapHint"><span id="tapTxt">${lang === 'bn' ? theme.tapBn : theme.tapEn}</span></div>
</div>

<script>
  var L = '${lang}';
  var isOpen = false;
  function openCard() {
    if (isOpen) return;
    isOpen = true;
    document.getElementById('shell').classList.add('open');
    document.getElementById('coverTitle').style.display = 'none';
    document.getElementById('tapHint').classList.add('hidden');
    document.getElementById('replayBtn').classList.remove('hidden');
    confetti();
  }
  function replay() {
    isOpen = false;
    document.getElementById('shell').classList.remove('open');
    document.getElementById('coverTitle').style.display = 'block';
    document.getElementById('tapHint').classList.remove('hidden');
    document.getElementById('replayBtn').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function toggleLang() {
    L = L === 'bn' ? 'en' : 'bn';
    document.getElementById('langBtn').textContent = L === 'bn' ? 'English' : 'বাংলা';
    document.getElementById('coverSub').textContent = L === 'bn' ? '${theme.coverTagBn}' : '${theme.coverTagEn}';
    document.getElementById('tapTxt').textContent = L === 'bn' ? '${theme.tapBn}' : '${theme.tapEn}';
    document.getElementById('stdLbl').textContent = L === 'bn' ? 'তারিখ ও সময়' : 'SAVE THE DATE';
    document.getElementById('mapLbl').textContent = L === 'bn' ? 'ম্যাপে দেখুন' : 'Open Google Maps';
    document.getElementById('dL').textContent = L === 'bn' ? 'দিন' : 'Days';
    document.getElementById('hL').textContent = L === 'bn' ? 'ঘণ্টা' : 'Hours';
    document.getElementById('mL').textContent = L === 'bn' ? 'মিনিট' : 'Mins';
    document.getElementById('sL').textContent = L === 'bn' ? 'সেকেন্ড' : 'Secs';
    document.getElementById('c1T').textContent = L === 'bn' ? '🌼 গায়ে হলুদ' : '🌼 Gaye Holud';
    document.getElementById('c2T').textContent = L === 'bn' ? '💍 শুভ বিবাহ ও আকদ' : '💍 Wedding & Akdh';
    document.getElementById('c3T').textContent = L === 'bn' ? '✨ বৌভাত / রিসেপশন' : '✨ Walima / Reception';
    document.getElementById('rsvpT').textContent = L === 'bn' ? 'উপস্থিতি নিশ্চিত করুন (RSVP)' : 'Confirm Your RSVP';
    document.getElementById('rBtn').textContent = L === 'bn' ? 'পাঠিয়ে দিন ✓' : 'Confirm RSVP ✓';
  }
  function submitRsvp(e) {
    e.preventDefault();
    var n = document.getElementById('rName').value.trim();
    var c = document.getElementById('rCount').value || '2';
    document.getElementById('rsvpForm').style.display = 'none';
    var d = document.getElementById('rDone');
    d.style.display = 'block';
    d.textContent = L === 'bn'
      ? 'জাযাকাল্লাহু খাইরান! প্রিয় ' + n + ', ' + c + ' জন অতিথির উপস্থিতি নিশ্চিত হয়েছে।'
      : 'Thank you ' + n + '! RSVP confirmed for ' + c + ' guest(s).';
    confetti();
  }
  function tick() {
    var diff = Math.max(0, new Date('2027-01-15T19:00:00+06:00').getTime() - Date.now());
    document.getElementById('d').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    document.getElementById('h').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    document.getElementById('m').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    document.getElementById('s').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  }
  tick(); setInterval(tick, 1000);
  function confetti() {
    var c = document.getElementById('fx');
    var ctx = c.getContext('2d');
    c.width = window.innerWidth; c.height = window.innerHeight;
    var cols = ['${theme.accent}', '#FFF5C8', '#FAF3E0', '${theme.bg2}'];
    var ps = [];
    for (var i = 0; i < 48; i++) {
      ps.push({ x: c.width / 2, y: c.height * 0.35, vx: (Math.random() - 0.5) * 12, vy: Math.random() * -10 - 2, s: Math.random() * 6 + 4, col: cols[i % cols.length], a: 1 });
    }
    var f = 0;
    function step() {
      ctx.clearRect(0, 0, c.width, c.height);
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.28; p.a -= 0.012;
        ctx.globalAlpha = Math.max(0, p.a); ctx.fillStyle = p.col;
        ctx.fillRect(p.x, p.y, p.s, p.s * 0.6);
      }
      if (++f < 90) requestAnimationFrame(step); else ctx.clearRect(0, 0, c.width, c.height);
    }
    step();
  }
</script>
</body>
</html>`;
}

function safeImgSrc(raw?: string): string | null {
  const s = raw?.trim();
  if (!s) return null;
  if (/^(data:image\/|https?:\/\/|file:\/\/)/i.test(s)) return escapeHtml(s);
  return null;
}

function buildShahiMahalHtml(params: AnimatedPreviewUrlParams): string {
  const lang = params.lang === 'bn' ? 'bn' : 'en';
  const groom = escapeHtml(params.groomName?.trim() || 'Omar');
  const bride = escapeHtml(params.brideName?.trim() || 'Mousumi');
  const header = escapeHtml(params.headerText?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ');
  const parents = escapeHtml(params.parentsText?.trim() || 'Mr. Yusuf Rahman & Mrs. Amina Rahman');
  const dateText = escapeHtml(params.dateText?.trim() || '14 · 12 · 2026');
  const timeText = escapeHtml(params.timeText?.trim() || '7 PM – 11 PM');
  const venue = escapeHtml(params.venueText?.trim() || 'Senakunja');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment, Dhaka');
  const groomImg = safeImgSrc(params.groomPhotoUrl);
  const brideImg = safeImgSrc(params.bridePhotoUrl);
  const mapsHref = escapeHtml(`https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Senakunja'} ${params.areaText || 'Dhaka'}`)}`);

  const groomAvatar = groomImg
    ? `<img src="${groomImg}" alt="${groom}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`
    : `<div class="mono">${escapeHtml((params.groomName?.trim() || 'O')[0]?.toUpperCase() || 'O')}</div>`;
  const brideAvatar = brideImg
    ? `<img src="${brideImg}" alt="${bride}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`
    : `<div class="mono">${escapeHtml((params.brideName?.trim() || 'M')[0]?.toUpperCase() || 'M')}</div>`;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Shahi Mahal Palace</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; min-height: 100%; font-family: Georgia, "Noto Serif Bengali", serif; background: #F5EAD3; color: #3B261C; overflow-x: hidden; }
  .hero {
    min-height: 520px; padding: 22px 18px 20px; text-align: center; color: #FFF8EC;
    background: radial-gradient(circle at 50% 72%, rgba(244,193,104,0.42) 0%, rgba(16,38,74,0.92) 55%, #07142C 100%);
    display: flex; flex-direction: column; justify-content: space-between; position: relative;
  }
  .hero-arch {
    margin: 18px auto 6px; width: 220px; height: 150px; border-radius: 110px 110px 8px 8px;
    border: 2px solid rgba(235,204,136,0.75);
    background: radial-gradient(circle at 50% 65%, rgba(255,222,150,0.42), rgba(255,244,218,0.12) 60%, transparent 100%);
    display: flex; align-items: flex-end; justify-content: center; padding-bottom: 14px;
    box-shadow: 0 0 36px rgba(242,193,98,0.32);
  }
  .hero-lbl { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; opacity: 0.9; }
  .hero-names { font-size: 34px; font-style: italic; font-weight: 600; margin-top: 6px; text-shadow: 0 2px 10px rgba(0,0,0,0.5); }
  .hero-names span { color: #E5BC66; }
  .hero-date { margin-top: 10px; font-size: 13px; letter-spacing: 2.5px; color: #FFF5DE; }
  .hero-venue { margin-top: 4px; font-size: 13px; opacity: 0.92; }
  .scroll-cue { font-size: 10px; letter-spacing: 3px; opacity: 0.85; margin-top: 10px; animation: bob 5.5s ease-in-out infinite; }
  .sec { padding: 22px 14px; text-align: center; }
  .frame-outer { border: 1px solid #D8C5A0; border-radius: 22px; background: #FAF3E3; padding: 6px; box-shadow: 0 6px 20px rgba(59,38,28,0.06); }
  .frame-inner { border: 1px solid #E2D2B2; border-radius: 17px; padding: 22px 16px; }
  .medallion { width: 54px; height: 54px; border-radius: 50%; margin: -44px auto 10px; border: 2px solid #D8C5A0; background: radial-gradient(circle, #C93B52 22%, #2E6B47 58%, #8B1E24 100%); box-shadow: 0 4px 12px rgba(0,0,0,0.12); }
  .bismillah { font-size: 19px; color: #8B1E24; font-weight: 700; }
  .sub-uc { font-size: 9.5px; letter-spacing: 2.2px; text-transform: uppercase; color: #B5924E; font-weight: 700; margin-top: 6px; }
  .photos { display: flex; justify-content: center; align-items: center; gap: 16px; margin: 16px 0; }
  .avatar-wrap { width: 76px; height: 76px; border-radius: 50%; border: 2px solid #C5A467; padding: 3px; background: #EFE3CA; overflow: hidden; }
  .mono { width: 100%; height: 100%; border-radius: 50%; background: rgba(139,30,36,0.1); color: #8B1E24; display: flex; align-items: center; justify-content: center; font-size: 22px; font-style: italic; font-weight: 700; }
  .script-name { font-size: 28px; font-style: italic; color: #8B1E24; margin-top: 8px; }
  .muted { font-size: 12px; color: #7A6A58; margin-top: 4px; }
  .tabs { display: flex; background: #FBF6EA; border: 1px solid #E2D3B5; border-radius: 999px; padding: 4px; max-width: 300px; margin: 14px auto; }
  .tab { flex: 1; border: none; background: transparent; padding: 8px 6px; border-radius: 999px; font-size: 11.5px; font-weight: 700; color: #6A5A4A; cursor: pointer; }
  .tab.active { background: #8B1E24; color: #fff; }
  .map-btn { display: inline-block; margin-top: 14px; background: #8B1E24; color: #fff; padding: 10px 22px; border-radius: 999px; font-size: 12px; font-weight: 700; text-decoration: none; }
  .rsvp-in { width: 100%; border: 1px solid #DFCFAE; background: #FFFBF2; border-radius: 12px; padding: 10px 12px; font-size: 12px; margin-top: 10px; color: #3B261C; }
  .rsvp-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 10px; }
  .rsvp-opt { border: 1px solid #DFCFAE; background: #FFFBF2; color: #5C4C3D; border-radius: 10px; padding: 8px 4px; font-size: 11px; font-weight: 700; cursor: pointer; }
  .rsvp-opt.active { background: #8B1E24; border-color: #8B1E24; color: #fff; }
  .night-footer { background: #14122B; color: #FFF8EC; padding: 34px 18px 26px; text-align: center; margin-top: 16px; }
  .wa-btn { display: inline-block; background: #1FA356; color: #fff; padding: 10px 18px; border-radius: 999px; font-size: 12px; font-weight: 700; border: none; margin: 10px 4px 0; cursor: pointer; }
  .cp-btn { display: inline-block; background: transparent; color: #fff; padding: 10px 18px; border-radius: 999px; font-size: 12px; font-weight: 700; border: 1px solid rgba(255,255,255,0.35); margin: 10px 4px 0; cursor: pointer; }
  @keyframes bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(2px)} }
</style>
</head>
<body>
  <!-- 1. HERO COVER -->
  <section class="hero">
    <div>
      <div class="hero-lbl">${lang === 'bn' ? 'শুভ বিবাহের আমন্ত্রণ' : 'THE WEDDING OF'}</div>
      <div class="hero-names">${groom} <span>&amp;</span> ${bride}</div>
      <div class="hero-date">${dateText}</div>
      <div class="hero-venue">${venue} · ${area}</div>
    </div>
    <div class="hero-arch"><span style="font-size:26px;">🕌 ✨ 🪔</span></div>
    <div class="scroll-cue">${lang === 'bn' ? 'নিচে স্ক্রল করুন ∨' : 'SCROLL ∨'}</div>
  </section>

  <!-- 2. BISMILLAH & COUPLE PHOTOS -->
  <section class="sec" style="padding-top:34px;">
    <div class="frame-outer"><div class="frame-inner">
      <div class="medallion"></div>
      <div class="bismillah">${header}</div>
      <div class="sub-uc">BISMILLAHIR RAHMANIR RAHIM</div>
      <p class="muted" style="font-style:italic;margin-top:8px;">${lang === 'bn' ? 'পরিবারের সবার দোয়া ও ভালোবাসাসহ' : 'With the blessings of our families'}</p>
      <div class="photos">
        <div><div class="avatar-wrap">${groomAvatar}</div><div class="sub-uc">${lang === 'bn' ? 'বর' : 'Groom'}</div></div>
        <div style="font-size:22px;color:#C5A467;font-style:italic;">&amp;</div>
        <div><div class="avatar-wrap">${brideAvatar}</div><div class="sub-uc">${lang === 'bn' ? 'কনে' : 'Bride'}</div></div>
      </div>
      <div class="script-name">${groom}</div>
      <div class="muted">${parents}</div>
      <div style="font-size:20px;color:#C5A467;margin:6px 0;">&amp;</div>
      <div class="script-name">${bride}</div>
    </div></div>
  </section>

  <!-- 3. THE CELEBRATIONS -->
  <section class="sec">
    <div class="sub-uc">${lang === 'bn' ? 'প্রতিটি আনন্দঘন দিন আপনার সাথে' : 'EVERY DAY WE WOULD LOVE TO SHARE WITH YOU'}</div>
    <h2 style="font-size:26px;font-weight:500;margin-top:4px;">${lang === 'bn' ? 'অনুষ্ঠানসূচি' : 'The celebrations'}</h2>
    <div class="tabs">
      <button class="tab active" onclick="pickTab('holud',this)">${lang === 'bn' ? 'গায়ে হলুদ' : 'Gaye Holud'}</button>
      <button class="tab" onclick="pickTab('wedding',this)">${lang === 'bn' ? 'বিবাহ' : 'Wedding'}</button>
      <button class="tab" onclick="pickTab('reception',this)">${lang === 'bn' ? 'রিসেপশন' : 'Reception'}</button>
    </div>
    <div class="frame-outer"><div class="frame-inner" id="tabBox">
      <div class="sub-uc" id="tabDate">SATURDAY, 12 DECEMBER 2026</div>
      <div style="margin-top:10px;font-size:20px;color:#8B1E24;" id="tabVenue">${venue}</div>
      <div class="muted" id="tabArea">${area}</div>
    </div></div>
  </section>

  <!-- 4. WHERE TO FIND US -->
  <section class="sec">
    <div class="sub-uc">${lang === 'bn' ? 'দিকনির্দেশনা' : 'TAP FOR DIRECTIONS'}</div>
    <h2 style="font-size:26px;font-weight:500;margin-top:4px;margin-bottom:14px;">Where to find us</h2>
    <div class="frame-outer"><div class="frame-inner">
      <div class="sub-uc" style="color:#8B1E24;">WEDDING</div>
      <p style="font-size:13px;margin-top:6px;">${dateText} · ${timeText}</p>
      <div style="font-size:26px;margin:8px 0;color:#8B1E24;">📍</div>
      <h3 style="font-size:22px;color:#8B1E24;font-weight:500;">${venue}</h3>
      <div class="muted">${area}</div>
      <a class="map-btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">${lang === 'bn' ? 'গুগল ম্যাপে দেখুন' : 'Open in Google Maps'}</a>
    </div></div>
  </section>

  <!-- 5. WILL YOU JOIN US? RSVP -->
  <section class="sec" style="padding-top:30px;">
    <div class="frame-outer"><div class="frame-inner">
      <div class="medallion"></div>
      <h2 style="font-size:26px;color:#8B1E24;font-weight:500;">Will you join us?</h2>
      <p class="muted">${lang === 'bn' ? 'আপনার উপস্থিতি নিচে নিশ্চিত করুন।' : 'Will you celebrate with us? Let us know below.'}</p>
      <form id="rf" onsubmit="sendRsvp(event)">
        <input id="rn" class="rsvp-in" required placeholder="${lang === 'bn' ? 'আপনার নাম' : 'Your name'}" />
        <input id="rp" class="rsvp-in" placeholder="${lang === 'bn' ? 'ফোন নম্বর' : 'Phone number'}" />
        <div class="rsvp-row">
          <button type="button" class="rsvp-opt active" onclick="pickRsvp(this)">Joining</button>
          <button type="button" class="rsvp-opt" onclick="pickRsvp(this)">Maybe</button>
          <button type="button" class="rsvp-opt" onclick="pickRsvp(this)">Can't make it</button>
        </div>
        <button type="submit" class="map-btn" style="border:none;width:100%;cursor:pointer;">${lang === 'bn' ? 'উত্তর পাঠান' : 'Send Reply'}</button>
      </form>
      <div id="rd" style="display:none;margin-top:12px;color:#8B1E24;font-weight:700;font-size:13px;"></div>
    </div></div>
  </section>

  <!-- 6. MIDNIGHT ROYAL FOOTER & FINALE -->
  <footer class="night-footer">
    <p style="font-style:italic;font-size:13px;opacity:0.9;max-width:280px;margin:0 auto;">Your prayers, your laughter, and your presence are the best gifts we could ask for.</p>
    <div class="hero-names" style="font-size:28px;margin-top:14px;">${groom} <span>&amp;</span> ${bride}</div>
    <div style="margin-top:12px;">
      <button type="button" class="wa-btn" onclick="window.open('https://wa.me/?text='+encodeURIComponent('${groom} & ${bride} Wedding Invitation'),'_blank')">Send on WhatsApp</button>
      <button type="button" class="cp-btn" onclick="this.textContent='Copied ✓'">Copy link</button>
    </div>
    <div class="hero-arch" style="margin-top:20px;height:120px;"><span style="font-size:24px;">🕌 ✨ 🪔</span></div>
  </footer>

<script>
  var TABS = {
    holud: { d: 'SATURDAY, 12 DECEMBER 2026', v: 'Rahman Bari Rooftop', a: 'Dhanmondi, Dhaka' },
    wedding: { d: '${dateText}', v: '${venue}', a: '${area}' },
    reception: { d: 'WEDNESDAY, 16 DECEMBER 2026', v: '${venue}', a: '${area}' }
  };
  function pickTab(k, btn) {
    document.querySelectorAll('.tab').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    document.getElementById('tabDate').textContent = TABS[k].d;
    document.getElementById('tabVenue').textContent = TABS[k].v;
    document.getElementById('tabArea').textContent = TABS[k].a;
  }
  function pickRsvp(btn) {
    document.querySelectorAll('.rsvp-opt').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
  }
  function sendRsvp(e) {
    e.preventDefault();
    var n = document.getElementById('rn').value.trim();
    document.getElementById('rf').style.display = 'none';
    var d = document.getElementById('rd');
    d.style.display = 'block';
    d.textContent = 'Thank you ' + n + '! Your reply has been received.';
  }
</script>
</body>
</html>`;
}

function buildCurzonHallHtml(params: AnimatedPreviewUrlParams): string {
  const lang = params.lang === 'bn' ? 'bn' : 'en';
  const groom = escapeHtml(params.groomName?.trim() || 'Aymain Saif');
  const bride = escapeHtml(params.brideName?.trim() || 'Manjarin Nahid');
  const parents = escapeHtml(params.parentsText?.trim() || 'MR. YUSUF RAHMAN & MRS. AMINA RAHMAN');
  const dateText = escapeHtml(params.dateText?.trim() || '15 DECEMBER 2026');
  const timeText = escapeHtml(params.timeText?.trim() || '08:00 PM');
  const venue = escapeHtml(params.venueText?.trim() || 'Senakunja');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment, Dhaka');

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>Curzon Hall — ${groom} &amp; ${bride}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; font-family: Georgia, "Noto Serif Bengali", serif; background: #2B120C; color: #3D2216; }
  .stage { position: relative; width: 100%; height: 100%; overflow: hidden; }
  .layer { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 28px; }
  .parchment { background: radial-gradient(circle at 50% 40%, #FAF0D7 0%, #EAD4AC 100%); }
  .courtyard {
    background: linear-gradient(180deg, #E8B078 0%, #C75B39 45%, #7A231D 100%);
    z-index: 20; transition: transform 1s ease-in-out, opacity 1s ease-in-out; transform-origin: top left;
  }
  .courtyard.peel { transform: translate(-105%, -18%) rotate(-14deg) scale(0.92); opacity: 0; pointer-events: none; }
  .doors { position: absolute; inset: 0; z-index: 30; display: flex; cursor: pointer; }
  .doors.open { pointer-events: none; }
  .door { width: 50%; height: 100%; background: linear-gradient(180deg, #D98E54 0%, #9E2B22 52%, #5A1412 100%); position: relative; transition: transform 1.2s ease-in-out; }
  .door.l { border-right: 1px solid #F3D89A88; }
  .door.r { border-left: 1px solid #F3D89A88; }
  .doors.open .door.l { transform: translateX(-102%); }
  .doors.open .door.r { transform: translateX(102%); }
  .ribbon { position: absolute; left: 0; right: 0; top: 50%; height: 42px; transform: translateY(-50%); background: linear-gradient(180deg, #5A0B12, #9E1B24 35%, #751118 70%, #48070D); }
  .play-btn {
    position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); z-index: 40;
    width: 78px; height: 78px; border-radius: 50%; border: 2px solid #F3D89A;
    background: rgba(94,14,21,0.95); color: #FFF4D6; font-size: 28px; cursor: pointer;
    box-shadow: 0 12px 30px rgba(0,0,0,0.6);
  }
  .doors.open .play-btn { opacity: 0; pointer-events: none; }
  .scene { display: none; animation: fadeUp 0.8s ease both; max-width: 280px; }
  .scene.active { display: block; }
  .names { font-size: 30px; font-style: italic; font-weight: 700; color: #6E1D1E; line-height: 1.25; }
  .amp { font-size: 22px; font-style: italic; color: #9C6E32; margin: 6px 0; }
  .uc { font-size: 10px; letter-spacing: 2.2px; text-transform: uppercase; font-weight: 700; color: #5C3A28; }
  .top-pill { position: absolute; top: 12px; left: 12px; z-index: 45; background: rgba(0,0,0,0.45); color: #fff; font-size: 11px; font-weight: 700; padding: 4px 12px; border-radius: 999px; }
  .bar {
    position: absolute; left: 12px; right: 12px; bottom: 12px; z-index: 45;
    display: flex; align-items: center; gap: 8px; padding: 7px 12px; border-radius: 999px;
    background: rgba(0,0,0,0.58); color: #fff;
  }
  .bar button { border: none; background: rgba(255,255,255,0.18); color: #fff; width: 26px; height: 26px; border-radius: 50%; cursor: pointer; font-size: 12px; }
  .track { flex: 1; height: 5px; border-radius: 999px; background: rgba(255,255,255,0.28); overflow: hidden; }
  .fill { height: 100%; width: 0%; background: #F3D89A; border-radius: 999px; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
<div class="stage">
  <div class="top-pill">Curzon Hall</div>

  <div class="layer parchment">
    <div class="scene" id="sNames">
      <div style="font-size:28px;margin-bottom:8px;">🕊️ 🕊️</div>
      <div class="names">${groom}</div>
      <div class="amp">&amp;</div>
      <div class="names">${bride}</div>
    </div>
    <div class="scene" id="sFamily">
      <div class="uc">WITH THE BLESSINGS OF OUR FAMILIES</div>
      <div class="uc" style="color:#8C2626;margin-top:14px;">GROOM'S FAMILY</div>
      <p style="font-size:13px;font-weight:700;margin-top:4px;">${parents}</p>
      <p style="font-size:11px;font-style:italic;margin-top:16px;color:#5C3A28;">MAY THIS WEDDING BE A LIGHT UPON YOU AND A SHELTER FOR YEARS TO COME.</p>
    </div>
    <div class="scene" id="sVenue">
      <div style="font-size:28px;margin-bottom:6px;">💍</div>
      <div class="uc">YOUR BLESSING IS THE GIFT WE HOLD DEAREST</div>
      <div style="font-size:20px;font-weight:700;color:#6E1D1E;margin-top:12px;">${dateText}</div>
      <div style="font-size:14px;font-weight:700;margin-top:4px;">${timeText}</div>
      <div style="font-size:18px;font-weight:700;color:#6E1D1E;margin-top:12px;">${venue}</div>
      <div style="font-size:12px;color:#5C3A28;margin-top:2px;">${area}</div>
    </div>
  </div>

  <div class="layer courtyard" id="courtyard">
    <div style="background:rgba(255,248,235,0.88);padding:14px 20px;border-radius:16px;">
      <p style="font-size:17px;font-weight:700;color:#4E2318;">You are invited<br/>to the wedding of</p>
    </div>
    <div style="margin-top:46px;font-size:32px;">🚗💐</div>
    <div style="margin-top:6px;background:rgba(78,24,24,0.85);color:#FFF3D4;padding:4px 14px;border-radius:999px;font-size:11px;font-style:italic;">Just Married ✦</div>
  </div>

  <div class="doors" id="doors" onclick="startVideo()">
    <div class="door l"><div class="ribbon"></div></div>
    <div class="door r"><div class="ribbon"></div></div>
    <button class="play-btn" type="button" onclick="event.stopPropagation();startVideo();">▶</button>
  </div>

  <div class="bar">
    <button type="button" id="ppBtn" onclick="togglePlay()">▶</button>
    <div class="track"><div class="fill" id="fill"></div></div>
    <button type="button" onclick="replay()">↺</button>
  </div>
</div>
<script>
  var TOTAL = 26000, elapsed = 0, playing = false, last = 0;
  function render() {
    document.getElementById('fill').style.width = Math.min(100, (elapsed / TOTAL) * 100) + '%';
    document.getElementById('doors').classList.toggle('open', elapsed >= 300);
    document.getElementById('courtyard').classList.toggle('peel', elapsed >= 8500);
    document.getElementById('sNames').classList.toggle('active', elapsed >= 8800 && elapsed < 15000);
    document.getElementById('sFamily').classList.toggle('active', elapsed >= 15000 && elapsed < 20500);
    document.getElementById('sVenue').classList.toggle('active', elapsed >= 20500);
    document.getElementById('ppBtn').textContent = playing ? '❚❚' : '▶';
  }
  function loop(now) {
    if (!playing) return;
    elapsed += (now - last); last = now;
    if (elapsed >= TOTAL) { elapsed = TOTAL; playing = false; }
    render();
    if (playing) requestAnimationFrame(loop);
  }
  function startVideo() { if (elapsed >= TOTAL) elapsed = 0; playing = true; last = performance.now(); render(); requestAnimationFrame(loop); }
  function togglePlay() { if (playing) { playing = false; render(); } else startVideo(); }
  function replay() { elapsed = 0; startVideo(); }
</script>
</body>
</html>`;
}

function buildPotchitroHtml(params: AnimatedPreviewUrlParams): string {
  const lang = params.lang === 'bn' ? 'bn' : 'en';
  const groom = escapeHtml(params.groomName?.trim() || 'Raj');
  const bride = escapeHtml(params.brideName?.trim() || 'Subhashree');
  const header = escapeHtml(params.headerText?.trim() || 'শুভ বিবাহ');
  const parents = escapeHtml(params.parentsText?.trim() || 'Sri Debashish Bhattacharya & Smt. Lakshmi Bhattacharya');
  const dateText = escapeHtml(params.dateText?.trim() || '12 · 12 · 2026');
  const timeText = escapeHtml(params.timeText?.trim() || '7:30 PM onwards');
  const venue = escapeHtml(params.venueText?.trim() || 'Ramna Kali Bari Hall');
  const area = escapeHtml(params.areaText?.trim() || 'Ramna, Dhaka');
  const groomImg = safeImgSrc(params.groomPhotoUrl);
  const brideImg = safeImgSrc(params.bridePhotoUrl);
  const mapsHref = escapeHtml(`https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Ramna Kali Bari Hall'} ${params.areaText || 'Dhaka'}`)}`);

  const gPic = groomImg
    ? `<img src="${groomImg}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;" />`
    : `<div class="mono">${escapeHtml((params.groomName?.trim() || 'R')[0]?.toUpperCase() || 'R')}</div>`;
  const bPic = brideImg
    ? `<img src="${brideImg}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;" />`
    : `<div class="mono">${escapeHtml((params.brideName?.trim() || 'S')[0]?.toUpperCase() || 'S')}</div>`;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Potchitro Folk Scroll</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; min-height: 100%; font-family: Georgia, "Noto Serif Bengali", serif; background: #FAF0D7; color: #362015; }
  .indigo { background: #1D2C59; padding: 20px 14px 26px; text-align: center; color: #FFF4DC; }
  .roller { height: 18px; width: 92%; margin: 0 auto; border-radius: 999px; border: 1px solid #D49B4B; background: linear-gradient(180deg, #6B2D18, #B4532A, #4E1E0F); }
  .scroll-panel { width: 86%; margin: -4px auto; border-left: 4px solid #A6241E; border-right: 4px solid #A6241E; background: linear-gradient(180deg, #FAF0D7 0%, #F2D7A4 55%, #C95E2B 100%); padding: 26px 14px 36px; color: #362015; }
  .sec { padding: 20px 14px; text-align: center; }
  .box { border: 2px solid #A6241E; border-radius: 16px; background: #FFF8E8; padding: 6px; }
  .box-in { border: 1px solid #C99B49; border-radius: 11px; padding: 20px 14px; }
  .crimson { color: #A6241E; }
  .uc { font-size: 10px; letter-spacing: 2.4px; text-transform: uppercase; font-weight: 700; color: #B08338; }
  .script { font-size: 28px; font-style: italic; font-weight: 600; color: #A6241E; }
  .portrait { width: 148px; height: 164px; margin: 12px auto; border: 2px solid #A6241E; border-radius: 14px; background: #FFF8E8; padding: 5px; }
  .mono { width: 100%; height: 100%; border-radius: 10px; background: #EAD6AA; color: #A6241E; display: flex; align-items: center; justify-content: center; font-size: 32px; font-style: italic; font-weight: 700; }
  .tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 12px 0; }
  .tab { border: 1px solid #D5B67E; background: #FFF8E8; color: #5C4637; border-radius: 999px; padding: 6px 12px; font-size: 11px; font-weight: 700; cursor: pointer; }
  .tab.active { background: #A6241E; border-color: #A6241E; color: #fff; }
  .btn { display: inline-block; margin-top: 12px; background: #A6241E; color: #fff; padding: 9px 20px; border-radius: 999px; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
  .in { width: 100%; border: 1px solid #D5B67E; background: #fff; border-radius: 10px; padding: 9px 11px; font-size: 12px; margin-top: 8px; }
</style>
</head>
<body>
  <section class="indigo">
    <div class="roller"></div>
    <div class="scroll-panel">
      <div class="script" style="font-size:22px;">${groom} &amp; ${bride}</div>
      <p style="font-size:12px;letter-spacing:2px;margin-top:8px;font-weight:700;">${dateText}</p>
      <p style="font-size:13px;font-weight:700;color:#8B1E1B;margin-top:6px;">${venue}</p>
      <p style="font-size:11px;opacity:0.8;">${area}</p>
      <div style="margin-top:34px;font-size:38px;">🪷 👑 🌺</div>
    </div>
    <div class="roller"></div>
  </section>

  <section class="sec">
    <div class="box"><div class="box-in">
      <div class="crimson" style="font-size:24px;font-weight:700;">${header}</div>
      <div class="uc" style="margin-top:4px;">SHUBHO BIBAHO</div>
      <p style="font-size:12px;font-style:italic;margin-top:8px;color:#6D5544;">With the blessings of Prajapati and our elders</p>
      <div class="script" style="margin-top:14px;">${groom}</div>
      <p style="font-size:11.5px;color:#5C4637;margin-top:4px;">${parents}</p>
      <div style="font-size:20px;color:#B88635;margin:8px 0;">&amp;</div>
      <div class="script">${bride}</div>
    </div></div>
  </section>

  <section class="sec" style="background:#F3E2BA;">
    <div class="uc">TOGETHER WITH THEIR FAMILIES</div>
    <h2 style="font-size:26px;font-weight:500;margin-top:4px;">The couple</h2>
    <div class="portrait">${gPic}</div>
    <div class="script" style="font-size:22px;">${groom}</div>
    <div class="portrait" style="margin-top:18px;">${bPic}</div>
    <div class="script" style="font-size:22px;">${bride}</div>
  </section>

  <section class="sec">
    <div class="uc">EVERY DAY WE WOULD LOVE TO SHARE WITH YOU</div>
    <h2 style="font-size:26px;font-weight:500;margin-top:4px;">The celebrations</h2>
    <div class="tabs">
      <button class="tab active" onclick="pick('ashirbad',this)">Ashirbad</button>
      <button class="tab" onclick="pick('holud',this)">Gaye Holud</button>
      <button class="tab" onclick="pick('biye',this)">Biye</button>
      <button class="tab" onclick="pick('boubhat',this)">Bou Bhat</button>
    </div>
    <div class="box"><div class="box-in">
      <div class="uc" id="cD">THURSDAY, 10 DECEMBER 2026</div>
      <h3 class="crimson" id="cT" style="font-size:22px;margin-top:8px;">Ashirbad</h3>
      <p id="cTm" style="font-size:12px;margin-top:4px;">11 AM – 2 PM</p>
      <p id="cV" style="font-size:14px;font-weight:700;margin-top:6px;">${venue}</p>
      <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">See the route</a>
    </div></div>
  </section>

  <section class="sec">
    <div class="box"><div class="box-in">
      <h2 class="crimson" style="font-size:24px;font-weight:500;">Will you join us?</h2>
      <form id="pf" onsubmit="sub(event)">
        <input id="pn" class="in" required placeholder="Your name" />
        <input class="in" placeholder="Phone number" />
        <button type="submit" class="btn" style="width:100%;">Send reply</button>
      </form>
      <div id="pd" style="display:none;margin-top:10px;color:#A6241E;font-weight:700;font-size:12px;"></div>
    </div></div>
  </section>

  <footer class="indigo">
    <div class="uc" style="color:#E6C37A;">THE CELEBRATION IS HERE</div>
    <div class="script" style="color:#FFF4DC;margin-top:8px;">${groom} &amp; ${bride}</div>
    <div style="margin-top:16px;font-size:34px;">⛵ 🪷 ✨</div>
  </footer>

<script>
  var C = {
    ashirbad: { d:'THURSDAY, 10 DECEMBER 2026', t:'Ashirbad', tm:'11 AM – 2 PM', v:'Bhattacharya Bari, Old Dhaka' },
    holud: { d:'SATURDAY, 12 DECEMBER 2026', t:'Gaye Holud', tm:'8 AM – 12 PM', v:'Bhattacharya Bari, Old Dhaka' },
    biye: { d:'${dateText}', t:'Biye (Main Event)', tm:'${timeText}', v:'${venue}, ${area}' },
    boubhat: { d:'MONDAY, 14 DECEMBER 2026', t:'Bou Bhat', tm:'7 PM – 11 PM', v:'Bashundhara Convention Hall, Dhaka' }
  };
  function pick(k, b) {
    document.querySelectorAll('.tab').forEach(function(x){ x.classList.remove('active'); });
    b.classList.add('active');
    document.getElementById('cD').textContent = C[k].d;
    document.getElementById('cT').textContent = C[k].t;
    document.getElementById('cTm').textContent = C[k].tm;
    document.getElementById('cV').textContent = C[k].v;
  }
  function sub(e) {
    e.preventDefault();
    var n = document.getElementById('pn').value.trim();
    document.getElementById('pf').style.display = 'none';
    var d = document.getElementById('pd'); d.style.display = 'block';
    d.textContent = 'Thank you ' + n + '! Your reply has been received.';
  }
</script>
</body>
</html>`;
}

function buildNakshiKanthaHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Aymaan');
  const bride = escapeHtml(params.brideName?.trim() || 'Munzerin');
  const dateText = escapeHtml(params.dateText?.trim() || '14 · 12 · 2026');
  const timeText = escapeHtml(params.timeText?.trim() || '7 PM – 11 PM');
  const venue = escapeHtml(params.venueText?.trim() || 'Senakunja');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment, Dhaka');
  const headerText = escapeHtml(params.headerText?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() || `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Senakunja'} ${params.areaText || 'Dhaka'}`)}`
  );
  const groomPhoto = params.groomPhotoUrl?.trim() ? escapeHtml(params.groomPhotoUrl.trim()) : '';
  const bridePhoto = params.bridePhotoUrl?.trim() ? escapeHtml(params.bridePhotoUrl.trim()) : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Nakshi Kantha Quilt</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; min-height: 100%; font-family: Georgia, "Noto Serif Bengali", serif; background: #F8F2E6; color: #352218; overflow-x: hidden; }
  .hero { min-height: 90vh; padding: 28px 18px 26px; text-align: center; display: flex; flex-direction: column; justify-content: space-between; background: linear-gradient(180deg, #9B2226 0%, #B8332A 20%, #F4E9D2 50%, #F8F2E6 100%); border-bottom: 5px dashed #C48A3B; }
  .quilt-panel { background: #FAF4E8; border: 2px dashed #C48A3B; border-radius: 20px; padding: 22px 16px; box-shadow: 0 12px 30px rgba(80,35,20,0.14); }
  .uc { font-size: 9.5px; letter-spacing: 3px; text-transform: uppercase; font-weight: 700; color: #9A7442; }
  .script { font-size: 38px; font-style: italic; font-weight: 600; color: #9B2226; line-height: 1.1; }
  .sec { padding: 34px 16px; text-align: center; }
  .box { background: #FFFDF8; border: 1.5px solid #D9C4A1; border-radius: 22px; padding: 8px; box-shadow: 0 8px 24px rgba(80,48,22,0.08); }
  .box-in { border: 1.5px dashed #C48A3B; border-radius: 15px; padding: 24px 16px; }
  .crimson { color: #9B2226; }
  .stitch-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 16px; }
  .portrait { border: 2px dashed #9B2226; border-radius: 16px; padding: 14px 8px; background: #FFFBF2; }
  .avatar { width: 72px; height: 72px; border-radius: 50%; margin: 0 auto 10px; border: 2px solid #C48A3B; overflow: hidden; display: flex; align-items: center; justify-content: center; background: #F5E8D0; font-size: 28px; color: #9B2226; }
  .avatar img { width: 100%; height: 100%; object-fit: cover; }
  .tabs { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; background: #FFFDF8; border: 1.5px dashed #D6BF99; border-radius: 999px; padding: 5px; margin: 16px 0; }
  .tab { border: none; background: transparent; color: #6B4D3A; font-family: inherit; font-size: 11px; padding: 8px 13px; border-radius: 999px; cursor: pointer; font-weight: 600; }
  .tab.active { background: #9B2226; color: #FFF9EC; }
  .day-pills { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; margin: 10px 0 12px; }
  .day-pill { border: 1px dashed #C48A3B; background: #FFFBF2; color: #5C4332; font-family: inherit; font-size: 11px; padding: 6px 11px; border-radius: 999px; cursor: pointer; }
  .day-pill.on { background: #9B2226; color: #FFF9EC; border-color: #9B2226; }
  .btn { display: inline-block; margin-top: 12px; padding: 10px 22px; border-radius: 999px; background: #9B2226; color: #FFF9EC; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
  .in { width: 100%; border-radius: 12px; border: 1px solid #DECAA8; padding: 10px 12px; font-size: 12.5px; margin-bottom: 8px; background: #FFFDF8; color: #352218; font-family: inherit; }
  .night { background: linear-gradient(180deg, #0D1B3E 0%, #142654 100%); color: #FFF4DC; padding: 40px 18px; text-align: center; border-top: 4px dashed #C48A3B; }
</style>
</head>
<body>
  <section class="hero">
    <div style="color:#FFF4DC;font-size:12px;letter-spacing:2px;">🦚 🪷 🧵 🪷 🦚</div>
    <div class="quilt-panel">
      <div class="uc">THE WEDDING OF</div>
      <div class="script" style="margin-top:8px;">${groom} &amp; ${bride}</div>
      <div style="margin-top:10px;font-size:14px;font-weight:700;letter-spacing:3px;color:#352218;">${dateText}</div>
      <div style="margin-top:4px;font-size:12px;color:#6E513D;">${venue} · ${area}</div>
    </div>
    <div class="uc" style="color:#9B2226;">SCROLL TO UNSTITCH ⌄</div>
  </section>

  <section class="sec">
    <div class="box"><div class="box-in">
      <div style="font-size:20px;color:#9B2226;margin-bottom:6px;">${headerText}</div>
      <div class="uc">BISMILLAHIR RAHMANIR RAHIM</div>
      <p style="font-size:12px;font-style:italic;color:#7A5E4B;margin:10px 0 14px;">With the blessings of our families</p>
      <div class="script" style="font-size:32px;">${groom} &amp; ${bride}</div>
      <p style="font-size:11.5px;color:#7A5E4B;margin-top:8px;">Warmly invite you to celebrate our union stitched with love and tradition.</p>
    </div></div>
  </section>

  <section class="sec">
    <div class="uc">HAND-STITCHED TOGETHER</div>
    <h2 class="crimson" style="font-size:26px;font-weight:500;margin-top:4px;">The couple</h2>
    <div class="stitch-row">
      <div class="portrait">
        <div class="avatar">${groomPhoto ? `<img src="${groomPhoto}" alt="${groom}" />` : '🤵'}</div>
        <div class="uc" style="font-size:8.5px;">THE GROOM</div>
        <div style="font-size:16px;font-weight:700;color:#9B2226;margin-top:3px;">${groom}</div>
      </div>
      <div class="portrait">
        <div class="avatar">${bridePhoto ? `<img src="${bridePhoto}" alt="${bride}" />` : '👰'}</div>
        <div class="uc" style="font-size:8.5px;">THE BRIDE</div>
        <div style="font-size:16px;font-weight:700;color:#9B2226;margin-top:3px;">${bride}</div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="uc">EVERY DAY WE WOULD LOVE TO SHARE</div>
    <h2 class="crimson" style="font-size:26px;font-weight:500;margin-top:4px;">The celebrations</h2>
    <div class="tabs">
      <button class="tab active" onclick="pickNk('holud',this)">Gaye Holud</button>
      <button class="tab" onclick="pickNk('wedding',this)">Wedding</button>
      <button class="tab" onclick="pickNk('reception',this)">Reception</button>
    </div>
    <div class="box"><div class="box-in">
      <div class="uc" id="nkD">SATURDAY, 12 DECEMBER 2026</div>
      <h3 class="crimson" id="nkT" style="font-size:22px;margin-top:8px;">Gaye Holud</h3>
      <p id="nkTm" style="font-size:12px;margin-top:4px;">4 PM – 9 PM</p>
      <p id="nkV" style="font-size:14px;font-weight:700;margin-top:6px;">Rahman Bari Rooftop, Dhanmondi</p>
      <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">See the route</a>
    </div></div>
  </section>

  <section class="sec">
    <div class="box"><div class="box-in">
      <h2 class="crimson" style="font-size:24px;font-weight:500;">Will you join us?</h2>
      <form id="nkf" onsubmit="subNk(event)">
        <input id="nkn" class="in" required placeholder="Your name" style="margin-top:12px;" />
        <input class="in" placeholder="Phone number" />
        <div class="uc" style="margin-top:4px;">WHICH DAYS WILL YOU COME?</div>
        <div class="day-pills">
          <button type="button" class="day-pill on" onclick="this.classList.toggle('on')">Gaye Holud</button>
          <button type="button" class="day-pill on" onclick="this.classList.toggle('on')">Wedding</button>
          <button type="button" class="day-pill on" onclick="this.classList.toggle('on')">Reception</button>
        </div>
        <button type="submit" class="btn" style="width:100%;">Send reply</button>
      </form>
      <div id="nkd" style="display:none;margin-top:10px;color:#9B2226;font-weight:700;font-size:12px;"></div>
    </div></div>
  </section>

  <footer class="night">
    <div class="uc" style="color:#E6C37A;">STITCHED IN MEMORY FOREVER</div>
    <div class="script" style="color:#FFF4DC;margin-top:8px;">${groom} &amp; ${bride}</div>
    <div style="margin-top:14px;font-size:32px;">🌙 ⛵ 🪷 ✨</div>
  </footer>

<script>
  var NK = {
    holud: { d:'SATURDAY, 12 DECEMBER 2026', t:'Gaye Holud', tm:'4 PM – 9 PM', v:'Rahman Bari Rooftop, Dhanmondi, Dhaka' },
    wedding: { d:'${dateText}', t:'Wedding (Akd & Nikah)', tm:'${timeText}', v:'${venue}, ${area}' },
    reception: { d:'WEDNESDAY, 16 DECEMBER 2026', t:'Reception (Walima)', tm:'7:30 PM onwards', v:'${venue}, ${area}' }
  };
  function pickNk(k, b) {
    document.querySelectorAll('.tab').forEach(function(x){ x.classList.remove('active'); });
    b.classList.add('active');
    document.getElementById('nkD').textContent = NK[k].d;
    document.getElementById('nkT').textContent = NK[k].t;
    document.getElementById('nkTm').textContent = NK[k].tm;
    document.getElementById('nkV').textContent = NK[k].v;
  }
  function subNk(e) {
    e.preventDefault();
    var n = document.getElementById('nkn').value.trim();
    document.getElementById('nkf').style.display = 'none';
    var d = document.getElementById('nkd'); d.style.display = 'block';
    d.textContent = 'Thank you ' + n + '! Your reply has been received.';
  }
</script>
</body>
</html>`;
}

function buildEngineerBlueprintHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Zahid');
  const bride = escapeHtml(params.brideName?.trim() || 'Mow');
  const dateText = escapeHtml(params.dateText?.trim() || '14 · 12 · 2026');
  const timeText = escapeHtml(params.timeText?.trim() || '7 PM – 11 PM');
  const venue = escapeHtml(params.venueText?.trim() || 'Senakunja');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment, Dhaka');
  const headerText = escapeHtml(params.headerText?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() || `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Senakunja'} ${params.areaText || 'Dhaka'}`)}`
  );
  const groomPhoto = params.groomPhotoUrl?.trim() ? escapeHtml(params.groomPhotoUrl.trim()) : '';
  const bridePhoto = params.bridePhotoUrl?.trim() ? escapeHtml(params.bridePhotoUrl.trim()) : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Blueprint Bridge</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; min-height: 100%; font-family: Georgia, "Noto Serif Bengali", serif; background-color: #113067; background-image: linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px); background-size: 22px 22px; color: #F4F7FF; overflow-x: hidden; }
  .hero { min-height: 82vh; padding: 30px 18px 24px; text-align: center; display: flex; flex-direction: column; justify-content: space-between; background: linear-gradient(180deg, #F6DDA9 0%, #E7BA78 46%, #113067 100%); }
  .uc { font-size: 9.5px; letter-spacing: 3px; text-transform: uppercase; font-weight: 700; color: #F2BE49; }
  .script { font-size: 38px; font-style: italic; font-weight: 600; line-height: 1.12; }
  .sec { padding: 26px 16px; text-align: center; }
  .box { border: 1.5px dashed rgba(242,190,73,0.55); border-radius: 20px; padding: 24px 16px; background: rgba(11,33,75,0.82); }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px; }
  .portrait { border: 1.5px dashed rgba(242,190,73,0.5); border-radius: 16px; padding: 14px 8px; background: rgba(8,22,52,0.7); }
  .avatar { width: 70px; height: 70px; border-radius: 14px; margin: 0 auto 8px; border: 2px solid #F2BE49; overflow: hidden; display: flex; align-items: center; justify-content: center; font-size: 28px; background: rgba(255,255,255,0.08); }
  .avatar img { width: 100%; height: 100%; object-fit: cover; }
  .tabs { display: flex; gap: 6px; padding: 5px; border-radius: 999px; border: 1px solid rgba(242,190,73,0.45); background: rgba(9,25,58,0.85); margin: 14px 0; }
  .tab { flex: 1; border: none; background: transparent; color: #DCE8FF; font-family: inherit; font-size: 11px; padding: 8px 8px; border-radius: 999px; cursor: pointer; font-weight: 700; }
  .tab.active { background: #F2BE49; color: #0F244D; }
  .btn { display: inline-block; margin-top: 12px; padding: 10px 22px; border-radius: 999px; background: #F2BE49; color: #0F244D; font-size: 12px; font-weight: 800; text-decoration: none; border: none; cursor: pointer; }
  .in { width: 100%; border-radius: 12px; border: 1px solid rgba(242,190,73,0.45); padding: 10px 12px; font-size: 12.5px; margin-bottom: 8px; background: rgba(8,22,52,0.85); color: #FFFFFF; font-family: inherit; }
  .day-pills { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; margin: 8px 0 12px; }
  .day-pill { border: 1px solid rgba(242,190,73,0.6); background: transparent; color: #DCE8FF; font-family: inherit; font-size: 11px; padding: 6px 11px; border-radius: 999px; cursor: pointer; font-weight: 700; }
  .day-pill.on { background: #F2BE49; color: #0F244D; }
</style>
</head>
<body>
  <section class="hero">
    <div>
      <div class="uc" style="color:#6E4C24;">THE WEDDING OF</div>
      <div class="script" style="color:#4E2B14;margin-top:8px;">${groom} &amp; ${bride}</div>
      <div style="margin-top:8px;font-size:13.5px;font-weight:700;letter-spacing:3px;color:#5A361B;">${dateText}</div>
      <div style="margin-top:4px;font-size:12px;color:#5F3E24;">${venue} · ${area}</div>
    </div>
    <div style="font-size:38px;">🌉 ⚙ 🌅</div>
    <div class="uc">SCROLL ⌄</div>
  </section>

  <section class="sec">
    <div class="box">
      <div style="font-size:20px;color:#F2BE49;margin-bottom:4px;">${headerText}</div>
      <div class="uc">BISMILLAHIR RAHMANIR RAHIM</div>
      <p style="font-size:12px;font-style:italic;color:#BFD2F5;margin:10px 0 14px;">With the blessings of our families</p>
      <div class="script" style="font-size:30px;">${groom} &amp; ${bride}</div>
      <p style="font-size:11.5px;color:#D6E4FF;margin-top:8px;">We would be honoured to have you with us as we begin our life together.</p>
      <div style="font-size:9px;letter-spacing:2px;font-family:monospace;color:rgba(242,190,73,0.8);margin-top:12px;">OUR WEDDING · SCALE 1:1 · REV. FINAL</div>
    </div>
  </section>

  <section class="sec">
    <div class="uc">TOGETHER WITH THEIR FAMILIES</div>
    <h2 style="font-size:26px;font-weight:500;margin-top:4px;">The couple</h2>
    <div class="grid2">
      <div class="portrait">
        <div class="avatar">${groomPhoto ? `<img src="${groomPhoto}" alt="${groom}" />` : '🤵'}</div>
        <div class="uc" style="font-size:8.5px;">THE GROOM</div>
        <div style="font-size:16px;font-weight:700;color:#F2BE49;margin-top:3px;">${groom}</div>
      </div>
      <div class="portrait">
        <div class="avatar">${bridePhoto ? `<img src="${bridePhoto}" alt="${bride}" />` : '👰'}</div>
        <div class="uc" style="font-size:8.5px;">THE BRIDE</div>
        <div style="font-size:16px;font-weight:700;color:#F2BE49;margin-top:3px;">${bride}</div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="uc">EVERY DAY WE WOULD LOVE TO SHARE</div>
    <h2 style="font-size:26px;font-weight:500;margin-top:4px;">The celebrations</h2>
    <div class="tabs">
      <button class="tab active" onclick="pickBp('holud',this)">Gaye Holud</button>
      <button class="tab" onclick="pickBp('wedding',this)">Wedding</button>
      <button class="tab" onclick="pickBp('reception',this)">Reception</button>
    </div>
    <div class="box">
      <div class="uc" id="bpD">SATURDAY, 12 DECEMBER 2026</div>
      <h3 id="bpT" style="font-size:22px;margin-top:8px;">Gaye Holud</h3>
      <p id="bpTm" style="font-size:12px;color:#F2BE49;margin-top:4px;">4 PM – 9 PM</p>
      <p id="bpV" style="font-size:14px;font-weight:700;margin-top:6px;">Ahmed Bari Rooftop, Dhanmondi</p>
      <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">See the route</a>
    </div>
  </section>

  <section class="sec">
    <div class="box">
      <h2 style="font-size:24px;font-weight:500;">Will you join us?</h2>
      <form id="bpf" onsubmit="subBp(event)">
        <input id="bpn" class="in" required placeholder="Your name" style="margin-top:12px;" />
        <input class="in" placeholder="Phone number" />
        <div class="uc" style="margin-top:4px;">WHICH DAYS WILL YOU COME?</div>
        <div class="day-pills">
          <button type="button" class="day-pill on" onclick="this.classList.toggle('on')">Gaye Holud</button>
          <button type="button" class="day-pill on" onclick="this.classList.toggle('on')">Wedding</button>
          <button type="button" class="day-pill on" onclick="this.classList.toggle('on')">Reception</button>
        </div>
        <button type="submit" class="btn" style="width:100%;">Send reply</button>
      </form>
      <div id="bpd" style="display:none;margin-top:10px;color:#F2BE49;font-weight:700;font-size:12px;"></div>
    </div>
  </section>

  <footer class="sec" style="padding-bottom:36px;">
    <div class="uc">THE CELEBRATION IS HERE</div>
    <div class="script" style="color:#FFFFFF;margin-top:8px;">${groom} &amp; ${bride}</div>
    <div style="margin-top:12px;font-size:32px;">🌉 ✨ 🌅</div>
  </footer>

<script>
  var BP = {
    holud: { d:'SATURDAY, 12 DECEMBER 2026', t:'Gaye Holud', tm:'4 PM – 9 PM', v:'Ahmed Bari Rooftop, Dhanmondi, Dhaka' },
    wedding: { d:'${dateText}', t:'Wedding (Main Event)', tm:'${timeText}', v:'${venue}, ${area}' },
    reception: { d:'WEDNESDAY, 16 DECEMBER 2026', t:'Reception', tm:'7:30 PM onwards', v:'${venue}, ${area}' }
  };
  function pickBp(k, b) {
    document.querySelectorAll('.tab').forEach(function(x){ x.classList.remove('active'); });
    b.classList.add('active');
    document.getElementById('bpD').textContent = BP[k].d;
    document.getElementById('bpT').textContent = BP[k].t;
    document.getElementById('bpTm').textContent = BP[k].tm;
    document.getElementById('bpV').textContent = BP[k].v;
  }
  function subBp(e) {
    e.preventDefault();
    var n = document.getElementById('bpn').value.trim();
    document.getElementById('bpf').style.display = 'none';
    var d = document.getElementById('bpd'); d.style.display = 'block';
    d.textContent = 'Thank you ' + n + '! Your RSVP has been received.';
  }
</script>
</body>
</html>`;
}

function buildPatralekhaVideoHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Pritom');
  const bride = escapeHtml(params.brideName?.trim() || 'Zeefar');
  const initials = escapeHtml(
    `${(params.groomName?.trim() || 'P')[0]?.toUpperCase() || 'P'} & ${(params.brideName?.trim() || 'Z')[0]?.toUpperCase() || 'Z'}`
  );
  const dateText = escapeHtml(params.dateText?.trim() || 'Friday · 01 January 2027');
  const timeText = escapeHtml(params.timeText?.trim() || '2:00 PM');
  const venue = escapeHtml(params.venueText?.trim() || 'Senakunja');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment, Dhaka');
  const headerText = escapeHtml(params.headerText?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() || `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Senakunja'} ${params.areaText || 'Dhaka'}`)}`
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Patralekha Video Invite</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; font-family: Georgia, "Noto Serif Bengali", serif; background: radial-gradient(circle at center, #661A22 0%, #3E0D13 68%, #26060A 100%); color: #FAF0DC; overflow: hidden; }
  .wrap { height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 14px 16px 16px; }
  .bars { display: flex; gap: 5px; }
  .bar { flex: 1; height: 3.5px; border-radius: 99px; background: rgba(250,240,220,0.28); overflow: hidden; }
  .bar > i { display: block; height: 100%; width: 0%; background: #E8C688; }
  .bar.done > i { width: 100%; }
  .bar.active > i { width: 100%; transition: width 4.5s linear; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 11px; color: #E8C688; }
  .pill { border: 1px solid rgba(232,198,136,0.55); background: rgba(30,6,10,0.65); color: #FAF0DC; border-radius: 999px; padding: 4px 10px; font-size: 10.5px; cursor: pointer; }
  .stage { flex: 1; display: flex; align-items: center; justify-content: center; text-align: center; padding: 16px; }
  .scene { display: none; animation: fadeIn 0.6s ease; }
  .scene.show { display: block; }
  .seal { width: 108px; height: 108px; border-radius: 50%; margin: 0 auto 14px; background: radial-gradient(circle at 35% 30%, #FFF8E6, #E5CFA2 68%, #C4A267); border: 3px solid #F7E8C4; color: #5C1820; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 12px 30px rgba(0,0,0,0.5); }
  .script { font-size: 36px; font-style: italic; font-weight: 600; color: #FFF8EC; line-height: 1.15; }
  .uc { font-size: 10.5px; letter-spacing: 3px; color: #E8C688; font-weight: 700; text-transform: uppercase; }
  .btn { display: inline-block; margin-top: 14px; padding: 9px 20px; border-radius: 999px; background: #E8C688; color: #4B1218; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
  .foot { display: flex; justify-content: space-between; font-size: 11px; color: #E8C688; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
<div class="wrap">
  <div>
    <div class="bars" id="bars">
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
    </div>
    <div class="top">
      <span id="lbl">Patralekha · 1/6</span>
      <div>
        <button class="pill" id="pp" onclick="togglePlay()">⏸ Pause</button>
        <button class="pill" onclick="go(0)">↺</button>
      </div>
    </div>
  </div>

  <div class="stage" onclick="nextScene()">
    <div class="scene show" id="s0">
      <div class="seal"><small style="letter-spacing:2px;font-weight:700;">OPEN</small><b style="font-size:21px;font-style:italic;">${initials}</b></div>
      <div class="uc">Tap wax seal to unseal</div>
    </div>
    <div class="scene" id="s1">
      <div style="font-size:22px;color:#F5DFB8;margin-bottom:10px;">${headerText}</div>
      <div class="uc">YOU'RE</div>
      <div class="script" style="font-size:42px;margin:4px 0;">cordially</div>
      <div class="uc">INVITED</div>
      <div style="margin-top:16px;font-size:24px;">💍</div>
    </div>
    <div class="scene" id="s2">
      <div style="font-style:italic;color:#F0D5A6;">The Wedding of</div>
      <div class="script" style="margin-top:12px;">${groom}</div>
      <div style="font-size:22px;color:#E8C688;font-style:italic;">&amp;</div>
      <div class="script">${bride}</div>
      <div style="margin-top:16px;font-size:24px;">💍</div>
    </div>
    <div class="scene" id="s3">
      <div style="font-style:italic;color:#F0D5A6;font-size:12px;margin-bottom:14px;">With the blessings of our families</div>
      <div class="uc" style="font-size:9.5px;">Groom's Family</div>
      <div style="font-size:15px;font-weight:600;margin:4px 0 12px;">Mr. Yusuf Rahman &amp; Mrs. Amina Rahman</div>
      <div class="uc" style="font-size:9.5px;">Bride's Family</div>
      <div style="font-size:15px;font-weight:600;margin:4px 0 14px;">Mr. Ibrahim Noor &amp; Mrs. Khadija Noor</div>
      <div style="font-size:11.5px;font-style:italic;color:#F5DFB8;">May this nikah be light upon you and a shelter for years to come.</div>
    </div>
    <div class="scene" id="s4" onclick="event.stopPropagation()">
      <div class="uc">THE EVENT</div>
      <div style="font-size:14px;letter-spacing:2px;font-weight:700;margin-top:8px;">WEDDING CEREMONY</div>
      <div style="font-size:16px;font-weight:700;margin-top:8px;">${venue}</div>
      <div style="font-size:12px;color:#F0D5A6;margin-top:3px;">${area}</div>
      <div style="margin-top:12px;font-size:14px;font-weight:700;">${dateText} · ${timeText}</div>
      <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
    </div>
    <div class="scene" id="s5">
      <div class="uc">WE AWAIT YOUR PRESENCE</div>
      <div class="script" style="margin:10px 0 6px;">${groom} &amp; ${bride}</div>
      <div style="font-size:12px;color:#F0D5A6;">${dateText} · ${venue}</div>
      <button class="btn" onclick="event.stopPropagation(); go(0)">Replay Video ↺</button>
    </div>
  </div>

  <div class="foot">
    <button class="pill" onclick="go(cur - 1)">← Prev</button>
    <button class="pill" onclick="nextScene()">Next →</button>
  </div>
</div>
<script>
  var cur = 0, playing = true, timer = null;
  function render() {
    for (var i = 0; i < 6; i++) {
      document.getElementById('s' + i).classList.toggle('show', i === cur);
      var b = document.getElementById('bars').children[i];
      b.className = 'bar' + (i < cur ? ' done' : i === cur ? ' active' : '');
    }
    document.getElementById('lbl').textContent = 'Patralekha · ' + (cur + 1) + '/6';
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing) return;
    timer = setTimeout(function() { if (cur < 5) { cur++; render(); schedule(); } else { playing = false; document.getElementById('pp').textContent = '▶ Play'; } }, 4500);
  }
  function go(n) { cur = Math.max(0, Math.min(5, n)); render(); schedule(); }
  function nextScene() { go(cur < 5 ? cur + 1 : 0); }
  function togglePlay() { playing = !playing; document.getElementById('pp').textContent = playing ? '⏸ Pause' : '▶ Play'; schedule(); }
  render(); schedule();
</script>
</body>
</html>`;
}

function buildPronoyVideoHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Ahmed Bin Wasif');
  const bride = escapeHtml(params.brideName?.trim() || 'Kayanat Rashid');
  const initials = escapeHtml(
    `${(params.groomName?.trim() || 'A')[0]?.toUpperCase() || 'A'}&${(params.brideName?.trim() || 'K')[0]?.toUpperCase() || 'K'}`
  );
  const dateText = escapeHtml(params.dateText?.trim() || 'SEPTEMBER 15, 2030');
  const timeText = escapeHtml(params.timeText?.trim() || '10:00 AM');
  const venue = escapeHtml(params.venueText?.trim() || 'Senakunja');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment, Dhaka');
  const headerText = escapeHtml(params.headerText?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() || `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Senakunja'} ${params.areaText || 'Dhaka'}`)}`
  );
  const groomPhoto = params.groomPhotoUrl?.trim() ? escapeHtml(params.groomPhotoUrl.trim()) : '';
  const bridePhoto = params.bridePhotoUrl?.trim() ? escapeHtml(params.bridePhotoUrl.trim()) : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Pronoy Video Invite (DawatLink)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; font-family: Georgia, "Noto Serif Bengali", serif; overflow: hidden; }
  body { background: radial-gradient(circle at center, #7B0B0F 0%, #4E0508 62%, #220203 100%); color: #FAF0DE; transition: background 0.5s ease, color 0.5s ease; }
  body.ivory { background: radial-gradient(circle at center, #FFFDF8 0%, #FAF1DF 70%, #EFE0C2 100%); color: #6A161C; }
  .wrap { height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 14px 16px 16px; }
  .bars { display: flex; gap: 4px; }
  .bar { flex: 1; height: 3.5px; border-radius: 99px; background: rgba(250,240,222,0.28); overflow: hidden; }
  body.ivory .bar { background: rgba(122,22,28,0.18); }
  .bar > i { display: block; height: 100%; width: 0%; background: #F4D9A2; }
  body.ivory .bar > i { background: #8C1D24; }
  .bar.done > i { width: 100%; }
  .bar.active > i { width: 100%; transition: width 4.5s linear; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 11px; font-weight: 700; }
  .pill { border: 1px solid currentColor; background: transparent; color: inherit; border-radius: 999px; padding: 4px 10px; font-size: 10.5px; font-weight: 700; cursor: pointer; }
  .stage { flex: 1; display: flex; align-items: center; justify-content: center; text-align: center; padding: 16px; }
  .scene { display: none; animation: fadeIn 0.6s ease; max-width: 290px; }
  .scene.show { display: block; }
  .crest { width: 68px; height: 68px; border-radius: 50%; margin: 0 auto 10px; border: 1.5px solid currentColor; display: flex; align-items: center; justify-content: center; font-size: 21px; font-style: italic; font-weight: 700; }
  .avatar { width: 84px; height: 84px; border-radius: 50%; margin: 12px auto 0; border: 2px solid #C9A15C; overflow: hidden; display: flex; align-items: center; justify-content: center; font-size: 34px; background: #F5E7CC; }
  .avatar img { width: 100%; height: 100%; object-fit: cover; }
  .script { font-size: 32px; font-style: italic; font-weight: 600; line-height: 1.15; }
  .btn { display: inline-block; margin-top: 14px; padding: 9px 20px; border-radius: 999px; background: #8C1D24; color: #FFF9EE; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
  .foot { display: flex; justify-content: space-between; align-items: center; font-size: 11px; font-weight: 700; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
<div class="wrap">
  <div>
    <div class="bars" id="bars">
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
    </div>
    <div class="top">
      <span id="lbl">Pronoy · 1/7</span>
      <div>
        <button class="pill" id="pp" onclick="togglePlay()">⏸ Pause</button>
        <button class="pill" onclick="go(0)">↺</button>
      </div>
    </div>
  </div>

  <div class="stage" onclick="nextScene()">
    <div class="scene show" id="s0">
      <div class="script" style="font-size:44px;color:#FFF6E8;">Save</div>
      <div style="font-size:20px;font-style:italic;color:#F4D9A2;">the</div>
      <div class="script" style="font-size:44px;color:#FFF6E8;">Date</div>
    </div>
    <div class="scene" id="s1">
      <div style="font-size:24px;color:#FFF6E8;margin-bottom:8px;">${headerText}</div>
      <div style="font-size:12px;color:#F4DFB8;margin-bottom:14px;">In the Name of Allah, the Most Beneficent, the Most Merciful.</div>
      <div class="crest">${initials}</div>
    </div>
    <div class="scene" id="s2">
      <div class="crest">${initials}</div>
      <div style="font-size:17px;line-height:1.7;margin:8px 0;">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا</div>
      <div style="font-size:11.5px;line-height:1.6;">And of His signs is that He created for you from yourselves mates that you may find tranquility in them, and He placed between you affection and mercy.</div>
      <div style="font-size:10.5px;font-weight:700;letter-spacing:2px;margin-top:8px;">Quran 30:21</div>
    </div>
    <div class="scene" id="s3">
      <div class="script" style="font-size:28px;color:#8C1D24;">Groom Family</div>
      <div style="font-size:17px;font-weight:700;margin-top:6px;">${groom}</div>
      <div style="font-size:11.5px;margin-top:4px;line-height:1.6;">Father: Wasif Bin Omar<br/>Mother: Umera Ahmed<br/>Dhanmondi, Dhaka</div>
      <div class="avatar">${groomPhoto ? `<img src="${groomPhoto}" alt="${groom}" />` : '🤵'}</div>
    </div>
    <div class="scene" id="s4">
      <div class="script" style="font-size:28px;color:#8C1D24;">Bride Family</div>
      <div style="font-size:17px;font-weight:700;margin-top:6px;">${bride}</div>
      <div style="font-size:11.5px;margin-top:4px;line-height:1.6;">Father: Usman Rashid<br/>Mother: Afria Rashid<br/>Gulshan, Dhaka</div>
      <div class="avatar">${bridePhoto ? `<img src="${bridePhoto}" alt="${bride}" />` : '👰'}</div>
    </div>
    <div class="scene" id="s5" onclick="event.stopPropagation()">
      <div style="font-size:11.5px;">You are invited to the wedding of</div>
      <div class="script" style="color:#8C1D24;margin-top:6px;">${groom}</div>
      <div style="font-size:18px;color:#C49A45;font-style:italic;">&amp;</div>
      <div class="script" style="color:#8C1D24;">${bride}</div>
      <div style="margin-top:12px;font-size:13.5px;font-weight:700;">${dateText} · ${timeText}</div>
      <div style="font-size:12px;margin-top:4px;">${venue}, ${area}</div>
      <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
    </div>
    <div class="scene" id="s6">
      <div class="crest">${initials}</div>
      <div class="script" style="color:#8C1D24;">${groom} &amp; ${bride}</div>
      <button class="btn" onclick="event.stopPropagation(); go(0)">Replay Video ↺</button>
      <div style="font-size:10px;letter-spacing:3px;font-weight:700;margin-top:14px;">DAWATLINK</div>
    </div>
  </div>

  <div class="foot">
    <button class="pill" onclick="go(cur - 1)">← Prev</button>
    <span style="font-size:9.5px;letter-spacing:2.5px;">DAWATLINK</span>
    <button class="pill" onclick="nextScene()">Next →</button>
  </div>
</div>
<script>
  var cur = 0, playing = true, timer = null;
  function render() {
    document.body.classList.toggle('ivory', cur >= 2);
    for (var i = 0; i < 7; i++) {
      document.getElementById('s' + i).classList.toggle('show', i === cur);
      var b = document.getElementById('bars').children[i];
      b.className = 'bar' + (i < cur ? ' done' : i === cur ? ' active' : '');
    }
    document.getElementById('lbl').textContent = 'Pronoy · ' + (cur + 1) + '/7';
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing) return;
    timer = setTimeout(function() { if (cur < 6) { cur++; render(); schedule(); } else { playing = false; document.getElementById('pp').textContent = '▶ Play'; } }, 4500);
  }
  function go(n) { cur = Math.max(0, Math.min(6, n)); render(); schedule(); }
  function nextScene() { go(cur < 6 ? cur + 1 : 0); }
  function togglePlay() { playing = !playing; document.getElementById('pp').textContent = playing ? '⏸ Pause' : '▶ Play'; schedule(); }
  render(); schedule();
</script>
</body>
</html>`;
}

function buildPatromoholVideoHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Aymaan Saif');
  const bride = escapeHtml(params.brideName?.trim() || 'Munzerin Nahid');
  const initials = escapeHtml(
    `${(params.groomName?.trim() || 'A')[0]?.toUpperCase() || 'A'} & ${(params.brideName?.trim() || 'M')[0]?.toUpperCase() || 'M'}`
  );
  const dateText = escapeHtml(params.dateText?.trim() || '18 DECEMBER 2026');
  const timeText = escapeHtml(params.timeText?.trim() || '08:00 PM');
  const venue = escapeHtml(params.venueText?.trim() || 'SENAKUNJA');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment, Dhaka');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() || `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Senakunja'} ${params.areaText || 'Dhaka'}`)}`
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Patromohol Video Invite (DawatLink)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; font-family: Georgia, "Noto Serif Bengali", serif; background: radial-gradient(circle at center, #FFF8EC 0%, #EFE0C9 70%, #DEC39B 100%); color: #5A3A22; overflow: hidden; }
  .wrap { height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 14px 16px 16px; }
  .bars { display: flex; gap: 5px; }
  .bar { flex: 1; height: 3.5px; border-radius: 99px; background: rgba(90,58,34,0.22); overflow: hidden; }
  .bar > i { display: block; height: 100%; width: 0%; background: #8E6130; }
  .bar.done > i { width: 100%; }
  .bar.active > i { width: 100%; transition: width 4.5s linear; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 11px; color: #6E4726; font-weight: 700; }
  .pill { border: 1px solid rgba(142,97,48,0.45); background: rgba(255,248,236,0.88); color: #5A3A22; border-radius: 999px; padding: 4px 10px; font-size: 10.5px; font-weight: 700; cursor: pointer; }
  .stage { flex: 1; display: flex; align-items: center; justify-content: center; text-align: center; padding: 16px; }
  .scene { display: none; animation: fadeIn 0.6s ease; max-width: 300px; }
  .scene.show { display: block; }
  .seal { width: 108px; height: 108px; border-radius: 50%; margin: 0 auto 14px; background: radial-gradient(circle at 35% 30%, #FFF6DA, #DFB975 62%, #A87D3C); border: 3px solid #FFF4D6; color: #5A3316; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 12px 28px rgba(90,58,34,0.35); }
  .script { font-size: 32px; font-style: italic; font-weight: 600; color: #683D1F; line-height: 1.18; }
  .uc { font-size: 10px; letter-spacing: 2.5px; color: #8E6130; font-weight: 700; text-transform: uppercase; }
  .btn { display: inline-block; margin-top: 14px; padding: 9px 20px; border-radius: 999px; background: #8E6130; color: #FFF9EE; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
  .foot { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #6E4726; font-weight: 700; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
<div class="wrap">
  <div>
    <div class="bars" id="bars">
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
    </div>
    <div class="top">
      <span id="lbl">Patromohol · 1/6</span>
      <div>
        <button class="pill" id="pp" onclick="togglePlay()">⏸ Pause</button>
        <button class="pill" onclick="go(0)">↺</button>
      </div>
    </div>
  </div>

  <div class="stage" onclick="nextScene()">
    <div class="scene show" id="s0">
      <div class="seal"><small style="letter-spacing:2px;font-weight:700;">OPEN</small><b style="font-size:20px;font-style:italic;">${initials}</b></div>
      <div class="uc">TAP GOLD SEAL TO OPEN</div>
    </div>
    <div class="scene" id="s1">
      <div style="font-size:24px;color:#8E4A2F;margin-bottom:8px;">وَخَلَقْنَاكُمْ أَزْوَاجًا</div>
      <div class="uc" style="color:#5A3A22;">&ldquo;AND WE CREATED YOU IN PAIRS&rdquo;</div>
      <div style="font-size:10px;letter-spacing:2.5px;color:#9C7343;margin-top:8px;font-weight:700;">QURAN 78:8</div>
    </div>
    <div class="scene" id="s2">
      <div style="font-size:12px;color:#7D5430;margin-bottom:8px;">You are invited to the reception of</div>
      <div class="script">${groom}</div>
      <div style="font-size:18px;color:#B68B4C;font-style:italic;">&amp;</div>
      <div class="script">${bride}</div>
      <div style="margin-top:14px;font-size:24px;">💍</div>
    </div>
    <div class="scene" id="s3">
      <div class="uc" style="margin-bottom:10px;">WITH THE BLESSINGS OF OUR FAMILIES</div>
      <div style="font-size:10px;letter-spacing:2px;color:#9C7343;font-weight:700;">GROOM'S FAMILY</div>
      <div style="font-size:13.5px;font-weight:700;margin:3px 0 10px;">MR. YUSUF RAHMAN &amp; MRS. AMINA RAHMAN</div>
      <div style="font-size:10px;letter-spacing:2px;color:#9C7343;font-weight:700;">BRIDE'S FAMILY</div>
      <div style="font-size:13.5px;font-weight:700;margin:3px 0 12px;">MR. IBRAHIM NOOR &amp; MRS. KHADIJA NOOR</div>
      <div style="font-size:11px;font-style:italic;color:#7D5430;">MAY THIS WEDDING BE LIGHT UPON YOU AND A SHELTER FOR YEARS TO COME.</div>
    </div>
    <div class="scene" id="s4" onclick="event.stopPropagation()">
      <div class="uc">YOUR BLESSING IS THE GIFT WE HOLD DEAREST</div>
      <div style="font-size:17px;font-weight:700;letter-spacing:2px;margin-top:10px;">${dateText}</div>
      <div style="font-size:13px;font-weight:700;color:#8E6130;margin-top:4px;">${timeText}</div>
      <div style="font-size:15px;font-weight:700;margin-top:10px;">${venue}</div>
      <div style="font-size:12px;color:#7D5430;margin-top:2px;">${area}</div>
      <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
    </div>
    <div class="scene" id="s5">
      <div class="uc">WE AWAIT YOUR BLESSINGS</div>
      <div class="script" style="margin:10px 0 6px;">${groom} &amp; ${bride}</div>
      <div style="font-size:12px;color:#7D5430;">${dateText} · ${venue}</div>
      <button class="btn" onclick="event.stopPropagation(); go(0)">Replay Video ↺</button>
      <div class="uc" style="margin-top:14px;font-size:9px;">DAWATLINK</div>
    </div>
  </div>

  <div class="foot">
    <button class="pill" onclick="go(cur - 1)">← Prev</button>
    <span style="font-size:9.5px;letter-spacing:2.5px;">DAWATLINK</span>
    <button class="pill" onclick="nextScene()">Next →</button>
  </div>
</div>
<script>
  var cur = 0, playing = true, timer = null;
  function render() {
    for (var i = 0; i < 6; i++) {
      document.getElementById('s' + i).classList.toggle('show', i === cur);
      var b = document.getElementById('bars').children[i];
      b.className = 'bar' + (i < cur ? ' done' : i === cur ? ' active' : '');
    }
    document.getElementById('lbl').textContent = 'Patromohol · ' + (cur + 1) + '/6';
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing) return;
    timer = setTimeout(function() { if (cur < 5) { cur++; render(); schedule(); } else { playing = false; document.getElementById('pp').textContent = '▶ Play'; } }, 4500);
  }
  function go(n) { cur = Math.max(0, Math.min(5, n)); render(); schedule(); }
  function nextScene() { go(cur < 5 ? cur + 1 : 0); }
  function togglePlay() { playing = !playing; document.getElementById('pp').textContent = playing ? '⏸ Pause' : '▶ Play'; schedule(); }
  render(); schedule();
</script>
</body>
</html>`;
}

function buildMehfilRoyalVideoHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Arian');
  const bride = escapeHtml(params.brideName?.trim() || 'Nabila');
  const initials = escapeHtml(
    `${(params.brideName?.trim() || 'N')[0]?.toUpperCase() || 'N'} / ${(params.groomName?.trim() || 'A')[0]?.toUpperCase() || 'A'}`
  );
  const dateText = escapeHtml(params.dateText?.trim() || 'DECEMBER · 2026');
  const dayNum = escapeHtml((params.dateText?.match(/\d{1,2}/)?.[0] || '20').padStart(2, '0'));
  const timeText = escapeHtml(params.timeText?.trim() || '6:00 PM IN THE EVENING');
  const venue = escapeHtml(params.venueText?.trim() || 'The Grand Ballroom');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment, Dhaka');
  const headerText = escapeHtml(params.headerText?.trim() || 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() || `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Senakunja'} ${params.areaText || 'Dhaka'}`)}`
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${bride} &amp; ${groom} — Mehfil Royal Video (DawatLink)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; min-height: 100%; font-family: Georgia, "Noto Serif Bengali", serif; background: #FAF1DF; color: #5B3A1D; overflow-x: hidden; }
  .env { min-height: 100vh; position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; background: linear-gradient(180deg,#FBF4E6,#EAD6B3); cursor: pointer; text-align: center; }
  .seal { width: 84px; height: 108px; border-radius: 50%; background: radial-gradient(circle at 35% 28%,#FFF,#FAF0DB 62%,#DEC088); border: 3px solid #D4A553; box-shadow: 0 12px 26px rgba(100,62,24,0.3); display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; z-index: 4; }
  @keyframes twirl { 0%,100% { transform: scaleX(1); } 50% { transform: scaleX(-1); } }
  .twirl { display: inline-block; animation: twirl 4.2s ease-in-out infinite; }
  .scroll { display: none; border-left: 6px solid #C69A4E; border-right: 6px solid #C69A4E; box-shadow: inset 0 0 0 2px #8C1D24; }
  .sec { padding: 26px 16px; text-align: center; border-bottom: 1px dashed #D4A95A; }
  .uc { font-size: 10px; letter-spacing: 2.6px; color: #9B7036; font-weight: 700; text-transform: uppercase; }
  .crimson { color: #8C1D24; }
  .arch { border: 1.5px solid #C69A4E; border-radius: 110px 110px 16px 16px; padding: 24px 14px; background: #FFFDF8; }
  .cd { display: grid; grid-template-columns: repeat(4,1fr); gap: 6px; margin-top: 14px; }
  .cd > div { background: #FFFDF8; border: 1.2px solid #D4A95A; border-radius: 24px 24px 10px 10px; padding: 10px 4px; }
  .cd b { display: block; font-size: 18px; color: #8C1D24; }
  .cd span { font-size: 8px; color: #8C6230; font-weight: 700; }
  .rsvp { background: linear-gradient(180deg,#A31D28,#7C121B); border-radius: 16px; padding: 8px; color: #FFF6E6; }
  .rsvp-in { border: 1.2px solid rgba(246,215,142,0.7); border-radius: 10px; padding: 18px 12px; }
  .in { width: 100%; border-radius: 10px; border: 1px solid #F6D78E; padding: 9px 10px; font-size: 12px; margin: 6px 0; }
  .btn { display: inline-block; margin-top: 10px; padding: 9px 18px; border-radius: 999px; background: #C6923A; color: #FFFDF8; font-size: 11.5px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
</style>
</head>
<body>
  <div id="env" class="env" onclick="openLetter()">
    <div style="font-size:26px;margin-bottom:14px;">🌹 ✨ 🌹</div>
    <div class="seal"><small style="font-size:8.5px;letter-spacing:2px;color:#9B7036;font-weight:700;">MEHFIL</small><b style="font-size:18px;font-style:italic;color:#8C1D24;margin-top:4px;">${initials}</b></div>
    <div style="margin-top:24px;font-size:13px;letter-spacing:3px;font-weight:700;color:#8C1D24;">${bride.toUpperCase()} &amp; ${groom.toUpperCase()}</div>
    <div class="btn" style="background:#8C1D24;margin-top:12px;">TAP SEAL TO OPEN LETTER</div>
    <div class="uc" style="margin-top:14px;">DAWATLINK</div>
  </div>

  <div id="sc" class="scroll">
    <section class="sec">
      <div class="arch">
        <div class="uc">WE ARE GETTING MARRIED</div>
        <h1 class="crimson" style="font-size:30px;letter-spacing:2px;margin-top:8px;">${bride.toUpperCase()}</h1>
        <div style="font-style:italic;color:#C69A4E;font-size:18px;">&amp;</div>
        <h1 class="crimson" style="font-size:30px;letter-spacing:2px;">${groom.toUpperCase()}</h1>
        <div style="margin-top:14px;font-size:32px;">🤵 <span class="twirl">💃</span> ✨</div>
      </div>
    </section>

    <section class="sec">
      <div class="uc">IN THE NAME OF ALLAH</div>
      <div class="crimson" style="font-size:22px;margin:8px 0;">${headerText}</div>
      <p style="font-size:11.5px;font-style:italic;line-height:1.6;">&ldquo;And of His signs is that He created for you from yourselves mates that you may find tranquility in them.&rdquo;</p>
      <div class="uc crimson" style="margin-top:6px;">QURAN · AR-RUM 30:21</div>
    </section>

    <section class="sec">
      <div class="uc">THE WEDDING · FRIDAY</div>
      <div style="font-size:58px;font-weight:600;color:#C6923A;line-height:1;margin:8px 0;">${dayNum}</div>
      <div style="font-size:13px;letter-spacing:2.5px;font-weight:700;">${dateText}</div>
      <div style="font-size:11px;margin-top:4px;">${timeText}</div>
      <div class="cd">
        <div><b>05</b><span>DAYS</span></div><div><b>17</b><span>HOURS</span></div>
        <div><b>46</b><span>MIN</span></div><div><b id="ms">48</b><span>SEC</span></div>
      </div>
    </section>

    <section class="sec">
      <div class="uc">THE CELEBRATIONS</div>
      <div style="background:#FFFDF8;border:1.2px solid #D4A95A;border-radius:14px;padding:14px;margin-top:10px;">
        <div class="crimson" style="font-weight:700;letter-spacing:2px;">THE WEDDING</div>
        <div style="font-size:14px;font-weight:700;margin-top:6px;">${venue}</div>
        <div style="font-size:11.5px;">${area}</div>
        <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">DIRECTIONS</a>
      </div>
    </section>

    <section class="sec">
      <div class="crimson" style="font-size:15px;letter-spacing:2.5px;font-weight:700;margin-bottom:10px;">WILL YOU JOIN US?</div>
      <div class="rsvp"><div class="rsvp-in">
        <form id="mf" onsubmit="subM(event)">
          <input id="mn" class="in" required placeholder="Your full name" />
          <input class="in" placeholder="A wish for ${bride} &amp; ${groom}..." />
          <button type="submit" class="btn" style="background:#F6D78E;color:#6E141C;width:100%;">CONFIRM ATTENDANCE</button>
        </form>
        <div id="md" style="display:none;padding:12px 0;color:#F6D78E;font-weight:700;font-size:13px;"></div>
      </div></div>
      <div class="uc" style="margin-top:16px;">🌹 DAWATLINK 🌹</div>
    </section>
  </div>
<script>
  var sVal = 48;
  setInterval(function(){ sVal = sVal > 0 ? sVal - 1 : 59; var el = document.getElementById('ms'); if(el) el.textContent = (sVal < 10 ? '0' : '') + sVal; }, 1000);
  function openLetter() { document.getElementById('env').style.display='none'; document.getElementById('sc').style.display='block'; window.scrollTo(0,0); }
  function subM(e) { e.preventDefault(); document.getElementById('mf').style.display='none'; var d=document.getElementById('md'); d.style.display='block'; d.textContent='Thank you '+document.getElementById('mn').value+'! Attendance confirmed.'; }
</script>
</body>
</html>`;
}

function buildKollyaniVideoHtml(params: AnimatedPreviewUrlParams): string {
  const bride = escapeHtml(params.brideName?.trim() || 'কল্যাণী');
  const groom = escapeHtml(params.groomName?.trim() || 'অপূর্ব');
  const dateText = escapeHtml(params.dateText?.trim() || '১৯শে ডিসেম্বর ২০২৬ খ্রিস্টাব্দ');
  const timeText = escapeHtml(params.timeText?.trim() || 'সন্ধ্যা ৭:৩০ ঘটিকা');
  const venue = escapeHtml(params.venueText?.trim() || 'নিজ বাসভবন');
  const area = escapeHtml(params.areaText?.trim() || 'ধানমন্ডি, ঢাকা');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() || `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Dhaka'} ${params.areaText || ''}`)}`
  );

  return `<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${bride} ও ${groom} — কল্যাণী ভিডিও (DawatLink)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; font-family: "Noto Serif Bengali", Georgia, serif; background: radial-gradient(circle at center,#5E0B13,#2A0306); color: #FFF4DC; overflow: hidden; }
  .wrap { height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 14px 16px 16px; }
  .bars { display: flex; gap: 4px; }
  .bar { flex: 1; height: 3.5px; border-radius: 99px; background: rgba(255,240,210,0.28); overflow: hidden; }
  .bar > i { display: block; height: 100%; width: 0%; background: #F4CF7B; }
  .bar.done > i { width: 100%; }
  .bar.active > i { width: 100%; transition: width 4.8s linear; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 11px; color: #F4CF7B; font-weight: 700; }
  .pill { border: 1px solid rgba(244,207,123,0.55); background: rgba(42,5,9,0.72); color: #FFF4DC; border-radius: 999px; padding: 4px 10px; font-size: 10.5px; font-weight: 700; cursor: pointer; }
  .stage { flex: 1; display: flex; align-items: center; justify-content: center; text-align: center; padding: 16px; }
  .scene { display: none; animation: fadeIn 0.6s ease; max-width: 290px; width: 100%; }
  .scene.show { display: block; }
  .arch { background: rgba(255,250,240,0.95); color: #5C1118; border: 2px solid #C9963E; border-radius: 120px 120px 20px 20px; padding: 28px 20px; }
  .btn { display: inline-block; margin-top: 12px; padding: 8px 18px; border-radius: 999px; background: #F4CF7B; color: #4E0A10; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
  .foot { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #F4CF7B; font-weight: 700; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
<div class="wrap">
  <div>
    <div class="bars" id="bars">
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
    </div>
    <div class="top">
      <span id="lbl">কল্যাণী · 1/6</span>
      <div>
        <button class="pill" id="pp" onclick="togglePlay()">⏸ Pause</button>
        <button class="pill" onclick="go(0)">↺</button>
      </div>
    </div>
  </div>

  <div class="stage" onclick="nextScene()">
    <div class="scene show" id="s0">
      <div class="arch">
        <div style="font-size:11px;color:#9E6E24;font-weight:700;">🌿 শুভ বিবাহ 🌿</div>
        <div style="font-size:36px;font-weight:700;color:#8F1620;line-height:1.2;margin-top:8px;">শুভ<br/>পরিণয়</div>
        <div style="font-size:20px;font-weight:700;margin-top:12px;">${bride} ও ${groom}</div>
        <div style="font-size:24px;margin-top:10px;">🙏 🪷 🙏</div>
      </div>
    </div>
    <div class="scene" id="s1">
      <div style="font-size:19px;font-weight:700;color:#F6DF9C;line-height:1.45;">ভালোবাসার অঙ্গীকারে<br/>আপনার নিমন্ত্রণ</div>
      <div style="font-size:36px;margin:16px 0;">🎀 🏺 ✨</div>
      <div style="font-size:13px;color:#F2CFA0;">${bride} ও ${groom}-এর শুভ গাঁটছড়া</div>
    </div>
    <div class="scene" id="s2">
      <div style="font-size:12px;font-style:italic;color:#F6DF9C;margin-bottom:10px;">&ldquo;সাত পাকে বাঁধা পড়ে শুরু হলো পথচলা!&rdquo;</div>
      <div style="font-size:20px;font-weight:700;margin-bottom:12px;">পরিচিতি</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div style="border:1px solid #E5B965;border-radius:14px;padding:10px;"><b>কন্যার পরিচয়</b><br/>${bride}</div>
        <div style="border:1px solid #E5B965;border-radius:14px;padding:10px;"><b>বরের পরিচয়</b><br/>${groom}</div>
      </div>
    </div>
    <div class="scene" id="s3" onclick="event.stopPropagation()">
      <div style="font-size:24px;font-weight:700;color:#F6DF9C;margin-bottom:10px;">স্মারকলিপি</div>
      <div style="font-size:14px;font-weight:700;">শুভ বিবাহ</div>
      <div style="font-size:12px;color:#F3D9B1;margin:3px 0 10px;">${dateText} · ${timeText}</div>
      <div style="font-size:14px;font-weight:700;">স্থান</div>
      <div style="font-size:12px;color:#F3D9B1;margin-top:3px;">${venue}, ${area}</div>
      <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">Google Maps দেখুন</a>
    </div>
    <div class="scene" id="s4">
      <div style="font-size:18px;font-weight:700;color:#F6DF9C;margin-bottom:10px;">শ্রী শ্রী প্রজাপতয়ে নমঃ</div>
      <p style="font-size:12px;line-height:1.7;">সবিনয় নিবেদন, আগামী ${dateText} ${bride} ও ${groom}-এর শুভ বিবাহের মঙ্গল অনুষ্ঠানে আপনার সপরিবার উপস্থিতি ও আশীর্বাদ একান্ত কাম্য।</p>
    </div>
    <div class="scene" id="s5">
      <div class="arch">
        <div style="font-size:28px;font-weight:700;color:#8F1620;">${bride} ও ${groom}</div>
        <div style="font-size:12px;margin-top:6px;">${dateText} · ${venue}</div>
        <button class="btn" style="background:#8F1620;color:#FFF4DC;" onclick="event.stopPropagation(); go(0)">আবার দেখুন ↺</button>
        <div style="font-size:10px;letter-spacing:3px;color:#8F1620;margin-top:12px;font-weight:700;">DAWATLINK</div>
      </div>
    </div>
  </div>

  <div class="foot">
    <button class="pill" onclick="go(cur - 1)">← আগে</button>
    <span style="font-size:9.5px;letter-spacing:2.5px;">DAWATLINK</span>
    <button class="pill" onclick="nextScene()">পরে →</button>
  </div>
</div>
<script>
  var cur = 0, playing = true, timer = null;
  function render() {
    for (var i = 0; i < 6; i++) {
      document.getElementById('s' + i).classList.toggle('show', i === cur);
      var b = document.getElementById('bars').children[i];
      b.className = 'bar' + (i < cur ? ' done' : i === cur ? ' active' : '');
    }
    document.getElementById('lbl').textContent = 'কল্যাণী · ' + (cur + 1) + '/6';
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing) return;
    timer = setTimeout(function() { if (cur < 5) { cur++; render(); schedule(); } else { playing = false; document.getElementById('pp').textContent = '▶ Play'; } }, 4800);
  }
  function go(n) { cur = Math.max(0, Math.min(5, n)); render(); schedule(); }
  function nextScene() { go(cur < 5 ? cur + 1 : 0); }
  function togglePlay() { playing = !playing; document.getElementById('pp').textContent = playing ? '⏸ Pause' : '▶ Play'; schedule(); }
  render(); schedule();
</script>
</body>
</html>`;
}

function buildPorinoyVideoHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'অমর');
  const bride = escapeHtml(params.brideName?.trim() || 'শ্রেয়া');
  const dateText = escapeHtml(params.dateText?.trim() || '১৯শে ডিসেম্বর ২০২৬');
  const timeText = escapeHtml(params.timeText?.trim() || 'সন্ধ্যা ৭:৩০ ঘটিকা');
  const venue = escapeHtml(params.venueText?.trim() || 'নিজ বাসভবন');
  const area = escapeHtml(params.areaText?.trim() || 'ধানমন্ডি, ঢাকা');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() || `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Dhaka'} ${params.areaText || ''}`)}`
  );

  return `<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} ও ${bride} — পরিণয় ভিডিও (DawatLink)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; font-family: "Noto Serif Bengali", Georgia, serif; background: radial-gradient(circle at center,#FFFDF7,#EAD6B9); color: #5A1418; overflow: hidden; }
  .wrap { height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 14px 16px 16px; border: 5px solid #A61C24; }
  .bars { display: flex; gap: 4px; }
  .bar { flex: 1; height: 3.5px; border-radius: 99px; background: rgba(166,28,36,0.2); overflow: hidden; }
  .bar > i { display: block; height: 100%; width: 0%; background: #A61C24; }
  .bar.done > i { width: 100%; }
  .bar.active > i { width: 100%; transition: width 4.6s linear; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 11px; color: #A61C24; font-weight: 700; }
  .pill { border: 1px solid #A61C24; background: #FFFDF7; color: #A61C24; border-radius: 999px; padding: 3px 10px; font-size: 10.5px; font-weight: 700; cursor: pointer; }
  .stage { flex: 1; display: flex; align-items: center; justify-content: center; text-align: center; padding: 14px; }
  .scene { display: none; animation: fadeIn 0.6s ease; max-width: 285px; width: 100%; }
  .scene.show { display: block; }
  .arch { border: 2px solid #A61C24; border-radius: 110px 110px 16px 16px; padding: 28px 20px; background: #FFFDF8; }
  .btn { display: inline-block; margin-top: 12px; padding: 8px 18px; border-radius: 999px; background: #A61C24; color: #FFFDF8; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
  .foot { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #A61C24; font-weight: 700; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
<div class="wrap">
  <div>
    <div class="bars" id="bars">
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
    </div>
    <div class="top">
      <span id="lbl">পরিণয় · 1/6</span>
      <div>
        <button class="pill" id="pp" onclick="togglePlay()">⏸ Pause</button>
        <button class="pill" onclick="go(0)">↺</button>
      </div>
    </div>
  </div>
  <div class="stage" onclick="nextScene()">
    <div class="scene show" id="s0"><div class="arch"><div style="font-size:12px;color:#B07D2B;font-weight:700;">🌿 পরিণয় 🌿</div><div style="font-size:38px;font-weight:700;color:#A61C24;margin-top:8px;">শুভ<br/>বিবাহ</div><div style="font-size:24px;margin-top:12px;">🥁 🐚 🪔</div></div></div>
    <div class="scene" id="s1"><div style="font-size:24px;font-weight:700;color:#A61C24;">আমাদের মেয়ের বিয়ে</div><div style="font-size:20px;font-weight:700;margin-top:10px;">${groom} ও ${bride}</div><div style="font-size:26px;margin-top:14px;">👣 🪷 👣</div></div>
    <div class="scene" id="s2"><div style="font-size:22px;font-weight:700;color:#A61C24;margin-bottom:10px;">পরিচিতি</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div style="border:1px solid #A61C24;border-radius:14px;padding:10px;"><b>বধূমাতা</b><br/>${bride}</div><div style="border:1px solid #A61C24;border-radius:14px;padding:10px;"><b>বরপক্ষ</b><br/>${groom}</div></div></div>
    <div class="scene" id="s3" onclick="event.stopPropagation()"><div style="font-size:22px;font-weight:700;color:#A61C24;margin-bottom:8px;">স্মারকলিপি</div><div style="font-size:13px;font-weight:700;">${dateText} · ${timeText}</div><div style="font-size:12px;margin-top:4px;">${venue}, ${area}</div><a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">Google Maps দেখুন</a></div>
    <div class="scene" id="s4"><div style="font-size:17px;font-weight:700;color:#A61C24;margin-bottom:8px;">শ্রী শ্রী প্রজাপতয়ে নমঃ</div><p style="font-size:12px;line-height:1.7;">আগামী ${dateText} ${groom} ও ${bride}-এর শুভ বিবাহে আপনার সপরিবার উপস্থিতি ও আশীর্বাদ একান্ত কাম্য।</p></div>
    <div class="scene" id="s5"><div class="arch"><div style="font-size:26px;font-weight:700;color:#A61C24;">${groom} ও ${bride}</div><button class="btn" onclick="event.stopPropagation(); go(0)">আবার দেখুন ↺</button><div style="font-size:10px;letter-spacing:3px;margin-top:12px;font-weight:700;">DAWATLINK</div></div></div>
  </div>
  <div class="foot">
    <button class="pill" onclick="go(cur - 1)">← আগে</button>
    <span style="font-size:9.5px;letter-spacing:2.5px;">DAWATLINK</span>
    <button class="pill" onclick="nextScene()">পরে →</button>
  </div>
</div>
<script>
  var cur = 0, playing = true, timer = null;
  function render() {
    for (var i = 0; i < 6; i++) {
      document.getElementById('s' + i).classList.toggle('show', i === cur);
      var b = document.getElementById('bars').children[i];
      b.className = 'bar' + (i < cur ? ' done' : i === cur ? ' active' : '');
    }
    document.getElementById('lbl').textContent = 'পরিণয় · ' + (cur + 1) + '/6';
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing) return;
    timer = setTimeout(function() { if (cur < 5) { cur++; render(); schedule(); } else { playing = false; document.getElementById('pp').textContent = '▶ Play'; } }, 4600);
  }
  function go(n) { cur = Math.max(0, Math.min(5, n)); render(); schedule(); }
  function nextScene() { go(cur < 5 ? cur + 1 : 0); }
  function togglePlay() { playing = !playing; document.getElementById('pp').textContent = playing ? '⏸ Pause' : '▶ Play'; schedule(); }
  render(); schedule();
</script>
</body>
</html>`;
}

function buildShornomoholVideoHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Aymain');
  const bride = escapeHtml(params.brideName?.trim() || 'Munjarin');
  const parents = escapeHtml(
    params.parentsText?.trim() || 'MR. YUSUF RAHMAN & MRS. AMINA RAHMAN · MR. IBRAHIM NOOR & MRS. ANJUM NOOR'
  );
  const dateText = escapeHtml(params.dateText?.trim() || '15 DECEMBER 2026');
  const timeText = escapeHtml(params.timeText?.trim() || '08:00 PM');
  const venue = escapeHtml(params.venueText?.trim() || 'Shenakunja');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() && /^https?:\/\//i.test(params.mapsUrl.trim())
      ? params.mapsUrl.trim()
      : `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Shenakunja'} ${params.areaText || 'Dhaka'}`)}`
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Shornomohol Video (DawatLink)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; font-family: Georgia, "Times New Roman", serif; background: radial-gradient(circle at 50% 30%, #162647, #091121 75%); color: #FFF8E8; overflow: hidden; }
  .wrap { height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 14px 16px 16px; border: 4px solid #E6C078; }
  .bars { display: flex; gap: 4px; }
  .bar { flex: 1; height: 3.5px; border-radius: 99px; background: rgba(255,255,255,0.22); overflow: hidden; }
  .bar > i { display: block; height: 100%; width: 0%; background: #F2CE82; }
  .bar.done > i { width: 100%; }
  .bar.active > i { width: 100%; transition: width 4.8s linear; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 10.5px; color: #F5D68E; font-weight: 700; letter-spacing: 1.5px; }
  .pill { border: 1px solid #E6C078; background: rgba(10,20,38,0.75); color: #F5D68E; border-radius: 999px; padding: 3px 10px; font-size: 10.5px; font-weight: 700; cursor: pointer; }
  .stage { flex: 1; display: flex; align-items: center; justify-content: center; text-align: center; padding: 12px; }
  .scene { display: none; animation: fadeIn 0.7s ease; max-width: 290px; width: 100%; }
  .scene.show { display: block; }
  .arch { border: 2px solid #E6C078; border-radius: 120px 120px 18px 18px; padding: 28px 18px; background: linear-gradient(180deg, rgba(138,27,39,0.35), rgba(10,20,38,0.85)); box-shadow: 0 0 28px rgba(230,192,120,0.28); }
  .btn { display: inline-block; margin-top: 14px; padding: 8px 18px; border-radius: 999px; background: #8A1B27; border: 1px solid #F2CE82; color: #FFF8E8; font-size: 12px; font-weight: 700; text-decoration: none; cursor: pointer; }
  .foot { display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: #F5D68E; font-weight: 700; letter-spacing: 2px; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
<div class="wrap">
  <div>
    <div class="bars" id="bars">
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
    </div>
    <div class="top">
      <span id="lbl">SHORNOMOHOL · 1/6</span>
      <div>
        <button class="pill" id="pp" onclick="togglePlay()">⏸ Pause</button>
        <button class="pill" onclick="go(0)">↺</button>
      </div>
    </div>
  </div>
  <div class="stage" onclick="nextScene()">
    <div class="scene show" id="s0"><div class="arch"><div style="font-size:11px;letter-spacing:3px;color:#F2CE82;">✦ DAWATLINK ✦</div><div style="font-size:32px;font-style:italic;font-weight:700;color:#F5D68E;margin-top:8px;">Shornomohol</div><div style="font-size:13px;color:#FCE6B8;margin-top:6px;">Wedding Ceremony</div><div style="font-size:26px;margin-top:14px;">🕌 ✨</div></div></div>
    <div class="scene" id="s1"><div style="font-size:11px;letter-spacing:3px;color:#F2CE82;">SHORNOMOHOL PALACE</div><div style="font-size:24px;font-style:italic;font-weight:700;margin-top:12px;line-height:1.4;">You are Invited<br/>to the wedding of</div></div>
    <div class="scene" id="s2"><div style="font-size:34px;font-style:italic;font-weight:700;color:#FFF8E8;">${groom}</div><div style="font-size:24px;font-style:italic;color:#F2CE82;margin:6px 0;">&amp;</div><div style="font-size:34px;font-style:italic;font-weight:700;color:#FFF8E8;">${bride}</div></div>
    <div class="scene" id="s3"><div style="font-size:10.5px;letter-spacing:2.4px;color:#F2CE82;font-weight:700;">WITH THE BLESSINGS OF OUR FAMILIES</div><p style="font-size:13px;line-height:1.65;margin-top:12px;font-weight:700;">${parents}</p><p style="font-size:11px;font-style:italic;color:#FCE6B8;margin-top:14px;">MAY THIS WEDDING BE A BLESSING TODAY AND A SHELTER FOR YEARS TO COME.</p></div>
    <div class="scene" id="s4" onclick="event.stopPropagation()"><div style="font-size:10.5px;letter-spacing:2.2px;color:#F2CE82;font-weight:700;">YOUR BLESSING IS THE GIFT WE HOLD DEAREST</div><div style="font-size:22px;font-weight:700;margin-top:12px;">${dateText}</div><div style="font-size:14px;color:#F5D68E;margin-top:4px;font-weight:700;">${timeText}</div><div style="font-size:18px;font-weight:700;margin-top:10px;">${venue}</div><div style="font-size:12px;color:#FCE6B8;margin-top:2px;">${area}</div><a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">Open Google Maps</a></div>
    <div class="scene" id="s5"><div class="arch"><div style="font-size:24px;font-style:italic;font-weight:700;">${groom} &amp; ${bride}</div><button class="btn" onclick="event.stopPropagation(); go(0)">Replay Video ↺</button><div style="font-size:10px;letter-spacing:3px;color:#F2CE82;margin-top:12px;">DAWATLINK</div></div></div>
  </div>
  <div class="foot">
    <button class="pill" onclick="go(cur - 1)">← Prev</button>
    <span>DAWATLINK</span>
    <button class="pill" onclick="nextScene()">Next →</button>
  </div>
</div>
<script>
  var cur = 0, playing = true, timer = null;
  function render() {
    for (var i = 0; i < 6; i++) {
      document.getElementById('s' + i).classList.toggle('show', i === cur);
      var b = document.getElementById('bars').children[i];
      b.className = 'bar' + (i < cur ? ' done' : i === cur ? ' active' : '');
    }
    document.getElementById('lbl').textContent = 'SHORNOMOHOL · ' + (cur + 1) + '/6';
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing) return;
    timer = setTimeout(function() { if (cur < 5) { cur++; render(); schedule(); } else { playing = false; document.getElementById('pp').textContent = '▶ Play'; } }, 4800);
  }
  function go(n) { cur = Math.max(0, Math.min(5, n)); render(); schedule(); }
  function nextScene() { go(cur < 5 ? cur + 1 : 0); }
  function togglePlay() { playing = !playing; document.getElementById('pp').textContent = playing ? '⏸ Pause' : '▶ Play'; schedule(); }
  render(); schedule();
</script>
</body>
</html>`;
}

function buildShubhodristiVideoHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Anil Kumar');
  const bride = escapeHtml(params.brideName?.trim() || 'Priya Nandi');
  const parents = escapeHtml(params.parentsText?.trim() || 'With the blessings of our families');
  const dateText = escapeHtml(params.dateText?.trim() || 'Wednesday, 19 December 2026');
  const timeText = escapeHtml(params.timeText?.trim() || 'At 8 PM');
  const venue = escapeHtml(params.venueText?.trim() || 'Shenakunja');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() && /^https?:\/\//i.test(params.mapsUrl.trim())
      ? params.mapsUrl.trim()
      : `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Shenakunja'} ${params.areaText || 'Dhaka'}`)}`
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Shubhodristi Video (DawatLink)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; font-family: "Noto Serif Bengali", Georgia, serif; background: radial-gradient(circle at 50% 35%, #FFFBF2, #E6D2B6); color: #5C2018; overflow: hidden; }
  .wrap { height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 14px 16px 16px; border: 5px solid #8A1B27; }
  .bars { display: flex; gap: 4px; }
  .bar { flex: 1; height: 3.5px; border-radius: 99px; background: rgba(138,27,39,0.22); overflow: hidden; }
  .bar > i { display: block; height: 100%; width: 0%; background: #8A1B27; }
  .bar.done > i { width: 100%; }
  .bar.active > i { width: 100%; transition: width 5.6s linear; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 10.5px; color: #8A1B27; font-weight: 700; letter-spacing: 1.4px; }
  .pill { border: 1px solid #8A1B27; background: #FFFBF2; color: #8A1B27; border-radius: 999px; padding: 3px 10px; font-size: 10.5px; font-weight: 700; cursor: pointer; }
  .stage { flex: 1; display: flex; align-items: center; justify-content: center; text-align: center; padding: 12px; }
  .scene { display: none; animation: fadeIn 0.7s ease; max-width: 285px; width: 100%; }
  .scene.show { display: block; }
  .arch { border: 2px solid #C98A3A; border-radius: 120px 120px 18px 18px; padding: 26px 18px; background: rgba(255,251,242,0.92); box-shadow: 0 8px 24px rgba(138,27,39,0.14); }
  .btn { display: inline-block; margin-top: 12px; padding: 8px 18px; border-radius: 999px; background: #8A1B27; color: #FFF8EA; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
  .foot { display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: #8A1B27; font-weight: 700; letter-spacing: 2px; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
<div class="wrap">
  <div>
    <div class="bars" id="bars">
      <div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div><div class="bar"><i></i></div>
    </div>
    <div class="top">
      <span id="lbl">SHUBHODRISTI · 1/4</span>
      <div>
        <button class="pill" id="pp" onclick="togglePlay()">⏸ Pause</button>
        <button class="pill" onclick="go(0)">↺</button>
      </div>
    </div>
  </div>
  <div class="stage" onclick="nextScene()">
    <div class="scene show" id="s0"><div class="arch"><div style="font-size:11px;letter-spacing:2.5px;color:#9A6326;font-weight:700;">✦ DAWATLINK ✦</div><div style="font-size:24px;font-weight:700;color:#8A1B27;margin-top:10px;">শ্রী শ্রী প্রজাপতয়ে নমঃ</div><div style="font-size:34px;margin-top:14px;">🎀 🪔</div><div style="font-size:12px;color:#7A4430;margin-top:8px;">Shubhodristi · Hindu Wedding Invitation</div></div></div>
    <div class="scene" id="s1"><div style="font-size:26px;">🦚</div><p style="font-size:11.5px;color:#7A4430;margin-top:6px;">${parents}</p><div style="font-size:28px;font-style:italic;font-weight:700;color:#8A1B27;margin-top:12px;">${groom}</div><div style="font-size:18px;font-style:italic;color:#C98A3A;margin:4px 0;">&amp;</div><div style="font-size:28px;font-style:italic;font-weight:700;color:#8A1B27;">${bride}</div><div style="font-size:22px;margin-top:12px;">🪔</div></div>
    <div class="scene" id="s2" onclick="event.stopPropagation()"><div style="font-size:24px;">🦚</div><div style="font-size:22px;font-style:italic;font-weight:700;color:#8A1B27;margin-top:4px;">${groom} &amp; ${bride}</div><div style="margin-top:10px;padding:10px;border:1px solid #C98A3A;border-radius:12px;background:#FFFDF8;"><div style="font-size:13px;font-weight:700;">${dateText} · ${timeText}</div><div style="font-size:13px;font-weight:700;color:#8A1B27;margin-top:4px;">${venue}</div><div style="font-size:11.5px;color:#7A4430;">${area}</div></div><a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">View on Map</a></div>
    <div class="scene" id="s3"><div class="arch"><div style="font-size:24px;">🦚</div><div style="font-size:24px;font-style:italic;font-weight:700;color:#8A1B27;margin-top:6px;">${groom} &amp; ${bride}</div><p style="font-size:12.5px;font-style:italic;color:#5C2018;margin-top:8px;">Your presence will make our day extra special</p><button class="btn" onclick="event.stopPropagation(); go(0)">Replay Video ↺</button><div style="font-size:10px;letter-spacing:3px;color:#9A6326;margin-top:12px;font-weight:700;">DAWATLINK</div></div></div>
  </div>
  <div class="foot">
    <button class="pill" onclick="go(cur - 1)">← Prev</button>
    <span>DAWATLINK</span>
    <button class="pill" onclick="nextScene()">Next →</button>
  </div>
</div>
<script>
  var cur = 0, playing = true, timer = null;
  function render() {
    for (var i = 0; i < 4; i++) {
      document.getElementById('s' + i).classList.toggle('show', i === cur);
      var b = document.getElementById('bars').children[i];
      b.className = 'bar' + (i < cur ? ' done' : i === cur ? ' active' : '');
    }
    document.getElementById('lbl').textContent = 'SHUBHODRISTI · ' + (cur + 1) + '/4';
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing) return;
    timer = setTimeout(function() { if (cur < 3) { cur++; render(); schedule(); } else { playing = false; document.getElementById('pp').textContent = '▶ Play'; } }, 5600);
  }
  function go(n) { cur = Math.max(0, Math.min(3, n)); render(); schedule(); }
  function nextScene() { go(cur < 3 ? cur + 1 : 0); }
  function togglePlay() { playing = !playing; document.getElementById('pp').textContent = playing ? '⏸ Pause' : '▶ Play'; schedule(); }
  render(); schedule();
</script>
</body>
</html>`;
}

function buildMayurpankhiPremiumHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Rafsaan');
  const bride = escapeHtml(params.brideName?.trim() || 'Xefer');
  const parents = escapeHtml(
    params.parentsText?.trim() || 'Mr. Yusuf Rahman & Mrs. Amina Rahman · Mr. Ibrahim Noor & Mrs. Anjum Noor'
  );
  const dateText = escapeHtml(params.dateText?.trim() || '16 · 12 · 2026');
  const timeText = escapeHtml(params.timeText?.trim() || '7:00 PM – 11:00 PM');
  const venue = escapeHtml(params.venueText?.trim() || 'Senakunja');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment, Dhaka');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() && /^https?:\/\//i.test(params.mapsUrl.trim())
      ? params.mapsUrl.trim()
      : `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Senakunja'} ${params.areaText || 'Dhaka'}`)}`
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Mayurpankhi (DawatLink)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; font-family: Georgia, "Times New Roman", serif; background: #FAF5EC; color: #23302B; }
  .hero { min-height: 92vh; background: radial-gradient(circle at 75% 18%, #F8E29D 0%, #DFB76C 8%, #102B48 26%, #071424 100%); color: #FFF8E8; display: flex; flex-direction: column; justify-content: space-between; align-items: center; text-align: center; padding: 44px 20px 28px; border: 6px solid #071424; outline: 1px solid #DFB76C; outline-offset: -12px; }
  .sec { padding: 34px 18px; text-align: center; border-bottom: 1px solid #E5D4B2; }
  .card { max-width: 310px; margin: 0 auto; background: #FFFDF8; border: 1px solid #D4B47B; border-radius: 16px; padding: 22px 16px; }
  .tabs { display: flex; justify-content: center; gap: 6px; margin: 14px 0; }
  .tab { border: 1px solid #115E49; background: #fff; color: #115E49; border-radius: 999px; padding: 6px 12px; font-size: 11px; font-weight: 700; cursor: pointer; }
  .tab.on { background: #115E49; color: #fff; }
  .btn { display: inline-block; margin-top: 12px; padding: 9px 18px; border-radius: 999px; background: #115E49; color: #fff; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
  .foot { background: linear-gradient(180deg, #0A1D33, #061220); color: #FFF8E8; padding: 36px 20px; text-align: center; }
</style>
</head>
<body>
  <section class="hero">
    <div style="font-size:10px;letter-spacing:3px;color:#EBD094;">✦ MAYURPANKHI · DAWATLINK ✦</div>
    <div>
      <div style="font-size:10px;letter-spacing:3px;color:#EBD094;">THE WEDDING OF</div>
      <h1 style="font-size:34px;font-style:italic;margin-top:8px;">${groom} <span style="color:#E8C273;">&amp;</span> ${bride}</h1>
      <div style="margin-top:10px;font-size:12px;letter-spacing:2.5px;color:#F5DC9F;">${dateText}</div>
      <div style="margin-top:6px;font-size:13px;font-weight:700;">${venue}</div>
      <div style="font-size:11px;color:#DCE6E2;">${area}</div>
    </div>
    <div style="font-size:28px;">🦚 🛶 ✨<div style="font-size:10px;letter-spacing:3px;color:#F5DC9F;margin-top:8px;">SCROLL ↓</div></div>
  </section>

  <section class="sec">
    <div class="card">
      <div style="font-size:16px;color:#115E49;font-weight:700;">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
      <p style="font-size:11.5px;color:#5C6660;margin-top:10px;line-height:1.6;">With the blessings of our families, we joyfully invite you to celebrate the wedding of</p>
      <div style="font-size:26px;font-style:italic;font-weight:700;color:#115E49;margin-top:12px;">${groom} &amp; ${bride}</div>
      <p style="font-size:11.5px;color:#4A5550;margin-top:10px;font-weight:700;">${parents}</p>
    </div>
  </section>

  <section class="sec" style="background:#F6EFE2;">
    <div style="font-size:10px;letter-spacing:2.5px;color:#9A7535;font-weight:700;">THREE DAYS, ONE STORY OF LOVE</div>
    <h2 style="font-size:24px;font-style:italic;color:#115E49;margin-top:4px;">The celebrations</h2>
    <div class="tabs">
      <button class="tab" id="t0" onclick="pick(0)">Gaye Holud</button>
      <button class="tab on" id="t1" onclick="pick(1)">Wedding</button>
      <button class="tab" id="t2" onclick="pick(2)">Reception</button>
    </div>
    <div class="card">
      <div id="evT" style="font-size:22px;font-style:italic;font-weight:700;color:#115E49;">Wedding</div>
      <div id="evD" style="font-size:12px;color:#9A7535;font-weight:700;margin-top:6px;">${dateText} · ${timeText}</div>
      <div style="font-size:13px;font-weight:700;margin-top:8px;">${venue}</div>
      <div style="font-size:11px;color:#66706A;">${area}</div>
      <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">See directions</a>
    </div>
  </section>

  <section class="foot">
    <p style="font-size:12px;font-style:italic;color:#F5E7C8;max-width:260px;margin:0 auto;line-height:1.6;">Your prayers, your laughter and your presence are the best gifts we could ask for.</p>
    <div style="font-size:26px;font-style:italic;font-weight:700;margin-top:12px;">${groom} <span style="color:#E8C273;">&amp;</span> ${bride}</div>
    <div style="margin-top:18px;font-size:11px;letter-spacing:3.5px;color:#F5DC9F;font-weight:700;">DAWATLINK</div>
  </section>
<script>
  var DAYS = [
    { t: 'Gaye Holud', d: 'Monday, 14 December · 7:00 PM – 11:00 PM' },
    { t: 'Wedding', d: '${dateText} · ${timeText}' },
    { t: 'Reception', d: 'Friday, 18 December · 7:30 PM onwards' }
  ];
  function pick(i) {
    for (var k = 0; k < 3; k++) document.getElementById('t' + k).classList.toggle('on', k === i);
    document.getElementById('evT').textContent = DAYS[i].t;
    document.getElementById('evD').textContent = DAYS[i].d;
  }
</script>
</body>
</html>`;
}

function buildShubhoBibahoPremiumHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Raj');
  const bride = escapeHtml(params.brideName?.trim() || 'Subhashree');
  const parents = escapeHtml(
    params.parentsText?.trim() || 'Sree Subrata Mukherjee & Srimati Mitali Mukherjee · Sree Dipak Chatterjee & Srimati Aparna Chatterjee'
  );
  const dateText = escapeHtml(params.dateText?.trim() || '12 · 12 · 2026');
  const timeText = escapeHtml(params.timeText?.trim() || '7:00 PM onwards');
  const venue = escapeHtml(params.venueText?.trim() || 'Ramna Kali Bari Hall');
  const area = escapeHtml(params.areaText?.trim() || 'Ramna, Dhaka');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() && /^https?:\/\//i.test(params.mapsUrl.trim())
      ? params.mapsUrl.trim()
      : `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Ramna Kali Bari Hall'} ${params.areaText || 'Dhaka'}`)}`
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Shubho Bibaho (DawatLink)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; font-family: "Noto Serif Bengali", Georgia, serif; background: #FAF3E7; color: #3D1518; }
  .hero { min-height: 92vh; background: radial-gradient(circle at 50% 65%, #7E191F 0%, #4A0B10 58%, #2B0508 100%); color: #FFF8E8; display: flex; flex-direction: column; justify-content: space-between; align-items: center; text-align: center; padding: 44px 20px 28px; border: 6px solid #2B0508; outline: 1px solid #E8B662; outline-offset: -12px; }
  .sec { padding: 34px 18px; text-align: center; border-bottom: 1px solid #E3C7A2; }
  .card { max-width: 310px; margin: 0 auto; background: #FFFDF8; border: 1px solid #D49F59; border-radius: 16px; padding: 22px 16px; }
  .tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 14px 0; }
  .tab { border: 1px solid #9E1B24; background: #fff; color: #9E1B24; border-radius: 999px; padding: 6px 11px; font-size: 10.5px; font-weight: 700; cursor: pointer; }
  .tab.on { background: #9E1B24; color: #fff; }
  .btn { display: inline-block; margin-top: 12px; padding: 9px 18px; border-radius: 999px; background: #9E1B24; color: #fff; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
  .foot { background: linear-gradient(180deg, #2B0609, #180305); color: #FFF8E8; padding: 36px 20px; text-align: center; }
</style>
</head>
<body>
  <section class="hero">
    <div style="font-size:10px;letter-spacing:3px;color:#F2CE82;">✦ SHUBHO BIBAHO · DAWATLINK ✦</div>
    <div>
      <div style="font-size:10px;letter-spacing:3px;color:#F2CE82;">THE WEDDING OF</div>
      <h1 style="font-size:34px;font-style:italic;margin-top:8px;">${groom} <span style="color:#F2CE82;">&amp;</span> ${bride}</h1>
      <div style="margin-top:10px;font-size:12px;letter-spacing:2.5px;color:#F7DC9F;">${dateText}</div>
      <div style="margin-top:6px;font-size:13px;font-weight:700;">${venue}</div>
      <div style="font-size:11px;color:#F5D9C4;">${area}</div>
    </div>
    <div style="font-size:28px;">🪷 🐚 🪔<div style="font-size:10px;letter-spacing:3px;color:#F7DC9F;margin-top:8px;">SCROLL ↓</div></div>
  </section>

  <section class="sec">
    <div class="card">
      <div style="font-size:22px;color:#9E1B24;font-weight:700;">শুভ বিবাহ</div>
      <p style="font-size:11.5px;color:#6E4440;margin-top:10px;line-height:1.6;">With the blessings of Bhagavan and our families, we joyfully invite you to celebrate the wedding of</p>
      <div style="font-size:26px;font-style:italic;font-weight:700;color:#8A141E;margin-top:12px;">${groom} &amp; ${bride}</div>
      <p style="font-size:11.5px;color:#5A3230;margin-top:10px;font-weight:700;">${parents}</p>
    </div>
  </section>

  <section class="sec" style="background:#F5EAD9;">
    <div style="font-size:10px;letter-spacing:2.5px;color:#B37328;font-weight:700;">FOUR DAYS OF SACRED CELEBRATION</div>
    <h2 style="font-size:24px;font-style:italic;color:#8A141E;margin-top:4px;">The celebrations</h2>
    <div class="tabs">
      <button class="tab" id="s0" onclick="pick(0)">Ashirbad</button>
      <button class="tab" id="s1" onclick="pick(1)">Gaye Holud</button>
      <button class="tab on" id="s2" onclick="pick(2)">Biye</button>
      <button class="tab" id="s3" onclick="pick(3)">Boubhat</button>
    </div>
    <div class="card">
      <div id="evT" style="font-size:22px;font-style:italic;font-weight:700;color:#8A141E;">Biye</div>
      <div id="evD" style="font-size:12px;color:#B37328;font-weight:700;margin-top:6px;">${dateText} · ${timeText}</div>
      <div style="font-size:13px;font-weight:700;margin-top:8px;">${venue}</div>
      <div style="font-size:11px;color:#7A514C;">${area}</div>
      <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">See directions</a>
    </div>
  </section>

  <section class="foot">
    <p style="font-size:12px;font-style:italic;color:#F5E7C8;max-width:260px;margin:0 auto;line-height:1.6;">Your blessings are the light of our new home. Thank you for being part of our story.</p>
    <div style="font-size:26px;font-style:italic;font-weight:700;margin-top:12px;">${groom} <span style="color:#F2CE82;">&amp;</span> ${bride}</div>
    <div style="margin-top:18px;font-size:11px;letter-spacing:3.5px;color:#F7DC9F;font-weight:700;">DAWATLINK</div>
  </section>
<script>
  var DAYS = [
    { t: 'Ashirbad', d: 'Thursday, 10 December 2026 · 7:00 PM' },
    { t: 'Gaye Holud', d: 'Friday, 11 December 2026 · 11:00 AM' },
    { t: 'Biye', d: '${dateText} · ${timeText}' },
    { t: 'Boubhat', d: 'Sunday, 13 December 2026 · 7:30 PM' }
  ];
  function pick(i) {
    for (var k = 0; k < 4; k++) document.getElementById('s' + k).classList.toggle('on', k === i);
    document.getElementById('evT').textContent = DAYS[i].t;
    document.getElementById('evD').textContent = DAYS[i].d;
  }
</script>
</body>
</html>`;
}

function buildShilmohorPremiumHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Zahid');
  const bride = escapeHtml(params.brideName?.trim() || 'Mira');
  const parents = escapeHtml(
    params.parentsText?.trim() || 'Mr. Kamal Ahmed & Mrs. Salma Ahmed · Mr. Fazlul Jahan & Mrs. Hasina Jahan'
  );
  const dateText = escapeHtml(params.dateText?.trim() || '14 · 12 · 2026');
  const timeText = escapeHtml(params.timeText?.trim() || '7:00 PM – 11:00 PM');
  const venue = escapeHtml(params.venueText?.trim() || 'Senakunja');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment, Dhaka');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() && /^https?:\/\//i.test(params.mapsUrl.trim())
      ? params.mapsUrl.trim()
      : `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Senakunja'} ${params.areaText || 'Dhaka'}`)}`
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Shilmohor (DawatLink)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; font-family: Georgia, "Times New Roman", serif; background: #2B140E; color: #3A1E18; }
  .hero { min-height: 92vh; background: radial-gradient(circle at 50% 40%, #F5E7CE 0%, #E4CFAF 100%); color: #3A1E18; display: flex; flex-direction: column; justify-content: space-between; align-items: center; text-align: center; padding: 40px 20px 28px; border: 6px solid #D4B891; }
  .seal { width: 54px; height: 54px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #B8262B, #8C1419 60%, #5A090D); color: #FAF1E1; display: flex; align-items: center; justify-content: center; font-weight: 700; font-style: italic; margin: 0 auto 12px; box-shadow: 0 6px 16px rgba(0,0,0,0.4); }
  .sec { padding: 34px 18px; text-align: center; background: linear-gradient(180deg, #331912, #24100B); }
  .card { max-width: 310px; margin: 0 auto; background: #FAF1E1; border: 1px solid #D4B891; border-radius: 14px; padding: 22px 16px; }
  .tabs { display: flex; justify-content: center; gap: 6px; margin: 14px 0; }
  .tab { border: 1px solid #D8B480; background: #3D1E16; color: #F2DFC4; border-radius: 999px; padding: 6px 12px; font-size: 11px; font-weight: 700; cursor: pointer; }
  .tab.on { background: #8C1419; color: #fff; border-color: #8C1419; }
  .btn { display: inline-block; margin-top: 12px; padding: 9px 18px; border-radius: 999px; background: #8C1419; color: #fff; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
</style>
</head>
<body>
  <section class="hero">
    <div style="width:100%;text-align:left;font-style:italic;font-size:18px;color:#5E3A26;">Dear Guest,</div>
    <div>
      <div style="font-size:10px;letter-spacing:3px;color:#8E5C3E;">THE WEDDING OF</div>
      <h1 style="font-size:34px;font-style:italic;color:#761C1E;margin-top:8px;">${groom} <span style="color:#A87948;">&amp;</span> ${bride}</h1>
      <div style="margin-top:10px;font-size:12px;letter-spacing:2.5px;color:#7A5138;font-weight:700;">${dateText}</div>
      <div style="margin-top:6px;font-size:13px;font-weight:700;color:#5E3A26;">${venue}</div>
      <div style="font-size:11px;color:#7A5840;">${area}</div>
    </div>
    <div><div class="seal">✦</div><div style="font-size:10px;letter-spacing:3px;color:#7A5138;">SHILMOHOR · SCROLL ↓</div></div>
  </section>

  <section class="sec">
    <div class="card">
      <div style="font-size:16px;color:#7E1B1E;font-weight:700;">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
      <p style="font-size:10px;letter-spacing:2px;color:#9A6F46;margin-top:8px;font-weight:700;">WITH THE BLESSINGS OF OUR FAMILIES</p>
      <div style="font-size:26px;font-style:italic;font-weight:700;color:#761C1E;margin-top:12px;">${groom} &amp; ${bride}</div>
      <p style="font-size:11.5px;color:#5E3A26;margin-top:10px;font-weight:700;">${parents}</p>
    </div>
  </section>

  <section class="sec">
    <div style="font-size:10px;letter-spacing:2.5px;color:#D8B480;font-weight:700;">THREE DAYS WE WOULD LOVE TO SHARE</div>
    <h2 style="font-size:24px;font-style:italic;color:#FAF1E1;margin-top:4px;">The celebrations</h2>
    <div class="tabs">
      <button class="tab" id="m0" onclick="pick(0)">Gaye Holud</button>
      <button class="tab on" id="m1" onclick="pick(1)">Wedding</button>
      <button class="tab" id="m2" onclick="pick(2)">Reception</button>
    </div>
    <div class="card">
      <div id="evT" style="font-size:22px;font-style:italic;font-weight:700;color:#761C1E;">Wedding</div>
      <div id="evD" style="font-size:12px;color:#9A6F46;font-weight:700;margin-top:6px;">${dateText} · ${timeText}</div>
      <div style="font-size:13px;font-weight:700;margin-top:8px;">${venue}</div>
      <div style="font-size:11px;color:#6E4D3B;">${area}</div>
      <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">See directions</a>
    </div>
    <div style="margin-top:26px;font-size:11px;letter-spacing:3.5px;color:#F2DFC4;font-weight:700;">DAWATLINK</div>
  </section>
<script>
  var DAYS = [
    { t: 'Gaye Holud', d: 'Saturday, 12 December 2026 · 7:00 PM – 11:00 PM' },
    { t: 'Wedding', d: '${dateText} · ${timeText}' },
    { t: 'Reception', d: 'Wednesday, 16 December 2026 · 7:30 PM onwards' }
  ];
  function pick(i) {
    for (var k = 0; k < 3; k++) document.getElementById('m' + k).classList.toggle('on', k === i);
    document.getElementById('evT').textContent = DAYS[i].t;
    document.getElementById('evD').textContent = DAYS[i].d;
  }
</script>
</body>
</html>`;
}

function buildAltaPremiumHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Raj');
  const bride = escapeHtml(params.brideName?.trim() || 'Subhashree');
  const parents = escapeHtml(
    params.parentsText?.trim() || 'Sree Subrata Mukherjee & Srimati Mitali Mukherjee · Sree Dipak Chatterjee & Srimati Aparna Chatterjee'
  );
  const dateText = escapeHtml(params.dateText?.trim() || '12 · 12 · 2026');
  const timeText = escapeHtml(params.timeText?.trim() || '7:00 PM onwards');
  const venue = escapeHtml(params.venueText?.trim() || 'Ramna Kali Bari Hall');
  const area = escapeHtml(params.areaText?.trim() || 'Ramna, Dhaka');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() && /^https?:\/\//i.test(params.mapsUrl.trim())
      ? params.mapsUrl.trim()
      : `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Ramna Kali Bari Hall'} ${params.areaText || 'Dhaka'}`)}`
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Alta (DawatLink)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; font-family: "Noto Serif Bengali", Georgia, serif; background: #FCFBF9; color: #3B181A; }
  .hero { min-height: 92vh; background: radial-gradient(circle at 50% 42%, #FFFFFF 0%, #ECEAE6 100%); color: #3B181A; display: flex; flex-direction: column; justify-content: space-between; align-items: center; text-align: center; padding: 40px 20px 28px; border: 6px solid #ECEAE6; outline: 1px solid #E6C7C4; outline-offset: -12px; }
  .sec { padding: 34px 18px; text-align: center; border-bottom: 1px solid #EFE3DF; }
  .card { max-width: 310px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E6C7C4; border-radius: 16px; padding: 22px 16px; }
  .tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 14px 0; }
  .tab { border: 1px solid #A61822; background: #fff; color: #A61822; border-radius: 999px; padding: 6px 11px; font-size: 10.5px; font-weight: 700; cursor: pointer; }
  .tab.on { background: #A61822; color: #fff; }
  .btn { display: inline-block; margin-top: 12px; padding: 9px 18px; border-radius: 999px; background: #A61822; color: #fff; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
</style>
</head>
<body>
  <section class="hero">
    <div style="font-size:10px;letter-spacing:3px;color:#9E4A46;">✦ ALTA · DAWATLINK ✦</div>
    <div>
      <div style="font-size:10px;letter-spacing:3px;color:#9E4A46;">THE WEDDING OF</div>
      <h1 style="font-size:34px;font-style:italic;color:#A61822;margin-top:8px;">${groom} <span style="color:#C98A5B;">&amp;</span> ${bride}</h1>
      <div style="margin-top:10px;font-size:12px;letter-spacing:2.5px;color:#7A3B38;font-weight:700;">${dateText}</div>
      <div style="margin-top:6px;font-size:13px;font-weight:700;color:#5E282A;">${venue}</div>
      <div style="font-size:11px;color:#7A5956;">${area}</div>
    </div>
    <div style="font-size:30px;">👣 🪷 👣<div style="font-size:10px;letter-spacing:3px;color:#A61822;margin-top:8px;">SCROLL ↓</div></div>
  </section>

  <section class="sec">
    <div class="card">
      <div style="font-size:22px;color:#A61822;font-weight:700;">শুভ বিবাহ</div>
      <p style="font-size:11.5px;color:#6E4C4A;margin-top:10px;line-height:1.6;">With the blessings of Bhagavan and our families</p>
      <div style="font-size:26px;font-style:italic;font-weight:700;color:#A61822;margin-top:12px;">${groom} &amp; ${bride}</div>
      <p style="font-size:11.5px;color:#5E282A;margin-top:10px;font-weight:700;">${parents}</p>
    </div>
  </section>

  <section class="sec" style="background:#FAF5F2;">
    <div style="font-size:10px;letter-spacing:2.5px;color:#9E6B68;font-weight:700;">FOUR DAYS OF SACRED CELEBRATION</div>
    <h2 style="font-size:24px;font-style:italic;color:#A61822;margin-top:4px;">The celebrations</h2>
    <div class="tabs">
      <button class="tab" id="a0" onclick="pick(0)">Ashirbad</button>
      <button class="tab" id="a1" onclick="pick(1)">Gaye Holud</button>
      <button class="tab on" id="a2" onclick="pick(2)">Biye</button>
      <button class="tab" id="a3" onclick="pick(3)">Bou Bhat</button>
    </div>
    <div class="card">
      <div id="evT" style="font-size:22px;font-style:italic;font-weight:700;color:#A61822;">Biye</div>
      <div id="evD" style="font-size:12px;color:#7A3B38;font-weight:700;margin-top:6px;">${dateText} · ${timeText}</div>
      <div style="font-size:13px;font-weight:700;margin-top:8px;">${venue}</div>
      <div style="font-size:11px;color:#7A5956;">${area}</div>
      <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">See directions</a>
    </div>
    <div style="margin-top:26px;font-size:11px;letter-spacing:3.5px;color:#A61822;font-weight:700;">DAWATLINK</div>
  </section>
<script>
  var DAYS = [
    { t: 'Ashirbad', d: 'Thursday, 10 December 2026 · 7:00 PM' },
    { t: 'Gaye Holud', d: 'Friday, 11 December 2026 · 11:00 AM' },
    { t: 'Biye', d: '${dateText} · ${timeText}' },
    { t: 'Bou Bhat', d: 'Sunday, 13 December 2026 · 7:30 PM' }
  ];
  function pick(i) {
    for (var k = 0; k < 4; k++) document.getElementById('a' + k).classList.toggle('on', k === i);
    document.getElementById('evT').textContent = DAYS[i].t;
    document.getElementById('evD').textContent = DAYS[i].d;
  }
</script>
</body>
</html>`;
}

function buildMehrabPremiumHtml(params: AnimatedPreviewUrlParams): string {
  const groom = escapeHtml(params.groomName?.trim() || 'Rafsaan');
  const bride = escapeHtml(params.brideName?.trim() || 'Xefer');
  const parents = escapeHtml(
    params.parentsText?.trim() || 'Mr. Yusuf Rahman & Mrs. Amina Rahman · Mr. Ibrahim Noor & Mrs. Khadija Noor'
  );
  const dateText = escapeHtml(params.dateText?.trim() || '16 · 12 · 2026');
  const timeText = escapeHtml(params.timeText?.trim() || '7:00 PM – 11:00 PM');
  const venue = escapeHtml(params.venueText?.trim() || 'Senakunja');
  const area = escapeHtml(params.areaText?.trim() || 'Dhaka Cantonment, Dhaka');
  const mapsHref = escapeHtml(
    params.mapsUrl?.trim() && /^https?:\/\//i.test(params.mapsUrl.trim())
      ? params.mapsUrl.trim()
      : `https://maps.google.com/?q=${encodeURIComponent(`${params.venueText || 'Senakunja'} ${params.areaText || 'Dhaka'}`)}`
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>${groom} &amp; ${bride} — Mehrab (DawatLink)</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; font-family: Georgia, "Times New Roman", serif; background: #FAF3EB; color: #3A1E18; }
  .hero { min-height: 92vh; background: linear-gradient(180deg, #E8B49B 0%, #F5CFAF 45%, #B8523A 75%, #752318 100%); color: #3A1E18; display: flex; flex-direction: column; justify-content: space-between; align-items: center; text-align: center; padding: 40px 20px 28px; border: 6px solid #E8B49B; outline: 1px solid #943123; outline-offset: -12px; }
  .sec { padding: 34px 18px; text-align: center; border-bottom: 1px solid #E5CEBE; }
  .card { max-width: 310px; margin: 0 auto; background: #FFFDF9; border: 1px solid #D4A48A; border-radius: 16px; padding: 22px 16px; }
  .tabs { display: flex; justify-content: center; gap: 6px; margin: 14px 0; }
  .tab { border: 1px solid #943123; background: #fff; color: #943123; border-radius: 999px; padding: 6px 12px; font-size: 11px; font-weight: 700; cursor: pointer; }
  .tab.on { background: #943123; color: #fff; }
  .btn { display: inline-block; margin-top: 12px; padding: 9px 18px; border-radius: 999px; background: #943123; color: #fff; font-size: 12px; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
  .foot { background: linear-gradient(180deg, #26120E, #180A07); color: #FFF6EB; padding: 36px 20px; text-align: center; }
</style>
</head>
<body>
  <section class="hero">
    <div style="font-size:10px;letter-spacing:3px;color:#7D3624;">✦ MEHRAB · DAWATLINK ✦</div>
    <div>
      <div style="font-size:10px;letter-spacing:3px;color:#7D3624;">THE WEDDING OF</div>
      <h1 style="font-size:34px;font-style:italic;color:#8C261E;margin-top:8px;">${groom} <span style="color:#B8683C;">&amp;</span> ${bride}</h1>
      <div style="margin-top:10px;font-size:12px;letter-spacing:2.5px;color:#7D3624;font-weight:700;">${dateText}</div>
      <div style="margin-top:6px;font-size:13px;font-weight:700;color:#64251A;">${venue}</div>
      <div style="font-size:11px;color:#7A3D2E;">${area}</div>
    </div>
    <div style="font-size:28px;color:#FFF6EB;">🕌 ✨<div style="font-size:10px;letter-spacing:3px;margin-top:8px;">SCROLL ↓</div></div>
  </section>

  <section class="sec">
    <div class="card">
      <div style="font-size:16px;color:#943123;font-weight:700;">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
      <p style="font-size:11.5px;color:#6E473D;margin-top:10px;line-height:1.6;">With the blessings of our families, we joyfully invite you to celebrate the wedding of</p>
      <div style="font-size:26px;font-style:italic;font-weight:700;color:#8C261E;margin-top:12px;">${groom} &amp; ${bride}</div>
      <p style="font-size:11.5px;color:#5E3A30;margin-top:10px;font-weight:700;">${parents}</p>
    </div>
  </section>

  <section class="sec" style="background:#F5E8DC;">
    <div style="font-size:10px;letter-spacing:2.5px;color:#A84A32;font-weight:700;">THREE DAYS, ONE STORY OF LOVE</div>
    <h2 style="font-size:24px;font-style:italic;color:#8C261E;margin-top:4px;">The celebrations</h2>
    <div class="tabs">
      <button class="tab" id="r0" onclick="pick(0)">Gaye Holud</button>
      <button class="tab on" id="r1" onclick="pick(1)">Wedding</button>
      <button class="tab" id="r2" onclick="pick(2)">Reception</button>
    </div>
    <div class="card">
      <div id="evT" style="font-size:22px;font-style:italic;font-weight:700;color:#8C261E;">Wedding</div>
      <div id="evD" style="font-size:12px;color:#A84A32;font-weight:700;margin-top:6px;">${dateText} · ${timeText}</div>
      <div style="font-size:13px;font-weight:700;margin-top:8px;">${venue}</div>
      <div style="font-size:11px;color:#7A5147;">${area}</div>
      <a class="btn" href="${mapsHref}" target="_blank" rel="noopener noreferrer">See directions</a>
    </div>
  </section>

  <section class="foot">
    <p style="font-size:12px;font-style:italic;color:#F2DFCE;max-width:260px;margin:0 auto;line-height:1.6;">Your prayers, your laughter, and your presence are the best gifts we could ask for.</p>
    <div style="font-size:26px;font-style:italic;font-weight:700;margin-top:12px;">${groom} <span style="color:#E6B58A;">&amp;</span> ${bride}</div>
    <div style="margin-top:18px;font-size:11px;letter-spacing:3.5px;color:#F5D6B8;font-weight:700;">DAWATLINK</div>
  </section>
<script>
  var DAYS = [
    { t: 'Gaye Holud', d: 'Monday, 14 December 2026 · 4:00 PM – 9:00 PM' },
    { t: 'Wedding', d: '${dateText} · ${timeText}' },
    { t: 'Reception', d: 'Friday, 18 December 2026 · 7:30 PM onwards' }
  ];
  function pick(i) {
    for (var k = 0; k < 3; k++) document.getElementById('r' + k).classList.toggle('on', k === i);
    document.getElementById('evT').textContent = DAYS[i].t;
    document.getElementById('evD').textContent = DAYS[i].d;
  }
</script>
</body>
</html>`;
}