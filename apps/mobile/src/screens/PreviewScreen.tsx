import React, { useEffect, useMemo, useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { WebView } from 'react-native-webview';
import { tokens } from '@dawatlink/design-tokens';
import { AnimatedCardPreviewModal } from '../components/AnimatedCardPreviewModal';
import { buildAnimatedCardHtml } from '../lib/animatedCardHtml';
import { buildAnimatedPreviewUrl } from '../lib/animatedPreviewUrl';
import { ANIMATION_COVERS } from '../lib/animationCovers';
import { TEMPLATE_ANIMATIONS } from '../lib/eventCatalog';
import { isCoupleEvent, publishSlug } from '../lib/eventDraft';
import { translate } from '../lib/i18n';
import { eventNames } from '../lib/publishEvent';
import { CREATE_STRINGS } from '../lib/strings/createEvent';
import { WEB_SITE_ORIGIN } from '../lib/supabase';
import { GUEST_TEMPLATES, type GuestTemplate } from '../lib/templateCatalog';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Ornament } from '../shared/Ornament';
import { Segmented } from '../shared/Segmented';
import { cardNames } from './create/CardThumb';
import { StepLayout } from './create/StepLayout';
import type { StepProps } from './create/types';

interface Props extends StepProps {
  onChangeCard: () => void;
  onEditDetails: () => void;
  onPublish: (slug: string) => void;
}

type EditorTab = 'design' | 'edit';

