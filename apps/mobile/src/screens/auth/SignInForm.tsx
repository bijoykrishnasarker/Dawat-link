import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import type { AuthForm } from '../../lib/hostAuth';
import { translate } from '../../lib/i18n';
import { AUTH_STRINGS } from '../../lib/strings/account';
import { AppText } from '../../shared/AppText';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';
import { HeaderStrip } from '../../shared/MaroonHeader';
import { Ornament } from '../../shared/Ornament';
import { ProviderMark } from '../../shared/ProviderMark';
import { Screen } from '../../shared/Screen';
import { TextLink } from '../../shared/TextLink';
import { TopBar } from '../../shared/TopBar';

interface Props {
  form: AuthForm;
  update: (changes: Partial<AuthForm>) => void;
  error: string | null;
  isLoading: boolean;
  onSubmit: () => void;
  onGoogle: () => void;
  onFacebook?: () => void;
  /** Password reset is not built yet; the product passes nothing. */
  onForgot?: () => void;
  onBack: () => void;
  onChangeLocale: () => void;
}

export function SignInForm({ form, update, error, isLoading, onSubmit, onGoogle, onFacebook, onForgot, onBack, onChangeLocale }: Props) {
  const t = translate(AUTH_STRINGS, form.locale);
  const [isShown, setIsShown] = useState(false);
  const isSignUp = form.mode === 'signup';

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen
        contentStyle={styles.fill}
        backdrop={<><Ornament name="signInRosette" width={320} height={320} style={styles.watermark} /><HeaderStrip /></>}
        top={<TopBar title="" backLabel={t('back')} onBack={onBack} right={<TextLink label={form.locale === 'en' ? 'বাংলা' : 'EN'} onPress={onChangeLocale} />} />}
      >
        <AppText accessibilityRole="header" size={28} lineHeight={32} weight="700" style={styles.title}>{isSignUp ? t('createTitle') : t('signIn')}</AppText>
        <AppText size={16} lineHeight={22} color={tokens.colors.muted} style={styles.lead}>{isSignUp ? t('createHelp') : t('welcomeBack')}</AppText>

        <View style={styles.fields}>
          {isSignUp && <Input label={t('fullName')} icon="person" value={form.fullName} onChangeText={(fullName) => update({ fullName })} />}
          <Input label={t('email')} icon="mail" autoCapitalize="none" keyboardType="email-address" value={form.email} onChangeText={(email) => update({ email })} />
          <View>
            <Input label={t('password')} icon="passwordLock" secureTextEntry={!isShown} placeholder={t('passwordHint')} value={form.password} onChangeText={(password) => update({ password })} />
            <Pressable accessibilityRole="button" accessibilityLabel={isShown ? t('hidePassword') : t('showPassword')} aria-pressed={isShown} onPress={() => setIsShown(!isShown)} style={styles.eye}>
              <Ornament name="eye" width={20} height={20} color={isShown ? tokens.colors.brand : tokens.colors.faint} />
            </Pressable>
          </View>
        </View>
        {onForgot && <View style={styles.end}><TextLink label={t('forgot')} onPress={onForgot} /></View>}
        {error ? <AppText size={13} color={tokens.colors.danger} style={styles.error}>{error}</AppText> : null}
        <Button label={isLoading ? t('wait') : isSignUp ? t('createTitle') : t('signIn')} disabled={isLoading} onPress={onSubmit} style={styles.submit} />

        <View style={styles.divider}>
          <View style={styles.line} />
          <AppText size={13} color={tokens.colors.faint}>{t('or')}</AppText>
          <View style={styles.line} />
        </View>
        <View style={styles.providers}>
          <Button variant="outline" label={onFacebook ? 'Google' : t('google')} icon={<ProviderMark provider="google" />} onPress={onGoogle} style={styles.grow} />
          {onFacebook && <Button variant="outline" label="Facebook" icon={<ProviderMark provider="facebook" />} onPress={onFacebook} style={styles.grow} />}
        </View>
        <View style={styles.push} />
        <View style={styles.switch}>
          <AppText size={15} color={tokens.colors.muted}>{isSignUp ? t('haveAccount') : t('newHere')}</AppText>
          <TextLink size={15} label={isSignUp ? t('signIn') : t('createTitle')} onPress={() => update({ mode: isSignUp ? 'login' : 'signup' })} />
        </View>
        <AppText size={13} lineHeight={18} color={tokens.colors.faint} align="center" style={styles.terms}>{t('terms')}</AppText>
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  fill: { flexGrow: 1 },
  push: { flexGrow: 1 },
  watermark: { position: 'absolute', top: 20, right: -170, opacity: 0.09 },
  title: { marginTop: 20, letterSpacing: -0.56 },
  lead: { marginTop: 6 },
  fields: { marginTop: 28, gap: 16 },
  eye: { position: 'absolute', right: 4, bottom: 4, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  end: { alignItems: 'flex-end', marginTop: 4 },
  error: { marginTop: 12 },
  submit: { marginTop: 16 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 24 },
  line: { flex: 1, height: 1, backgroundColor: tokens.colors.border },
  providers: { flexDirection: 'row', gap: 10, marginTop: 20 },
  grow: { flex: 1 },
  switch: { marginTop: 20, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 2 },
  terms: { marginTop: 12 },
});
