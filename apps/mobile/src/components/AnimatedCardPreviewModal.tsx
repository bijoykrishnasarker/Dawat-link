import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Image,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { buildAnimatedCardHtml } from '../lib/animatedCardHtml';
import { buildAnimatedPreviewUrl } from '../lib/animatedPreviewUrl';
import { WEB_SITE_ORIGIN } from '../lib/supabase';

const DREAMY_ENVELOPE_IMG = require('../../assets/themes/dreamy-lavender/envelope-bg.jpg');
const DREAMY_SKY_IMG = require('../../assets/themes/dreamy-lavender/sky-clouds-bg.jpg');
const LOTUS_GATE_IMG = require('../../assets/themes/royal-lotus/gate-cover.jpg');
const LOTUS_DETAILS_IMG = require('../../assets/themes/royal-lotus/scene4-details.jpg');
const CURTAIN_ENV_IMG = require('../../assets/themes/botanical-curtain/envelope.jpg');
const CURTAIN_HERO_IMG = require('../../assets/themes/botanical-curtain/hero-curtain.jpg');
const PEARL_ENV_IMG = require('../../assets/themes/pearl-arch/envelope.jpg');
const PEARL_HERO_IMG = require('../../assets/themes/pearl-arch/hero-arch.jpg');
const EVER_AFTER_COVER_IMG = require('../../assets/themes/ever-after/cover.png');
const ROSE_GOLD_COVER_IMG = require('../../assets/themes/rose-gold-mughal/cover.png');
const BANGLA_COVER_IMG = require('../../assets/themes/bangla-illustrated/cover.png');
const GAZEBO_COVER_IMG = require('../../assets/themes/paper-cut-gazebo/cover.png');
const CRIMSON_CURTAIN_COVER_IMG = require('../../assets/themes/crimson-satin-curtain/cover.png');
const CRIMSON_TULIP_COVER_IMG = require('../../assets/themes/crimson-tulip-olive/cover.png');
const ROYAL_PALACE_COVER_IMG = require('../../assets/themes/royal-crimson-palace/cover.png');
const JAMDANI_SCROLL_COVER_IMG = require('../../assets/themes/jamdani-royal-scroll/cover.jpg');
const MUGHAL_JALI_COVER_IMG = require('../../assets/themes/mughal-jali-archway/cover.jpg');
const SHAHI_MAHAL_COVER_IMG = require('../../assets/themes/shahi-mahal-palace/hero-marble-mandap.jpg');
const CURZON_HALL_COVER_IMG = require('../../assets/themes/curzon-hall-video/curzon-cover.jpg');
const POTCHITRO_COVER_IMG = require('../../assets/themes/potchitro-scroll/potchitro-hero-scroll.jpg');
const NAKSHI_KANTHA_COVER_IMG = require('../../assets/themes/nakshi-kantha-quilt/nakshi-cover.jpg');
const BLUEPRINT_COVER_IMG = require('../../assets/themes/engineer-blueprint/blueprint-hero.jpg');
const PATRALEKHA_COVER_IMG = require('../../assets/themes/patralekha-video/patralekha-envelope.jpg');
const PATROMOHOL_COVER_IMG = require('../../assets/themes/patromohol-video/patromohol-envelope.jpg');
const PRONOY_COVER_IMG = require('../../assets/themes/pronoy-video/pronoy-cover.png');
const MEHFIL_COVER_IMG = require('../../assets/themes/mehfil-royal-video/mehfil-envelope.jpg');
const KOLLYANI_COVER_IMG = require('../../assets/themes/kollyani-video/kollyani-cover.jpg');
const PORINOY_COVER_IMG = require('../../assets/themes/porinoy-video/porinoy-cover.jpg');
const SHORNOMOHOL_COVER_IMG = require('../../assets/themes/shornomohol-video/shornomohol-cover.jpg');
const SHUBHODRISTI_COVER_IMG = require('../../assets/themes/shubhodristi-video/shubhodristi-cover.jpg');
const MAYURPANKHI_COVER_IMG = require('../../assets/themes/mayurpankhi-premium/mayurpankhi-cover.jpg');
const SHUBHO_BIBAHO_COVER_IMG = require('../../assets/themes/shubho-bibaho-premium/shubho-bibaho-cover.jpg');
const SHILMOHOR_COVER_IMG = require('../../assets/themes/shilmohor-premium/shilmohor-cover.jpg');
const ALTA_COVER_IMG = require('../../assets/themes/alta-premium/alta-cover.jpg');
const MEHRAB_COVER_IMG = require('../../assets/themes/mehrab-premium/mehrab-cover.jpg');

export type AnimationStyleKey =
  | 'mehrab_premium'
  | 'alta_premium'
  | 'shilmohor_premium'
  | 'shubho_bibaho_premium'
  | 'mayurpankhi_premium'
  | 'shubhodristi_video'
  | 'shornomohol_video'
  | 'porinoy_video'
  | 'kollyani_video'
  | 'mehfil_royal_video'
  | 'pronoy_video'
  | 'patromohol_video'
  | 'patralekha_video'
  | 'engineer_blueprint'
  | 'nakshi_kantha_quilt'
  | 'potchitro_scroll'
  | 'curzon_hall_video'
  | 'shahi_mahal_palace'
  | 'jamdani_royal_scroll'
  | 'mughal_jali_archway'
  | 'royal_crimson_palace'
  | 'crimson_tulip_olive'
  | 'crimson_satin_curtain'
  | 'paper_cut_gazebo'
  | 'bangla_illustrated'
  | 'rose_gold'
  | 'ever_after'
  | 'pearl_arch'
  | 'botanical_curtain'
  | 'royal_lotus'
  | 'dreamy_lavender'
  | 'royal_emerald'
  | 'marigold_holud'
  | 'midnight_shimmer';

