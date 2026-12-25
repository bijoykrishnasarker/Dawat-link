import React, { useEffect, useRef, useState } from 'react';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import type { CardSide } from './card-assets';
import type { CardContent } from './card-content';
import { renderCard } from './card-render';
import { getCardDesign } from './designs/catalog';

export interface CardPreviewProps {
  side: CardSide;
  content: CardContent;
  designId?: string;
  label: string;
  failedText: string;
  retryText: string;
  tooLongText: string;
}

export function CardPreview({ side, content, designId = 'mughal-bagh', label, failedText, retryText, tooLongText }: CardPreviewProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<'ready' | 'too-long' | 'failed'>('ready');
  const [attempt, setAttempt] = useState(0);
  const { width, height } = getCardDesign(designId)[side];

  useEffect(() => {
    let isCurrent = true;
    renderCard(side, content, designId)
      .then(({ canvas, isTooLong }) => {
        const target = ref.current;
        if (!isCurrent || !target) return;
        target.width = canvas.width;
        target.height = canvas.height;
        target.getContext('2d')!.drawImage(canvas, 0, 0);
        setStatus(isTooLong ? 'too-long' : 'ready');
      })
      .catch((error: Error) => {
        console.warn(`Card preview failed (${designId}, ${side}): ${error.message}`);
        if (isCurrent) setStatus('failed');
      });
    return () => {
      isCurrent = false;
    };
  }, [side, content, designId, attempt]);

  return (
    <>
      {React.createElement('canvas', { ref, role: 'img', 'aria-label': label, style: { width: '100%', aspectRatio: `${width} / ${height}`, display: 'block' } })}
      {status === 'too-long' && <AppText size={13} color={tokens.colors.brand}>{tooLongText}</AppText>}
      {status === 'failed' && (
        <>
          <AppText size={13} color={tokens.colors.brand}>{failedText}</AppText>
          <Button variant="secondary" label={retryText} onPress={() => setAttempt(attempt + 1)} />
        </>
      )}
    </>
  );
}
