import React from 'react';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from '../shared/AppText';
import type { CardPreviewProps } from './CardPreview.web';

/** Android is not built yet (spec 007, criterion 12). */
export function CardPreview({ label, failedText }: CardPreviewProps) {
  return <AppText color={tokens.colors.muted}>{`${label}: ${failedText}`}</AppText>;
}
