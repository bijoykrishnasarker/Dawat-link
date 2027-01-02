import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { env } from '../config/env.js';
import { requireAuth } from '../plugins/auth.js';
import {
  createAuthService,
  createGoogleAccessTokenVerifier,
  createGoogleTokenVerifier,
} from '../services/authService.js';
import { createResilientAuthStore } from '../services/authStore.js';
import { sendOtpEmail } from '../services/mailService.js';

const SignupSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  password: z.string().min(6).max(128),
});

const VerifyEmailSchema = z.object({
  email: z.string().trim().email().max(254),
  code: z.string().trim().regex(/^\d{6}$/, 'Enter the 6-digit verification code'),
});

const ResendOtpSchema = z.object({
  email: z.string().trim().email().max(254),
  purpose: z.enum(['verify_email', 'reset_password']).default('verify_email'),
});

const LoginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(6).max(128),
});

const ForgotPasswordSchema = z.object({
  email: z.string().trim().email().max(254),
});

const ResetPasswordSchema = z.object({
  email: z.string().trim().email().max(254),
  code: z.string().trim().regex(/^\d{6}$/, 'Enter the 6-digit reset code'),
  newPassword: z.string().min(6).max(128),
});

const GoogleAuthSchema = z
  .object({
    idToken: z.string().min(20).optional(),
    accessToken: z.string().min(20).optional(),
  })
  .refine((d) => Boolean(d.idToken || d.accessToken), {
    message: 'Either idToken or accessToken is required',
  });

export async function authRoutes(app: FastifyInstance) {
  const authService = createAuthService({
    store: createResilientAuthStore(),
    jwtSecret: env.JWT_SECRET,
    sendOtpEmail,
    verifyGoogleToken: createGoogleTokenVerifier([
      env.GOOGLE_WEB_CLIENT_ID,
      env.GOOGLE_ANDROID_CLIENT_ID,
    ]),
    verifyGoogleAccessToken: createGoogleAccessTokenVerifier(),
  });

  app.post('/auth/signup', async (request, reply) => {
    const body = SignupSchema.parse(request.body);
    const result = await authService.signup(body);
    request.log.info({ event: 'auth.signup' }, 'Host signup initiated');
    return reply.code(201).send(result);
  });

  app.post('/auth/verify-email', async (request, reply) => {
    const body = VerifyEmailSchema.parse(request.body);
    const result = await authService.verifyEmail(body);
    request.log.info({ event: 'auth.verify_email', userId: result.user.id }, 'Host email verified');
    return reply.code(200).send(result);
  });

  app.post('/auth/resend-otp', async (request, reply) => {
    const body = ResendOtpSchema.parse(request.body);
    const result = await authService.resendOtp(body);
    return reply.code(200).send(result);
  });

  app.post('/auth/login', async (request, reply) => {
    const body = LoginSchema.parse(request.body);
    const result = await authService.login(body);
    request.log.info({ event: 'auth.login', userId: result.user.id }, 'Host logged in');
    return reply.code(200).send(result);
  });

  app.post('/auth/forgot-password', async (request, reply) => {
    const body = ForgotPasswordSchema.parse(request.body);
    const result = await authService.forgotPassword(body);
    return reply.code(200).send(result);
  });

  app.post('/auth/reset-password', async (request, reply) => {
    const body = ResetPasswordSchema.parse(request.body);
    const result = await authService.resetPassword(body);
    request.log.info({ event: 'auth.reset_password', userId: result.user.id }, 'Host password reset');
    return reply.code(200).send(result);
  });

  app.post('/auth/google', async (request, reply) => {
    const body = GoogleAuthSchema.parse(request.body);
    const result = await authService.signInWithGoogle(body);
    request.log.info({ event: 'auth.google', userId: result.user.id }, 'Host signed in with Google');
    return reply.code(200).send(result);
  });

  app.get('/auth/me', async (request, reply) => {
    const authUser = await requireAuth(request);
    const result = await authService.getProfile(authUser.id);
    return reply.code(200).send(result);
  });
}
