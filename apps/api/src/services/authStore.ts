import crypto from 'node:crypto';
import { and, desc, eq, sql } from 'drizzle-orm';
import { env } from '../config/env.js';
import { db } from '../db/index.js';
import { emailOtps, users } from '../db/schema.js';
import type { OtpPurpose } from './mailService.js';

export interface StoredHostUser {
  id: string;
  email: string;
  fullName: string;
  passwordHash: string | null;
  googleSub: string | null;
  emailVerified: boolean;
  role: 'user' | 'designer' | 'admin';
}

export interface StoredEmailOtp {
  id: string;
  email: string;
  purpose: OtpPurpose;
  codeHash: string;
  attempts: number;
  expiresAt: Date;
  createdAt: Date;
}

export interface AuthStore {
  findUserByEmail(email: string): Promise<StoredHostUser | null>;
  findUserById(id: string): Promise<StoredHostUser | null>;
  findUserByGoogleSub(googleSub: string): Promise<StoredHostUser | null>;
  createUser(input: {
    email: string;
    fullName: string;
    passwordHash: string | null;
    googleSub: string | null;
    emailVerified: boolean;
  }): Promise<StoredHostUser>;
  updateUser(
    id: string,
    patch: Partial<Pick<StoredHostUser, 'fullName' | 'passwordHash' | 'googleSub' | 'emailVerified'>>
  ): Promise<StoredHostUser>;
  createOtp(input: {
    email: string;
    purpose: OtpPurpose;
    codeHash: string;
    expiresAt: Date;
  }): Promise<StoredEmailOtp>;
  findLatestOtp(email: string, purpose: OtpPurpose): Promise<StoredEmailOtp | null>;
  incrementOtpAttempts(id: string): Promise<number>;
  deleteOtpsFor(email: string, purpose: OtpPurpose): Promise<void>;
}

export function createInMemoryAuthStore(): AuthStore {
  const userMap = new Map<string, StoredHostUser>();
  const otpList: StoredEmailOtp[] = [];

  return {
    async findUserByEmail(email) {
      const target = email.toLowerCase();
      for (const u of userMap.values()) {
        if (u.email.toLowerCase() === target) return u;
      }
      return null;
    },
    async findUserById(id) {
      return userMap.get(id) ?? null;
    },
    async findUserByGoogleSub(googleSub) {
      for (const u of userMap.values()) {
        if (u.googleSub === googleSub) return u;
      }
      return null;
    },
    async createUser(input) {
      const created: StoredHostUser = {
        id: crypto.randomUUID(),
        email: input.email.toLowerCase(),
        fullName: input.fullName,
        passwordHash: input.passwordHash,
        googleSub: input.googleSub,
        emailVerified: input.emailVerified,
        role: 'user',
      };
      userMap.set(created.id, created);
      return created;
    },
    async updateUser(id, patch) {
      const existing = userMap.get(id);
      if (!existing) throw new Error('User not found');
      const updated: StoredHostUser = { ...existing, ...patch };
      userMap.set(id, updated);
      return updated;
    },
    async createOtp(input) {
      const record: StoredEmailOtp = {
        id: crypto.randomUUID(),
        email: input.email.toLowerCase(),
        purpose: input.purpose,
        codeHash: input.codeHash,
        attempts: 0,
        expiresAt: input.expiresAt,
        createdAt: new Date(),
      };
      otpList.push(record);
      return record;
    },
    async findLatestOtp(email, purpose) {
      const target = email.toLowerCase();
      const matches = otpList
        .filter((o) => o.email === target && o.purpose === purpose)
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      return matches[0] ?? null;
    },
    async incrementOtpAttempts(id) {
      const item = otpList.find((o) => o.id === id);
      if (!item) return 0;
      item.attempts += 1;
      return item.attempts;
    },
    async deleteOtpsFor(email, purpose) {
      const target = email.toLowerCase();
      for (let i = otpList.length - 1; i >= 0; i--) {
        if (otpList[i]?.email === target && otpList[i]?.purpose === purpose) {
          otpList.splice(i, 1);
        }
      }
    },
  };
}

function toStoredUser(row: typeof users.$inferSelect): StoredHostUser {
  const role = row.role === 'admin' || row.role === 'designer' ? row.role : 'user';
  return {
    id: row.id,
    email: (row.email ?? '').toLowerCase(),
    fullName: row.fullName,
    passwordHash: row.passwordHash ?? null,
    googleSub: row.googleSub ?? null,
    emailVerified: row.emailVerified,
    role,
  };
}

