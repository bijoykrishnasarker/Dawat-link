import React, { useMemo } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Svg, { Path, Rect, Text as SvgText } from 'react-native-svg';
import { getLocalCardArt, type CardSide } from './card-assets';
import type { CardContent } from './card-content';
import { planNativeCard, qrSvgPath } from './card-svg-markup';
import { getCardSpec } from './designs/catalog';

interface NativeCardSvgProps {
  side: CardSide;
  content: CardContent;
  designId: string;
  onLayoutResult?: (isTooLong: boolean) => void;
}

export function NativeCardSvg({ side, content, designId, onLayoutResult }: NativeCardSvgProps) {
  const spec = getCardSpec(designId);
  const localArt = getLocalCardArt(designId, side);
  const { width, height, plan } = useMemo(() => {
    const res = planNativeCard(side, content, designId);
    return res;
  }, [side, content, designId]);

  React.useEffect(() => {
    onLayoutResult?.(plan.isTooLong);
  }, [plan.isTooLong, onLayoutResult]);

  const bg = side === 'back' ? spec.backBg : spec.frontBg;
  const accent = side === 'back' ? spec.backAccent : spec.frontAccent;
  const m = 16;

  return (
    <View style={[styles.frame, { aspectRatio: width / height, backgroundColor: bg }]}>
      {localArt ? (
        <Image source={localArt} resizeMode="cover" style={StyleSheet.absoluteFill} />
      ) : null}
      <Svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" style={StyleSheet.absoluteFill}>
        {!localArt && (
          <>
            <Rect
              x={m}
              y={m}
              width={width - m * 2}
              height={height - m * 2}
              rx={12}
              fill="none"
              stroke={accent}
              strokeWidth={2}
              strokeOpacity={0.75}
            />
            <Rect
              x={m + 7}
              y={m + 7}
              width={width - (m + 7) * 2}
              height={height - (m + 7) * 2}
              rx={8}
              fill="none"
              stroke={accent}
              strokeWidth={1}
              strokeOpacity={0.45}
            />
          </>
        )}
        {plan.ops.map((op, index) => {
          if (op.kind === 'text') {
            return (
              <SvgText
                key={index}
                x={op.x}
                y={op.y}
                fill={op.color}
                fontFamily={op.font.family}
                fontSize={op.font.size}
                letterSpacing={op.font.letterSpacing}
              >
                {op.text}
              </SvgText>
            );
          }
          if (op.kind === 'rule') {
            return (
              <Rect key={index} x={op.x} y={op.y} width={op.width} height={1} fill={op.color} />
            );
          }
          if (op.kind === 'box') {
            return (
              <Rect
                key={index}
                x={op.x}
                y={op.y}
                width={op.width}
                height={op.height}
                rx={op.radius}
                fill={op.fill}
                stroke={op.ring}
                strokeWidth={1.5}
              />
            );
          }
          return (
            <Path
              key={index}
              d={qrSvgPath(op.url, op.x, op.y, op.size)}
              fill={op.color}
            />
          );
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
});
