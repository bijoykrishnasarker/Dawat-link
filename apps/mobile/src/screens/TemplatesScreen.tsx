import React, { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { AnimatedCardPreviewModal, type AnimationStyleKey } from '../components/AnimatedCardPreviewModal';
// import { cardContent, SAMPLE_DETAILS } from '../cards/card-content';
// import { CardPreview } from '../cards/CardPreview';
// import { useCardCatalog } from '../cards/useCardCatalog';
import { tokens } from '@dawatlink/design-tokens';
import { ANIMATION_COVERS, FALLBACK_COVER } from '../lib/animationCovers';
import { TEMPLATE_ANIMATIONS } from '../lib/eventCatalog';
import { translate, type AppLocale } from '../lib/i18n';
// import { CARD_STRINGS } from '../lib/strings/cards';
import { TEMPLATE_STRINGS } from '../lib/strings/templates';
import { EVENTS, type EventId } from '../lib/eventKinds';
// import { cardEvent } from '../lib/eventSchedule';
import { GUEST_TEMPLATES, type CardCategory, type GuestTemplate, type PrintedCard } from '../lib/templateCatalog';
import { AppText } from '../shared/AppText';
// import { CardArt } from '../shared/CardArt';
import { MaroonHeader } from '../shared/MaroonHeader';
import { Ornament } from '../shared/Ornament';
import { Screen } from '../shared/Screen';
import { SearchField } from '../shared/SearchField';
import { CardTile } from './CardTile';

const CARD_RATIO = 211 / 169;
const COLUMN_GAP = 12;
// const SAMPLE_CARD = cardContent(SAMPLE_DETAILS, 'muslim', null);

interface Props {
  locale?: AppLocale;
  initialEvents?: EventId[];
  personalizeSummary?: string;
  onEditPersonalize?: () => void;
  /** Shows the AI studio entry. */
  onOpenAiStudio?: () => void;
  /** `events` is empty when the host is looking at all of them. */
  onSelectTemplate: (card: PrintedCard, events: EventId[]) => void;
  onSelectGuestTemplate?: (template: GuestTemplate, events: EventId[]) => void;
  onOpenDesign?: (designId: string) => void;
}

export function TemplatesScreen({
  locale = 'en',
  initialEvents = [],
  personalizeSummary,
  onEditPersonalize,
  onOpenAiStudio,
  onSelectGuestTemplate,
}: Props) {
  const t = translate(TEMPLATE_STRINGS, locale);
  // const cardText = translate(CARD_STRINGS, locale);
  // const { cards: remoteCards } = useCardCatalog();
  const [filter, setFilter] = useState<EventId[]>(initialEvents);
  const [cardType, setCardType] = useState<'all' | CardCategory>('all');
  const [openMenu, setOpenMenu] = useState<'event' | 'type' | null>(null);
  const [query, setQuery] = useState('');
  const [previewTemplate, setPreviewTemplate] = useState<GuestTemplate | null>(null);
  // Measured, not taken from the window: a desktop scrollbar narrows the page.
  const [gridWidth, setGridWidth] = useState(0);
  const cardWidth = Math.floor((gridWidth - COLUMN_GAP) / 2);
  const cardHeight = cardWidth * CARD_RATIO;

  const matches = (title: string) => title.toLowerCase().includes(query.trim().toLowerCase());
  const eventFiltered = GUEST_TEMPLATES.filter(
    (tpl) => filter.length === 0 || tpl.events.some((id) => filter.includes(id)),
  );
  const normalCount = eventFiltered.filter((tpl) => tpl.category === 'normal').length;
  const premiumCount = eventFiltered.filter((tpl) => tpl.category === 'premium').length;
  const videoCount = eventFiltered.filter((tpl) => tpl.category === 'video').length;
  const cardTypeTabs: Array<{ key: 'all' | CardCategory; label: string }> = [
    { key: 'all', label: locale === 'bn' ? `সব কার্ড (${eventFiltered.length})` : `All Cards (${eventFiltered.length})` },
    { key: 'normal', label: locale === 'bn' ? `বেসিক (${normalCount})` : `Basic (${normalCount})` },
    { key: 'premium', label: locale === 'bn' ? `প্রিমিয়াম (${premiumCount})` : `Premium (${premiumCount})` },
    { key: 'video', label: locale === 'bn' ? `ভিডিও ইনভিটেশন (${videoCount})` : `Video Invitation (${videoCount})` },
  ];
  const animatedTemplates = eventFiltered.filter(
    (tpl) => (cardType === 'all' || tpl.category === cardType) && matches(tpl.title),
  );
  // const printed = PRINTED_CARDS.filter((card) => (filter.length === 0 || card.events.some((id) => filter.includes(id))) && matches(card.title));
  // const eventFor = (card: PrintedCard) => (filter.length === 0 ? card.events[0]! : cardEvent(card.events, filter));
  const options = EVENTS.map((event) => ({ key: event.id as EventId, label: event[locale] }));
  const selectedEventLabel =
    filter.length === 0
      ? t('allEvents')
      : filter.length === 1
        ? (options.find((o) => o.key === filter[0])?.label ?? t('allEvents'))
        : locale === 'bn'
          ? `${filter.length}টি অনুষ্ঠান`
          : `${filter.length} Events`;
  const selectedCardTypeLabel =
    cardTypeTabs.find((tab) => tab.key === cardType)?.label ?? cardTypeTabs[0]!.label;

  const lock = <Ornament name="lock" width={13} height={13} color={tokens.colors.brand} />;
  const animStyleFor = (tpl: GuestTemplate): AnimationStyleKey =>
    TEMPLATE_ANIMATIONS[tpl.id] ?? 'dreamy_lavender';
  // const printedTier = (card: PrintedCard) =>
  //   card.tier === 'Free'
  //     ? ({ tierLabel: t('free'), tierTone: 'success' } as const)
  //     : ({ tierLabel: t('basic'), tierTone: 'brand', tierIcon: lock } as const);

  return (
    <Screen>
      <View style={styles.backdrop}>
        <MaroonHeader height={212} jali="chooseCardJali" rosette={{ name: 'chooseCardRosette', size: 330, top: -130, right: -120, opacity: 0.34 }} hasArch />
      </View>
      <View style={styles.header}>
        <AppText accessibilityRole="header" size={28} lineHeight={32} weight="700" color={tokens.colors.headerInk}>{t('heading')}</AppText>
        {personalizeSummary && onEditPersonalize && (
          <Pressable accessibilityRole="button" onPress={onEditPersonalize} style={styles.personalizeInline}>
            <AppText size={13} lineHeight={18} color={tokens.colors.headerAccent}>
              {personalizeSummary}
            </AppText>
            <AppText size={13} lineHeight={18} weight="700" color={tokens.colors.headerInk} style={styles.editLink}>
              {locale === 'bn' ? 'এডিট' : 'Edit'}
            </AppText>
          </Pressable>
        )}
        <View style={styles.search}><SearchField label={t('search')} value={query} onChangeText={setQuery} /></View>
      </View>

      <View style={styles.dropdownRow}>
        <Pressable
          accessibilityRole="button"
          onPress={() => setOpenMenu('event')}
          style={[styles.dropdownBtn, filter.length > 0 && styles.dropdownBtnActive]}
        >
          <AppText
            size={13}
            lineHeight={18}
            weight="600"
            color={filter.length > 0 ? tokens.colors.brand : tokens.colors.ink}
            numberOfLines={1}
            style={styles.dropdownLabel}
          >
            {selectedEventLabel}
          </AppText>
          <AppText size={12} lineHeight={16} color={tokens.colors.muted}>▾</AppText>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() => setOpenMenu('type')}
          style={[styles.dropdownBtn, cardType !== 'all' && styles.dropdownBtnActive]}
        >
          <AppText
            size={13}
            lineHeight={18}
            weight="600"
            color={cardType !== 'all' ? tokens.colors.brand : tokens.colors.ink}
            numberOfLines={1}
            style={styles.dropdownLabel}
          >
            {selectedCardTypeLabel}
          </AppText>
          <AppText size={12} lineHeight={16} color={tokens.colors.muted}>▾</AppText>
        </Pressable>
      </View>

      {onOpenAiStudio && (
        <Pressable accessibilityRole="button" onPress={onOpenAiStudio} style={styles.ai}>
          <Ornament name="sparkle" width={24} height={24} color={tokens.colors.brand} />
          <View style={styles.aiText}>
            <AppText size={15} lineHeight={20} weight="600">{t('aiTitle')}</AppText>
            <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{t('aiHelp')}</AppText>
          </View>
          <Ornament name="chevronRight" width={18} height={18} color={tokens.colors.brand} />
        </Pressable>
      )}

      <View style={styles.grid} onLayout={(event) => setGridWidth(event.nativeEvent.layout.width)}>
        {gridWidth > 0 &&
          animatedTemplates.map((tpl) => {
            const animKey = animStyleFor(tpl);
            const cover = ANIMATION_COVERS[animKey] ?? FALLBACK_COVER;
            const isVideo = tpl.category === 'video';
            const isFree = tpl.tier === 'Free';
            const tierLabel = isVideo
              ? (locale === 'bn' ? 'ভিডিও' : 'Video')
              : isFree
                ? t('free')
                : (locale === 'bn' ? 'প্রিমিয়াম' : 'Premium');
            return (
              <CardTile
                key={tpl.id}
                width={cardWidth}
                title={tpl.title}
                tierLabel={tierLabel}
                tierTone={isVideo || !isFree ? 'brand' : 'success'}
                tierIcon={isFree ? undefined : lock}
                onPress={() => setPreviewTemplate(tpl)}
              >
                <View style={[styles.art, styles.thumb, { width: cardWidth, height: cardHeight }]}>
                  <Image source={cover} accessibilityLabel={tpl.title} style={styles.fill} resizeMode="cover" />
                </View>
              </CardTile>
            );
          })}
        {/* Preserved previous card designs (commented out per request)
        {gridWidth > 0 &&
          onOpenDesign &&
          remoteCards.filter(
            (spec) =>
              (filter.length === 0 || spec.events.some((id) => filter.includes(id as EventId))) &&
              (matches(spec.title) || matches(spec.titleBn)),
          ).map((spec) => (
            <CardTile
              key={spec.id}
              width={cardWidth}
              title={locale === 'bn' ? spec.titleBn : spec.title}
              tierLabel={spec.tier === 'Free' ? t('free') : t('basic')}
              tierTone={spec.tier === 'Free' ? 'success' : 'brand'}
              tierIcon={spec.tier === 'Basic' ? lock : undefined}
              onPress={() => onOpenDesign(spec.id)}
            >
              <View style={[styles.art, { width: cardWidth, height: cardHeight }]}>
                <CardPreview
                  side="front"
                  designId={spec.id}
                  content={SAMPLE_CARD}
                  label={locale === 'bn' ? spec.titleBn : spec.title}
                  failedText={cardText('previewFailed')}
                  retryText={cardText('retry')}
                  tooLongText=""
                />
              </View>
            </CardTile>
          ))}
        {gridWidth > 0 && printed.map((card) => (
          <CardTile key={card.design} width={cardWidth} title={card.title} {...printedTier(card)} onPress={() => onSelectTemplate(card, filter)}>
            <CardArt design={card.design} width={cardWidth} height={cardHeight} radius={16} title={eventKind(eventFor(card)).greeting} names={sampleNames(eventFor(card))} date="15 · 01 · 2027" label={card.title} style={styles.thumb} />
          </CardTile>
        ))}
        */}
      </View>
      {animatedTemplates.length === 0 && <AppText color={tokens.colors.muted} style={styles.empty}>{t('empty')}</AppText>}

      {previewTemplate && (
        <AnimatedCardPreviewModal
          visible={Boolean(previewTemplate)}
          animStyle={animStyleFor(previewTemplate)}
          groomName={locale === 'bn' ? 'আরিফ' : 'Arif'}
          brideName={locale === 'bn' ? 'সারা' : 'Sara'}
          eventTitle={previewTemplate.title}
          dateText="19.06.2027"
          timeText="7:00 PM"
          venueText="Dhaka"
          useLabel={locale === 'bn' ? 'এই ডিজাইন দিয়ে তৈরি করুন →' : 'Use This Design →'}
          onUseTemplate={() => {
            const chosen = previewTemplate;
            setPreviewTemplate(null);
            onSelectGuestTemplate?.(chosen, filter);
          }}
          onClose={() => setPreviewTemplate(null)}
        />
      )}

      <Modal
        visible={openMenu !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setOpenMenu(null)}
      >
        <View style={styles.modalRoot}>
          <Pressable style={styles.modalBackdrop} onPress={() => setOpenMenu(null)} />
          <View style={styles.modalSheet}>
            <View style={styles.modalHead}>
              <AppText size={16} lineHeight={22} weight="700" color={tokens.colors.ink}>
                {openMenu === 'event'
                  ? (locale === 'bn' ? 'অনুষ্ঠান বেছে নিন' : 'Select Event')
                  : (locale === 'bn' ? 'কার্ডের ধরন বেছে নিন' : 'Select Card Type')}
              </AppText>
              <Pressable accessibilityRole="button" onPress={() => setOpenMenu(null)} style={styles.modalClose}>
                <AppText size={14} lineHeight={18} weight="700" color={tokens.colors.brand}>
                  {locale === 'bn' ? 'বন্ধ' : 'Done'}
                </AppText>
              </Pressable>
            </View>
            <ScrollView style={styles.modalList}>
              {openMenu === 'event' ? (
                <>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => {
                      setFilter([]);
                      setOpenMenu(null);
                    }}
                    style={[styles.menuItem, filter.length === 0 && styles.menuItemActive]}
                  >
                    <AppText
                      size={14}
                      lineHeight={20}
                      weight={filter.length === 0 ? '700' : '500'}
                      color={filter.length === 0 ? tokens.colors.brand : tokens.colors.ink}
                    >
                      {t('allEvents')}
                    </AppText>
                    {filter.length === 0 && (
                      <AppText size={14} lineHeight={20} weight="700" color={tokens.colors.brand}>✓</AppText>
                    )}
                  </Pressable>
                  {options.map((opt) => {
                    const active = filter.includes(opt.key);
                    return (
                      <Pressable
                        key={opt.key}
                        accessibilityRole="button"
                        onPress={() => {
                          setFilter([opt.key]);
                          setOpenMenu(null);
                        }}
                        style={[styles.menuItem, active && styles.menuItemActive]}
                      >
                        <AppText
                          size={14}
                          lineHeight={20}
                          weight={active ? '700' : '500'}
                          color={active ? tokens.colors.brand : tokens.colors.ink}
                        >
                          {opt.label}
                        </AppText>
                        {active && (
                          <AppText size={14} lineHeight={20} weight="700" color={tokens.colors.brand}>✓</AppText>
                        )}
                      </Pressable>
                    );
                  })}
                </>
              ) : (
                cardTypeTabs.map((tab) => {
                  const active = cardType === tab.key;
                  return (
                    <Pressable
                      key={tab.key}
                      accessibilityRole="button"
                      onPress={() => {
                        setCardType(tab.key);
                        setOpenMenu(null);
                      }}
                      style={[styles.menuItem, active && styles.menuItemActive]}
                    >
                      <AppText
                        size={14}
                        lineHeight={20}
                        weight={active ? '700' : '500'}
                        color={active ? tokens.colors.brand : tokens.colors.ink}
                      >
                        {tab.label}
                      </AppText>
                      {active && (
                        <AppText size={14} lineHeight={20} weight="700" color={tokens.colors.brand}>✓</AppText>
                      )}
                    </Pressable>
                  );
                })
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

    </Screen>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, height: 242 },
  header: { paddingTop: 52 },
  personalizeInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  editLink: {
    textDecorationLine: 'underline',
  },
  search: { marginTop: 12 },
  dropdownRow: {
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dropdownBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: tokens.radii.card,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
  },
  dropdownBtnActive: {
    backgroundColor: tokens.colors.brandSoft,
    borderColor: tokens.colors.brand,
  },
  dropdownLabel: {
    flex: 1,
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: tokens.colors.ink,
    opacity: 0.45,
  },
  modalSheet: {
    backgroundColor: tokens.colors.surface,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
    maxHeight: '72%',
  },
  modalHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: tokens.colors.border,
  },
  modalClose: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  modalList: {
    marginTop: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  menuItemActive: {
    backgroundColor: tokens.colors.brandSoft,
  },
  ai: { marginTop: 16, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, paddingHorizontal: 16, borderRadius: tokens.radii.card, backgroundColor: tokens.colors.brandSoft },
  aiText: { flex: 1, gap: 2 },
  grid: { marginTop: 20, flexDirection: 'row', flexWrap: 'wrap', columnGap: COLUMN_GAP, rowGap: 20 },
  thumb: { borderWidth: 1, borderColor: tokens.colors.hairline },
  art: { borderRadius: 16, overflow: 'hidden', justifyContent: 'center' },
  fill: { width: '100%', height: '100%' },
  empty: { marginTop: 8 },
});
