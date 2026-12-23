import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { DecorativeCardFrame } from '../../components/DecorativeCardFrame';
import { TEMPLATE_ANIMATIONS } from '../../lib/eventCatalog';
import { combinedNames } from '../../lib/eventDraft';
import { translate } from '../../lib/i18n';
import { TEMPLATE_STRINGS } from '../../lib/strings/templates';
import { GUEST_TEMPLATES, PRINTED_CARDS } from '../../lib/templateCatalog';
import { CardArt } from '../../shared/CardArt';
import { Chip } from '../../shared/Chip';
import { CardTile } from '../CardTile';
import { cardNames } from './CardThumb';
import type { StepProps } from './types';

const RATIO = 211 / 169;

export function TemplatePicker({ draft, update, locale, width }: Omit<StepProps, 'onBack'> & { width: number }) {
  const t = translate(TEMPLATE_STRINGS, locale);
  const [side, setSide] = useState<'cover' | 'inside'>('inside');
  const height = width * RATIO;
  const when = [draft.dateStr.trim(), draft.timeStr.trim()].filter(Boolean).join(' · ');
  const previewData = {
    coupleNames: combinedNames(draft, 'en') || undefined,
    eventTitle: draft.titleEn.trim() || undefined,
    dateText: when || undefined,
    venueText: draft.venueStr.trim() || undefined,
  };

  return (
    <View>
      <View style={styles.grid}>
        {PRINTED_CARDS.map((card) => (
          <CardTile key={card.design} width={width} title={draft.design === card.design ? `✓ ${card.title}` : card.title} tierLabel={card.tier === 'Free' ? t('free') : t('basic')} tierTone={card.tier === 'Free' ? 'success' : 'brand'} onPress={() => update({ design: card.design, variant: card.variant })}>
            <CardArt design={card.design} width={width} height={height} radius={16} title={card.greeting} names={cardNames(draft, draft.editLang)} date={when} label={card.title} style={[styles.outline, draft.design === card.design && styles.on]} />
          </CardTile>
        ))}
      </View>
      <View style={styles.sides}>
        <Chip label={t('cover')} selected={side === 'cover'} onPress={() => setSide('cover')} />
        <Chip label={t('inside')} selected={side === 'inside'} onPress={() => setSide('inside')} />
      </View>
      <View style={styles.grid}>
        {GUEST_TEMPLATES.map((item) => {
          const isSelected = !draft.design && draft.templateId === item.templateId;
          return (
            <CardTile
              key={item.id}
              width={width}
              title={isSelected ? `✓ ${item.title}` : item.title}
              tierLabel={item.tier === 'Free' ? t('free') : t('premium')}
              tierTone={item.tier === 'Free' ? 'success' : 'brand'}
              onPress={() => update({ design: undefined, variant: item.variant, templateId: item.templateId, animStyle: TEMPLATE_ANIMATIONS[item.templateId] ?? draft.animStyle })}
            >
              <View style={[styles.outline, styles.clip, isSelected && styles.on]}>
                <DecorativeCardFrame variant={item.variant} templateId={item.templateId} cardSide={side} width={width - 4} height={height} previewData={previewData.coupleNames || previewData.venueText || previewData.dateText ? previewData : undefined} />
              </View>
            </CardTile>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 12, rowGap: 20 },
  sides: { flexDirection: 'row', gap: 8, marginTop: 24, marginBottom: 14 },
  outline: { borderWidth: 2, borderColor: tokens.colors.hairline, borderRadius: 16 },
  clip: { overflow: 'hidden' },
  on: { borderColor: tokens.colors.brand },
});
