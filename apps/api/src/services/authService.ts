import { OAuth2Client } from 'google-auth-library';
import { ApiError } from '../plugins/errorHandler.js';
import {
  generateOtp,
  hashOtp,
  hashPassword,
  signJwt,
  verifyPassword,
} from './authCrypto.js';
import type { AuthStore, StoredHostUser } from './authStore.js';
import type { OtpPurpose, SendOtpEmailFn } from './mailService.js';

const OTP_TTL_MS = 10 * 60 * 1000;
const OTP_COOLDOWN_MS = 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;

export interface VerifiedGoogleProfile {
  sub: string;
  email: string;
  name: string;
  emailVerified: boolean;
}

export type VerifyGoogleTokenFn = (idToken: string) => Promise<VerifiedGoogleProfile | null>;

export function createGoogleTokenVerifier(audiences: string[]): VerifyGoogleTokenFn {
  const validAudiences = audiences.map((a) => a.trim()).filter(Boolean);
  const client = new OAuth2Client();

  return async (idToken: string) => {
    if (!validAudiences.length) {
      throw new ApiError(503, 'GOOGLE_NOT_CONFIGURED', 'Google Sign-In is not configured on the server yet.');
    }
    try {
      const ticket = await client.verifyIdToken({
        idToken,
        audience: validAudiences,
      });
      const payload = ticket.getPayload();
      if (!payload?.sub || !payload.email || !payload.email_verified) {
        return null;
      }
      return {
        sub: payload.sub,
        email: payload.email.toLowerCase(),
        name: payload.name || payload.email.split('@')[0] || 'Host',
        emailVerified: Boolean(payload.email_verified),
      };
    } catch {
      return null;
    }
  };
}

export function createGoogleAccessTokenVerifier(): VerifyGoogleTokenFn {
  return async (accessToken: string) => {
    try {
      const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!res.ok) return null;
      const payload = (await res.json()) as {
        sub?: string;
        email?: string;
        name?: string;
        email_verified?: boolean;
      };
      if (!payload?.sub || !payload.email || !payload.email_verified) {
        return null;
      }
      return {
        sub: payload.sub,
        email: payload.email.toLowerCase(),
        name: payload.name || payload.email.split('@')[0] || 'Host',
        emailVerified: true,
      };
    } catch {
      return null;
    }
  };
}

export interface PublicAuthUser {
  id: string;
  email: string;
  fullName: string;
  emailVerified: boolean;
}

function toPublicUser(u: StoredHostUser): PublicAuthUser {
  return {
    id: u.id,
    email: u.email,
    fullName: u.fullName,
    emailVerified: u.emailVerified,
  };
}

export interface AuthServiceDeps {
  store: AuthStore;
  jwtSecret: string;
  sendOtpEmail: SendOtpEmailFn;
  verifyGoogleToken: VerifyGoogleTokenFn;
  verifyGoogleAccessToken?: VerifyGoogleTokenFn;
}

