import React, { useMemo, useRef, useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  Platform,
  ScrollView,
  Share,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { GOOGLE_MAPS_URL_REGEX, RESERVED_SLUGS, SLUG_REGEX } from '@dawatlink/contracts';
import { DecorativeCardFrame, type FrameVariant } from '../components/DecorativeCardFrame';
import {
  ANIMATION_STYLES,
  AnimatedCardPreviewModal,
  type AnimationStyleKey,
} from '../components/AnimatedCardPreviewModal';
import { dawatApi } from '../lib/api';
import { type AppLocale } from '../lib/i18n';
import { API_BASE_URL, supabase, WEB_SITE_ORIGIN } from '../lib/supabase';

export interface PublishedEventDraft {
  slug: string;
  category: string;
  titleEn: string;
  titleBn: string;
  hostNamesEn: string;
  hostNamesBn: string;
  subEventCount: number;
  variant: FrameVariant;
}

interface Props {
  initialStep?: 1 | 2 | 3 | 4;
  initialVariant?: FrameVariant;
  locale?: AppLocale;
  onChangeLocale?: (loc: AppLocale) => void;
  onStepChange?: (step: 1 | 2 | 3 | 4) => void;
  onCancel: () => void;
  onPublished: (evt: PublishedEventDraft) => void;
  onOpenAiStudio: () => void;
}

const CATEGORY_PILLS = [
  { id: 'wedding', label: 'Wedding (বিবাহ)', defaultVariant: 'emerald' as FrameVariant },
  { id: 'holud', label: 'Holud (হলুদ)', defaultVariant: 'marigold' as FrameVariant },
  { id: 'birthday', label: 'Birthday (জন্মদিন)', defaultVariant: 'blush' as FrameVariant },
  { id: 'khatna', label: 'Khatna (খতনা)', defaultVariant: 'emerald' as FrameVariant },
  { id: 'annaprashan', label: 'Annaprashan', defaultVariant: 'marigold' as FrameVariant },
  { id: 'aqeeqah', label: 'Aqeeqah (আকিকা)', defaultVariant: 'blush' as FrameVariant },
  { id: 'corporate', label: 'Corporate', defaultVariant: 'emerald' as FrameVariant },
];

const CEREMONIES_BY_CATEGORY: Record<
  string,
  Array<{ id: string; title: string; desc: string; badge: string; badgeStyle: 'green' | 'gold' | 'gray' }>
> = {
  wedding: [
    { id: 'holud', title: 'Gaye Holud (গায়ে হলুদ)', desc: 'Marigold theme preset · Separate catering headcount', badge: 'All Guests', badgeStyle: 'green' },
    { id: 'nikah', title: 'Biye / Wedding (বিয়ে)', desc: 'Private opaque link option · Separate venue & time', badge: 'Family Only (Signature)', badgeStyle: 'gold' },
    { id: 'walima', title: 'Walima / Reception (বৌভাত)', desc: 'Main reception hall · Google Maps & dress code', badge: 'All Guests', badgeStyle: 'green' },
    { id: 'mehendi', title: 'Mehendi Night (মেহেদী সন্ধ্যা)', desc: '', badge: 'Optional', badgeStyle: 'gray' },
  ],
  holud: [
    { id: 'holud', title: 'Gaye Holud Ceremony (গায়ে হলুদ)', desc: 'Main Holud stage · Marigold theme & catering count', badge: 'All Guests', badgeStyle: 'green' },
    { id: 'mehendi', title: 'Mehendi & Sangeet (মেহেদী সন্ধ্যা)', desc: 'Evening music & henna ceremony', badge: 'Family Only', badgeStyle: 'gold' },
  ],
  birthday: [
    { id: 'birthday', title: 'Birthday Celebration (জন্মদিনের অনুষ্ঠান)', desc: 'Cake cutting, dinner & kids/adults RSVP count', badge: 'All Guests', badgeStyle: 'green' },
  ],
  khatna: [
    { id: 'khatna', title: 'Sunnat-e-Khatna Dawat (সুন্নতে খতনা)', desc: 'Family lunch/dinner & dua mahfil', badge: 'All Guests', badgeStyle: 'green' },
  ],
  annaprashan: [
    { id: 'annaprashan', title: 'Annaprashan / Mukhe Bhaat (অন্নপ্রাশন)', desc: 'Morning ritual & family feast', badge: 'All Guests', badgeStyle: 'green' },
  ],
  aqeeqah: [
    { id: 'aqeeqah', title: 'Aqeeqah & Dua Mahfil (আকিকা অনুষ্ঠান)', desc: 'Newborn naming ceremony & feast', badge: 'All Guests', badgeStyle: 'green' },
  ],
  corporate: [
    { id: 'corporate', title: 'Corporate Event / Dinner (কর্পোরেট অনুষ্ঠান)', desc: 'Registration, keynote schedule & seating count', badge: 'All Guests', badgeStyle: 'green' },
  ],
};

const TEMPLATE_CARDS: Array<{
  id: string;
  templateId?: string;
  animKey: AnimationStyleKey;
  title: string;
  subtitle: string;
  tier: 'Free' | 'Premium';
  variant: FrameVariant;
}> = [
  {
    id: 'sacred-hands-temple',
    templateId: 'sacred-hands-temple',
    animKey: 'sacred_hands_temple',
    title: 'Sacred Hands & Temple Parchment 🕉️',
    subtitle: 'Divine Hands Joining · Om & Trishul · Parchment',
    tier: 'Premium',
    variant: 'marigold',
  },
  {
    id: 'royal-crimson-palace',
    templateId: 'royal-crimson-palace',
    animKey: 'royal_crimson_palace',
    title: 'Royal Crimson Palace & Scratch Reveal 👑',
    subtitle: 'Palace Curtains · Scratch Card · Calendar',
    tier: 'Premium',
    variant: 'crimson',
  },
  {
    id: 'crimson-tulip-olive',
    templateId: 'crimson-tulip-olive',
    animKey: 'crimson_tulip_olive',
    title: 'Crimson Tulip & Olive Envelope 🌷',
    subtitle: 'Olive Embroidered Envelope · Watercolor Tulips',
    tier: 'Premium',
    variant: 'botanical',
  },
  {
    id: 'crimson-satin-curtain',
    templateId: 'crimson-satin-curtain',
    animKey: 'crimson_satin_curtain',
    title: 'Crimson Satin Curtain & Ivory Arch 🎭',
    subtitle: 'Parting Satin Curtains · Diamond Crest · Arch',
    tier: 'Premium',
    variant: 'crimson',
  },
  {
    id: 'paper-cut-gazebo',
    templateId: 'paper-cut-gazebo',
    animKey: 'paper_cut_gazebo',
    title: 'Paper-Cut Gazebo & Slate Bows 🏛️',
    subtitle: '3D Layered Arch · Ivory Gazebo · Slate Bows',
    tier: 'Premium',
    variant: 'powder',
  },
  {
    id: 'bangla-illustrated',
    templateId: 'bangla-illustrated',
    animKey: 'bangla_illustrated',
    title: 'Bangla Illustrated & Wax Seal 🇧🇩',
    subtitle: 'একটা দাওয়াত আছে · ক্রিমি খাম ও হার্টবিট লাইন',
    tier: 'Free',
    variant: 'crimson',
  },
  {
    id: 'rose-gold-mughal',
    templateId: 'rose-gold',
    animKey: 'rose_gold',
    title: 'Rose Gold Mughal Tassel 🎀',
    subtitle: 'Dusty-Pink Pocketfold · Hanging Tassels',
    tier: 'Premium',
    variant: 'blush',
  },
  {
    id: 'ever-after-burgundy',
    templateId: 'ever-after',
    animKey: 'ever_after',
    title: 'Ever After Burgundy & Gold 🍷',
    subtitle: 'Maroon Velvet Pocketfold · Gold Arch',
    tier: 'Premium',
    variant: 'crimson',
  },
  {
    id: 'pearl-arch-linen',
    templateId: 'pearl-arch',
    animKey: 'pearl_arch',
    title: 'Pearl Arch & Floral Linen 🦪',
    subtitle: 'Embroidered Pearl Envelope · Blush Elephants',
    tier: 'Premium',
    variant: 'crimson',
  },
  {
    id: 'botanical-curtain-olive',
    templateId: 'botanical-curtain',
    animKey: 'botanical_curtain',
    title: 'Botanical Curtain & Olive Seal 🌿',
    subtitle: 'Blush Envelope · Chandelier · Olive Arch',
    tier: 'Premium',
    variant: 'botanical',
  },
  {
    id: 'royal-lotus-nikkah',
    templateId: 'royal-lotus',
    animKey: 'royal_lotus',
    title: 'Royal Lotus Biye (বিয়ে) 🪷',
    subtitle: 'Scalloped Gate · Silk Ribbon · Animated',
    tier: 'Premium',
    variant: 'blush',
  },
  {
    id: 'lavender-cloud',
    templateId: 'lavender-cloud',
    animKey: 'dreamy_lavender',
    title: 'Lavender Cloud & Wax Seal ☁️',
    subtitle: 'Painted Sky · Flying Birds · Animated',
    tier: 'Premium',
    variant: 'indigo',
  },
];

function slugifyTitle(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 48);
  if (cleaned.length >= 3 && !RESERVED_SLUGS.has(cleaned)) return cleaned;
  return `dawat-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function CreateEventWizard({
  initialStep = 1,
  initialVariant = 'emerald',
  locale = 'en',
  onChangeLocale,
  onStepChange,
  onCancel,
  onPublished,
  onOpenAiStudio,
}: Props) {
  // 1 = Event & Ceremonies, 2 = Choose Template/Design, 3 = Event Details (Whose event), 4 = Preview & Publish
  const [step, setStepState] = useState<1 | 2 | 3 | 4>(initialStep);
  function setStep(next: React.SetStateAction<1 | 2 | 3 | 4>) {
    setStepState((prev) => {
      const resolved = typeof next === 'function' ? next(prev) : next;
      onStepChange?.(resolved);
      return resolved;
    });
  }
  const [category, setCategory] = useState('wedding');
  const [selectedCeremonies, setSelectedCeremonies] = useState<string[]>(['holud', 'nikah', 'walima']);

  // Step 2: Template / Design
  const [designSource, setDesignSource] = useState<'template' | 'ai_custom' | 'uploaded_own'>('template');
  const [selectedVariant, setSelectedVariant] = useState<FrameVariant>(initialVariant);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | undefined>('royal-lotus');
  const [previewSide, setPreviewSide] = useState<'cover' | 'inside'>('inside');
  const [animStyle, setAnimStyle] = useState<AnimationStyleKey>('royal_lotus');
  const [showAnimPreview, setShowAnimPreview] = useState(false);
  const [hideCardTextOverlay, setHideCardTextOverlay] = useState(false);

  // Step 3: Event Details (Empty by default — Separate Groom & Bride info)
  const [editLang, setEditLang] = useState<'en' | 'bn'>('en');
  const [groomNameEn, setGroomNameEn] = useState('');
  const [groomNameBn, setGroomNameBn] = useState('');
  const [groomParentsEn, setGroomParentsEn] = useState('');
  const [groomParentsBn, setGroomParentsBn] = useState('');
  const [groomPhotoUrl, setGroomPhotoUrl] = useState<string | null>(null);

  const [brideNameEn, setBrideNameEn] = useState('');
  const [brideNameBn, setBrideNameBn] = useState('');
  const [brideParentsEn, setBrideParentsEn] = useState('');
  const [brideParentsBn, setBrideParentsBn] = useState('');
  const [bridePhotoUrl, setBridePhotoUrl] = useState<string | null>(null);

  const [honoreeEn, setHonoreeEn] = useState('');
  const [honoreeBn, setHonoreeBn] = useState('');
  const [religiousHeader, setReligiousHeader] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [titleBn, setTitleBn] = useState('');
  const [parentsEn, setParentsEn] = useState('');
  const [parentsBn, setParentsBn] = useState('');
  const [dateStr, setDateStr] = useState('');
  const [timeStr, setTimeStr] = useState('');
  const [venueStr, setVenueStr] = useState('');
  const [landmarkStr, setLandmarkStr] = useState('');
  const [mapsUrl, setMapsUrl] = useState('');
  const [couplePhotoUrl, setCouplePhotoUrl] = useState<string | null>(null);
  const [playingAudio, setPlayingAudio] = useState(false);
  const [copiedCustomLink, setCopiedCustomLink] = useState(false);
  const [cardLang, setCardLang] = useState<'en' | 'bn'>(locale);

  function getTplQuery(): string {
    const base =
      animStyle === 'sacred_hands_temple'
        ? 'sacred-hands-temple'
        : animStyle === 'royal_crimson_palace'
          ? 'royal-crimson-palace'
          : animStyle === 'crimson_tulip_olive'
            ? 'crimson-tulip-olive'
            : animStyle === 'crimson_satin_curtain'
              ? 'crimson-satin-curtain'
              : animStyle === 'paper_cut_gazebo'
                ? 'paper-cut-gazebo'
                : animStyle === 'bangla_illustrated'
                  ? 'bangla-illustrated'
                  : animStyle === 'rose_gold'
                    ? 'rose-gold-mughal'
                    : animStyle === 'ever_after'
                      ? 'ever-after-burgundy'
                      : animStyle === 'pearl_arch'
                        ? 'pearl-arch-linen'
                        : animStyle === 'botanical_curtain'
                          ? 'botanical-curtain-olive'
                          : animStyle === 'royal_lotus'
                            ? 'royal-lotus-nikkah'
                            : 'lavender-cloud';
    return `?tpl=${base}&lang=${cardLang}`;
  }

  function getShareableLink(cleanSlug: string): string {
    return `${WEB_SITE_ORIGIN}/e/${cleanSlug}${getTplQuery()}`;
  }

  async function syncPreviewToApi(cleanSlug: string) {
    const finalHostEn = combinedNamesEn || parentsEn.trim() || 'Host Family';
    const finalHostBn = combinedNamesBn || parentsBn.trim() || finalHostEn;
    const finalTitleEn = titleEn.trim() || `${finalHostEn}'s ${category}`;
    const finalTitleBn = titleBn.trim() || finalTitleEn;
    const themeMap: Record<FrameVariant, string> = {
      emerald: 'royal_emerald',
      marigold: 'marigold_holud',
      crimson: 'crimson_walima',
      blush: 'blush_sage',
      midnight: 'midnight_corporate',
      indigo: 'royal_emerald',
      powder: 'blush_sage',
      botanical: 'blush_sage',
    };
    try {
      await fetch(`${API_BASE_URL}/api/v1/public/demo-publish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: cleanSlug,
          category,
          titleEn: finalTitleEn,
          titleBn: finalTitleBn,
          hostNamesEn: finalHostEn,
          hostNamesBn: finalHostBn,
          venueEn: venueStr.trim() || 'Dhaka',
          landmarkEn: landmarkStr.trim() || '',
          googleMapsUrl: mapsUrl.trim() || null,
          couplePhotoUrl,
          groomPhotoUrl,
          bridePhotoUrl,
          themeKey: themeMap[selectedVariant],
          ceremonies: selectedCeremonies.map((c) => ({
            id: c,
            titleEn: c.toUpperCase(),
            titleBn: c.toUpperCase(),
          })),
        }),
      });
    } catch {
      // Non-blocking fallback
    }
  }

  const combinedNamesEn =
    category === 'wedding' || category === 'holud'
      ? [groomNameEn.trim(), brideNameEn.trim()].filter(Boolean).join(' & ')
      : honoreeEn.trim();
  const combinedNamesBn =
    category === 'wedding' || category === 'holud'
      ? [groomNameBn.trim(), brideNameBn.trim()].filter(Boolean).join(' ও ')
      : honoreeBn.trim();

  function pickPhoto(onPicked: (dataUrl: string) => void) {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/png,image/jpeg,image/webp';
      input.onchange = () => {
        const file = input.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') onPicked(reader.result);
        };
        reader.readAsDataURL(file);
      };
      input.click();
      return;
    }
    Alert.alert('Upload Photo', 'Select a photo from your phone gallery.');
  }

  // Step 4: Preview & Publish
  const [slug, setSlug] = useState('');

  const categoryCeremonies = CEREMONIES_BY_CATEGORY[category] ?? CEREMONIES_BY_CATEGORY.wedding!;
  const mapsValid = !mapsUrl.trim() || GOOGLE_MAPS_URL_REGEX.test(mapsUrl.trim());
  const slugStatus = useMemo(() => {
    const clean = slug.trim().toLowerCase();
    if (!clean) return { ok: false, label: 'Enter slug' };
    if (!SLUG_REGEX.test(clean)) return { ok: false, label: 'Invalid' };
    if (RESERVED_SLUGS.has(clean)) return { ok: false, label: 'Reserved' };
    return { ok: true, label: '✓ Available' };
  }, [slug]);

  function handleSelectCategory(catId: string, defaultVar: FrameVariant) {
    setCategory(catId);
    setSelectedVariant(defaultVar);
    const list = CEREMONIES_BY_CATEGORY[catId] ?? [];
    setSelectedCeremonies(list.length > 0 ? [list[0]!.id] : ['custom']);
  }

  function toggleCeremony(id: string) {
    setSelectedCeremonies((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]
    );
  }

  function handleBack() {
    if (step === 1) onCancel();
    else setStep((s) => (s - 1) as 1 | 2 | 3 | 4);
  }

  const honoreeLabelEn =
    category === 'wedding'
      ? 'Bride & Groom Names (কার বিয়ে?)'
      : category === 'holud'
        ? 'Whose Gaye Holud? (কার গায়ে হলুদ?)'
        : category === 'birthday'
          ? 'Birthday Person Name (কার জন্মদিন?)'
          : 'Honoree / Event Host Name (কার অনুষ্ঠান?)';

  return (
    <View style={styles.root}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>
          {locale === 'bn'
            ? step === 1
              ? 'ধাপ ১: অনুষ্ঠান ও পর্ব'
              : step === 2
                ? 'ধাপ ২: ডিজাইন বাছুন'
                : step === 3
                  ? 'ধাপ ৩: পাত্র-পাত্রী ও ভেন্যু'
                  : 'ধাপ ৪: প্রিভিউ ও পাবলিশ'
            : step === 1
              ? 'Step 1: Event & Ceremonies'
              : step === 2
                ? 'Step 2: Choose Template'
                : step === 3
                  ? 'Step 3: Event Details'
                  : 'Step 4: Preview & Publish'}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          {onChangeLocale && (
            <TouchableOpacity
              onPress={() => onChangeLocale(locale === 'en' ? 'bn' : 'en')}
              style={[styles.stepPill, { backgroundColor: '#FAF8F3', borderWidth: 1, borderColor: '#D4CFC3' }]}
            >
              <Text style={[styles.stepPillText, { color: '#0F5C44' }]}>
                {locale === 'en' ? 'বাংলা' : 'EN'}
              </Text>
            </TouchableOpacity>
          )}
          <View style={[styles.stepPill, step >= 3 && styles.stepPillGreen]}>
            <Text style={[styles.stepPillText, step >= 3 && styles.stepPillTextGreen]}>
              {step === 3 ? (locale === 'bn' ? '✓ সেভড' : '✓ Saved') : `${step}/4`}
            </Text>
          </View>
        </View>
      </View>

      {/* 4-Segment Progress Bar */}
      <View style={styles.progressRow}>
        {[1, 2, 3, 4].map((seg) => (
          <View
            key={seg}
            style={[
              styles.progressSeg,
              seg < step && styles.progressDone,
              seg === step && styles.progressCurrent,
            ]}
          />
        ))}
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* STEP 1: Event Category & Ceremonies */}
        {step === 1 && (
          <View>
            <Text style={styles.sectionLabel}>Choose Event Category</Text>
            <View style={styles.catWrap}>
              {CATEGORY_PILLS.map((c) => {
                const active = category === c.id;
                return (
                  <TouchableOpacity
                    key={c.id}
                    onPress={() => handleSelectCategory(c.id, c.defaultVariant)}
                    style={[styles.catPill, active && styles.catPillActive]}
                  >
                    <Text style={[styles.catText, active && styles.catTextActive]}>{c.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.goldInfoBox}>
              <View style={styles.rowBetween}>
                <Text style={styles.goldInfoTitle}>Multi-Ceremony Master Link</Text>
                <View style={styles.standardBadge}>
                  <Text style={styles.standardBadgeText}>Standard: Up to 4</Text>
                </View>
              </View>
              <Text style={styles.goldInfoBody}>
                Select the functions below. Next, you will pick a template design and enter the
                couple / honoree names.
              </Text>
            </View>

            {categoryCeremonies.map((cer) => {
              const checked = selectedCeremonies.includes(cer.id);
              return (
                <TouchableOpacity
                  key={cer.id}
                  onPress={() => toggleCeremony(cer.id)}
                  style={[styles.cerCard, checked && styles.cerCardChecked]}
                >
                  <View style={styles.rowBetween}>
                    <Text style={styles.cerTitle}>
                      {checked ? '✓ ' : '+ '}
                      {cer.title}
                    </Text>
                    <View
                      style={[
                        styles.cerBadge,
                        cer.badgeStyle === 'green' && styles.cerBadgeGreen,
                        cer.badgeStyle === 'gold' && styles.cerBadgeGold,
                        cer.badgeStyle === 'gray' && styles.cerBadgeGray,
                      ]}
                    >
                      <Text
                        style={[
                          styles.cerBadgeText,
                          cer.badgeStyle === 'green' && { color: tokens.colors.brand },
                          cer.badgeStyle === 'gold' && { color: tokens.colors.goldText },
                          cer.badgeStyle === 'gray' && { color: tokens.colors.muted },
                        ]}
                      >
                        {cer.badge}
                      </Text>
                    </View>
                  </View>
                  {Boolean(cer.desc) && <Text style={styles.cerDesc}>{cer.desc}</Text>}
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* STEP 2: Choose Template / AI Studio / Upload Own */}
        {step === 2 && (
          <View>
            <Text style={styles.sectionLabel}>Select Invitation Card Design</Text>
            <View style={styles.sourceTabs}>
              {[
                { id: 'template', label: 'Templates' },
                { id: 'ai_custom', label: 'AI Studio' },
                { id: 'uploaded_own', label: 'Upload Own' },
              ].map((src) => (
                <TouchableOpacity
                  key={src.id}
                  onPress={() => {
                    const next = src.id as 'template' | 'ai_custom' | 'uploaded_own';
                    setDesignSource(next);
                    if (next === 'uploaded_own') setHideCardTextOverlay(true);
                  }}
                  style={[styles.sourcePill, designSource === src.id && styles.sourcePillActive]}
                >
                  <Text
                    style={[
                      styles.sourceText,
                      designSource === src.id && styles.sourceTextActive,
                    ]}
                  >
                    {src.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {designSource === 'template' && (
              <View>
                <View style={{ flexDirection: 'row', gap: 8, marginBottom: 10 }}>
                  <TouchableOpacity
                    onPress={() => setPreviewSide('cover')}
                    style={[
                      styles.sourcePill,
                      { flex: 1, alignItems: 'center' },
                      previewSide === 'cover' && styles.sourcePillActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.sourceText,
                        previewSide === 'cover' && styles.sourceTextActive,
                      ]}
                    >
                      ✉️ Cover Page
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setPreviewSide('inside')}
                    style={[
                      styles.sourcePill,
                      { flex: 1, alignItems: 'center' },
                      previewSide === 'inside' && styles.sourcePillActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.sourceText,
                        previewSide === 'inside' && styles.sourceTextActive,
                      ]}
                    >
                      💌 Inside Card
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.tplGrid}>
                  {TEMPLATE_CARDS.map((tpl) => {
                    const isSelected = tpl.templateId
                      ? selectedTemplateId === tpl.templateId
                      : !selectedTemplateId && selectedVariant === tpl.variant;
                    return (
                      <TouchableOpacity
                        key={tpl.id}
                        onPress={() => {
                          setSelectedVariant(tpl.variant);
                          setSelectedTemplateId(tpl.templateId);
                          setAnimStyle(tpl.animKey);
                        }}
                        style={[styles.tplGridItem, isSelected && styles.tplGridItemActive]}
                      >
                        <DecorativeCardFrame
                          variant={tpl.variant}
                          templateId={tpl.templateId}
                          badge={tpl.tier}
                          cardSide={previewSide}
                        />
                        <View style={{ padding: 10 }}>
                          <Text style={styles.tplTitle} numberOfLines={1}>
                            {tpl.title}
                          </Text>
                          <Text style={styles.tplSub}>
                            {isSelected ? '✓ Selected' : tpl.subtitle}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* Visual Card Animation Style Grid (clean card-thumbnail format) */}
                <View style={{ marginTop: 18 }}>
                  <View style={[styles.rowBetween, { marginBottom: 10 }]}>
                    <Text style={styles.ceremonyHeading}>Animated Invitation Themes</Text>
                    <TouchableOpacity
                      onPress={() => setShowAnimPreview(true)}
                      style={{
                        backgroundColor: tokens.colors.brand,
                        paddingHorizontal: 10,
                        paddingVertical: 5,
                        borderRadius: 999,
                      }}
                    >
                      <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '700' }}>
                        ▶ Preview Selected
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.tplGrid}>
                    {ANIMATION_STYLES.map((st) => {
                      const active = animStyle === st.id;
                      const previewImg =
                        st.id === 'sacred_hands_temple'
                          ? require('../../assets/themes/sacred-hands-temple/cover.png')
                          : st.id === 'royal_crimson_palace'
                          ? require('../../assets/themes/royal-crimson-palace/cover.png')
                          : st.id === 'crimson_tulip_olive'
                          ? require('../../assets/themes/crimson-tulip-olive/cover.png')
                          : st.id === 'crimson_satin_curtain'
                          ? require('../../assets/themes/crimson-satin-curtain/cover.png')
                          : st.id === 'paper_cut_gazebo'
                          ? require('../../assets/themes/paper-cut-gazebo/cover.png')
                          : st.id === 'bangla_illustrated'
                          ? require('../../assets/themes/bangla-illustrated/cover.png')
                          : st.id === 'rose_gold'
                          ? require('../../assets/themes/rose-gold-mughal/cover.png')
                          : st.id === 'ever_after'
                          ? require('../../assets/themes/ever-after/cover.png')
                          : st.id === 'pearl_arch'
                          ? require('../../assets/themes/pearl-arch/envelope.jpg')
                          : st.id === 'botanical_curtain'
                          ? require('../../assets/themes/botanical-curtain/envelope.jpg')
                          : st.id === 'royal_lotus'
                          ? require('../../assets/themes/royal-lotus/gate-cover.jpg')
                          : st.id === 'dreamy_lavender'
                          ? require('../../assets/themes/dreamy-lavender/sky-clouds-bg.jpg')
                          : st.id === 'royal_emerald'
                          ? require('../../assets/templates/tpl-01-emerald-floral.jpg')
                          : st.id === 'marigold_holud'
                          ? require('../../assets/templates/tpl-07-meadow-wreath.jpg')
                          : require('../../assets/templates/tpl-05-midnight-gold.jpg');
                      return (
                        <TouchableOpacity
                          key={st.id}
                          onPress={() => {
                            setAnimStyle(st.id);
                            setShowAnimPreview(true);
                          }}
                          style={[styles.tplGridItem, active && styles.tplGridItemActive]}
                        >
                          <View
                            style={{
                              aspectRatio: 5 / 7,
                              width: '100%',
                              backgroundColor: st.envBg,
                              position: 'relative',
                              overflow: 'hidden',
                            }}
                          >
                            <Image
                              source={previewImg}
                              style={{ width: '100%', height: '100%' }}
                              resizeMode="contain"
                            />
                            <View
                              style={{
                                position: 'absolute',
                                top: 8,
                                left: 8,
                                backgroundColor:
                                  st.id === 'royal_emerald' ? '#E6F2EE' : '#FBF4E2',
                                paddingHorizontal: 8,
                                paddingVertical: 3,
                                borderRadius: 999,
                              }}
                            >
                              <Text
                                style={{
                                  fontSize: 10,
                                  fontWeight: '700',
                                  color: st.id === 'royal_emerald' ? '#0F5C44' : '#8A6200',
                                }}
                              >
                                {st.id === 'royal_emerald' ? 'Free' : 'Premium'}
                              </Text>
                            </View>
                          </View>
                          <View style={{ padding: 10 }}>
                            <Text style={styles.tplTitle} numberOfLines={1}>
                              {st.label}
                            </Text>
                            <Text style={styles.tplSub} numberOfLines={1}>
                              {active ? '✓ Selected · Tap to Preview' : st.desc}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              </View>
            )}

            {designSource === 'ai_custom' && (
              <View style={styles.detailCard}>
                <Text style={styles.ceremonyHeading}>AI Custom Card Studio</Text>
                <Text style={[styles.cerDesc, { marginTop: 6, marginBottom: 12 }]}>
                  Generate a custom Mughal, Jamdani, or Holud decorative frame from a text prompt or
                  Pinterest photo—then add your names on top.
                </Text>
                <TouchableOpacity style={styles.outlineBtn} onPress={onOpenAiStudio}>
                  <Text style={styles.outlineBtnText}>Open AI Studio Generator →</Text>
                </TouchableOpacity>
              </View>
            )}

            {designSource === 'uploaded_own' && (
              <View style={styles.detailCard}>
                <Text style={styles.ceremonyHeading}>Upload Your Own Card (JPG / PNG / WebP)</Text>
                <Text style={[styles.cerDesc, { marginTop: 6 }]}>
                  Already designed a card in Canva? Upload it and wrap DawatLink&apos;s interactive
                  RSVP, Google Maps &amp; countdown around it.
                </Text>
                <View style={styles.switchRow}>
                  <Text style={styles.switchLabel}>
                    Hide text overlay (my image already has names &amp; dates)
                  </Text>
                  <Switch value={hideCardTextOverlay} onValueChange={setHideCardTextOverlay} />
                </View>
              </View>
            )}
          </View>
        )}

        {/* STEP 3: Event Details (Whose Holud / Whose Wedding / Venue / Maps) */}
        {step === 3 && (
          <View>
            <View style={[styles.rowBetween, { marginBottom: 14 }]}>
              <View style={styles.langSwitch}>
                <TouchableOpacity
                  onPress={() => setEditLang('en')}
                  style={[styles.langTab, editLang === 'en' && styles.langTabActive]}
                >
                  <Text style={[styles.langTabText, editLang === 'en' && styles.langTabTextActive]}>
                    English
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setEditLang('bn')}
                  style={[styles.langTab, editLang === 'bn' && styles.langTabActive]}
                >
                  <Text style={[styles.langTabText, editLang === 'bn' && styles.langTabTextActive]}>
                    বাংলা
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.aiTranslateBtn}
                onPress={() =>
                  Alert.alert('AI Translate', 'Bilingual Bangla & English copy synced!')
                }
              >
                <Text style={styles.aiTranslateText}>✨ AI Translate</Text>
              </TouchableOpacity>
            </View>

            {category === 'wedding' || category === 'holud' ? (
              <>
                {/* Side-by-Side Groom (পাত্র) & Bride (পাত্রী) Cards */}
                <View style={styles.coupleColumns}>
                  {/* Left: Groom (পাত্র) */}
                  <View style={[styles.detailCard, styles.coupleColCard]}>
                    <Text style={styles.coupleColHeaderGroom}>🤵 পাত্র (Groom)</Text>

                    <Text style={styles.inputLabel}>Groom Name</Text>
                    <TextInput
                      value={editLang === 'en' ? groomNameEn : groomNameBn}
                      onChangeText={editLang === 'en' ? setGroomNameEn : setGroomNameBn}
                      style={styles.input}
                    />

                    <Text style={styles.inputLabel}>Parents&apos; Names</Text>
                    <TextInput
                      value={editLang === 'en' ? groomParentsEn : groomParentsBn}
                      onChangeText={editLang === 'en' ? setGroomParentsEn : setGroomParentsBn}
                      style={styles.input}
                    />

                    <Text style={styles.inputLabel}>Groom Photo</Text>
                    {groomPhotoUrl ? (
                      <View style={styles.photoCompactDone}>
                        <Image source={{ uri: groomPhotoUrl }} style={styles.photoThumbSmall} />
                        <TouchableOpacity
                          style={styles.photoChangeBtn}
                          onPress={() => pickPhoto(setGroomPhotoUrl)}
                        >
                          <Text style={styles.photoChangeText}>Change</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.photoRemoveBtn}
                          onPress={() => setGroomPhotoUrl(null)}
                        >
                          <Text style={styles.photoRemoveText}>✕</Text>
                        </TouchableOpacity>
                      </View>
                    ) : (
                      <TouchableOpacity
                        style={styles.photoUploadCompact}
                        onPress={() => pickPhoto(setGroomPhotoUrl)}
                      >
                        <Text style={styles.photoUploadCompactText}>📷 Upload Photo</Text>
                      </TouchableOpacity>
                    )}
                  </View>

                  {/* Right: Bride (পাত্রী) */}
                  <View style={[styles.detailCard, styles.coupleColCard]}>
                    <Text style={styles.coupleColHeaderBride}>👰 পাত্রী (Bride)</Text>

                    <Text style={styles.inputLabel}>Bride Name</Text>
                    <TextInput
                      value={editLang === 'en' ? brideNameEn : brideNameBn}
                      onChangeText={editLang === 'en' ? setBrideNameEn : setBrideNameBn}
                      style={styles.input}
                    />

                    <Text style={styles.inputLabel}>Parents&apos; Names</Text>
                    <TextInput
                      value={editLang === 'en' ? brideParentsEn : brideParentsBn}
                      onChangeText={editLang === 'en' ? setBrideParentsEn : setBrideParentsBn}
                      style={styles.input}
                    />

                    <Text style={styles.inputLabel}>Bride Photo</Text>
                    {bridePhotoUrl ? (
                      <View style={styles.photoCompactDone}>
                        <Image source={{ uri: bridePhotoUrl }} style={styles.photoThumbSmall} />
                        <TouchableOpacity
                          style={styles.photoChangeBtn}
                          onPress={() => pickPhoto(setBridePhotoUrl)}
                        >
                          <Text style={styles.photoChangeText}>Change</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.photoRemoveBtn}
                          onPress={() => setBridePhotoUrl(null)}
                        >
                          <Text style={styles.photoRemoveText}>✕</Text>
                        </TouchableOpacity>
                      </View>
                    ) : (
                      <TouchableOpacity
                        style={[
                          styles.photoUploadCompact,
                          { borderColor: tokens.colors.maroon, backgroundColor: tokens.colors.maroonSoft },
                        ]}
                        onPress={() => pickPhoto(setBridePhotoUrl)}
                      >
                        <Text style={[styles.photoUploadCompactText, { color: tokens.colors.maroon }]}>
                          📷 Upload Photo
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                <Text style={styles.inputLabel}>Event Title</Text>
                <TextInput
                  value={editLang === 'en' ? titleEn : titleBn}
                  onChangeText={editLang === 'en' ? setTitleEn : setTitleBn}
                  style={styles.input}
                />
              </>
            ) : (
              <>
                <Text style={styles.inputLabel}>{honoreeLabelEn}</Text>
                <TextInput
                  value={editLang === 'en' ? honoreeEn : honoreeBn}
                  onChangeText={editLang === 'en' ? setHonoreeEn : setHonoreeBn}
                  style={styles.input}
                />

                <Text style={styles.inputLabel}>Event Title</Text>
                <TextInput
                  value={editLang === 'en' ? titleEn : titleBn}
                  onChangeText={editLang === 'en' ? setTitleEn : setTitleBn}
                  style={styles.input}
                />

                <Text style={styles.inputLabel}>Host / Parents&apos; Names</Text>
                <TextInput
                  value={editLang === 'en' ? parentsEn : parentsBn}
                  onChangeText={editLang === 'en' ? setParentsEn : setParentsBn}
                  style={styles.input}
                />

                <Text style={styles.inputLabel}>Celebration Photo (ছবি — Optional)</Text>
                <View style={styles.photoCard}>
                  {couplePhotoUrl ? (
                    <View style={styles.photoPreviewRow}>
                      <Image source={{ uri: couplePhotoUrl }} style={styles.photoThumb} />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.photoStatus}>✓ Photo Attached</Text>
                      </View>
                      <TouchableOpacity
                        style={styles.photoChangeBtn}
                        onPress={() => pickPhoto(setCouplePhotoUrl)}
                      >
                        <Text style={styles.photoChangeText}>Change</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.photoRemoveBtn}
                        onPress={() => setCouplePhotoUrl(null)}
                      >
                        <Text style={styles.photoRemoveText}>✕</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.photoUploadBtn}
                      onPress={() => pickPhoto(setCouplePhotoUrl)}
                    >
                      <Text style={styles.photoUploadIcon}>📷</Text>
                      <Text style={styles.photoUploadTitle}>Upload Photo</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </>
            )}

            <View style={styles.detailCard}>
              <View style={[styles.rowBetween, { marginBottom: 10 }]}>
                <Text style={styles.ceremonyHeading}>Date, Venue &amp; Location</Text>
                <View style={styles.cerBadgeGreen}>
                  <Text style={[styles.cerBadgeText, { color: tokens.colors.brand }]}>
                    All Guests
                  </Text>
                </View>
              </View>

              <View style={styles.twoCol}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>Date</Text>
                  <TextInput value={dateStr} onChangeText={setDateStr} style={styles.input} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>Time</Text>
                  <TextInput value={timeStr} onChangeText={setTimeStr} style={styles.input} />
                </View>
              </View>

              <Text style={styles.inputLabel}>
                Blessing / Religious Header (Optional — blank by default)
              </Text>
              <TextInput
                value={religiousHeader}
                onChangeText={setReligiousHeader}
                placeholder="e.g. বিসমিল্লাহির রাহমানির রাহিম or ॐ (optional)"
                style={styles.input}
              />

              <Text style={styles.inputLabel}>Venue &amp; Address</Text>
              <TextInput value={venueStr} onChangeText={setVenueStr} style={styles.input} />

              <Text style={styles.inputLabel}>Landmark (Optional)</Text>
              <TextInput value={landmarkStr} onChangeText={setLandmarkStr} style={styles.input} />

              <Text style={styles.inputLabel}>Google Maps Link</Text>
              <TextInput value={mapsUrl} onChangeText={setMapsUrl} style={styles.input} />

              {mapsUrl.trim().length > 0 && (
                <View style={styles.mapValidBar}>
                  <Text style={styles.mapUrlText} numberOfLines={1}>
                    {mapsValid ? '✓ ' : '✕ '}
                    {mapsUrl.replace('https://', '')}
                  </Text>
                  <Text style={styles.mapValidTag}>{mapsValid ? 'Valid' : 'Invalid'}</Text>
                </View>
              )}
            </View>

            <View style={styles.musicCard}>
              <View>
                <Text style={styles.musicTitle}>Background Instrumental</Text>
                <Text style={styles.musicSub}>Soft Sitar &amp; Flute (Royalty-Free)</Text>
              </View>
              <TouchableOpacity
                style={styles.previewAudioBtn}
                onPress={() => setPlayingAudio((p) => !p)}
              >
                <Text style={styles.previewAudioText}>{playingAudio ? '❚❚ Stop' : '▶ Preview'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* STEP 4: Preview & Publish */}
        {step === 4 && (
          <View>
            <View style={styles.summaryCard}>
              <DecorativeCardFrame variant={selectedVariant} width={68} height={94}>
                <Text style={styles.miniPreviewNames} numberOfLines={3}>
                  {combinedNamesEn || combinedNamesBn || titleEn.trim() || 'Dawat'}
                </Text>
              </DecorativeCardFrame>
              <View style={{ flex: 1 }}>
                <View style={styles.passActivePill}>
                  <Text style={styles.passActiveText}>Ready to Publish</Text>
                </View>
                <Text style={styles.sumCouple}>
                  {editLang === 'bn'
                    ? combinedNamesBn || titleBn.trim() || 'আপনার ইভেন্ট'
                    : combinedNamesEn || titleEn.trim() || 'Your Event Invitation'}
                </Text>
                <Text style={styles.sumMeta}>
                  {selectedCeremonies.length}{' '}
                  {selectedCeremonies.length === 1 ? 'Ceremony' : 'Ceremonies'} · EN &amp; বাংলা
                  Ready
                </Text>
                <Text style={styles.sumCheck}>
                  {venueStr.trim()
                    ? `📍 ${venueStr.trim()}`
                    : '✓ Bilingual Card · Live RSVP Enabled'}
                </Text>
              </View>
            </View>

            {/* Full Live Wedding Card Preview (Cover & Inside Toggle) */}
            <View style={{ marginBottom: 14 }}>
              <View style={{ flexDirection: 'row', gap: 8, marginBottom: 8 }}>
                <TouchableOpacity
                  onPress={() => setPreviewSide('cover')}
                  style={[
                    styles.sourcePill,
                    { flex: 1, alignItems: 'center' },
                    previewSide === 'cover' && styles.sourcePillActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.sourceText,
                      previewSide === 'cover' && styles.sourceTextActive,
                    ]}
                  >
                    ✉️ {editLang === 'bn' ? 'বাইরের কভার' : 'Cover Page'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setPreviewSide('inside')}
                  style={[
                    styles.sourcePill,
                    { flex: 1, alignItems: 'center' },
                    previewSide === 'inside' && styles.sourcePillActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.sourceText,
                      previewSide === 'inside' && styles.sourceTextActive,
                    ]}
                  >
                    💌 {editLang === 'bn' ? 'ভেতরের কার্ড' : 'Inside Card'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setShowAnimPreview(true)}
                  style={[
                    styles.sourcePill,
                    {
                      flex: 1,
                      alignItems: 'center',
                      backgroundColor: '#4C3285',
                      borderColor: '#4C3285',
                    },
                  ]}
                >
                  <Text style={[styles.sourceText, { color: '#FFFFFF' }]}>
                    ▶ Animate
                  </Text>
                </TouchableOpacity>
              </View>

              <DecorativeCardFrame
                variant={selectedVariant}
                templateId={selectedTemplateId}
                height={320}
                cardSide={previewSide}
                allowFlip
                previewData={{
                  headerText: religiousHeader.trim() || undefined,
                  coupleNames:
                    (editLang === 'bn' ? combinedNamesBn : combinedNamesEn) ||
                    combinedNamesEn ||
                    combinedNamesBn ||
                    (editLang === 'bn' ? 'পাত্র ও পাত্রীর নাম' : 'Groom & Bride'),
                  groomName:
                    (editLang === 'bn' ? groomNameBn.trim() : groomNameEn.trim()) ||
                    groomNameEn.trim() ||
                    groomNameBn.trim() ||
                    undefined,
                  brideName:
                    (editLang === 'bn' ? brideNameBn.trim() : brideNameEn.trim()) ||
                    brideNameEn.trim() ||
                    brideNameBn.trim() ||
                    undefined,
                  parentsText:
                    (editLang === 'bn'
                      ? groomParentsBn.trim() || parentsBn.trim()
                      : groomParentsEn.trim() || parentsEn.trim()) ||
                    groomParentsEn.trim() ||
                    parentsEn.trim() ||
                    undefined,
                  brideParentsText:
                    (editLang === 'bn' ? brideParentsBn.trim() : brideParentsEn.trim()) ||
                    brideParentsEn.trim() ||
                    brideParentsBn.trim() ||
                    undefined,
                  eventTitle:
                    (editLang === 'bn' ? titleBn.trim() : titleEn.trim()) ||
                    titleEn.trim() ||
                    titleBn.trim() ||
                    category,
                  dateText: dateStr.trim() || '18 DEC 2026',
                  timeText: timeStr.trim() || '7:00 PM',
                  venueText: venueStr.trim() || 'Dhaka, Bangladesh',
                }}
              />
            </View>

            <View style={styles.whiteCard}>
              <View style={[styles.rowBetween, { marginBottom: 8 }]}>
                <Text style={styles.cardHeading}>Custom Invitation Link</Text>
                <Text
                  style={[
                    styles.availTag,
                    { color: slugStatus.ok ? tokens.colors.brand : tokens.colors.danger },
                  ]}
                >
                  {slugStatus.label}
                </Text>
              </View>

              <View style={styles.slugSplit}>
                <View style={styles.slugPrefixBox}>
                  <Text style={styles.slugPrefix}>
                    {WEB_SITE_ORIGIN.replace(/^https?:\/\//, '')}/e/
                  </Text>
                </View>
                <TextInput
                  autoCapitalize="none"
                  value={slug}
                  onChangeText={(v) => setSlug(v.replace(/\s+/g, '-').toLowerCase())}
                  placeholder="your-event-name"
                  style={styles.slugInput}
                />
              </View>

              {(() => {
                const activeSlug = slugStatus.ok
                  ? slug.trim().toLowerCase()
                  : slugifyTitle(combinedNamesEn || titleEn || parentsEn || category);
                const shareableUrl = getShareableLink(activeSlug);
                return (
                  <View
                    style={{
                      marginTop: 10,
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: '#D4CFC3',
                      backgroundColor: '#FAF8F3',
                      padding: 10,
                      gap: 8,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: '600',
                        color: '#0F5C44',
                      }}
                      selectable
                    >
                      {shareableUrl}
                    </Text>
                    <View style={{ flexDirection: 'row', gap: 8 }}>
                      <TouchableOpacity
                        style={[
                          styles.primaryBtn,
                          { flex: 1, paddingVertical: 9, borderRadius: 10 },
                        ]}
                        onPress={async () => {
                          await syncPreviewToApi(activeSlug);
                          if (
                            Platform.OS === 'web' &&
                            typeof navigator !== 'undefined' &&
                            navigator.clipboard
                          ) {
                            await navigator.clipboard.writeText(shareableUrl);
                          } else {
                            await Share.share({ message: shareableUrl, url: shareableUrl });
                          }
                          setCopiedCustomLink(true);
                          setTimeout(() => setCopiedCustomLink(false), 2500);
                        }}
                      >
                        <Text style={[styles.primaryBtnText, { fontSize: 12 }]}>
                          {copiedCustomLink ? '✓ Link Copied!' : 'Copy Guest Link'}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[
                          styles.outlineBtn,
                          { paddingVertical: 9, paddingHorizontal: 14, borderRadius: 10 },
                        ]}
                        onPress={async () => {
                          await syncPreviewToApi(activeSlug);
                          if (Platform.OS === 'web' && typeof window !== 'undefined') {
                            window.open(shareableUrl, '_blank', 'noopener,noreferrer');
                          } else {
                            Linking.openURL(shareableUrl);
                          }
                        }}
                      >
                        <Text style={[styles.outlineBtnText, { fontSize: 12 }]}>Open ↗</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })()}

              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
                <Text style={{ fontSize: 12, fontWeight: '700', color: tokens.colors.ink }}>
                  {locale === 'bn' ? 'কার্ডের ভাষা (Card Language):' : 'Card Language:'}
                </Text>
                <View style={{ flexDirection: 'row', gap: 6 }}>
                  {(['en', 'bn'] as const).map((langOpt) => (
                    <TouchableOpacity
                      key={langOpt}
                      onPress={() => setCardLang(langOpt)}
                      style={{
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 999,
                        borderWidth: 1,
                        borderColor: cardLang === langOpt ? tokens.colors.brand : '#D4CFC3',
                        backgroundColor: cardLang === langOpt ? tokens.colors.brand : '#FFFFFF',
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: '700',
                          color: cardLang === langOpt ? '#FFFFFF' : tokens.colors.ink,
                        }}
                      >
                        {langOpt === 'en' ? 'English' : 'বাংলা'}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.amberNote}>
                <Text style={styles.amberNoteText}>
                  Note: Once published, your link slug locks permanently so forwarded WhatsApp
                  invites never break. Dates, venues &amp; times stay live-editable anytime!
                </Text>
              </View>
            </View>

            <View style={styles.whiteCard}>
              <Text style={[styles.cardHeading, { marginBottom: 10 }]}>Ready to Go Live</Text>
              {[
                { left: '✓ Bilingual Bangla & English card', right: 'Done' },
                { left: '✓ Animated Envelope & Clouds/Petals', right: ANIMATION_STYLES.find((s) => s.id === animStyle)?.label ?? 'Active' },
                { left: '✓ Google Maps & .ics Calendar', right: 'Verified' },
                { left: '✓ 10-Second Zero-Login Guest RSVP', right: 'Enabled' },
              ].map((row) => (
                <View key={row.left} style={styles.checkRow}>
                  <Text style={styles.checkLeft}>{row.left}</Text>
                  <Text style={styles.checkRight}>{row.right}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      <AnimatedCardPreviewModal
        visible={showAnimPreview}
        animStyle={animStyle}
        groomName={
          (editLang === 'bn' ? groomNameBn.trim() : groomNameEn.trim()) ||
          groomNameEn.trim() ||
          groomNameBn.trim()
        }
        brideName={
          (editLang === 'bn' ? brideNameBn.trim() : brideNameEn.trim()) ||
          brideNameEn.trim() ||
          brideNameBn.trim()
        }
        eventTitle={
          (editLang === 'bn' ? titleBn.trim() : titleEn.trim()) ||
          titleEn.trim() ||
          titleBn.trim() ||
          category
        }
        dateText={dateStr.trim() || '18 Dec 2026'}
        timeText={timeStr.trim() || '7:00 PM'}
        venueText={venueStr.trim() || 'Dhaka, Bangladesh'}
        mapsUrl={mapsUrl.trim() || undefined}
        onClose={() => setShowAnimPreview(false)}
      />

      {/* Bottom Sticky Footer */}
      <View style={styles.footer}>
        {step === 1 && (
          <TouchableOpacity style={styles.primaryBtn} onPress={() => setStep(2)}>
            <Text style={styles.primaryBtnText}>Continue: Choose Template →</Text>
          </TouchableOpacity>
        )}

        {step === 2 && (
          <TouchableOpacity style={styles.primaryBtn} onPress={() => setStep(3)}>
            <Text style={styles.primaryBtnText}>Continue: Enter Names &amp; Details →</Text>
          </TouchableOpacity>
        )}

        {step === 3 && (
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => {
              if (!slug.trim()) {
                setSlug(slugifyTitle(combinedNamesEn || titleEn || parentsEn || category));
              }
              setStep(4);
            }}
          >
            <Text style={styles.primaryBtnText}>Next: Preview &amp; Publish →</Text>
          </TouchableOpacity>
        )}

        {step === 4 && (
          <View style={{ gap: 10 }}>
            <TouchableOpacity
              style={styles.outlineBtn}
              onPress={async () => {
                const cleanSlug = slugStatus.ok
                  ? slug.trim().toLowerCase()
                  : slugifyTitle(combinedNamesEn || titleEn || parentsEn || category);
                setSlug(cleanSlug);
                const finalHostEn = combinedNamesEn || parentsEn.trim() || 'Host Family';
                const finalHostBn = combinedNamesBn || parentsBn.trim() || finalHostEn;
                const finalTitleEn = titleEn.trim() || `${finalHostEn}'s ${category}`;
                const finalTitleBn = titleBn.trim() || finalTitleEn;

                try {
                  const apiBase = API_BASE_URL;
                  const themeMap: Record<FrameVariant, string> = {
                    emerald: 'royal_emerald',
                    marigold: 'marigold_holud',
                    crimson: 'crimson_walima',
                    blush: 'blush_sage',
                    midnight: 'midnight_corporate',
                    indigo: 'royal_emerald',
                    powder: 'blush_sage',
                    botanical: 'blush_sage',
                  };
                  await fetch(`${apiBase}/api/v1/public/demo-publish`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      slug: cleanSlug,
                      category,
                      titleEn: finalTitleEn,
                      titleBn: finalTitleBn,
                      hostNamesEn: finalHostEn,
                      hostNamesBn: finalHostBn,
                      venueEn: venueStr.trim() || 'Dhaka',
                      landmarkEn: landmarkStr.trim() || '',
                      googleMapsUrl: mapsUrl.trim() || null,
                      couplePhotoUrl,
                      groomPhotoUrl,
                      bridePhotoUrl,
                      themeKey: themeMap[selectedVariant],
                      ceremonies: selectedCeremonies.map((c) => ({
                        id: c,
                        titleEn: c.toUpperCase(),
                        titleBn: c.toUpperCase(),
                      })),
                    }),
                  });
                } catch {
                  // ignore if offline
                }

                const previewUrl = getShareableLink(cleanSlug);
                if (Platform.OS === 'web' && typeof window !== 'undefined') {
                  window.open(previewUrl, '_blank', 'noopener,noreferrer');
                } else {
                  Linking.openURL(previewUrl);
                }
              }}
            >
              <Text style={styles.outlineBtnText}>Preview Invitation Card ↗</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={async () => {
                const cleanSlug = slugStatus.ok
                  ? slug.trim().toLowerCase()
                  : slugifyTitle(combinedNamesEn || titleEn || parentsEn || category);
                setSlug(cleanSlug);
                const finalHostEn = combinedNamesEn || parentsEn.trim() || 'Host Family';
                const finalHostBn = combinedNamesBn || parentsBn.trim() || finalHostEn;
                const finalTitleEn = titleEn.trim() || `${finalHostEn}'s ${category}`;
                const finalTitleBn = titleBn.trim() || finalTitleEn;

                try {
                  const { data: sessionData } = await supabase.auth.getSession();
                  if (sessionData.session?.access_token) {
                    const created = await dawatApi.createEvent({
                      slug: cleanSlug,
                      category,
                      titleEn: finalTitleEn,
                      titleBn: finalTitleBn,
                      hostNamesEn: finalHostEn,
                      hostNamesBn: finalHostBn,
                    });
                    const eventId = String(created.id);
                    await dawatApi.upsertSubEvents(eventId, [
                      {
                        type: selectedCeremonies[0] ?? 'walima',
                        titleEn: finalTitleEn,
                        titleBn: finalTitleBn,
                        startsAt: new Date(Date.now() + 7 * 86400 * 1000).toISOString(),
                        venueNameEn: venueStr.trim() || 'Dhaka',
                        landmarkNoteEn: landmarkStr.trim() || '',
                        googleMapsUrl: mapsUrl.trim() || null,
                        visibilityGroup: 'all',
                        sortOrder: 0,
                        isCancelled: false,
                      },
                    ]);
                    await dawatApi.publishEvent(eventId);
                  }
                } catch (err) {
                  console.warn('[publish] Supabase fallback to live local API:', err);
                }

                // Always register live preview on Fastify API so localhost:3005/i/{slug} opens immediately
                try {
                  const apiBase = API_BASE_URL;
                  const themeMap: Record<FrameVariant, string> = {
                    emerald: 'royal_emerald',
                    marigold: 'marigold_holud',
                    crimson: 'crimson_walima',
                    blush: 'blush_sage',
                    midnight: 'midnight_corporate',
                    indigo: 'royal_emerald',
                    powder: 'blush_sage',
                    botanical: 'blush_sage',
                  };
                  await fetch(`${apiBase}/api/v1/public/demo-publish`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      slug: cleanSlug,
                      category,
                      titleEn: finalTitleEn,
                      titleBn: finalTitleBn,
                      hostNamesEn: finalHostEn,
                      hostNamesBn: finalHostBn,
                      venueEn: venueStr.trim() || 'Dhaka',
                      landmarkEn: landmarkStr.trim() || '',
                      googleMapsUrl: mapsUrl.trim() || null,
                      couplePhotoUrl,
                      groomPhotoUrl,
                      bridePhotoUrl,
                      themeKey: themeMap[selectedVariant],
                      ceremonies: selectedCeremonies.map((c) => ({
                        id: c,
                        titleEn: c.toUpperCase(),
                        titleBn: c.toUpperCase(),
                      })),
                    }),
                  });
                } catch {
                  // ignore if offline
                }

                onPublished({
                  slug: cleanSlug,
                  category,
                  titleEn: finalTitleEn,
                  titleBn: finalTitleBn,
                  hostNamesEn: finalHostEn,
                  hostNamesBn: finalHostBn,
                  subEventCount: selectedCeremonies.length,
                  variant: selectedVariant,
                });
              }}
            >
              <Text style={styles.primaryBtnText}>Publish Invitation Live ✓</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.canvas },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: tokens.colors.surface,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: { fontSize: 16, fontWeight: '700', color: tokens.colors.ink },
  topTitle: { fontSize: 15, fontWeight: '700', color: tokens.colors.ink },
  stepPill: {
    backgroundColor: '#F1F0EB',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  stepPillGreen: { backgroundColor: tokens.colors.brandSoft },
  stepPillText: { fontSize: 11, fontWeight: '700', color: tokens.colors.muted },
  stepPillTextGreen: { color: tokens.colors.brand },
  progressRow: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 14,
    paddingBottom: 10,
    backgroundColor: tokens.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: tokens.colors.border,
  },
  progressSeg: { flex: 1, height: 4, borderRadius: 4, backgroundColor: '#E2DFD7' },
  progressDone: { backgroundColor: tokens.colors.brand },
  progressCurrent: { backgroundColor: tokens.colors.goldAccent },
  scroll: { flex: 1 },
  content: { padding: 14, paddingBottom: 24 },
  sectionLabel: { fontSize: 14, fontWeight: '700', color: tokens.colors.ink, marginBottom: 10 },
  catWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  catPill: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.surface,
  },
  catPillActive: { backgroundColor: tokens.colors.brand, borderColor: tokens.colors.brand },
  catText: { fontSize: 12, fontWeight: '600', color: tokens.colors.ink },
  catTextActive: { color: '#FFFFFF' },
  goldInfoBox: {
    backgroundColor: tokens.colors.goldSoft,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5C76B',
    padding: 14,
    marginBottom: 14,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  goldInfoTitle: { fontSize: 13, fontWeight: '700', color: tokens.colors.goldText },
  standardBadge: {
    backgroundColor: tokens.colors.brandSoft,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  standardBadgeText: { fontSize: 10, fontWeight: '700', color: tokens.colors.brand },
  goldInfoBody: { fontSize: 11, color: tokens.colors.ink, marginTop: 6, lineHeight: 16 },
  cerCard: {
    backgroundColor: tokens.colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 14,
    marginBottom: 10,
  },
  cerCardChecked: { borderColor: tokens.colors.brand, borderWidth: 1.5 },
  cerTitle: { fontSize: 14, fontWeight: '700', color: tokens.colors.ink, flex: 1 },
  cerDesc: { fontSize: 11, color: tokens.colors.muted, marginTop: 4 },
  cerBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  cerBadgeGreen: {
    backgroundColor: tokens.colors.brandSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  cerBadgeGold: { backgroundColor: tokens.colors.goldSoft, borderWidth: 1, borderColor: '#E5C76B' },
  cerBadgeGray: { backgroundColor: '#F1F0EB' },
  cerBadgeText: { fontSize: 10, fontWeight: '700' },
  sourceTabs: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  sourcePill: {
    flex: 1,
    minHeight: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sourcePillActive: { backgroundColor: tokens.colors.brand, borderColor: tokens.colors.brand },
  sourceText: { fontSize: 12, fontWeight: '700', color: tokens.colors.muted },
  sourceTextActive: { color: '#FFFFFF' },
  tplGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  tplGridItem: {
    width: '48%',
    backgroundColor: tokens.colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    overflow: 'hidden',
  },
  tplGridItemActive: { borderColor: tokens.colors.brand, borderWidth: 2 },
  tplTitle: { fontSize: 13, fontWeight: '700', color: tokens.colors.ink },
  tplSub: { fontSize: 11, fontWeight: '600', color: tokens.colors.brand, marginTop: 2 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  switchLabel: { flex: 1, fontSize: 12, color: tokens.colors.ink, marginRight: 10 },
  langSwitch: { flexDirection: 'row', backgroundColor: '#ECEAE3', borderRadius: 10, padding: 3 },
  langTab: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 8 },
  langTabActive: { backgroundColor: '#FFFFFF' },
  langTabText: { fontSize: 13, fontWeight: '600', color: tokens.colors.muted },
  langTabTextActive: { color: tokens.colors.ink, fontWeight: '700' },
  aiTranslateBtn: {
    backgroundColor: tokens.colors.goldSoft,
    borderWidth: 1,
    borderColor: '#E5C76B',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  aiTranslateText: { fontSize: 12, fontWeight: '700', color: tokens.colors.goldText },
  inputLabel: { fontSize: 12, fontWeight: '700', color: tokens.colors.ink, marginBottom: 6 },
  input: {
    minHeight: 44,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 10,
    fontSize: 13,
    color: tokens.colors.ink,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as Record<string, unknown>) : {}),
  },
  detailCard: {
    backgroundColor: tokens.colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 14,
    marginTop: 4,
    marginBottom: 12,
  },
  ceremonyHeading: { fontSize: 14, fontWeight: '700', color: tokens.colors.brand },
  twoCol: { flexDirection: 'row', gap: 10 },
  mapValidBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: tokens.colors.brandSoft,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  mapUrlText: { fontSize: 12, fontWeight: '600', color: tokens.colors.brand, flex: 1 },
  mapValidTag: { fontSize: 11, fontWeight: '800', color: tokens.colors.brand, marginLeft: 8 },
  musicCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: tokens.colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 14,
  },
  musicTitle: { fontSize: 14, fontWeight: '700', color: tokens.colors.ink },
  musicSub: { fontSize: 11, color: tokens.colors.muted, marginTop: 2 },
  previewAudioBtn: {
    backgroundColor: tokens.colors.brandSoft,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  previewAudioText: { fontSize: 12, fontWeight: '700', color: tokens.colors.brand },
  summaryCard: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
    backgroundColor: tokens.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 14,
    marginBottom: 14,
  },
  passActivePill: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.colors.brandSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 6,
  },
  passActiveText: { fontSize: 11, fontWeight: '700', color: tokens.colors.brand },
  sumCouple: { fontSize: 17, fontWeight: '800', color: tokens.colors.ink },
  sumMeta: { fontSize: 12, color: tokens.colors.muted, marginTop: 2 },
  sumCheck: { fontSize: 11, fontWeight: '700', color: tokens.colors.brand, marginTop: 4 },
  miniPreviewNames: { fontSize: 9, fontWeight: '700', color: tokens.colors.ink, textAlign: 'center' },
  whiteCard: {
    backgroundColor: tokens.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 14,
    marginBottom: 14,
  },
  cardHeading: { fontSize: 14, fontWeight: '700', color: tokens.colors.ink },
  availTag: { fontSize: 12, fontWeight: '700' },
  slugSplit: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: tokens.colors.brand,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 10,
  },
  slugPrefixBox: {
    backgroundColor: '#F3F2ED',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRightWidth: 1,
    borderRightColor: tokens.colors.border,
  },
  slugPrefix: { fontSize: 13, fontWeight: '600', color: tokens.colors.muted },
  slugInput: {
    flex: 1,
    paddingHorizontal: 12,
    fontSize: 14,
    fontWeight: '700',
    color: tokens.colors.ink,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as Record<string, unknown>) : {}),
  },
  amberNote: { backgroundColor: '#FFF5E5', borderRadius: 10, padding: 10 },
  amberNoteText: { fontSize: 11, color: tokens.colors.warning, lineHeight: 16 },
  checkRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  checkLeft: { fontSize: 12, fontWeight: '600', color: tokens.colors.ink },
  checkRight: { fontSize: 12, fontWeight: '600', color: tokens.colors.muted },
  footer: {
    padding: 14,
    backgroundColor: tokens.colors.surface,
    borderTopWidth: 1,
    borderTopColor: tokens.colors.border,
  },
  primaryBtn: {
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: tokens.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  outlineBtn: {
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineBtnText: { color: tokens.colors.ink, fontSize: 14, fontWeight: '700' },
  photoCard: {
    backgroundColor: tokens.colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 12,
    marginBottom: 12,
  },
  photoUploadBtn: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: tokens.colors.brand,
    borderRadius: 12,
    backgroundColor: tokens.colors.brandSoft,
    paddingVertical: 16,
    alignItems: 'center',
  },
  photoUploadIcon: { fontSize: 22, marginBottom: 4 },
  photoUploadTitle: { fontSize: 13, fontWeight: '700', color: tokens.colors.brand },
  photoUploadSub: { fontSize: 11, color: tokens.colors.muted, marginTop: 2 },
  photoPreviewRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  photoThumb: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: tokens.colors.goldAccent,
  },
  photoStatus: { fontSize: 13, fontWeight: '700', color: tokens.colors.brand },
  photoHint: { fontSize: 11, color: tokens.colors.muted, marginTop: 2 },
  photoChangeBtn: {
    backgroundColor: tokens.colors.brandSoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  photoChangeText: { fontSize: 11, fontWeight: '700', color: tokens.colors.brand },
  photoRemoveBtn: {
    backgroundColor: tokens.colors.dangerSoft,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoRemoveText: { fontSize: 12, fontWeight: '700', color: tokens.colors.danger },
  coupleColumns: { flexDirection: 'row', gap: 10, marginBottom: 4 },
  coupleColCard: { flex: 1, padding: 10, marginTop: 0, marginBottom: 10 },
  coupleColHeaderGroom: {
    fontSize: 13,
    fontWeight: '800',
    color: tokens.colors.brand,
    marginBottom: 6,
  },
  coupleColHeaderBride: {
    fontSize: 13,
    fontWeight: '800',
    color: tokens.colors.maroon,
    marginBottom: 6,
  },
  photoUploadCompact: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: tokens.colors.brand,
    borderRadius: 10,
    backgroundColor: tokens.colors.brandSoft,
    paddingVertical: 10,
    alignItems: 'center',
  },
  photoUploadCompactText: { fontSize: 11, fontWeight: '700', color: tokens.colors.brand },
  photoCompactDone: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  photoThumbSmall: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: tokens.colors.goldAccent,
  },
});
