import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import type { AppLocale } from '../../lib/i18n';
import { AppText } from '../../shared/AppText';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';
import { HeaderStrip } from '../../shared/MaroonHeader';
import { Ornament } from '../../shared/Ornament';
import { Screen } from '../../shared/Screen';
import { TextLink } from '../../shared/TextLink';
import { TopBar } from '../../shared/TopBar';

interface Props {
  email: string;
  purpose: 'verify_email' | 'reset_password';
  locale: AppLocale;
  error: string | null;
  info: string | null;
  isLoading: boolean;
  onVerify: (code: string, newPassword?: string) => void;
  onResend: () => void;
  onBack: () => void;
}

export function OtpVerifyForm({
  email,
  purpose,
  locale,
  error,
  info,
  isLoading,
  onVerify,
  onResend,
  onBack,
}: Props) {
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const isBn = locale === 'bn';
  const isReset = purpose === 'reset_password';

  const title = isReset
    ? isBn
      ? 'পাসওয়ার্ড রিসেট করুন'
      : 'Reset password'
    : isBn
    ? 'আপনার Gmail ভেরিফাই করুন'
    : 'Verify your Gmail';

  const subtitle = isReset
    ? isBn
      ? `${email}-এ পাঠানো ৬ সংখ্যার কোড ও নতুন পাসওয়ার্ড দিন।`
      : `Enter the 6-digit code sent to ${email} and choose a new password.`
    : isBn
    ? `${email}-এ আমরা একটি ৬ সংখ্যার ভেরিফিকেশন কোড পাঠিয়েছি।`
    : `We sent a 6-digit verification code to ${email}.`;

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen
        contentStyle={styles.fill}
        backdrop={
          <>
            <Ornament name="signInRosette" width={320} height={320} style={styles.watermark} />
            <HeaderStrip />
          </>
        }
        top={<TopBar title="" backLabel={isBn ? 'ফিরে যান' : 'Back'} onBack={onBack} />}
      >
        <AppText accessibilityRole="header" size={28} lineHeight={32} weight="700" style={styles.title}>
          {title}
        </AppText>
        <AppText size={15} lineHeight={22} color={tokens.colors.muted} style={styles.lead}>
          {subtitle}
        </AppText>

        <View style={styles.fields}>
          <Input
            label={isBn ? '৬ সংখ্যার কোড' : '6-digit verification code'}
            icon="passwordLock"
            keyboardType="number-pad"
            maxLength={6}
            placeholder="123456"
            value={code}
            onChangeText={(txt) => setCode(txt.replace(/\D/g, '').slice(0, 6))}
          />
          {isReset && (
            <Input
              label={isBn ? 'নতুন পাসওয়ার্ড' : 'New password'}
              icon="passwordLock"
              secureTextEntry
              placeholder={isBn ? 'কমপক্ষে ৬ অক্ষর' : 'At least 6 characters'}
              value={newPassword}
              onChangeText={setNewPassword}
            />
          )}
        </View>

        {info ? (
          <AppText size={13} color={tokens.colors.brand} style={styles.feedback}>
            {info}
          </AppText>
        ) : null}
        {error ? (
          <AppText size={13} color={tokens.colors.danger} style={styles.feedback}>
            {error}
          </AppText>
        ) : null}

        <Button
          label={
            isLoading
              ? isBn
                ? 'অপেক্ষা করুন...'
                : 'Please wait...'
              : isReset
              ? isBn
                ? 'পাসওয়ার্ড পরিবর্তন করুন'
                : 'Set new password'
              : isBn
              ? 'ভেরিফাই ও লগইন করুন'
              : 'Verify & Sign in'
          }
          disabled={isLoading}
          onPress={() => onVerify(code, isReset ? newPassword : undefined)}
          style={styles.submit}
        />

        <View style={styles.resendRow}>
          <AppText size={14} color={tokens.colors.muted}>
            {isBn ? 'কোড পাননি?' : "Didn't receive the code?"}
          </AppText>
          <TextLink
            size={14}
            label={isBn ? 'আবার পাঠান' : 'Resend code'}
            onPress={onResend}
          />
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  fill: { flexGrow: 1 },
  watermark: { position: 'absolute', top: 20, right: -170, opacity: 0.09 },
  title: { marginTop: 20, letterSpacing: -0.56 },
  lead: { marginTop: 8 },
  fields: { marginTop: 28, gap: 16 },
  feedback: { marginTop: 12 },
  submit: { marginTop: 20 },
  resendRow: { marginTop: 22, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 4 },
});
