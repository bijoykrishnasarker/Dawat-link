# DawatLink — Setup & Run Guide

## Prerequisites
- Node.js `>= 22 LTS`
- `pnpm` `>= 10`
- Supabase PostgreSQL project (or local Supabase CLI)
- Expo Go installed on Android/iOS for testing `apps/mobile`

## 1. Environment Variables
Copy `.env.example` to `.env` in the root (and update `apps/mobile/.env` with your Supabase URL & anon key + local LAN IP for `EXPO_PUBLIC_API_URL` when testing on a physical phone).

## 2. Database Migration & Seed (Supabase PostgreSQL)
Run the SQL files in order inside your Supabase SQL Editor or via Supabase CLI:
1. `supabase/migrations/20261121000001_initial_schema.sql` — creates all 16 tables, `handle_new_user()` auth trigger, partial & performance indexes, strict Row-Level Security (RLS), and Realtime publication on `event_rsvp_stats`.
2. `supabase/seed.sql` — inserts feature flags, 5 WCAG-verified Bangladeshi templates, and royalty-free audio track placeholders.

## 3. Running Locally
```bash
# Install all workspace dependencies
pnpm install

# Run Fastify API (http://localhost:4000)
pnpm dev:api

# Run PostgreSQL SKIP LOCKED Outbox Worker & Hourly Cron
pnpm dev:worker

# Run Next.js Guest Web Viewer & Checkout (http://localhost:3000)
pnpm dev:web

# Run Expo Host Mobile App (scan QR with Expo Go)
pnpm dev:mobile
```

## 4. Verification Commands
```bash
pnpm typecheck
pnpm build
```
