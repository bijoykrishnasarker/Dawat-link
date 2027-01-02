import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const mobile = (rel) => new URL(`../${rel}`, import.meta.url);

test('hostAuth uses own Fastify API endpoints with zero fake localCreatedAccounts fallback (criteria 1-7)', () => {
  const src = readFileSync(mobile('src/lib/hostAuth.ts'), 'utf8');
  assert.ok(!src.includes('localCreatedAccounts'), 'fake localCreatedAccounts fallback must be removed');
  assert.ok(!src.includes('supabase.auth'), 'Supabase Auth calls must be removed from hostAuth');
  assert.match(src, /\/api\/v1\/auth\/signup/);
  assert.match(src, /\/api\/v1\/auth\/verify-email/);
  assert.match(src, /\/api\/v1\/auth\/resend-otp/);
  assert.match(src, /\/api\/v1\/auth\/login/);
  assert.match(src, /\/api\/v1\/auth\/google/);
  assert.match(src, /\/api\/v1\/auth\/forgot-password/);
  assert.match(src, /\/api\/v1\/auth\/reset-password/);
  assert.match(src, /\/api\/v1\/auth\/me/);
  assert.match(src, /@react-native-google-signin\/google-signin/);
});

test('OtpVerifyForm exists and WelcomeSignInScreen hides unconfigured Facebook button (criteria 2, 3, 5, 8)', () => {
  const otpSrc = readFileSync(mobile('src/screens/auth/OtpVerifyForm.tsx'), 'utf8');
  assert.match(otpSrc, /OtpVerifyForm/);
  assert.match(otpSrc, /onVerify/);
  assert.match(otpSrc, /onResend/);
  assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(otpSrc), 'OtpVerifyForm must use tokens.colors.* only');

  const welcomeSrc = readFileSync(mobile('src/screens/WelcomeSignInScreen.tsx'), 'utf8');
  assert.match(welcomeSrc, /OtpVerifyForm/);
  assert.ok(!welcomeSrc.includes('onFacebook={facebook}'), 'unconfigured Facebook button must not be passed');
});

test('app.json configures @react-native-google-signin/google-signin plugin for EAS APK (criterion 6)', () => {
  const appJson = JSON.parse(readFileSync(mobile('app.json'), 'utf8'));
  const plugins = appJson.expo?.plugins ?? [];
  const hasGooglePlugin = plugins.some((p) =>
    typeof p === 'string' ? p === '@react-native-google-signin/google-signin' : p?.[0] === '@react-native-google-signin/google-signin'
  );
  assert.ok(hasGooglePlugin, 'app.json must include @react-native-google-signin/google-signin plugin');
});
