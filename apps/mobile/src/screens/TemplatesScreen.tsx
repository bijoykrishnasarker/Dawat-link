import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import type { FrameVariant } from '../components/DecorativeCardFrame';
import { translate, type AppLocale } from '../lib/i18n';
import { TEMPLATE_STRINGS } from '../lib/strings/templates';
import { PRINTED_CARDS, type CardCategory, type PrintedCard } from '../lib/templateCatalog';
import { AppText } from '../shared/AppText';
import { CardArt, type CardDesign } from '../shared/CardArt';
import { Chip } from '../shared/Chip';
import { MaroonHeader } from '../shared/MaroonHeader';
import { Ornament } from '../shared/Ornament';
import { Pill } from '../shared/Pill';
import { Screen } from '../shared/Screen';
import { SearchField } from '../shared/SearchField';
import { TextLink } from '../shared/TextLink';
import { CardTile } from './CardTile';

const FILTERS = ['all', 'holud', 'nikah', 'walima'] as const;
const CARD_RATIO = 211 / 169;
const COLUMN_GAP = 12;

interface Props {
  locale?: AppLocale;
  /** What the host chose while personalizing; hidden until that is saved. */
  personalization?: { summary: string; onEdit: () => void };
  /** AI generation is not built yet, so the product passes nothing and no entry is shown. */
  onOpenAiStudio?: () => void;
  onSelectTemplate: (variant: FrameVariant, design?: CardDesign) => void;
}

export function TemplatesScreen({ locale = 'en', personalization, onOpenAiStudio, onSelectTemplate }: Props) {
  const t = translate(TEMPLATE_STRINGS, locale);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all');
  const [query, setQuery] = useState('');
  // Measured, not taken from the window: a desktop scrollbar narrows the page.
  const [gridWidth, setGridWidth] = useState(0);
  const cardWidth = Math.floor((gridWidth - COLUMN_GAP) / 2);
  const cardHeight = cardWidth * CARD_RATIO;

  const matches = (title: string) => title.toLowerCase().includes(query.trim().toLowerCase());
  const inFilter = (categories: CardCategory[]) => filter === 'all' || categories.includes(filter);
  const printed = PRINTED_CARDS.filter((card) => inFilter(card.categories) && matches(card.title));

  const lock = <Ornament name="lock" width={13} height={13} color={tokens.colors.brand} />;
  const printedTier = (card: PrintedCard) =>
    card.tier === 'Free'
      ? ({ tierLabel: t('free'), tierTone: 'success' } as const)
      : ({ tierLabel: t('basic'), tierTone: 'brand', tierIcon: lock } as const);

  return (
    <Screen>
      <View style={styles.backdrop}>
        <MaroonHeader height={242} jali="chooseCardJali" rosette={{ name: 'chooseCardRosette', size: 330, top: -130, right: -120, opacity: 0.34 }} hasArch />
      </View>
      <View style={styles.header}>
        <AppText accessibilityRole="header" size={28} lineHeight={32} weight="700" color={tokens.colors.headerInk}>{t('heading')}</AppText>
        <View style={styles.summary}>
          {personalization && (
            <>
              <AppText size={14} lineHeight={20} color={tokens.colors.headerAccent}>{personalization.summary}</AppText>
              <TextLink underline label={t('edit')} color={tokens.colors.headerInk} onPress={personalization.onEdit} />
            </>
          )}
        </View>
        <SearchField label={t('search')} value={query} onChangeText={setQuery} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters} contentContainerStyle={styles.filterRow}>
        {FILTERS.map((key) => <Chip key={key} label={t(key)} selected={filter === key} onPress={() => setFilter(key)} />)}
      </ScrollView>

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
        {gridWidth > 0 && printed.map((card) => (
          <CardTile key={card.design} width={cardWidth} title={card.title} {...printedTier(card)} onPress={() => onSelectTemplate(card.variant, card.design)}>
            <CardArt design={card.design} width={cardWidth} height={cardHeight} radius={16} title={card.greeting} names={['Nusrat', 'Fahim']} date="15 · 01 · 2027" label={card.title} style={styles.thumb} />
          </CardTile>
        ))}
      </View>
      {printed.length === 0 && <AppText color={tokens.colors.muted} style={styles.empty}>{t('empty')}</AppText>}

    </Screen>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, height: 242 },
  header: { paddingTop: 62 },
  summary: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 36, marginTop: 6 },
  filters: { marginTop: 40, flexGrow: 0 },
  filterRow: { gap: 8 },
  ai: { marginTop: 16, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, paddingHorizontal: 16, borderRadius: tokens.radii.card, backgroundColor: tokens.colors.brandSoft },
  aiText: { flex: 1, gap: 2 },
  grid: { marginTop: 20, flexDirection: 'row', flexWrap: 'wrap', columnGap: COLUMN_GAP, rowGap: 20 },
  thumb: { borderWidth: 1, borderColor: tokens.colors.hairline },
  empty: { marginTop: 8 },
});