export function createAuthService({
  store,
  jwtSecret,
  sendOtpEmail,
  verifyGoogleToken,
  verifyGoogleAccessToken,
}: AuthServiceDeps) {
  function issueSession(user: StoredHostUser) {
    const token = signJwt(
      { sub: user.id, email: user.email, role: user.role },
      jwtSecret
    );
    return { token, user: toPublicUser(user) };
  }

  async function issueOtp(email: string, fullName: string, purpose: OtpPurpose, enforceCooldown: boolean) {
    const cleanEmail = email.trim().toLowerCase();
    if (enforceCooldown) {
      const latest = await store.findLatestOtp(cleanEmail, purpose);
      if (latest && Date.now() - latest.createdAt.getTime() < OTP_COOLDOWN_MS) {
        throw new ApiError(429, 'OTP_COOLDOWN', 'Please wait 60 seconds before requesting a new code.');
      }
    }
    await store.deleteOtpsFor(cleanEmail, purpose);
    const code = generateOtp();
    await store.createOtp({
      email: cleanEmail,
      purpose,
      codeHash: hashOtp(code),
      expiresAt: new Date(Date.now() + OTP_TTL_MS),
    });
    await sendOtpEmail({ to: cleanEmail, fullName, code, purpose });
  }

  async function verifyOtpCode(email: string, purpose: OtpPurpose, code: string) {
    const cleanEmail = email.trim().toLowerCase();
    const latest = await store.findLatestOtp(cleanEmail, purpose);
    if (!latest) {
      throw new ApiError(400, 'OTP_INVALID', 'Verification code not found or already used.');
    }
    if (latest.expiresAt.getTime() < Date.now()) {
      await store.deleteOtpsFor(cleanEmail, purpose);
      throw new ApiError(400, 'OTP_EXPIRED', 'Verification code has expired. Please request a new code.');
    }
    if (latest.attempts >= OTP_MAX_ATTEMPTS) {
      throw new ApiError(429, 'OTP_MAX_ATTEMPTS', 'Too many incorrect attempts. Please request a new code.');
    }
    if (hashOtp(code) !== latest.codeHash) {
      await store.incrementOtpAttempts(latest.id);
      throw new ApiError(400, 'OTP_INVALID', 'Incorrect 6-digit verification code.');
    }
    await store.deleteOtpsFor(cleanEmail, purpose);
  }

  return {
    async signup(input: { fullName: string; email: string; password: string }) {
      const cleanEmail = input.email.trim().toLowerCase();
      const cleanName = input.fullName.trim();
      const existing = await store.findUserByEmail(cleanEmail);
      const passwordHash = await hashPassword(input.password);

      if (existing) {
        if (existing.emailVerified) {
          throw new ApiError(409, 'EMAIL_EXISTS', 'An account with this email already exists. Please sign in.');
        }
        await store.updateUser(existing.id, { fullName: cleanName, passwordHash });
        await issueOtp(cleanEmail, cleanName, 'verify_email', false);
        return { requiresVerification: true as const, email: cleanEmail };
      }

      await store.createUser({
        email: cleanEmail,
        fullName: cleanName,
        passwordHash,
        googleSub: null,
        emailVerified: false,
      });
      await issueOtp(cleanEmail, cleanName, 'verify_email', false);
      return { requiresVerification: true as const, email: cleanEmail };
    },

    async verifyEmail(input: { email: string; code: string }) {
      const cleanEmail = input.email.trim().toLowerCase();
      const user = await store.findUserByEmail(cleanEmail);
      if (!user) {
        throw new ApiError(404, 'USER_NOT_FOUND', 'Account not found.');
      }
      await verifyOtpCode(cleanEmail, 'verify_email', input.code);
      const verified = await store.updateUser(user.id, { emailVerified: true });
      return issueSession(verified);
    },

    async resendOtp(input: { email: string; purpose: OtpPurpose }) {
      const cleanEmail = input.email.trim().toLowerCase();
      const user = await store.findUserByEmail(cleanEmail);
      if (!user) {
        return { sent: true };
      }
      await issueOtp(cleanEmail, user.fullName, input.purpose, true);
      return { sent: true };
    },

    async login(input: { email: string; password: string }) {
      const cleanEmail = input.email.trim().toLowerCase();
      const user = await store.findUserByEmail(cleanEmail);
      if (!user || !user.passwordHash) {
        throw new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid email or password.');
      }
      const isMatch = await verifyPassword(input.password, user.passwordHash);
      if (!isMatch) {
        throw new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid email or password.');
      }
      if (!user.emailVerified) {
        throw new ApiError(403, 'EMAIL_NOT_VERIFIED', 'Please verify your Gmail with the 6-digit code first.');
      }
      return issueSession(user);
    },

    async forgotPassword(input: { email: string }) {
      const cleanEmail = input.email.trim().toLowerCase();
      const user = await store.findUserByEmail(cleanEmail);
      if (!user) {
        return { sent: true };
      }
      await issueOtp(cleanEmail, user.fullName, 'reset_password', false);
      return { sent: true };
    },

    async resetPassword(input: { email: string; code: string; newPassword: string }) {
      const cleanEmail = input.email.trim().toLowerCase();
      const user = await store.findUserByEmail(cleanEmail);
      if (!user) {
        throw new ApiError(404, 'USER_NOT_FOUND', 'Account not found.');
      }
      await verifyOtpCode(cleanEmail, 'reset_password', input.code);
      const passwordHash = await hashPassword(input.newPassword);
      const updated = await store.updateUser(user.id, { passwordHash, emailVerified: true });
      return issueSession(updated);
    },

    async signInWithGoogle(input: { idToken?: string; accessToken?: string }) {
      const profile = input.idToken
        ? await verifyGoogleToken(input.idToken)
        : input.accessToken && verifyGoogleAccessToken
        ? await verifyGoogleAccessToken(input.accessToken)
        : null;
      if (!profile) {
        throw new ApiError(401, 'INVALID_GOOGLE_TOKEN', 'Google sign-in could not be verified.');
      }

      let user =
        (await store.findUserByGoogleSub(profile.sub)) ??
        (await store.findUserByEmail(profile.email));

      if (!user) {
        user = await store.createUser({
          email: profile.email,
          fullName: profile.name,
          passwordHash: null,
          googleSub: profile.sub,
          emailVerified: true,
        });
      } else {
        user = await store.updateUser(user.id, {
          googleSub: profile.sub,
          emailVerified: true,
          fullName: user.fullName || profile.name,
        });
      }
      return issueSession(user);
    },

    async getProfile(userId: string) {
      const user = await store.findUserById(userId);
      if (!user) {
        throw new ApiError(404, 'USER_NOT_FOUND', 'Account not found.');
      }
      return { user: toPublicUser(user) };
    },
  };
}