export function createPostgresAuthStore(): AuthStore {
  return {
    async findUserByEmail(email) {
      const [row] = await db
        .select()
        .from(users)
        .where(sql`lower(${users.email}) = ${email.toLowerCase()}`)
        .limit(1);
      return row ? toStoredUser(row) : null;
    },
    async findUserById(id) {
      const [row] = await db.select().from(users).where(eq(users.id, id)).limit(1);
      return row ? toStoredUser(row) : null;
    },
    async findUserByGoogleSub(googleSub) {
      const [row] = await db.select().from(users).where(eq(users.googleSub, googleSub)).limit(1);
      return row ? toStoredUser(row) : null;
    },
    async createUser(input) {
      const id = crypto.randomUUID();
      const [row] = await db
        .insert(users)
        .values({
          id,
          email: input.email.toLowerCase(),
          fullName: input.fullName,
          passwordHash: input.passwordHash,
          googleSub: input.googleSub,
          emailVerified: input.emailVerified,
          role: 'user',
        })
        .returning();
      return toStoredUser(row!);
    },
    async updateUser(id, patch) {
      const [row] = await db
        .update(users)
        .set({
          ...(patch.fullName !== undefined ? { fullName: patch.fullName } : {}),
          ...(patch.passwordHash !== undefined ? { passwordHash: patch.passwordHash } : {}),
          ...(patch.googleSub !== undefined ? { googleSub: patch.googleSub } : {}),
          ...(patch.emailVerified !== undefined ? { emailVerified: patch.emailVerified } : {}),
          updatedAt: new Date(),
        })
        .where(eq(users.id, id))
        .returning();
      return toStoredUser(row!);
    },
    async createOtp(input) {
      const [row] = await db
        .insert(emailOtps)
        .values({
          email: input.email.toLowerCase(),
          purpose: input.purpose,
          codeHash: input.codeHash,
          expiresAt: input.expiresAt,
        })
        .returning();
      return {
        id: row!.id,
        email: row!.email,
        purpose: row!.purpose as OtpPurpose,
        codeHash: row!.codeHash,
        attempts: row!.attempts,
        expiresAt: row!.expiresAt,
        createdAt: row!.createdAt,
      };
    },
    async findLatestOtp(email, purpose) {
      const [row] = await db
        .select()
        .from(emailOtps)
        .where(and(eq(emailOtps.email, email.toLowerCase()), eq(emailOtps.purpose, purpose)))
        .orderBy(desc(emailOtps.createdAt))
        .limit(1);
      if (!row) return null;
      return {
        id: row.id,
        email: row.email,
        purpose: row.purpose as OtpPurpose,
        codeHash: row.codeHash,
        attempts: row.attempts,
        expiresAt: row.expiresAt,
        createdAt: row.createdAt,
      };
    },
    async incrementOtpAttempts(id) {
      const [row] = await db
        .update(emailOtps)
        .set({ attempts: sql`${emailOtps.attempts} + 1` })
        .where(eq(emailOtps.id, id))
        .returning();
      return row?.attempts ?? 0;
    },
    async deleteOtpsFor(email, purpose) {
      await db
        .delete(emailOtps)
        .where(and(eq(emailOtps.email, email.toLowerCase()), eq(emailOtps.purpose, purpose)));
    },
  };
}

export function createResilientAuthStore(): AuthStore {
  const pgStore = createPostgresAuthStore();
  if (env.NODE_ENV === 'production') {
    return pgStore;
  }
  const memStore = createInMemoryAuthStore();
  let useMemoryFallback = false;

  async function run<T>(pgCall: () => Promise<T>, memCall: () => Promise<T>): Promise<T> {
    if (useMemoryFallback) return memCall();
    try {
      return await pgCall();
    } catch {
      useMemoryFallback = true;
      console.warn('[authStore:dev] Local PostgreSQL unreachable — using in-memory dev store until DATABASE_URL is connected.');
      return memCall();
    }
  }

  return {
    findUserByEmail: (email) => run(() => pgStore.findUserByEmail(email), () => memStore.findUserByEmail(email)),
    findUserById: (id) => run(() => pgStore.findUserById(id), () => memStore.findUserById(id)),
    findUserByGoogleSub: (sub) => run(() => pgStore.findUserByGoogleSub(sub), () => memStore.findUserByGoogleSub(sub)),
    createUser: (input) => run(() => pgStore.createUser(input), () => memStore.createUser(input)),
    updateUser: (id, patch) => run(() => pgStore.updateUser(id, patch), () => memStore.updateUser(id, patch)),
    createOtp: (input) => run(() => pgStore.createOtp(input), () => memStore.createOtp(input)),
    findLatestOtp: (email, purpose) => run(() => pgStore.findLatestOtp(email, purpose), () => memStore.findLatestOtp(email, purpose)),
    incrementOtpAttempts: (id) => run(() => pgStore.incrementOtpAttempts(id), () => memStore.incrementOtpAttempts(id)),
    deleteOtpsFor: (email, purpose) => run(() => pgStore.deleteOtpsFor(email, purpose), () => memStore.deleteOtpsFor(email, purpose)),
  };
}
