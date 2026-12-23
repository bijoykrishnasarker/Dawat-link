import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { CardArt, type CardDesign } from '../shared/CardArt';
import { Chip } from '../shared/Chip';
import { Input } from '../shared/Input';
import { HeaderStrip } from '../shared/MaroonHeader';
import { Ornament } from '../shared/Ornament';
import { Pill } from '../shared/Pill';
import { Screen } from '../shared/Screen';
import { TopBar } from '../shared/TopBar';

const STYLES = ['Jamdani', 'Alpona', 'Mughal', 'Holud'];
const SAMPLES: CardDesign[] = ['jamdani', 'mughal', 'shapla'];

interface Props {
  onBack: () => void;
  onAddPhoto: () => void;
  onCreate: () => void;
  onUseDesign: (design: CardDesign) => void;
}

/** Preview only: AI generation is not built yet (spec 012, criterion 5; spec 008). */
export function AiStudioScreen({ onBack, onAddPhoto, onCreate, onUseDesign }: Props) {
  const [prompt, setPrompt] = useState('Red jamdani with gold peacocks');
  const [style, setStyle] = useState(STYLES[0]!);
  const [chosen, setChosen] = useState<CardDesign>('jamdani');
  const credits = <Pill tone="gold" label="18 credits" icon={<Ornament name="credit" width={13} height={13} color={tokens.colors.goldText} />} />;

  return (
    <Screen
      backdrop={<HeaderStrip />}
      top={<TopBar title="AI card studio" backLabel="Back" onBack={onBack} right={credits} />}
      footer={<Button label="Use selected design" onPress={() => onUseDesign(chosen)} />}
    >
      <Input label="Describe your card" multiline value={prompt} onChangeText={setPrompt} containerStyle={styles.prompt} />
      <View style={styles.chips}>
        {STYLES.map((item) => <Chip key={item} label={item} selected={style === item} onPress={() => setStyle(item)} />)}
      </View>
      <Button variant="outline" label="Add an inspiration photo" icon={<Ornament name="photo" width={20} height={20} color={tokens.colors.ink} />} onPress={onAddPhoto} style={styles.photo} />
      <Button label="Create design (1 credit)" icon={<Ornament name="create" width={20} height={20} color={tokens.colors.surface} />} onPress={onCreate} style={styles.create} />

      <AppText accessibilityRole="header" size={18} lineHeight={24} weight="700" style={styles.heading}>Your designs</AppText>
      <View style={styles.designs}>
        {SAMPLES.map((design, index) => (
          <Pressable key={design} accessibilityRole="button" accessibilityLabel={`Design ${index + 1}`} aria-pressed={chosen === design} onPress={() => setChosen(design)} style={[styles.design, chosen === design && styles.designOn]}>
            <CardArt design={design} width={96} height={129} radius={12} title="" names={[]} date="" label={`AI design ${index + 1}`} />
          </Pressable>
        ))}
      </View>
      <AppText size={13} lineHeight={18} color={tokens.colors.muted} style={styles.note}>AI draws the artwork only. Your names and date stay editable.</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  prompt: { marginTop: 16 },
  chips: { marginTop: 14, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  photo: { marginTop: 14, minHeight: 48 },
  create: { marginTop: 10 },
  heading: { marginTop: 28 },
  designs: { marginTop: 14, flexDirection: 'row', gap: 12 },
  design: { padding: 3, borderWidth: 2.5, borderColor: tokens.colors.surface, borderRadius: 16 },
  designOn: { borderColor: tokens.colors.brand },
  note: { marginTop: 12 },
});
