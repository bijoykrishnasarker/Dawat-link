import React, { useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, View } from 'react-native';
import { MUGHAL_BAGH_ART } from '../cards/card-assets';
import { cardContent, SAMPLE_DETAILS } from '../cards/card-content';
import { CardPreview } from '../cards/CardPreview';
import { MUGHAL_BAGH } from '../cards/designs/mughal-bagh';
import { tokens } from '@dawatlink/design-tokens';
import { translate, type AppLocale } from '../lib/i18n';
import { CARD_STRINGS } from '../lib/strings/cards';
import { TEMPLATE_STRINGS } from '../lib/strings/templates';
import { EVENTS, eventKind, sampleNames, type EventId } from '../lib/eventKinds';
import { cardEvent } from '../lib/eventSchedule';
import { PRINTED_CARDS, type PrintedCard } from '../lib/templateCatalog';
import { AppText } from '../shared/AppText';
import { CardArt } from '../shared/CardArt';
import { Dropdown } from '../shared/Dropdown';
import { MaroonHeader } from '../shared/MaroonHeader';
import { Ornament } from '../shared/Ornament';
import { Pill } from '../shared/Pill';
import { Screen } from '../shared/Screen';
import { SearchField } from '../shared/SearchField';
import { CardTile } from './CardTile';

const CARD_RATIO = 211 / 169;
const COLUMN_GAP = 12;
const SAMPLE_CARD = cardContent(SAMPLE_DETAILS, 'muslim', null);

interface Props {
  locale?: AppLocale;
  initialEvents?: EventId[];
  /** Shows the AI studio entry. */
  onOpenAiStudio?: () => void;
  /** `events` is empty when the host is looking at all of them. */
  onSelectTemplate: (card: PrintedCard, events: EventId[]) => void;
  onOpenDesign?: () => void;
}

export function TemplatesScreen({ locale = 'en', initialEvents = [], onOpenAiStudio, onSelectTemplate, onOpenDesign }: Props) {
  const t = translate(TEMPLATE_STRINGS, locale);
  const cardText = translate(CARD_STRINGS, locale);
  const [filter, setFilter] = useState<EventId[]>(initialEvents);
  const [query, setQuery] = useState('');
  // Measured, not taken from the window: a desktop scrollbar narrows the page.
  const [gridWidth, setGridWidth] = useState(0);
  const cardWidth = Math.floor((gridWidth - COLUMN_GAP) / 2);
  const cardHeight = cardWidth * CARD_RATIO;

  const matches = (title: string) => title.toLowerCase().includes(query.trim().toLowerCase());
  const printed = PRINTED_CARDS.filter((card) => (filter.length === 0 || card.events.some((id) => filter.includes(id))) && matches(card.title));
  const eventFor = (card: PrintedCard) => (filter.length === 0 ? card.events[0]! : cardEvent(card.events, filter));
  const options = EVENTS.map((event) => ({ key: event.id as EventId, label: event[locale] }));

  const lock = <Ornament name="lock" width={13} height={13} color={tokens.colors.brand} />;
  const printedTier = (card: PrintedCard) =>
    card.tier === 'Free'
      ? ({ tierLabel: t('free'), tierTone: 'success' } as const)
      : ({ tierLabel: t('basic'), tierTone: 'brand', tierIcon: lock } as const);

  return (
    <Screen>
      <View style={styles.backdrop}>
        <MaroonHeader height={212} jali="chooseCardJali" rosette={{ name: 'chooseCardRosette', size: 330, top: -130, right: -120, opacity: 0.34 }} hasArch />
      </View>
      <View style={styles.header}>
        <AppText accessibilityRole="header" size={28} lineHeight={32} weight="700" color={tokens.colors.headerInk}>{t('heading')}</AppText>
        <View style={styles.search}><SearchField label={t('search')} value={query} onChangeText={setQuery} /></View>
      </View>

      <View style={styles.filters}>
        <Dropdown label={t('event')} values={filter} options={options} allLabel={t('allEvents')} doneLabel={t('done')} onChange={setFilter} />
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
        {gridWidth > 0 && onOpenDesign && matches(MUGHAL_BAGH.title) && (
          <CardTile width={cardWidth} title={MUGHAL_BAGH.title} tierLabel={t('free')} tierTone="success" onPress={onOpenDesign}>
            <View style={[styles.art, { width: cardWidth, height: cardHeight }]}>
              {Platform.OS === 'web' ? (
                <CardPreview side="front" content={SAMPLE_CARD} label={MUGHAL_BAGH.title} failedText={cardText('previewFailed')} retryText={cardText('retry')} tooLongText="" />
              ) : (
                <Image source={MUGHAL_BAGH_ART.front} accessibilityLabel={MUGHAL_BAGH.title} style={styles.fill} />
              )}
            </View>
          </CardTile>
        )}
        {gridWidth > 0 && printed.map((card) => (
          <CardTile key={card.design} width={cardWidth} title={card.title} {...printedTier(card)} onPress={() => onSelectTemplate(card, filter)}>
            <CardArt design={card.design} width={cardWidth} height={cardHeight} radius={16} title={eventKind(eventFor(card)).greeting} names={sampleNames(eventFor(card))} date="15 · 01 · 2027" label={card.title} style={styles.thumb} />
          </CardTile>
        ))}
      </View>
      {printed.length === 0 && !matches(MUGHAL_BAGH.title) && <AppText color={tokens.colors.muted} style={styles.empty}>{t('empty')}</AppText>}

    </Screen>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, height: 242 },
  header: { paddingTop: 62 },
  search: { marginTop: 16 },
  filters: { marginTop: 40 },
  ai: { marginTop: 16, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, paddingHorizontal: 16, borderRadius: tokens.radii.card, backgroundColor: tokens.colors.brandSoft },
  aiText: { flex: 1, gap: 2 },
  grid: { marginTop: 20, flexDirection: 'row', flexWrap: 'wrap', columnGap: COLUMN_GAP, rowGap: 20 },
  thumb: { borderWidth: 1, borderColor: tokens.colors.hairline },
  art: { borderRadius: 16, overflow: 'hidden', justifyContent: 'center' },
  fill: { width: '100%', height: '100%' },
  empty: { marginTop: 8 },
});
