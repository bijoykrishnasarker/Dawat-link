import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tokens } from '@dawatlink/design-tokens';
import { Ornament } from './Ornament';
import type { OrnamentName } from './ornaments';

const STRIP_HEIGHT = 46;
const ARCH_HEIGHT = 40;
const DESIGN_WIDTH = 390;

/** The thin maroon band with jali and sari border, behind the status bar. */
export function HeaderStrip() {
  const height = Math.max(useSafeAreaInsets().top, STRIP_HEIGHT);
  return (
    <View style={[styles.header, { height }]}>
      <Ornament name="jaliStrip" width={DESIGN_WIDTH} height={STRIP_HEIGHT} style={styles.strip} />
      <Ornament name="sariBorder" width={DESIGN_WIDTH} height={14} style={styles.border} />
    </View>
  );
}

interface Rosette {
  name: OrnamentName;
  size: number;
  top: number;
  right: number;
  opacity: number;
}

interface MaroonHeaderProps {
  height: number;
  jali: OrnamentName;
  rosette: Rosette;
  hasArch?: boolean;
  /** The welcome screen has a darker ground and its own arch. */
  ground?: string;
  arch?: OrnamentName;
}

/** The tall header with jali, alpona rosette and, on some screens, an arch. */
export function MaroonHeader({ height, jali, rosette, hasArch = false, ground, arch = 'arch' }: MaroonHeaderProps) {
  return (
    <View style={[styles.header, { height }, ground ? { backgroundColor: ground } : null]}>
      <Ornament name={jali} width={DESIGN_WIDTH} height={height} style={styles.jali} />
      <Ornament
        name={rosette.name}
        width={rosette.size}
        height={rosette.size}
        style={{ position: 'absolute', top: rosette.top, right: rosette.right, opacity: rosette.opacity }}
      />
      {hasArch && <Ornament name={arch} width={DESIGN_WIDTH} height={ARCH_HEIGHT} style={styles.arch} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { position: 'absolute', top: 0, left: 0, right: 0, overflow: 'hidden', backgroundColor: tokens.colors.header },
  strip: { position: 'absolute', top: 0, left: 0, opacity: 0.16 },
  border: { position: 'absolute', bottom: 0, left: 0 },
  jali: { position: 'absolute', top: 0, left: 0, opacity: 0.14 },
  arch: { position: 'absolute', bottom: -1, left: 0 },
});