export function PreviewScreen(props: Props) {
  const { draft, update, locale } = props;
  const t = translate(CREATE_STRINGS, locale);
  const slug = publishSlug(draft);
  const [isAnimOpen, setIsAnimOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('design');

  const { width: winW, height: winH } = useWindowDimensions();
  const isCompact = winW < 360;
  const frameWidth = Math.min(Math.max(winW - 44, 240), 330);
  const frameHeight = Math.min(Math.round(frameWidth * 1.42), Math.max(360, Math.round(winH * 0.56)));

  const names = cardNames(draft, draft.cardLang);
  const resolved = eventNames(draft);
  const brideName = names[0] ?? (draft.cardLang === 'bn' ? 'কনে' : 'Bride');
  const groomName = names[1] ?? brideName;
  const eventTitle = draft.cardLang === 'bn' ? resolved.titleBn : resolved.titleEn;
  const parentsText =
    draft.cardLang === 'bn'
      ? (draft.parentsBn.trim() || draft.parentsEn.trim())
      : (draft.parentsEn.trim() || draft.parentsBn.trim());
  const venueText = draft.venueStr.trim() || 'Rose Garden Convention Hall';
  const areaText = draft.landmarkStr.trim() || 'Dhaka, Bangladesh';
  const fullVenue = [venueText, areaText].filter(Boolean).join(', ');

  const liveUrl = useMemo(
    () =>
      buildAnimatedPreviewUrl(WEB_SITE_ORIGIN, {
        animStyle: draft.animStyle,
        groomName,
        brideName,
        eventTitle,
        headerText: draft.religiousHeader.trim() || undefined,
        parentsText: parentsText || undefined,
        dateText: draft.dateStr.trim() || '15 January 2027',
        timeText: draft.timeStr.trim() || '7:30 PM',
        venueText,
        areaText,
        mapsUrl: draft.mapsUrl.trim() || undefined,
        groomPhotoUrl: draft.groomPhotoUrl || undefined,
        bridePhotoUrl: draft.bridePhotoUrl || undefined,
        lang: draft.cardLang,
      }),
    [
      draft.animStyle,
      groomName,
      brideName,
      eventTitle,
      draft.religiousHeader,
      parentsText,
      draft.dateStr,
      draft.timeStr,
      venueText,
      areaText,
      draft.mapsUrl,
      draft.groomPhotoUrl,
      draft.bridePhotoUrl,
      draft.cardLang,
    ]
  );

  // Debounce iframe/WebView updates while typing so the inline editor stays smooth.
  const [debouncedUrl, setDebouncedUrl] = useState(liveUrl);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedUrl(liveUrl), 300);
    return () => clearTimeout(timer);
  }, [liveUrl]);

  const nativeCardHtml = useMemo(
    () =>
      buildAnimatedCardHtml({
        animStyle: draft.animStyle,
        groomName,
        brideName,
        eventTitle,
        headerText: draft.religiousHeader.trim() || undefined,
        parentsText: parentsText || undefined,
        dateText: draft.dateStr.trim() || '15 January 2027',
        timeText: draft.timeStr.trim() || '7:30 PM',
        venueText,
        areaText,
        mapsUrl: draft.mapsUrl.trim() || undefined,
        groomPhotoUrl: draft.groomPhotoUrl || undefined,
        bridePhotoUrl: draft.bridePhotoUrl || undefined,
        lang: draft.cardLang,
      }),
    [draft.animStyle, groomName, brideName, eventTitle, draft.religiousHeader, parentsText, draft.dateStr, draft.timeStr, venueText, areaText, draft.mapsUrl, draft.groomPhotoUrl, draft.bridePhotoUrl, draft.cardLang]
  );

  const pickPhoto = async (who: 'groom' | 'bride') => {
    try {
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
        base64: true,
      });
      if (res.canceled || !res.assets?.[0]) return;
      const asset = res.assets[0];
      const uri = asset.base64
        ? `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`
        : asset.uri;
      if (who === 'groom') update({ groomPhotoUrl: uri });
      else update({ bridePhotoUrl: uri });
    } catch {
      // ignore cancelled/denied picker
    }
  };

  const langSuffix = draft.cardLang === 'en' ? 'En' : 'Bn';
  const textField = (field: 'brideName' | 'groomName' | 'honoree' | 'parents') => {
    const key = `${field}${langSuffix}` as const;
    return {
      value: draft[key],
      onChangeText: (value: string) => update({ [key]: value }),
    };
  };

  const pickTemplate = (tpl: GuestTemplate) => {
    update({
      design: undefined,
      templateId: tpl.templateId,
      variant: tpl.variant,
      animStyle: TEMPLATE_ANIMATIONS[tpl.id] ?? draft.animStyle,
    });
  };

  return (
    <StepLayout
      title={t('previewTitle')}
      backLabel={t('back')}
      onBack={props.onBack}
      compactTop
      right={
        <Segmented
          label={t('cardLanguage')}
          options={[{ key: 'bn', label: 'বাংলা' }, { key: 'en', label: 'EN' }]}
          value={draft.cardLang}
          onChange={(cardLang) => update({ cardLang })}
        />
      }
      step={3}
      stepCaption={t('previewStep')}
      backdrop={<Ornament name="previewRosette" width={300} height={300} style={styles.watermark} />}
      footer={
        <View style={styles.footerRow}>
          <View style={styles.footerSecondary}>
            <Button variant="secondary" label={t('editDetails')} onPress={props.onEditDetails} />
          </View>
          <View style={styles.footerPrimary}>
            <Button label={t('publish')} onPress={() => props.onPublish(slug)} />
          </View>
        </View>
      }
    >
      {/* Clean Responsive Live Card Stage */}
      <View style={styles.stageCard}>
        <View style={styles.stageHeader}>
          <AppText size={12} weight="600" color={tokens.colors.muted}>
            {locale === 'bn' ? '✨ কভারে ক্লিক করে ভিতরের ডিজাইন দেখুন' : '✨ Tap cover to open inside animation'}
          </AppText>
          <Pressable onPress={() => setIsAnimOpen(true)} style={styles.expandChip}>
            <AppText size={11.5} weight="700" color={tokens.colors.brand}>
              {locale === 'bn' ? 'ফুল-স্ক্রিন ↗' : 'Full screen ↗'}
            </AppText>
          </Pressable>
        </View>

        <View style={styles.stageBody}>
          {Platform.OS === 'web' ? (
            <View style={[styles.liveFrame, { width: frameWidth, height: frameHeight }]}>
              {React.createElement('iframe', {
                key: debouncedUrl,
                src: debouncedUrl,
                title: eventTitle,
                style: { width: '100%', height: '100%', border: 'none', display: 'block' },
                allow: 'autoplay; fullscreen',
              })}
            </View>
          ) : (
            <View style={[styles.liveFrame, { width: frameWidth, height: frameHeight }]}>
              <WebView
                originWhitelist={['*']}
                source={{ html: nativeCardHtml }}
                javaScriptEnabled
                domStorageEnabled
                nestedScrollEnabled
                style={styles.nativeWebView}
              />
            </View>
          )}
        </View>
      </View>

      {/* Organized Tabbed Editor Panel (Design vs Details) */}
      <View style={styles.editorCard}>
        <View style={styles.tabBar}>
          <Pressable
            onPress={() => setEditorTab('design')}
            style={[styles.tabPill, editorTab === 'design' && styles.tabPillActive]}
          >
            <AppText
              size={13}
              weight="700"
              color={editorTab === 'design' ? tokens.colors.brand : tokens.colors.muted}
            >
              {locale === 'bn' ? `ডিজাইন বদলান (${GUEST_TEMPLATES.length})` : `Designs (${GUEST_TEMPLATES.length})`}
            </AppText>
          </Pressable>
          <Pressable
            onPress={() => setEditorTab('edit')}
            style={[styles.tabPill, editorTab === 'edit' && styles.tabPillActive]}
          >
            <AppText
              size={13}
              weight="700"
              color={editorTab === 'edit' ? tokens.colors.brand : tokens.colors.muted}
            >
              {locale === 'bn' ? 'তথ্য এডিট করুন' : 'Edit Details'}
            </AppText>
          </Pressable>
        </View>

        {editorTab === 'design' ? (
          <View style={styles.panelBody}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tplStrip}>
              {GUEST_TEMPLATES.map((tpl) => {
                const animKey = TEMPLATE_ANIMATIONS[tpl.id];
                const isSelected = draft.animStyle === animKey;
                const cover = animKey ? ANIMATION_COVERS[animKey] : undefined;
                return (
                  <Pressable
                    key={tpl.id}
                    onPress={() => pickTemplate(tpl)}
                    style={[styles.tplItem, isSelected && styles.tplItemActive]}
                  >
                    <View style={styles.tplThumbWrap}>
                      {cover ? (
                        <Image source={cover} style={styles.tplThumb} resizeMode="cover" />
                      ) : (
                        <View style={[styles.tplThumb, styles.tplFallback]} />
                      )}
                      {isSelected && (
                        <View style={styles.selectedBadge}>
                          <AppText size={10} weight="700" color={tokens.colors.surface}>✓</AppText>
                        </View>
                      )}
                    </View>
                    <AppText
                      size={11}
                      weight={isSelected ? '700' : '500'}
                      color={isSelected ? tokens.colors.brand : tokens.colors.ink}
                      numberOfLines={1}
                      style={styles.tplLabel}
                    >
                      {tpl.title}
                    </AppText>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        ) : (
          <View style={[styles.panelBody, styles.fields]}>
            {/* Bride & Groom Photo Picker Row */}
            <View style={styles.photoRow}>
              <Pressable onPress={() => void pickPhoto('groom')} style={styles.photoBtn}>
                {draft.groomPhotoUrl ? (
                  <Image source={{ uri: draft.groomPhotoUrl }} style={styles.photoThumb} />
                ) : (
                  <View style={styles.photoPlaceholder}>
                    <AppText size={16}>📷</AppText>
                  </View>
                )}
                <AppText size={12} weight="600" color={tokens.colors.ink}>
                  {locale === 'bn' ? 'বরের ছবি' : 'Groom Photo'}
                </AppText>
              </Pressable>
              <Pressable onPress={() => void pickPhoto('bride')} style={styles.photoBtn}>
                {draft.bridePhotoUrl ? (
                  <Image source={{ uri: draft.bridePhotoUrl }} style={styles.photoThumb} />
                ) : (
                  <View style={styles.photoPlaceholder}>
                    <AppText size={16}>📷</AppText>
                  </View>
                )}
                <AppText size={12} weight="600" color={tokens.colors.ink}>
                  {locale === 'bn' ? 'কনের ছবি' : 'Bride Photo'}
                </AppText>
              </Pressable>
            </View>

            <Input
              label={locale === 'bn' ? 'শুভেচ্ছা / ধর্মীয় হেডার' : 'Greeting / Header'}
              value={draft.religiousHeader}
              onChangeText={(religiousHeader) => update({ religiousHeader })}
              placeholder={locale === 'bn' ? 'বিসমিল্লাহির রাহমানির রাহীম / শুভ বিবাহ' : 'Bismillah / Shubho Bibaho'}
            />
            {isCoupleEvent(draft) ? (
              <View style={isCompact ? styles.fields : styles.row}>
                <Input label={t('brideName')} containerStyle={isCompact ? undefined : styles.half} {...textField('brideName')} />
                <Input label={t('groomName')} containerStyle={isCompact ? undefined : styles.half} {...textField('groomName')} />
              </View>
            ) : (
              <Input label={t('honoree')} {...textField('honoree')} />
            )}
            <Input label={t('familyLine')} {...textField('parents')} />
            <View style={isCompact ? styles.fields : styles.row}>
              <Input label={t('date')} icon="calendar" value={draft.dateStr} onChangeText={(dateStr) => update({ dateStr })} containerStyle={isCompact ? undefined : styles.date} />
              <Input label={t('time')} icon="clock" value={draft.timeStr} onChangeText={(timeStr) => update({ timeStr })} containerStyle={isCompact ? undefined : styles.time} />
            </View>
            <Input label={t('venue')} value={draft.venueStr} onChangeText={(venueStr) => update({ venueStr })} />
            <Input label={t('area')} icon="pin" value={draft.landmarkStr} onChangeText={(landmarkStr) => update({ landmarkStr })} />
            <Input
              label={locale === 'bn' ? 'Google Maps লিংক (ঐচ্ছিক)' : 'Google Maps Link (optional)'}
              value={draft.mapsUrl}
              onChangeText={(mapsUrl) => update({ mapsUrl })}
              placeholder="https://maps.google.com/?q=..."
            />
          </View>
        )}
      </View>

      <AnimatedCardPreviewModal
        visible={isAnimOpen}
        animStyle={draft.animStyle}
        groomName={groomName}
        brideName={brideName}
        eventTitle={eventTitle}
        headerText={draft.religiousHeader.trim() || undefined}
        parentsText={parentsText || undefined}
        dateText={draft.dateStr.trim() || '15 January 2027'}
        timeText={draft.timeStr.trim() || '7:30 PM'}
        venueText={fullVenue}
        areaText={areaText}
        mapsUrl={draft.mapsUrl.trim() || undefined}
        groomPhotoUrl={draft.groomPhotoUrl || undefined}
        bridePhotoUrl={draft.bridePhotoUrl || undefined}
        lang={draft.cardLang}
        onClose={() => setIsAnimOpen(false)}
      />
    </StepLayout>
  );
}

const styles = StyleSheet.create({
  watermark: { position: 'absolute', top: 180, left: 25, opacity: 0.08 },
  footerRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  footerSecondary: { flex: 1 },
  footerPrimary: { flex: 1.4 },
  stageCard: {
    marginTop: 8,
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.radii.card,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 10,
    gap: 8,
  },
  stageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  expandChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: tokens.radii.pill,
    backgroundColor: tokens.colors.surfaceTint,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  stageBody: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveFrame: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.ink,
    ...tokens.shadows.invitation,
  },
  nativeWebView: { flex: 1, backgroundColor: tokens.colors.ink },
  editorCard: {
    marginTop: 14,
    marginBottom: 8,
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.radii.card,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    overflow: 'hidden',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: tokens.colors.surfaceMuted,
    padding: 4,
    gap: 4,
  },
  tabPill: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillActive: {
    backgroundColor: tokens.colors.surface,
    ...tokens.shadows.card,
  },
  panelBody: {
    padding: 12,
  },
  tplStrip: { gap: 10, paddingVertical: 2 },
  tplItem: {
    width: 86,
    borderRadius: 12,
    padding: 4,
    borderWidth: 1.5,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.surface,
    alignItems: 'center',
    gap: 5,
  },
  tplItemActive: {
    borderColor: tokens.colors.brand,
    backgroundColor: tokens.colors.surfaceTint,
  },
  tplThumbWrap: { position: 'relative', width: 76, height: 102 },
  tplThumb: { width: 76, height: 102, borderRadius: 8 },
  tplFallback: { backgroundColor: tokens.colors.surfaceMuted },
  selectedBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: tokens.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tplLabel: { width: '100%', textAlign: 'center' },
  photoRow: { flexDirection: 'row', gap: 10 },
  photoBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.surfaceMuted,
  },
  photoThumb: { width: 36, height: 36, borderRadius: 18 },
  photoPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fields: { gap: 12 },
  row: { flexDirection: 'row', gap: 10 },
  half: { flex: 1 },
  date: { flex: 3 },
  time: { flex: 2 },
});
