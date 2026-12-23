import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { Ornament } from '../../shared/Ornament';

export type AiDesign = 'jamdani' | 'lotus' | 'arch';

const LOOKS = {
  jamdani: { ground: tokens.cards.jamdani.ground, line: tokens.cards.jamdani.line },
  lotus: { ground: tokens.colors.aiGroundRose, line: tokens.colors.aiLineRose },
  arch: { ground: tokens.colors.aiGroundArch, line: tokens.colors.aiLineArch },
} as const;

function Artwork({ design }: { design: AiDesign }) {
  if (design === 'jamdani') {
    return (
      <>
        <Ornament name="aiJamdaniTop" width={92} height={4} style={styles.top} />
        <Ornament name="aiJamdaniBottom" width={92} height={4} style={styles.bottom} />
      </>
    );
  }
  return design === 'arch' ? <Ornament name="aiArchFrame" width={87} height={122} style={styles.arch} /> : null;
}

/** The sample results drawn on the AI studio artboard. */
export function AiDesignTile({ design }: { design: AiDesign }) {
  const look = LOOKS[design];
  return (
    <View style={[styles.tile, { backgroundColor: look.ground }]}>
      <View style={[styles.inset, { borderColor: look.line }]} />
      <Artwork design={design} />
      <View style={styles.crest}>
        {design === 'jamdani' && <Ornament name="aiJamdaniCrest" width={24} height={10} />}
        {design === 'lotus' && <Ornament name="aiLotusCrest" width={24} height={14} />}
        {design === 'arch' && <Ornament name="aiArchCrest" width={24} height={10} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { width: 106, height: 142, borderRadius: 12, overflow: 'hidden' },
  inset: { position: 'absolute', top: 4, left: 4, right: 4, bottom: 4, borderWidth: 1, borderRadius: 3, opacity: 0.7 },
  crest: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  top: { position: 'absolute', left: 7, top: 6 },
  bottom: { position: 'absolute', left: 7, bottom: 6 },
  arch: { position: 'absolute', left: 9, top: 9 },
});
