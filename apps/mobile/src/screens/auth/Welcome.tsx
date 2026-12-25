import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tokens } from '@dawatlink/design-tokens';
import { translate, type AppLocale } from '../../lib/i18n';
import { AUTH_STRINGS } from '../../lib/strings/account';
import { AppText } from '../../shared/AppText';
import { Button } from '../../shared/Button';
import { CardArt, type CardDesign } from '../../shared/CardArt';
import { MaroonHeader } from '../../shared/MaroonHeader';
import { Ornament } from '../../shared/Ornament';
import { ProviderMark } from '../../shared/ProviderMark';
import { TextLink } from '../../shared/TextLink';

const HERO_HEIGHT = 470;

interface Props {
  locale: AppLocale;
  onChangeLocale?: (next: AppLocale) => void;
  error: string | null;
  onGoogle: () => void;
  onFacebook?: () => void;
  onSignUp: () => void;
  onSignIn: () => void;
}

function HeroCard({ design, title, width, height }: { design: CardDesign; title: string; width: number; height: number }) {
  return (
    <CardArt design={design} width={width} height={height} radius={width > 160 ? 10 : 8} title={title} names={['Nusrat', 'Fahim']} date="15 · 01 · 2027" label={title} />
  );
}

export function Welcome({ locale, onChangeLocale, error, onGoogle, onFacebook, onSignUp, onSignIn }: Props) {
  const t = translate(AUTH_STRINGS, locale);
  const top = useSafeAreaInsets().top;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
      <View style={styles.hero}>
        <MaroonHeader height={HERO_HEIGHT} ground={tokens.colors.welcomeGround} jali="welcomeJali" rosette={{ name: 'welcomeRosette', size: 420, top: 40, right: -15, opacity: 0.32 }} hasArch arch="welcomeArch" />
        <View style={[styles.brandRow, { top: Math.max(top + 10, 64) }]}>
          <AppText size={22} weight="700" color={tokens.colors.headerInk}>{t('brand')}</AppText>
          {onChangeLocale && (
            <Pressable
              accessibilityRole="button"
              onPress={() => onChangeLocale(locale === 'en' ? 'bn' : 'en')}
              style={styles.langPill}
            >
              <AppText size={12} weight="600" color={tokens.colors.headerInk}>
                {locale === 'en' ? 'বাংলা' : 'English'}
              </AppText>
            </Pressable>
          )}
        </View>
        <View style={styles.fan} pointerEvents="box-none">
          <View style={[styles.card, styles.left]}><HeroCard design="holud" title="গায়ে হলুদ" width={150} height={210} /></View>
          <View style={[styles.card, styles.right]}><HeroCard design="mughal" title="শুভ নিকাহ" width={150} height={210} /></View>
          <View style={[styles.card, styles.middle]}><HeroCard design="shapla" title="শুভ বিবাহ" width={180} height={252} /></View>
        </View>
      </View>

      <View style={styles.actions}>
        <AppText accessibilityRole="header" size={28} lineHeight={32} weight="700" style={styles.headline}>{t('headline')}</AppText>
        <Button variant="dark" label={t('google')} icon={<ProviderMark provider="googleOnDark" />} onPress={onGoogle} />
        {onFacebook && <Button variant="outline" label={t('facebook')} icon={<ProviderMark provider="facebook" />} onPress={onFacebook} />}
        <Button variant="outline" label={t('emailSignUp')} icon={<Ornament name="mail" width={20} height={20} color={tokens.colors.ink} />} onPress={onSignUp} />
        {error ? <AppText size={13} color={tokens.colors.danger} align="center">{error}</AppText> : null}
        <View style={styles.signIn}>
          <AppText size={15} color={tokens.colors.muted}>{t('haveAccount')}</AppText>
          <TextLink size={15} label={t('signIn')} onPress={onSignIn} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.colors.surface },
  scroll: { paddingBottom: 24 },
  hero: { height: HERO_HEIGHT, width: '100%', maxWidth: 390, alignSelf: 'center' },
  brandRow: { position: 'absolute', left: 0, right: 0, alignItems: 'center', zIndex: 20 },
  langPill: {
    position: 'absolute',
    right: 20,
    top: 2,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: tokens.colors.headerAccent,
    backgroundColor: tokens.colors.welcomeGround,
  },
  fan: { position: 'absolute', top: 0, left: 0, right: 0, height: HERO_HEIGHT },
  card: { position: 'absolute', ...tokens.shadows.invitation },
  left: { left: 30, top: 168, transform: [{ rotate: '-9deg' }] },
  right: { right: 30, top: 168, transform: [{ rotate: '9deg' }] },
  middle: { left: '50%', marginLeft: -90, top: 128 },
  actions: { paddingHorizontal: 24, paddingTop: 22, gap: 10 },
  headline: { maxWidth: 260, marginBottom: 14, letterSpacing: -0.56 },
  signIn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 2 },
});
