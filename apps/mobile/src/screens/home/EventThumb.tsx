import React from 'react';
import { View } from 'react-native';
import { DecorativeCardFrame } from '../../components/DecorativeCardFrame';
import { eventKind } from '../../lib/eventKinds';
import { PRINTED_CARDS } from '../../lib/templateCatalog';
import { CardArt } from '../../shared/CardArt';
import type { HomeEventItem } from './useHomeEvents';

export function EventThumb({ event, title, width, height }: { event: HomeEventItem; title: string; width: number; height: number }) {
  const printed = PRINTED_CARDS.find((card) => card.variant === event.variant);
  if (printed) {
    return <CardArt design={printed.design} width={width} height={height} radius={10} title={eventKind(printed.events[0]!).greeting} names={title.split(/ & | ও /).slice(0, 2)} date="" label={title} />;
  }
  return (
    <View style={{ width, height, overflow: 'hidden', borderRadius: 10 }}>
      <DecorativeCardFrame variant={event.variant} width={width} height={height} />
    </View>
  );
}
