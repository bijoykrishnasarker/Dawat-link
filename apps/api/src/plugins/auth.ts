import type { FastifyRequest } from 'fastify';
import { env } from '../config/env.js';
import { verifyJwt } from '../services/authCrypto.js';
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

export async function requireAuth(request: FastifyRequest): Promise<AuthUser> {
  const authHeader = request.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    throw new ApiError(401, 'UNAUTHORIZED', 'errors.authRequired');
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new ApiError(401, 'UNAUTHORIZED', 'errors.authRequired');
  }

  const payload = verifyJwt(token, env.JWT_SECRET);
  if (payload) {
    const user: AuthUser = {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    };
    request.authUser = user;
    return user;
  }

  if (env.NODE_ENV === 'development' && token.startsWith('dev-user:')) {
    const userId = token.slice('dev-user:'.length);
    request.authUser = { id: userId, email: 'dev@dawat.link', role: 'admin' };
    return request.authUser;
  }

  throw new ApiError(401, 'UNAUTHORIZED', 'errors.invalidToken');
}