export const ANIMATION_STYLES: Array<{
  id: AnimationStyleKey;
  label: string;
  desc: string;
  envBg: string;
  flapBg: string;
  sealBg: string;
  sealInk: string;
  skyTop: string;
  skyBottom: string;
  ink: string;
  accent: string;
  particle: string;
}> = [
  {
    id: 'mehrab_premium',
    label: 'Mehrab (মেহরাব) 🕌',
    desc: 'সন্ধ্যার লাল ইটের মুঘল প্যাভিলিয়ন, জলছবি ও ৩ দিনের উৎসব প্রিমিয়াম কার্ড',
    envBg: '#E5B39B',
    flapBg: '#D49E82',
    sealBg: '#943123',
    sealInk: '#FFF6EB',
    skyTop: '#FAF3EB',
    skyBottom: '#E5B39B',
    ink: '#3A1E18',
    accent: '#943123',
    particle: '🕌',
  },
  {
    id: 'alta_premium',
    label: 'Alta (আলতা) 👣',
    desc: 'সাদা মার্বেল, আলপনা, লাল আলতা পায়ের ছাপ ও ৪ দিনের মঙ্গল উৎসব প্রিমিয়াম কার্ড',
    envBg: '#ECEAE6',
    flapBg: '#E2DDD7',
    sealBg: '#A61822',
    sealInk: '#FFFFFF',
    skyTop: '#FCFBF9',
    skyBottom: '#ECEAE6',
    ink: '#3B181A',
    accent: '#A61822',
    particle: '👣',
  },
  {
    id: 'shilmohor_premium',
    label: 'Shilmohor (সিলমোহর) ✉️',
    desc: 'হাতে লেখা ভিন্টেজ চিঠি, লাল সিলমোহর ও মেহগনি ডেস্ক প্রিমিয়াম কার্ড',
    envBg: '#E5D3B3',
    flapBg: '#D4B891',
    sealBg: '#8C1419',
    sealInk: '#FAF1E1',
    skyTop: '#331912',
    skyBottom: '#24100B',
    ink: '#3A1E18',
    accent: '#8C1419',
    particle: '✉️',
  },
  {
    id: 'shubho_bibaho_premium',
    label: 'Shubho Bibaho (শুভ বিবাহ) 🪷',
    desc: 'টপর-মুকুট, মঙ্গলঘট, ৪ দিনের মঙ্গল উৎসব ও RSVP প্রিমিয়াম কার্ড',
    envBg: '#3B090D',
    flapBg: '#5C1118',
    sealBg: '#9E1B24',
    sealInk: '#FFF4DC',
    skyTop: '#3B090D',
    skyBottom: '#6B141A',
    ink: '#3D1518',
    accent: '#9E1B24',
    particle: '🪔',
  },
  {
    id: 'mayurpankhi_premium',
    label: 'Mayurpankhi (ময়ূরপঙ্খী) 🦚',
    desc: 'জ্যোৎস্না রাতের ময়ূরপঙ্খী নৌকা, ৩ দিনের উৎসব ও RSVP প্রিমিয়াম কার্ড',
    envBg: '#081628',
    flapBg: '#0F253F',
    sealBg: '#115E49',
    sealInk: '#F5DC9F',
    skyTop: '#081628',
    skyBottom: '#13314F',
    ink: '#23302B',
    accent: '#115E49',
    particle: '✨',
  },
  {
    id: 'shubhodristi_video',
    label: 'Shubhodristi Video (শুভদৃষ্টি) 🪔',
    desc: 'শ্রী শ্রী প্রজাপতয়ে নমঃ, গাঁটছড়া, ময়ূর মুকুট ও ৪-সিন হিন্দু বিবাহ ভিডিও',
    envBg: '#F3E6D3',
    flapBg: '#E4CEB0',
    sealBg: '#8A1B27',
    sealInk: '#FFF8EA',
    skyTop: '#FFFBF3',
    skyBottom: '#EBD6B9',
    ink: '#5C2018',
    accent: '#8A1B27',
    particle: '🪔',
  },
  {
    id: 'shornomohol_video',
    label: 'Shornomohol Video (স্বর্ণমহল) 🕌',
    desc: 'সোনালি মুঘল প্রাসাদ, রাজকীয় দরজা ও ৬-সিন ভিডিও ইনভিটেশন',
    envBg: '#0A1426',
    flapBg: '#162442',
    sealBg: '#8A1B27',
    sealInk: '#F5D68E',
    skyTop: '#0A1426',
    skyBottom: '#1B2D4F',
    ink: '#FFF8E8',
    accent: '#E6C078',
    particle: '✨',
  },
  {
    id: 'porinoy_video',
    label: 'Porinoy Video (পরিণয়) 🚪',
    desc: 'দরজার আড়াল থেকে কনের উঁকি, আলতা পায়ের ছাপ ও ৮-সিন বাংলা ভিডিও',
    envBg: '#F7EBDA',
    flapBg: '#EAD6B9',
    sealBg: '#A61C24',
    sealInk: '#FFF8EC',
    skyTop: '#FFFDF7',
    skyBottom: '#EAD6B9',
    ink: '#5A1418',
    accent: '#A61C24',
    particle: '🪷',
  },
  {
    id: 'kollyani_video',
    label: 'Kollyani Video (কল্যাণী) 🪷',
    desc: 'শুভ পরিণয়, গাঁটছড়া, পরিচিতি, স্মারকলিপি ও ৬-সিন বাংলা ভিডিও',
    envBg: '#4D080D',
    flapBg: '#3C060B',
    sealBg: '#F4CF7B',
    sealInk: '#4D080D',
    skyTop: '#FFF8EC',
    skyBottom: '#F6E4C6',
    ink: '#5C1118',
    accent: '#8F1620',
    particle: '🪷',
  },
  {
    id: 'mehfil_royal_video',
    label: 'Mehfil Royal Video 👑',
    desc: 'Floral letter envelope, royal arch, live countdown & crimson RSVP video',
    envBg: '#FAF3E6',
    flapBg: '#EEDAB6',
    sealBg: '#D4A95A',
    sealInk: '#7A1B24',
    skyTop: '#FFFDF8',
    skyBottom: '#EEDAB6',
    ink: '#5B3A1D',
    accent: '#8C1D24',
    particle: '✨',
  },
  {
    id: 'pronoy_video',
    label: 'Pronoy Video Invite ❤️',
    desc: 'Crimson velvet Save the Date, Surah 30:21, couple families & 7-scene video',
    envBg: '#7B0B0F',
    flapBg: '#4E0508',
    sealBg: '#F4D9A2',
    sealInk: '#6A161C',
    skyTop: '#FAF1DF',
    skyBottom: '#EFE0C2',
    ink: '#6A161C',
    accent: '#C9A15C',
    particle: '✦',
  },
  {
    id: 'patromohol_video',
    label: 'Patromohol Video Invite ✨',
    desc: 'Champagne floral envelope, silk curtains, chandelier & 6-scene video',
    envBg: '#EFE0C9',
    flapBg: '#DFC7A3',
    sealBg: '#DFB975',
    sealInk: '#5A3316',
    skyTop: '#FAF3E7',
    skyBottom: '#E6CFAF',
    ink: '#5A3A22',
    accent: '#8E6130',
    particle: '✨',
  },
  {
    id: 'patralekha_video',
    label: 'Patralekha Video Invite 🎬',
    desc: 'Burgundy embossed damask envelope, wax seal & 6-scene auto-play video',
    envBg: '#4B1218',
    flapBg: '#3B0D13',
    sealBg: '#E8C688',
    sealInk: '#4B1218',
    skyTop: '#4B1218',
    skyBottom: '#2B070B',
    ink: '#FAF0DC',
    accent: '#E8C688',
    particle: '✦',
  },
  {
    id: 'engineer_blueprint',
    label: 'Blueprint Bridge 🌉',
    desc: 'Cyanotype blueprint grid, golden gears, sunset bridge & multi-day RSVP',
    envBg: '#113067',
    flapBg: '#0B214B',
    sealBg: '#F2BE49',
    sealInk: '#0F244D',
    skyTop: '#113067',
    skyBottom: '#0B214B',
    ink: '#F4F7FF',
    accent: '#F2BE49',
    particle: '⚙',
  },
  {
    id: 'nakshi_kantha_quilt',
    label: 'Nakshi Kantha Quilt 🧵',
    desc: 'Hand-stitched Nakshi Kantha quilt, Bismillah, couple portraits & multi-day RSVP',
    envBg: '#9B2226',
    flapBg: '#111F42',
    sealBg: '#9B2226',
    sealInk: '#FFF9EC',
    skyTop: '#F8F2E6',
    skyBottom: '#F1E6D2',
    ink: '#352218',
    accent: '#C48A3B',
    particle: '🧵',
  },
  {
    id: 'potchitro_scroll',
    label: 'Potchitro Folk Scroll 🎨',
    desc: 'Bengali Patachitra scroll, couple portraits & 4 ceremonies',
    envBg: '#1D2C59',
    flapBg: '#A6241E',
    sealBg: '#A6241E',
    sealInk: '#FFF8E8',
    skyTop: '#FAF0D7',
    skyBottom: '#F3E2BA',
    ink: '#362015',
    accent: '#C99B49',
    particle: '🪷',
  },
  {
    id: 'curzon_hall_video',
    label: 'Curzon Hall Video Invite 🎬',
    desc: '6-scene auto-play story, ribbon gatefold, floral car & doves',
    envBg: '#4E1512',
    flapBg: '#7A161B',
    sealBg: '#7A161B',
    sealInk: '#FFF4D6',
    skyTop: '#F5E6C8',
    skyBottom: '#EAD4AC',
    ink: '#3D2216',
    accent: '#D4AF37',
    particle: '🕊️',
  },
  {
    id: 'shahi_mahal_palace',
    label: 'Shahi Mahal Palace 🕌',
    desc: 'Starry marble mandap, couple photos, celebrations & maps',
    envBg: '#0B1D3A',
    flapBg: '#14122B',
    sealBg: '#8B1E24',
    sealInk: '#FFFDF8',
    skyTop: '#FAF3E3',
    skyBottom: '#F5EAD3',
    ink: '#3B261C',
    accent: '#C5A467',
    particle: '✦',
  },
  {
    id: 'jamdani_royal_scroll',
    label: 'Jamdani Royal Scroll ⚜️',
    desc: '3D maroon velvet scroll, gold rollers, tassels & wax seal unroll',
    envBg: '#3D0810',
    flapBg: '#5B0F1A',
    sealBg: '#D4AF37',
    sealInk: '#3D0810',
    skyTop: '#FAF3E0',
    skyBottom: '#F2E5C6',
    ink: '#5B0F1A',
    accent: '#D4AF37',
    particle: '✦',
  },
  {
    id: 'mughal_jali_archway',
    label: 'Mughal Jali Archway 🕌',
    desc: 'Emerald Jali lattice doors, swaying lanterns & floral garlands',
    envBg: '#06211A',
    flapBg: '#0A3026',
    sealBg: '#E6C587',
    sealInk: '#06211A',
    skyTop: '#0A3026',
    skyBottom: '#06211A',
    ink: '#FFE6A3',
    accent: '#E6C587',
    particle: '🌼',
  },
  {
    id: 'royal_crimson_palace',
    label: 'Royal Crimson Palace & Scratch Reveal 👑',
    desc: 'Palace curtains, interactive scratch-to-reveal & monthly calendar',
    envBg: '#42050B',
    flapBg: '#6B0B14',
    sealBg: '#E8C574',
    sealInk: '#4A050C',
    skyTop: '#7A0D18',
    skyBottom: '#42050B',
    ink: '#FAF0E1',
    accent: '#E8C574',
    particle: '✦',
  },
  {
    id: 'crimson_tulip_olive',
    label: 'Crimson Tulip & Olive Envelope 🌷',
    desc: 'Olive embroidered envelope, watercolor tulips & taper candles',
    envBg: '#98A776',
    flapBg: '#839362',
    sealBg: '#4F5E34',
    sealInk: '#F7F9F1',
    skyTop: '#FCF8F4',
    skyBottom: '#F3EEE4',
    ink: '#4B3A40',
    accent: '#8B2645',
    particle: '🌷',
  },
  {
    id: 'crimson_satin_curtain',
    label: 'Crimson Satin Curtain & Ivory Arch 🎭',
    desc: 'Parting crimson satin curtains, diamond crest & ivory arch',
    envBg: '#4B0516',
    flapBg: '#6B0C23',
    sealBg: '#FAF3E9',
    sealInk: '#6B0C23',
    skyTop: '#FAF3E9',
    skyBottom: '#EFE2D2',
    ink: '#6B0C23',
    accent: '#D6AE68',
    particle: '🌹',
  },
  {
    id: 'paper_cut_gazebo',
    label: 'Paper-Cut Gazebo & Slate Bows 🏛️',
    desc: '3D layered paper-cut arch, ivory gazebo & slate satin bows',
    envBg: '#E5D7C9',
    flapBg: '#EFE5DA',
    sealBg: '#5A6F88',
    sealInk: '#FAF5EE',
    skyTop: '#EFE5DA',
    skyBottom: '#E5D7C9',
    ink: '#4B382D',
    accent: '#9D674B',
    particle: '✦',
  },
  {
    id: 'bangla_illustrated',
    label: 'Bangla Illustrated & Wax Seal 🇧🇩',
    desc: 'একটা দাওয়াত আছে · ক্রিমি খাম, ওয়াক্স সিল ও হার্টবিট লাইন',
    envBg: '#FBF7F2',
    flapBg: '#F4EDE3',
    sealBg: '#8B2230',
    sealInk: '#FDF3E7',
    skyTop: '#FBF7F2',
    skyBottom: '#F5EDE2',
    ink: '#7A1F2B',
    accent: '#C49A45',
    particle: '❀',
  },
  {
    id: 'rose_gold',
    label: 'Rose Gold Mughal Tassel 🎀',
    desc: 'Dusty-pink pocketfold, hanging tassels & jewelry timeline',
    envBg: '#C96878',
    flapBg: '#E38D9C',
    sealBg: '#F0C8B8',
    sealInk: '#9E3E50',
    skyTop: '#E38D9C',
    skyBottom: '#9E3E50',
    ink: '#FBF3F0',
    accent: '#F0C8B8',
    particle: '🌸',
  },
  {
    id: 'ever_after',
    label: 'Ever After Burgundy & Gold 🍷',
    desc: 'Maroon velvet pocketfold, gold arch & Holud/Wedding',
    envBg: '#4A1C24',
    flapBg: '#2F1016',
    sealBg: '#D4AF7A',
    sealInk: '#3A141B',
    skyTop: '#4A1C24',
    skyBottom: '#2F1016',
    ink: '#F4ECE6',
    accent: '#D4AF7A',
    particle: '✦',
  },
  {
    id: 'pearl_arch',
    label: 'Pearl Arch & Floral Linen 🦪',
    desc: 'Embroidered pearl envelope, rose arch & blush elephants',
    envBg: '#F6F1EA',
    flapBg: '#EFE7DC',
    sealBg: '#9E3B47',
    sealInk: '#FFFFFF',
    skyTop: '#F6F1EA',
    skyBottom: '#F6F1EA',
    ink: '#9E3B47',
    accent: '#C97A84',
    particle: '🌸',
  },
  {
    id: 'botanical_curtain',
    label: 'Botanical Curtain & Olive Seal 🌿',
    desc: 'Blush envelope, olive heart seal, curtains & chandelier',
    envBg: '#F4E7E9',
    flapBg: '#EDE0E2',
    sealBg: '#6E7A4B',
    sealInk: '#FFFFFF',
    skyTop: '#F6ECEA',
    skyBottom: '#F6ECEA',
    ink: '#4A3B3D',
    accent: '#5B7044',
    particle: '🌿',
  },
  {
    id: 'royal_lotus',
    label: 'Royal Lotus Biye (বিয়ে) 🪷',
    desc: 'Watercolor lotus gatefold, silk ribbon & falling petals',
    envBg: '#F5F1EB',
    flapBg: '#EDE6DC',
    sealBg: '#B8925A',
    sealInk: '#FFFDF7',
    skyTop: '#F5F1EB',
    skyBottom: '#F5F1EB',
    ink: '#8B3A3A',
    accent: '#B8925A',
    particle: '🌸',
  },
  {
    id: 'dreamy_lavender',
    label: 'Dreamy Clouds ✨',
    desc: 'Lavender wax-seal envelope, floating clouds & dove',
    envBg: '#C6B6E8',
    flapBg: '#D8CEF2',
    sealBg: '#F6CFE0',
    sealInk: '#7D4660',
    skyTop: '#B39DDB',
    skyBottom: '#F3D9E5',
    ink: '#2B1F47',
    accent: '#6B4EAE',
    particle: '🕊️',
  },
];

