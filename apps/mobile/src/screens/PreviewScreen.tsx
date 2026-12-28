import React, { useEffect, useMemo, useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AnimatedCardPreviewModal } from '../components/AnimatedCardPreviewModal';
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
import { TextLink } from '../shared/TextLink';
import { cardNames } from './create/CardThumb';
import { InvitationPreview } from './create/InvitationPreview';
import { StepLayout } from './create/StepLayout';
import type { StepProps } from './create/types';

interface Props extends StepProps {
  onChangeCard: () => void;
  onEditDetails: () => void;
  onPublish: (slug: string) => void;
}

export function PreviewScreen(props: Props) {
  const { draft, update, locale } = props;
  const t = translate(CREATE_STRINGS, locale);
  const slug = publishSlug(draft);
  const [isAnimOpen, setIsAnimOpen] = useState(false);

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
      draft.cardLang,
    ]
  );

  // Debounce iframe src updates while typing so the inline editor stays responsive.
  const [debouncedUrl, setDebouncedUrl] = useState(liveUrl);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedUrl(liveUrl), 300);
    return () => clearTimeout(timer);
  }, [liveUrl]);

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
      step={3}
      stepCaption={t('previewStep')}
      backdrop={<Ornament name="previewRosette" width={340} height={340} style={styles.watermark} />}
      footer={
        <>
          <Button label={t('publish')} onPress={() => props.onPublish(slug)} />
          <Button variant="secondary" label={t('editDetails')} onPress={props.onEditDetails} />
        </>
      }
    >
      <View style={styles.headingRow}>
        <AppText accessibilityRole="header" size={24} lineHeight={28} weight="700">{t('previewHeading')}</AppText>
        <Segmented
          label={t('cardLanguage')}
          options={[{ key: 'bn', label: 'বাংলা' }, { key: 'en', label: 'English' }]}
          value={draft.cardLang}
          onChange={(cardLang) => update({ cardLang })}
        />
      </View>

      {/* Live Interactive Output: tap cover to watch the exact inside animation */}
      <View style={styles.card}>
        {Platform.OS === 'web' ? (
          <View style={styles.liveFrame}>
            {React.createElement('iframe', {
              key: debouncedUrl,
              src: debouncedUrl,
              title: eventTitle,
              style: { width: '100%', height: '100%', border: 'none', display: 'block' },
              allow: 'autoplay; fullscreen',
            })}
          </View>
        ) : (
          <InvitationPreview draft={draft} side="inside" />
        )}
        <AppText size={12} color={tokens.colors.muted} style={styles.tapHint}>
          {locale === 'bn'
            ? '👆 কার্ডের কভারে ক্লিক করলে ভিতরের আসল অ্যানিমেশন দেখতে পাবেন'
            : '👆 Tap the card cover above to preview the live inside animation'}
        </AppText>
      </View>

      <View style={styles.animAction}>
        <Button
          variant="outline"
          label={locale === 'bn' ? 'লাইভ অ্যানিমেশন ফুল-স্ক্রিন ✨' : 'Play Full-Screen Animation ✨'}
          onPress={() => setIsAnimOpen(true)}
        />
      </View>

      {/* 12 Animated Designs Switcher */}
      <View style={styles.section}>
        <AppText size={15} weight="700">
          {locale === 'bn' ? 'কার্ডের ডিজাইন বদলান (১২টি অ্যানিমেশন)' : 'Switch Card Design (12 Animated)'}
        </AppText>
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
                {cover ? (
                  <Image source={cover} style={styles.tplThumb} resizeMode="cover" />
                ) : (
                  <View style={[styles.tplThumb, styles.tplFallback]} />
                )}
                <AppText size={11} weight={isSelected ? '700' : '500'} numberOfLines={1} style={styles.tplLabel}>
                  {tpl.title}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Inline Live Card Text Editor */}
      <View style={styles.section}>
        <AppText size={15} weight="700">
          {locale === 'bn' ? 'কার্ডের লেখা লাইভ এডিট করুন' : 'Edit Card Details Live'}
        </AppText>
        <View style={styles.fields}>
          <Input
            label={locale === 'bn' ? 'শুভেচ্ছা / ধর্মীয় হেডার' : 'Greeting / Header'}
            value={draft.religiousHeader}
            onChangeText={(religiousHeader) => update({ religiousHeader })}
            placeholder={locale === 'bn' ? 'বিসমিল্লাহির রাহমানির রাহীম / শুভ বিবাহ' : 'Bismillah / Shubho Bibaho'}
          />
          {isCoupleEvent(draft) ? (
            <View style={styles.row}>
              <Input label={t('brideName')} containerStyle={styles.half} {...textField('brideName')} />
              <Input label={t('groomName')} containerStyle={styles.half} {...textField('groomName')} />
            </View>
          ) : (
            <Input label={t('honoree')} {...textField('honoree')} />
          )}
          <Input label={t('familyLine')} {...textField('parents')} />
          <View style={styles.row}>
            <Input label={t('date')} icon="calendar" value={draft.dateStr} onChangeText={(dateStr) => update({ dateStr })} containerStyle={styles.date} />
            <Input label={t('time')} icon="clock" value={draft.timeStr} onChangeText={(timeStr) => update({ timeStr })} containerStyle={styles.time} />
          </View>
          <Input label={t('venue')} value={draft.venueStr} onChangeText={(venueStr) => update({ venueStr })} />
          <Input label={t('area')} icon="pin" value={draft.landmarkStr} onChangeText={(landmarkStr) => update({ landmarkStr })} />
        </View>
      </View>

      <View style={styles.center}>
        <TextLink label={t('changeCard')} icon={<Ornament name="changeCard" width={18} height={18} />} onPress={props.onChangeCard} />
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
        lang={draft.cardLang}
        onClose={() => setIsAnimOpen(false)}
      />
    </StepLayout>
  );
}

const styles = StyleSheet.create({
  watermark: { position: 'absolute', top: 222, left: 25, opacity: 0.11 },
  headingRow: { marginTop: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  card: { marginTop: 16, alignItems: 'center', gap: 8 },
  liveFrame: {
    width: '100%',
    maxWidth: 340,
    height: 520,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.ink,
    ...tokens.shadows.invitation,
  },
  tapHint: { textAlign: 'center' },
  animAction: { marginTop: 12 },
  section: { marginTop: 20, gap: 10 },
  tplStrip: { gap: 10, paddingVertical: 4 },
  tplItem: {
    width: 82,
    borderRadius: 12,
    padding: 4,
    borderWidth: 1.5,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.surface,
    alignItems: 'center',
    gap: 4,
  },
  tplItemActive: {
    borderColor: tokens.colors.brand,
    backgroundColor: tokens.colors.surfaceTint,
  },
  tplThumb: { width: 72, height: 96, borderRadius: 8 },
  tplFallback: { backgroundColor: tokens.colors.surfaceMuted },
  tplLabel: { width: '100%', textAlign: 'center' },
  fields: { gap: 12 },
  row: { flexDirection: 'row', gap: 10 },
  half: { flex: 1 },
  date: { flex: 3 },
  time: { flex: 2 },
  center: { alignItems: 'center', marginTop: 14, marginBottom: 6 },
});
