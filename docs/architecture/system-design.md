# System Design

DawatLink is a pnpm monorepo with three apps:
- `apps/api`: Fastify API serving dynamic card catalog (`/api/v1/public/cards`), card assets (`/api/v1/public/card-assets/:designId/:file`), invites, RSVPs, and admin state.
- `apps/guest-web`: Next.js 16 guest invitation experience, RSVP pages, studio builder, admin dashboard, and serverless API bridge (`/api/v1/[...path]`).
- `apps/mobile`: Expo React Native app (iOS, Android, and Web) loading card designs dynamically from `@dawatlink/api`.
