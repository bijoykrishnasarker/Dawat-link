import { test } from 'node:test';
import assert from 'node:assert/strict';

test('authCrypto hashes passwords with scrypt, signs HS256 JWTs, and generates 6-digit OTPs (criteria 1, 2, 4)', async () => {
  const cryptoMod = await import('../dist/services/authCrypto.js');
  const hashed = await cryptoMod.hashPassword('Secret123!');
  assert.ok(hashed.includes(':'), 'hash must include salt separator');
  assert.equal(await cryptoMod.verifyPassword('Secret123!', hashed), true);
  assert.equal(await cryptoMod.verifyPassword('WrongPass!', hashed), false);

  const secret = 'test-secret-key-at-least-32-characters-long';
  const token = cryptoMod.signJwt({ sub: 'u-1', email: 'host@gmail.com', role: 'user' }, secret, 3600);
  const payload = cryptoMod.verifyJwt(token, secret);
  assert.equal(payload?.sub, 'u-1');
  assert.equal(payload?.email, 'host@gmail.com');
  assert.equal(cryptoMod.verifyJwt(token, 'wrong-secret-key-at-least-32-chars'), null);

  const otp = cryptoMod.generateOtp();
  assert.match(otp, /^\d{6}$/);
  assert.equal(cryptoMod.hashOtp(otp).length, 64);
});

test('authService enforces Gmail 6-digit OTP signup, verification, resend cooldown, login, reset, and Google sign-in (criteria 1-7)', async () => {
  const { createInMemoryAuthStore } = await import('../dist/services/authStore.js');
  const { createAuthService } = await import('../dist/services/authService.js');

  const sentEmails = [];
  const store = createInMemoryAuthStore();
  const service = createAuthService({
    store,
    jwtSecret: 'test-secret-key-at-least-32-characters-long',
    sendOtpEmail: async (args) => {
      sentEmails.push(args);
    },
    verifyGoogleToken: async (idToken) => {
      if (idToken !== 'valid-google-id-token') return null;
      return {
        sub: 'google-sub-999',
        email: 'oneclick@gmail.com',
        name: 'Bijoy Sarker',
        emailVerified: true,
      };
    },
  });

  // 1. Signup creates unverified account and sends 6-digit OTP (no session token yet)
  const signupRes = await service.signup({
    fullName: 'Arif Rahman',
    email: 'arif@gmail.com',
    password: 'password123',
  });
  assert.equal(signupRes.requiresVerification, true);
  assert.equal(signupRes.email, 'arif@gmail.com');
  assert.equal(sentEmails.length, 1);
  assert.match(sentEmails[0].code, /^\d{6}$/);

  // 2. Unverified login is rejected with 403 EMAIL_NOT_VERIFIED
  await assert.rejects(
    () => service.login({ email: 'arif@gmail.com', password: 'password123' }),
    (err) => err.statusCode === 403 && err.code === 'EMAIL_NOT_VERIFIED'
  );

  // 3. Resend within 60 seconds is rejected with 429 OTP_COOLDOWN
  await assert.rejects(
    () => service.resendOtp({ email: 'arif@gmail.com', purpose: 'verify_email' }),
    (err) => err.statusCode === 429 && err.code === 'OTP_COOLDOWN'
  );

  // 4. Wrong OTP is rejected with 400
  await assert.rejects(
    () => service.verifyEmail({ email: 'arif@gmail.com', code: '000000' }),
    (err) => err.statusCode === 400
  );

  // 5. Valid OTP verifies email and returns signed JWT + user
  const verified = await service.verifyEmail({
    email: 'arif@gmail.com',
    code: sentEmails[0].code,
  });
  assert.ok(verified.token);
  assert.equal(verified.user.email, 'arif@gmail.com');
  assert.equal(verified.user.emailVerified, true);

  // 6. Verified login succeeds; wrong password returns 401
  const loggedIn = await service.login({ email: 'arif@gmail.com', password: 'password123' });
  assert.ok(loggedIn.token);
  await assert.rejects(
    () => service.login({ email: 'arif@gmail.com', password: 'wrongpassword' }),
    (err) => err.statusCode === 401
  );

  // 7. Forgot password + reset password flow updates password hash
  await service.forgotPassword({ email: 'arif@gmail.com' });
  const resetMail = sentEmails.at(-1);
  assert.equal(resetMail.purpose, 'reset_password');
  await service.resetPassword({
    email: 'arif@gmail.com',
    code: resetMail.code,
    newPassword: 'newpassword456',
  });
  const relogin = await service.login({ email: 'arif@gmail.com', password: 'newpassword456' });
  assert.ok(relogin.token);

  // 8. 1-click Google Sign-In verifies idToken and returns JWT directly
  const googleRes = await service.signInWithGoogle({ idToken: 'valid-google-id-token' });
  assert.ok(googleRes.token);
  assert.equal(googleRes.user.email, 'oneclick@gmail.com');
  assert.equal(googleRes.user.emailVerified, true);

  await assert.rejects(
    () => service.signInWithGoogle({ idToken: 'bad-token' }),
    (err) => err.statusCode === 401
  );
});
