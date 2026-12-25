# Operations Runbook

## Local Development
- API: `pnpm dev:api` (`http://localhost:4000`)
- Guest Web: `pnpm dev:web` (`http://localhost:3000` or `--port 3005`)
- Mobile Web: `pnpm --filter @dawatlink/mobile exec expo start --web --port 8085`

## Deployment (Vercel)
- Root Directory: `apps/guest-web`
- Unified build runs `apps/guest-web/vercel.json` to build `@dawatlink/api`, export `@dawatlink/mobile` web into `/app`, and build `@dawatlink/guest-web`.