interface Props {
  visible: boolean;
  animStyle: AnimationStyleKey;
  groomName: string;
  brideName: string;
  eventTitle: string;
  headerText?: string;
  parentsText?: string;
  dateText: string;
  timeText: string;
  venueText: string;
  areaText?: string;
  mapsUrl?: string;
  groomPhotoUrl?: string;
  bridePhotoUrl?: string;
  lang?: 'bn' | 'en';
  useLabel?: string;
  onUseTemplate?: () => void;
  onClose: () => void;
}

function getInitials(groom: string, bride: string): string {
  const g = groom.trim()[0]?.toUpperCase() || 'G';
  const b = bride.trim()[0]?.toUpperCase() || 'B';
  return `${g} & ${b}`;
}

export function AnimatedCardPreviewModal({
  visible,
  animStyle,
  groomName,
  brideName,
  eventTitle,
  headerText,
  parentsText,
  dateText,
  timeText,
  venueText,
  areaText,
  mapsUrl,
  groomPhotoUrl,
  bridePhotoUrl,
  lang,
  useLabel = 'Use This Design →',
  onUseTemplate,
  onClose,
}: Props) {
  const [opened, setOpened] = useState(false);
  const { width: winW, height: winH } = useWindowDimensions();
  const modalWidth = Math.min(Math.max(winW - 24, 280), 400);
  const modalHeight = Math.min(Math.max(winH - 48, 460), 700);

  const sealScale = useRef(new Animated.Value(1)).current;
  const cloudDrift = useRef(new Animated.Value(0)).current;
  const particleY = useRef(new Animated.Value(0)).current;
  const seq1 = useRef(new Animated.Value(0)).current;
  const seq2 = useRef(new Animated.Value(0)).current;
  const seq3 = useRef(new Animated.Value(0)).current;
  const seq4 = useRef(new Animated.Value(0)).current;

  const theme = ANIMATION_STYLES.find((s) => s.id === animStyle) ?? ANIMATION_STYLES[0];

  useEffect(() => {
    if (!visible) {
      setOpened(false);
      return;
    }
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(sealScale, { toValue: 1.08, duration: 900, useNativeDriver: true }),
        Animated.timing(sealScale, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [visible, sealScale]);

  useEffect(() => {
    if (!opened) {
      seq1.setValue(0);
      seq2.setValue(0);
      seq3.setValue(0);
      seq4.setValue(0);
      return;
    }

    Animated.stagger(260, [
      Animated.timing(seq1, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(seq2, { toValue: 1, duration: 550, useNativeDriver: true }),
      Animated.timing(seq3, { toValue: 1, duration: 550, useNativeDriver: true }),
      Animated.timing(seq4, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();

    const drift = Animated.loop(
      Animated.sequence([
        Animated.timing(cloudDrift, { toValue: 18, duration: 3200, useNativeDriver: true }),
        Animated.timing(cloudDrift, { toValue: -14, duration: 3200, useNativeDriver: true }),
      ])
    );
    const fall = Animated.loop(
      Animated.sequence([
        Animated.timing(particleY, { toValue: 1, duration: 4200, useNativeDriver: true }),
        Animated.timing(particleY, { toValue: 0, duration: 0, useNativeDriver: true }),
      ])
    );
    drift.start();
    fall.start();
    return () => {
      drift.stop();
      fall.stop();
    };
  }, [opened, cloudDrift, particleY, seq1, seq2, seq3, seq4]);

  const gDisplay = groomName.trim() || 'Groom Name';
  const bDisplay = brideName.trim() || 'Bride Name';
  const initials = getInitials(gDisplay, bDisplay);

  const webPreviewUrl = useMemo(
    () =>
      buildAnimatedPreviewUrl(WEB_SITE_ORIGIN, {
        animStyle,
        groomName: gDisplay,
        brideName: bDisplay,
        eventTitle,
        headerText,
        parentsText,
        dateText,
        timeText,
        venueText,
        areaText,
        mapsUrl,
        groomPhotoUrl,
        bridePhotoUrl,
        lang,
      }),
    [animStyle, gDisplay, bDisplay, eventTitle, headerText, parentsText, dateText, timeText, venueText, areaText, mapsUrl, groomPhotoUrl, bridePhotoUrl, lang]
  );

  const nativeCardHtml = useMemo(
    () =>
      buildAnimatedCardHtml({
        animStyle,
        groomName: gDisplay,
        brideName: bDisplay,
        eventTitle,
        headerText,
        parentsText,
        dateText,
        timeText,
        venueText,
        areaText,
        mapsUrl,
        groomPhotoUrl,
        bridePhotoUrl,
        lang,
      }),
    [animStyle, gDisplay, bDisplay, eventTitle, headerText, parentsText, dateText, timeText, venueText, areaText, mapsUrl, groomPhotoUrl, bridePhotoUrl, lang]
  );

  const particleTranslateY = particleY.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, 280],
  });

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={[styles.phoneFrame, { width: modalWidth, height: modalHeight }]}>
          {/* Top Bar */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle} numberOfLines={1}>Live Animation Preview · {theme.label}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
          </View>

          {Platform.OS === 'web' ? (
            <View style={styles.webIframeWrap}>
              {React.createElement('iframe', {
                key: webPreviewUrl,
                src: webPreviewUrl,
                title: theme.label,
                style: { width: '100%', height: '100%', border: 'none', display: 'block' },
                allow: 'autoplay; fullscreen',
              })}
            </View>
          ) : (
            <View style={styles.webIframeWrap}>
              <WebView
                originWhitelist={['*']}
                source={{ html: nativeCardHtml }}
                javaScriptEnabled
                domStorageEnabled
                style={styles.webIframeWrap}
              />
            </View>
          )}
          {false && (!opened ? (
            /* Scene 1: Animated Wax-Seal Envelope / Scalloped Gate */
            <View style={[styles.envelopeStage, { backgroundColor: theme.envBg }]}>
              {animStyle === 'mehrab_premium' ||
              animStyle === 'alta_premium' ||
              animStyle === 'shilmohor_premium' ||
              animStyle === 'shubho_bibaho_premium' ||
              animStyle === 'mayurpankhi_premium' ||
              animStyle === 'shubhodristi_video' ||
              animStyle === 'shornomohol_video' ||
              animStyle === 'porinoy_video' ||
              animStyle === 'kollyani_video' ||
              animStyle === 'mehfil_royal_video' ||
              animStyle === 'pronoy_video' ||
              animStyle === 'patromohol_video' ||
              animStyle === 'patralekha_video' ||
              animStyle === 'engineer_blueprint' ||
              animStyle === 'nakshi_kantha_quilt' ||
              animStyle === 'potchitro_scroll' ||
              animStyle === 'curzon_hall_video' ||
              animStyle === 'shahi_mahal_palace' ||
              animStyle === 'jamdani_royal_scroll' ||
              animStyle === 'mughal_jali_archway' ||
              animStyle === 'dreamy_lavender' ||
              animStyle === 'royal_lotus' ||
              animStyle === 'botanical_curtain' ||
              animStyle === 'pearl_arch' ||
              animStyle === 'ever_after' ||
              animStyle === 'rose_gold' ||
              animStyle === 'bangla_illustrated' ||
              animStyle === 'paper_cut_gazebo' ||
              animStyle === 'crimson_satin_curtain' ||
              animStyle === 'crimson_tulip_olive' ||
              animStyle === 'royal_crimson_palace' ? (
                <Image
                  source={
                    animStyle === 'mehrab_premium'
                      ? MEHRAB_COVER_IMG
                      : animStyle === 'alta_premium'
                      ? ALTA_COVER_IMG
                      : animStyle === 'shilmohor_premium'
                      ? SHILMOHOR_COVER_IMG
                      : animStyle === 'shubho_bibaho_premium'
                      ? SHUBHO_BIBAHO_COVER_IMG
                      : animStyle === 'mayurpankhi_premium'
                      ? MAYURPANKHI_COVER_IMG
                      : animStyle === 'shubhodristi_video'
                      ? SHUBHODRISTI_COVER_IMG
                      : animStyle === 'shornomohol_video'
                      ? SHORNOMOHOL_COVER_IMG
                      : animStyle === 'porinoy_video'
                      ? PORINOY_COVER_IMG
                      : animStyle === 'kollyani_video'
                      ? KOLLYANI_COVER_IMG
                      : animStyle === 'mehfil_royal_video'
                      ? MEHFIL_COVER_IMG
                      : animStyle === 'pronoy_video'
                      ? PRONOY_COVER_IMG
                      : animStyle === 'patromohol_video'
                      ? PATROMOHOL_COVER_IMG
                      : animStyle === 'patralekha_video'
                      ? PATRALEKHA_COVER_IMG
                      : animStyle === 'engineer_blueprint'
                      ? BLUEPRINT_COVER_IMG
                      : animStyle === 'nakshi_kantha_quilt'
                      ? NAKSHI_KANTHA_COVER_IMG
                      : animStyle === 'potchitro_scroll'
                      ? POTCHITRO_COVER_IMG
                      : animStyle === 'curzon_hall_video'
                      ? CURZON_HALL_COVER_IMG
                      : animStyle === 'shahi_mahal_palace'
                      ? SHAHI_MAHAL_COVER_IMG
                      : animStyle === 'jamdani_royal_scroll'
                      ? JAMDANI_SCROLL_COVER_IMG
                      : animStyle === 'mughal_jali_archway'
                      ? MUGHAL_JALI_COVER_IMG
                      : animStyle === 'royal_crimson_palace'
                      ? ROYAL_PALACE_COVER_IMG
                      : animStyle === 'crimson_tulip_olive'
                      ? CRIMSON_TULIP_COVER_IMG
                      : animStyle === 'crimson_satin_curtain'
                      ? CRIMSON_CURTAIN_COVER_IMG
                      : animStyle === 'paper_cut_gazebo'
                      ? GAZEBO_COVER_IMG
                      : animStyle === 'bangla_illustrated'
                      ? BANGLA_COVER_IMG
                      : animStyle === 'rose_gold'
                      ? ROSE_GOLD_COVER_IMG
                      : animStyle === 'ever_after'
                      ? EVER_AFTER_COVER_IMG
                      : animStyle === 'pearl_arch'
                      ? PEARL_ENV_IMG
                      : animStyle === 'botanical_curtain'
                      ? CURTAIN_ENV_IMG
                      : animStyle === 'royal_lotus'
                      ? LOTUS_GATE_IMG
                      : DREAMY_ENVELOPE_IMG
                  }
                  style={styles.fullStageImage}
                  resizeMode="contain"
                />
              ) : (
                <View style={[styles.flapTriangle, { backgroundColor: theme.flapBg }]} />
              )}

              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setOpened(true)}
                style={styles.envelopeTapArea}
              >
                {animStyle !== 'royal_lotus' &&
                  animStyle !== 'botanical_curtain' &&
                  animStyle !== 'pearl_arch' &&
                  animStyle !== 'ever_after' &&
                  animStyle !== 'rose_gold' &&
                  animStyle !== 'bangla_illustrated' &&
                  animStyle !== 'paper_cut_gazebo' &&
                  animStyle !== 'crimson_satin_curtain' &&
                  animStyle !== 'crimson_tulip_olive' &&
                  animStyle !== 'royal_crimson_palace' && (
                  <Animated.View
                    style={[
                      styles.waxSeal,
                      {
                        backgroundColor: theme.sealBg,
                        transform: [{ scale: sealScale }],
                      },
                    ]}
                  >
                    <Text style={[styles.waxInitials, { color: theme.sealInk }]}>{initials}</Text>
                  </Animated.View>
                )}
                {(animStyle === 'royal_lotus' ||
                  animStyle === 'botanical_curtain' ||
                  animStyle === 'pearl_arch' ||
                  animStyle === 'ever_after' ||
                  animStyle === 'rose_gold' ||
                  animStyle === 'bangla_illustrated' ||
                  animStyle === 'paper_cut_gazebo' ||
                  animStyle === 'crimson_satin_curtain' ||
                  animStyle === 'crimson_tulip_olive' ||
                  animStyle === 'royal_crimson_palace') && (
                  <View
                    style={{
                      marginTop: 140,
                      backgroundColor:
                        animStyle === 'ever_after'
                          ? 'rgba(58,20,27,0.92)'
                          : animStyle === 'rose_gold'
                          ? 'rgba(158,62,80,0.92)'
                          : 'rgba(246,241,234,0.92)',
                      paddingHorizontal: 14,
                      paddingVertical: 6,
                      borderRadius: 999,
                      borderWidth: 1,
                      borderColor:
                        animStyle === 'ever_after'
                          ? '#D4AF7A'
                          : animStyle === 'rose_gold'
                          ? '#F0C8B8'
                          : animStyle === 'bangla_illustrated'
                          ? '#8B2230'
                          : animStyle === 'pearl_arch'
                          ? '#9E3B47'
                          : animStyle === 'botanical_curtain'
                          ? '#5B7044'
                          : '#B8925A',
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 11,
                        fontWeight: '700',
                        color:
                          animStyle === 'ever_after'
                            ? '#D4AF7A'
                            : animStyle === 'rose_gold'
                            ? '#FBF3F0'
                            : animStyle === 'bangla_illustrated'
                            ? '#7A1F2B'
                            : animStyle === 'pearl_arch'
                            ? '#9E3B47'
                            : animStyle === 'botanical_curtain'
                            ? '#5B7044'
                            : '#8B3A3A',
                      }}
                    >
                      {animStyle === 'bangla_illustrated'
                        ? 'সিলটা ছুঁয়ে খুলুন ✦'
                        : animStyle === 'royal_lotus'
                        ? 'Tap Lotus Seal to Open ✦'
                        : 'TAP THE SEAL TO OPEN'}
                    </Text>
                  </View>
                )}
                {animStyle !== 'dreamy_lavender' &&
                  animStyle !== 'royal_lotus' &&
                  animStyle !== 'botanical_curtain' &&
                  animStyle !== 'pearl_arch' &&
                  animStyle !== 'ever_after' &&
                  animStyle !== 'rose_gold' &&
                  animStyle !== 'bangla_illustrated' &&
                  animStyle !== 'paper_cut_gazebo' &&
                  animStyle !== 'crimson_satin_curtain' &&
                  animStyle !== 'crimson_tulip_olive' &&
                  animStyle !== 'royal_crimson_palace' && (
                  <>
                    <Text style={[styles.envCouple, { color: '#FFFFFF' }]}>
                      {gDisplay} &amp; {bDisplay}
                    </Text>
                    <Text style={[styles.envTapHint, { color: '#E2E8F0' }]}>
                      Tap the wax seal to open ✨
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          ) : (
            /* Scene 2: Painted Sky / Lotus / Curtain / Pearl Arch Hero */
            <View style={{ flex: 1, position: 'relative' }}>
              {(animStyle === 'dreamy_lavender' ||
                animStyle === 'royal_lotus' ||
                animStyle === 'botanical_curtain' ||
                animStyle === 'pearl_arch') && (
                <Image
                  source={
                    animStyle === 'pearl_arch'
                      ? PEARL_HERO_IMG
                      : animStyle === 'botanical_curtain'
                      ? CURTAIN_HERO_IMG
                      : animStyle === 'royal_lotus'
                      ? LOTUS_DETAILS_IMG
                      : DREAMY_SKY_IMG
                  }
                  style={styles.fullStageImage}
                  resizeMode="cover"
                />
              )}
              <ScrollView
                style={[
                  styles.cardStage,
                  {
                    backgroundColor:
                      animStyle === 'dreamy_lavender' ||
                      animStyle === 'royal_lotus' ||
                      animStyle === 'botanical_curtain' ||
                      animStyle === 'pearl_arch'
                        ? 'transparent'
                        : theme.skyBottom,
                  },
                ]}
                contentContainerStyle={styles.cardStageContent}
              >
                {animStyle !== 'dreamy_lavender' &&
                  animStyle !== 'royal_lotus' &&
                  animStyle !== 'botanical_curtain' &&
                  animStyle !== 'pearl_arch' && (
                  <Animated.View
                    style={[
                      styles.cloudBlob,
                      {
                        backgroundColor: theme.skyTop,
                        transform: [{ translateX: cloudDrift }],
                      },
                    ]}
                  />
                )}
              <Animated.Text
                style={[
                  styles.floatingParticle,
                  {
                    transform: [
                      { translateY: particleTranslateY },
                      { translateX: cloudDrift },
                    ],
                  },
                ]}
              >
                {theme.particle}
              </Animated.Text>

              <Animated.Text
                style={[
                  styles.joyfulLabel,
                  {
                    color: theme.accent,
                    opacity: seq1,
                    transform: [
                      {
                        translateY: seq1.interpolate({
                          inputRange: [0, 1],
                          outputRange: [12, 0],
                        }),
                      },
                    ],
                  },
                ]}
              >
                WE JOYFULLY INVITE YOU TO {eventTitle.toUpperCase()}
              </Animated.Text>

              <Animated.Text
                style={[
                  styles.scriptName,
                  {
                    color: theme.ink,
                    opacity: seq2,
                    transform: [
                      {
                        translateY: seq2.interpolate({
                          inputRange: [0, 1],
                          outputRange: [14, 0],
                        }),
                      },
                    ],
                  },
                ]}
              >
                {gDisplay}
              </Animated.Text>

              <Animated.Text style={[styles.amp, { color: theme.accent, opacity: seq3 }]}>
                &amp;
              </Animated.Text>

              <Animated.Text
                style={[
                  styles.scriptName,
                  {
                    color: theme.ink,
                    opacity: seq3,
                    transform: [
                      {
                        translateY: seq3.interpolate({
                          inputRange: [0, 1],
                          outputRange: [14, 0],
                        }),
                      },
                    ],
                  },
                ]}
              >
                {bDisplay}
              </Animated.Text>

              {/* Dynamic Date, Venue & Google Maps Card */}
              <Animated.View style={[styles.venueCard, { opacity: seq4 }]}>
                <Text style={styles.venueDate}>
                  📅 {dateText || '18 Dec 2026'} · {timeText || '7:00 PM'}
                </Text>
                <Text style={styles.venueTitle}>📍 {venueText || 'Dhaka, Bangladesh'}</Text>
                <View style={styles.mapMock}>
                  <Text style={styles.mapMockText}>
                    🗺️ Google Maps Pin · {venueText || 'Dhaka'}
                  </Text>
                  {mapsUrl ? (
                    <Text style={styles.mapUrlPreview} numberOfLines={1}>
                      {mapsUrl}
                    </Text>
                  ) : null}
                </View>
                <View style={styles.ctaRow}>
                  <View style={[styles.ctaPrimary, { backgroundColor: theme.accent }]}>
                    <Text style={styles.ctaPrimaryText}>GET DIRECTIONS</Text>
                  </View>
                  <View style={styles.ctaOutline}>
                    <Text style={styles.ctaOutlineText}>ADD TO CALENDAR</Text>
                  </View>
                </View>
              </Animated.View>

              <TouchableOpacity
                onPress={() => setOpened(false)}
                style={styles.replayBtn}
              >
                <Text style={styles.replayBtnText}>↺ Replay Envelope Animation</Text>
              </TouchableOpacity>
              </ScrollView>
            </View>
          ))}
          {onUseTemplate && (
            <TouchableOpacity
              onPress={() => {
                onClose();
                onUseTemplate();
              }}
              style={{
                backgroundColor: '#8C2234',
                paddingVertical: 13,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '700' }}>{useLabel}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.76)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  phoneFrame: {
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  webIframeWrap: {
    flex: 1,
    width: '100%',
    backgroundColor: '#1A1A1F',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#6D1D2C',
  },
  modalTitle: { color: '#FFFFFF', fontSize: 13, fontWeight: '700', flex: 1, marginRight: 8 },
  fullStageImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  envelopeStage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: 20,
  },
  flapTriangle: {
    position: 'absolute',
    top: -120,
    width: 420,
    height: 260,
    borderBottomLeftRadius: 210,
    borderBottomRightRadius: 210,
    opacity: 0.9,
  },
  envelopeTapArea: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
    marginTop: 24,
  },
  waxSeal: {
    width: 82,
    height: 82,
    borderRadius: 41,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.85)',
    marginBottom: 18,
  },
  waxInitials: { fontSize: 20, fontWeight: '800', letterSpacing: 1 },
  envCouple: { fontSize: 22, fontWeight: '800', textAlign: 'center' },
  envTapHint: { fontSize: 13, fontWeight: '600', marginTop: 10 },
  cardStage: { flex: 1, position: 'relative' },
  cardStageContent: {
    padding: 22,
    alignItems: 'center',
    minHeight: 510,
    justifyContent: 'center',
  },
  cloudBlob: {
    position: 'absolute',
    top: -30,
    width: 320,
    height: 120,
    borderRadius: 90,
    opacity: 0.45,
  },
  floatingParticle: {
    position: 'absolute',
    top: 24,
    right: 34,
    fontSize: 22,
    zIndex: 2,
  },
  joyfulLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.6,
    textAlign: 'center',
    marginBottom: 12,
  },
  scriptName: {
    fontSize: 30,
    fontWeight: '800',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  amp: { fontSize: 18, fontWeight: '700', marginVertical: 4 },
  venueCard: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    padding: 14,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E2DFD7',
    alignItems: 'center',
  },
  venueDate: { fontSize: 12, fontWeight: '700', color: '#18221E', marginBottom: 4 },
  venueTitle: { fontSize: 13, fontWeight: '800', color: '#0F5C44', marginBottom: 10 },
  mapMock: {
    width: '100%',
    backgroundColor: '#E6F2EE',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  mapMockText: { fontSize: 11.5, fontWeight: '700', color: '#0F5C44' },
  mapUrlPreview: { fontSize: 10, color: '#55635D', marginTop: 2 },
  ctaRow: { flexDirection: 'row', gap: 8, width: '100%' },
  ctaPrimary: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
  },
  ctaPrimaryText: { color: '#FFFFFF', fontSize: 10.5, fontWeight: '800' },
  ctaOutline: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#94A3B8',
    alignItems: 'center',
  },
  ctaOutlineText: { color: '#18221E', fontSize: 10.5, fontWeight: '700' },
  replayBtn: {
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  replayBtnText: { fontSize: 11.5, fontWeight: '700', color: '#18221E' },
});
