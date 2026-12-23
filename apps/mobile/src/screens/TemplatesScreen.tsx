import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { DecorativeCardFrame, type FrameVariant } from '../components/DecorativeCardFrame';
import { translate, type AppLocale } from '../lib/i18n';
import { TEMPLATE_STRINGS } from '../lib/strings/templates';
import { GUEST_TEMPLATES, PRINTED_CARDS, type CardCategory, type PrintedCard } from '../lib/templateCatalog';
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

const FILTERS = ['all', 'holud', 'nikah', 'walima', 'wedding', 'birthday', 'aqiqah'] as const;
const CARD_RATIO = 211 / 169;
const MAX_WIDTH = 430;
const SIDE_PADDING = 20;
const COLUMN_GAP = 12;

interface Props {
  locale?: AppLocale;
  /** What the host chose while personalizing; hidden until that is saved. */
  personalization?: { summary: string; onEdit: () => void };
  /** AI generation is not built yet, so the product passes nothing and no entry is shown. */
  onOpenAiStudio?: () => void;
  onSelectTemplate: (variant: FrameVariant, design?: CardDesign) => void;
  onUploadOwn: () => void;
}

export function TemplatesScreen({ locale = 'en', personalization, onOpenAiStudio, onSelectTemplate, onUploadOwn }: Props) {
  const t = translate(TEMPLATE_STRINGS, locale);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all');
  const [query, setQuery] = useState('');
  const [side, setSide] = useState<'cover' | 'inside'>('inside');
  const screenWidth = Math.min(useWindowDimensions().width, MAX_WIDTH);
  const cardWidth = (screenWidth - SIDE_PADDING * 2 - COLUMN_GAP) / 2;
  const cardHeight = cardWidth * CARD_RATIO;

  const matches = (title: string) => title.toLowerCase().includes(query.trim().toLowerCase());
  const inFilter = (categories: CardCategory[]) => filter === 'all' || categories.includes(filter);
  const printed = PRINTED_CARDS.filter((card) => inFilter(card.categories) && matches(card.title));
  // The guest templates are wedding designs; the blush ones also suit birthdays.
  const guest = GUEST_TEMPLATES.filter((item) => (inFilter(['wedding']) || (filter === 'birthday' && item.variant === 'blush')) && matches(item.title));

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
              <TextLink label={t('edit')} color={tokens.colors.headerInk} onPress={personalization.onEdit} />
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

      <View style={styles.grid}>
        {printed.map((card) => (
          <CardTile key={card.design} width={cardWidth} title={card.title} {...printedTier(card)} onPress={() => onSelectTemplate(card.variant, card.design)}>
            <CardArt design={card.design} width={cardWidth} height={cardHeight} radius={16} title={card.greeting} names={['Nusrat', 'Fahim']} date="15 · 01 · 2027" label={card.title} style={styles.thumb} />
          </CardTile>
        ))}
      </View>
      {printed.length + guest.length === 0 && <AppText color={tokens.colors.muted} style={styles.empty}>{t('empty')}</AppText>}

      <View style={styles.moreRow}>
        <AppText size={16} weight="700" style={styles.moreTitle}>{t('moreCards')}</AppText>
        <TextLink label={t('uploadOwn')} onPress={onUploadOwn} />
      </View>
      <View style={styles.sides}>
        <Chip label={t('cover')} selected={side === 'cover'} onPress={() => setSide('cover')} />
        <Chip label={t('inside')} selected={side === 'inside'} onPress={() => setSide('inside')} />
      </View>
      <View style={styles.grid}>
        {guest.map((item) => (
          <CardTile
            key={item.id}
            width={cardWidth}
            title={item.title}
            tierLabel={item.tier === 'Free' ? t('free') : t('premium')}
            tierTone={item.tier === 'Free' ? 'success' : 'brand'}
            onPress={() => onSelectTemplate(item.variant)}
          >
            <DecorativeCardFrame variant={item.variant} templateId={item.templateId} cardSide={side} width={cardWidth} height={cardHeight} />
          </CardTile>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, height: 242 },
  header: { paddingTop: 62 },
  summary: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 30, marginTop: 6 },
  filters: { marginTop: 40, flexGrow: 0 },
  filterRow: { gap: 8 },
  ai: { marginTop: 16, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, paddingHorizontal: 16, borderRadius: tokens.radii.card, backgroundColor: tokens.colors.brandSoft },
  aiText: { flex: 1, gap: 2 },
  grid: { marginTop: 20, flexDirection: 'row', flexWrap: 'wrap', columnGap: COLUMN_GAP, rowGap: 20 },
  thumb: { borderWidth: 1, borderColor: tokens.colors.hairline },
  empty: { marginTop: 8 },
  moreRow: { marginTop: 26, flexDirection: 'row', alignItems: 'center' },
  moreTitle: { flex: 1 },
  sides: { marginTop: 6, flexDirection: 'row', gap: 8 },
});
