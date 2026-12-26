import React, { useState } from 'react';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from '../shared/AppText';
import type { CardPreviewProps } from './CardPreview.web';
import { NativeCardSvg } from './native-card-svg';

export function CardPreview({ side, content, designId = 'mughal-bagh', tooLongText }: CardPreviewProps) {
  const [isTooLong, setIsTooLong] = useState(false);

  return (
    <>
      <NativeCardSvg
        side={side}
        content={content}
        designId={designId}
        onLayoutResult={setIsTooLong}
      />
      {isTooLong && tooLongText ? (
        <AppText size={13} color={tokens.colors.brand}>
          {tooLongText}
        </AppText>
      ) : null}
    </>
  );
}
