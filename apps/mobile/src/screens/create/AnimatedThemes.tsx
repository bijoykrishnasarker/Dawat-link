import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { ANIMATION_STYLES, type AnimationStyleKey } from '../../components/AnimatedCardPreviewModal';
import { ANIMATION_COVERS, FALLBACK_COVER } from '../../lib/animationCovers';
import { translate, type AppLocale } from '../../lib/i18n';
import { CREATE_STRINGS } from '../../lib/strings/createEvent';
import { TEMPLATE_STRINGS } from '../../lib/strings/templates';
import { CardTile } from '../CardTile';

interface Props {
  locale: AppLocale;
  width: number;
  selected: AnimationStyleKey;
  onSelect: (style: AnimationStyleKey) => void;
}

export function AnimatedThemes({ locale, width, selected, onSelect }: Props) {
  const t = translate(CREATE_STRINGS, locale);
  const tiers = translate(TEMPLATE_STRINGS, locale);
  return (
    <View style={styles.grid}>
      {ANIMATION_STYLES.map((theme) => {
        const isFree = theme.id === 'royal_emerald';
        return (
          <CardTile
            key={theme.id}
            width={width}
            title={selected === theme.id ? `✓ ${theme.label}` : theme.label}
            tierLabel={isFree ? tiers('free') : tiers('premium')}
            tierTone={isFree ? 'success' : 'brand'}
            onPress={() => onSelect(theme.id)}
          >
            <View style={[styles.cover, { backgroundColor: theme.envBg }, selected === theme.id && styles.on]}>
              <Image source={ANIMATION_COVERS[theme.id] ?? FALLBACK_COVER} style={styles.image} resizeMode="contain" accessibilityLabel={`${t('animatedThemes')}: ${theme.label}`} />
            </View>
          </CardTile>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 12, rowGap: 20 },
  cover: { aspectRatio: 5 / 7, borderRadius: 16, overflow: 'hidden', borderWidth: 2, borderColor: tokens.colors.hairline },
  on: { borderColor: tokens.colors.brand },
  image: { width: '100%', height: '100%' },
});
