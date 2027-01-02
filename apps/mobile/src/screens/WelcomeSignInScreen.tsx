import React, { useState } from 'react';
import {
  confirmPasswordReset,
  requestPasswordReset,
  resendOtpCode,
  signInWithGoogle,
  submitAuth,
  verifyEmailOtp,
  type AuthForm,
} from '../lib/hostAuth';
import type { AppLocale } from '../lib/i18n';
import { OtpVerifyForm } from './auth/OtpVerifyForm';
import { SignInForm } from './auth/SignInForm';
import { Welcome } from './auth/Welcome';

interface Props {
  locale: AppLocale;
  onChangeLocale?: (next: AppLocale) => void;
  onSignedIn: (user: { email: string; fullName: string }) => void;
}

export function WelcomeSignInScreen({ locale, onChangeLocale, onSignedIn }: Props) {
  const [step, setStep] = useState<'welcome' | 'form' | 'otp'>('welcome');
  const [otpTarget, setOtpTarget] = useState<{
    email: string;
    purpose: 'verify_email' | 'reset_password';
  } | null>(null);
  const [fields, setFields] = useState({
    mode: 'login' as AuthForm['mode'],
    email: '',
    password: '',
    fullName: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(false);

  const handlers = {
    setErrorMsg,
    setLoading,
    onSignedIn,
    onNeedsVerification: (email: string, purpose: 'verify_email' | 'reset_password') => {
      setOtpTarget({ email, purpose });
      setErrorMsg(null);
      setInfoMsg(null);
      setStep('otp');
    },
  };

  const open = (mode: AuthForm['mode']) => {
    setFields((current) => ({ ...current, mode }));
    setErrorMsg(null);
    setInfoMsg(null);
    setStep('form');
  };

  const google = () => signInWithGoogle(locale, handlers);

  if (step === 'welcome') {
    return (
      <Welcome
        locale={locale}
        onChangeLocale={onChangeLocale}
        error={errorMsg}
        onGoogle={google}
        onSignUp={() => open('signup')}
        onSignIn={() => open('login')}
      />
    );
  }

  if (step === 'otp' && otpTarget) {
    return (
      <OtpVerifyForm
        email={otpTarget.email}
        purpose={otpTarget.purpose}
        locale={locale}
        error={errorMsg}
        info={infoMsg}
        isLoading={isLoading}
        onVerify={(code, newPassword) => {
          if (otpTarget.purpose === 'reset_password') {
            void confirmPasswordReset(otpTarget.email, code, newPassword ?? '', locale, handlers);
          } else {
            void verifyEmailOtp(otpTarget.email, code, locale, handlers);
          }
        }}
        onResend={async () => {
          const sent = await resendOtpCode(otpTarget.email, otpTarget.purpose, locale, handlers);
          if (sent) {
            setInfoMsg(
              locale === 'bn'
                ? 'নতুন ৬ সংখ্যার কোড আপনার Gmail-এ পাঠানো হয়েছে।'
                : 'A new 6-digit code has been sent to your Gmail.'
            );
          }
        }}
        onBack={() => {
          setErrorMsg(null);
          setInfoMsg(null);
          setStep('form');
        }}
      />
    );
  }

  return (
    <SignInForm
      form={{ ...fields, locale }}
      update={(changes) => {
        setFields((current) => ({ ...current, ...changes }));
        if (changes.mode) setErrorMsg(null);
      }}
      error={errorMsg}
      isLoading={isLoading}
      onSubmit={() => void submitAuth({ ...fields, locale }, handlers)}
      onGoogle={google}
      onForgot={() => void requestPasswordReset(fields.email, locale, handlers)}
      onBack={() => setStep('welcome')}
    />
  );
}
