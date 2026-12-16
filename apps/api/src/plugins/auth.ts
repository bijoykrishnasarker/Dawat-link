import type { FastifyRequest } from 'fastify';
import { createClient } from '@supabase/supabase-js';
import { env } from '../config/env.js';
import { ApiError } from './errorHandler.js';

export interface AuthUser {
  id: string;
  email: string | null;
  role: 'user' | 'designer' | 'admin';
}

declare module 'fastify' {
  interface FastifyRequest {
    authUser?: AuthUser;
  }
}

const supabaseAdmin =
  env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY
    ? createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

export async function requireAuth(request: FastifyRequest): Promise<AuthUser> {
  const authHeader = request.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    throw new ApiError(401, 'UNAUTHORIZED', 'errors.authRequired');
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new ApiError(401, 'UNAUTHORIZED', 'errors.authRequired');
  }

  if (!supabaseAdmin) {
    if (env.NODE_ENV === 'development' && token.startsWith('dev-user:')) {
      const userId = token.slice('dev-user:'.length);
      request.authUser = { id: userId, email: 'dev@dawat.link', role: 'admin' };
      return request.authUser;
    }
    throw new ApiError(500, 'INTERNAL_ERROR', 'errors.supabaseNotConfigured');
  }

  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !data.user) {
    throw new ApiError(401, 'UNAUTHORIZED', 'errors.invalidToken');
  }

  const user: AuthUser = {
    id: data.user.id,
    email: data.user.email ?? null,
    role: 'user',
  };
  request.authUser = user;
  return user;
}
