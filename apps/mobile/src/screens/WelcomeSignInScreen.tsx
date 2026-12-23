import React, { useState } from 'react';
import { signInWithGoogle, submitAuth, type AuthForm } from '../lib/hostAuth';
import type { AppLocale } from '../lib/i18n';
import { SignInForm } from './auth/SignInForm';
import { Welcome } from './auth/Welcome';

interface Props {
  locale: AppLocale;
  onChangeLocale: (loc: AppLocale) => void;
  onSignedIn: (user: { email: string; fullName: string }) => void;
}

export function WelcomeSignInScreen({ locale, onChangeLocale, onSignedIn }: Props) {
  const [isOnForm, setIsOnForm] = useState(false);
  const [fields, setFields] = useState({ mode: 'login' as AuthForm['mode'], email: '', password: '', fullName: '' });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(false);
  const handlers = { setErrorMsg, setLoading, onSignedIn };

  const open = (mode: AuthForm['mode']) => {
    setFields((current) => ({ ...current, mode }));
    setErrorMsg(null);
    setIsOnForm(true);
  };
  const google = () => signInWithGoogle(locale, handlers);
  const toggleLocale = () => onChangeLocale(locale === 'en' ? 'bn' : 'en');

  if (!isOnForm) {
    return <Welcome locale={locale} error={errorMsg} onChangeLocale={toggleLocale} onGoogle={google} onSignUp={() => open('signup')} onSignIn={() => open('login')} />;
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
      onSubmit={() => submitAuth({ ...fields, locale }, handlers)}
      onGoogle={google}
      onBack={() => setIsOnForm(false)}
      onChangeLocale={toggleLocale}
    />
  );
}
