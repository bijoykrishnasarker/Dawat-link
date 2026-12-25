import React, { useState } from 'react';
import { Alert, Image, Platform, Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import type { AppLocale } from '../lib/i18n';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import type { CardDesign } from '../shared/CardArt';
import { AiDesignTile, type AiDesign } from './ai/AiDesignTile';
import { Chip } from '../shared/Chip';
import { Input } from '../shared/Input';
import { HeaderStrip } from '../shared/MaroonHeader';
import { Ornament } from '../shared/Ornament';
import { Pill } from '../shared/Pill';
import { Screen } from '../shared/Screen';
import { TopBar } from '../shared/TopBar';

const STYLES: Array<{ id: string; bn: string }> = [
  { id: 'Jamdani', bn: 'জামদানি' },
  { id: 'Alpona', bn: 'আলপনা' },
  { id: 'Mughal', bn: 'মুঘল' },
  { id: 'Holud', bn: 'হলুদ' },
];
const SAMPLES: Array<{ art: AiDesign; design: CardDesign }> = [{ art: 'jamdani', design: 'jamdani' }, { art: 'lotus', design: 'shapla' }, { art: 'arch', design: 'mughal' }];

interface Props {
  locale?: AppLocale;
  credits?: number;
  onCreditsChange?: (next: number) => void;
  onBack: () => void;
  onAddPhoto?: () => void;
  onCreate?: () => void;
  onUseDesign: (design: CardDesign) => void;
}

export function AiStudioScreen({
  locale = 'en',
  credits: initialCredits = 18,
  onCreditsChange,
  onBack,
  onAddPhoto,
  onCreate,
  onUseDesign,
}: Props) {
  const [prompt, setPrompt] = useState('Red jamdani with gold peacocks');
  const [style, setStyle] = useState(STYLES[0]!.id);
  const [chosen, setChosen] = useState<AiDesign>('jamdani');
  const [creditsCount, setCreditsCount] = useState(initialCredits);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const credits = <Pill tone="gold" label={`${creditsCount} ${locale === 'bn' ? 'ক্রেডিট' : 'credits'}`} icon={<Ornament name="credit" width={13} height={13} color={tokens.colors.goldText} />} />;

  const handlePickPhoto = () => {
    onAddPhoto?.();
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/png,image/jpeg,image/webp';
      input.onchange = () => {
        const file = input.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            setPhotoUri(reader.result);
            setStatusMsg(locale === 'bn' ? '✓ রেফারেন্স ছবি যোগ হয়েছে' : '✓ Inspiration photo added');
          }
        };
        reader.readAsDataURL(file);
      };
      input.click();
      return;
    }
    Alert.alert('Add Photo', 'Select an inspiration photo from your gallery.');
  };

  const handleCreateDesign = () => {
    onCreate?.();
    if (creditsCount <= 0) {
      setStatusMsg(locale === 'bn' ? 'ক্রেডিট শেষ! প্ল্যান আপগ্রেড করুন।' : 'No credits left — upgrade your plan.');
      return;
    }
    const nextCredits = creditsCount - 1;
    setCreditsCount(nextCredits);
    onCreditsChange?.(nextCredits);
    const mapped: AiDesign =
      style === 'Mughal' ? 'arch' : style === 'Alpona' || style === 'Holud' ? 'lotus' : 'jamdani';
    setChosen(mapped);
    setStatusMsg(
      locale === 'bn'
        ? `✓ "${style}" ডিজাইন তৈরি হয়েছে! (-১ ক্রেডিট)`
        : `✓ "${style}" design created! (-1 credit)`
    );
  };

  return (
    <Screen
      backdrop={<HeaderStrip />}
      top={
        <TopBar
          title={locale === 'bn' ? 'AI কার্ড স্টুডিও' : 'AI card studio'}
          backLabel={locale === 'bn' ? 'পিছনে' : 'Back'}
          onBack={onBack}
          right={credits}
        />
      }
      footer={
        <Button
          label={locale === 'bn' ? 'সিলেক্ট করা ডিজাইন ব্যবহার করুন' : 'Use selected design'}
          onPress={() => onUseDesign(SAMPLES.find((item) => item.art === chosen)!.design)}
        />
      }
    >
      <Input
        label={locale === 'bn' ? 'আপনার কার্ডের বর্ণনা লিখুন' : 'Describe your card'}
        multiline
        value={prompt}
        onChangeText={setPrompt}
        containerStyle={styles.prompt}
      />
      <View style={styles.chips}>
        {STYLES.map((item) => (
          <Chip
            key={item.id}
            label={locale === 'bn' ? item.bn : item.id}
            selected={style === item.id}
            onPress={() => setStyle(item.id)}
          />
        ))}
      </View>
      <Button variant="outline" label={locale === 'bn' ? 'রেফারেন্স ছবি যোগ করুন' : 'Add an inspiration photo'} icon={<Ornament name="photo" width={20} height={20} color={tokens.colors.ink} />} onPress={handlePickPhoto} style={styles.photo} />
      {photoUri && (
        <View style={styles.photoPreview}>
          <Image source={{ uri: photoUri }} style={styles.photoThumb} resizeMode="cover" />
          <AppText size={12} color={tokens.colors.muted} style={{ flex: 1 }}>
            {locale === 'bn' ? 'রেফারেন্স ছবি যুক্ত হয়েছে' : 'Inspiration photo attached'}
          </AppText>
        </View>
      )}
      <Button label={locale === 'bn' ? 'ডিজাইন তৈরি করুন (১ ক্রেডিট)' : 'Create design (1 credit)'} icon={<Ornament name="create" width={20} height={20} color={tokens.colors.surface} />} onPress={handleCreateDesign} style={styles.create} />
      {statusMsg && (
        <AppText size={13} weight="600" color={tokens.colors.brand} style={{ marginTop: 10 }}>
          {statusMsg}
        </AppText>
      )}

      <AppText accessibilityRole="header" size={18} lineHeight={24} weight="700" style={styles.heading}>
        {locale === 'bn' ? 'আপনার ডিজাইনসমূহ' : 'Your designs'}
      </AppText>
      <View style={styles.designs}>
        {SAMPLES.map(({ art }, index) => (
          <Pressable key={art} accessibilityRole="button" accessibilityLabel={`Design ${index + 1}`} aria-pressed={chosen === art} onPress={() => setChosen(art)} style={[styles.design, chosen === art && styles.designOn]}>
            <AiDesignTile design={art} />
            {chosen === art && <View style={styles.tick}><Ornament name="noteCheck" width={14} height={14} /></View>}
          </Pressable>
        ))}
      </View>
      <View style={styles.note}>
        <Ornament name="info" width={16} height={16} />
        <AppText size={13} lineHeight={18} color={tokens.colors.muted} style={styles.noteText}>
          {locale === 'bn'
            ? 'AI শুধু কার্ডের ডিজাইন আঁকে। আপনার নাম ও তারিখ যেকোনো সময় এডিট করা যাবে।'
            : 'AI draws the artwork only. Your names and date stay editable.'}
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  prompt: { marginTop: 16 },
  chips: { marginTop: 14, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  photo: { marginTop: 14, minHeight: 48 },
  photoPreview: { marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 10, padding: 8, borderRadius: 12, borderWidth: 1, borderColor: tokens.colors.border, backgroundColor: tokens.colors.surface },
  photoThumb: { width: 44, height: 44, borderRadius: 8 },
  create: { marginTop: 10 },
  heading: { marginTop: 28 },
  designs: { marginTop: 14, marginHorizontal: -4, flexDirection: 'row', gap: 3 },
  design: { padding: 2, borderWidth: 2.5, borderColor: 'transparent', borderRadius: 16 },
  tick: { position: 'absolute', right: 8, top: 8, width: 24, height: 24, borderRadius: 12, backgroundColor: tokens.colors.brand, alignItems: 'center', justifyContent: 'center' },
  noteText: { flex: 1 },
  designOn: { borderColor: tokens.colors.brand },
  note: { marginTop: 16, flexDirection: 'row', gap: 8 },
});
