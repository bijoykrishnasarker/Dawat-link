# Project rules

Commands, exceptions, approvers and learned rules. Owned by the project.

## Commands
CI reads this block through `scripts/run-command.mjs`. Once the project has started, each line needs a command or `none: <reason>`.

```commands
install: pnpm install --frozen-lockfile
run: pnpm dev
test: node --test apps/mobile/tests/design.test.mjs apps/mobile/tests/share.test.mjs apps/mobile/tests/events.test.mjs apps/mobile/tests/schedule.test.mjs apps/mobile/tests/cards.test.mjs apps/mobile/tests/android-cards.test.mjs apps/mobile/tests/animated-templates.test.mjs
lint: none: next lint was removed in Next.js 16 and no linter is configured
type-check: pnpm typecheck
build: pnpm build
```

## Code conventions and naming exceptions
- React component files are PascalCase (`CountdownTimer.tsx`); hooks are camelCase (`useRsvpStatsRealtime.ts`).
- Next.js route files and dynamic segments keep framework names (`page.tsx`, `route.ts`, `[slug]`).
- Existing camelCase modules (`studioStore.ts`) and blueprint file names (`docs/*_v1_5.md`) stay until changed for another reason.
- Code lives in `apps/` and `packages/` (not `src/`); shared code goes in `packages/`.
- Next.js work: read `apps/guest-web/AGENTS.md` first.
- Restore `tsconfig.tsbuildinfo` and `next-env.d.ts` if a check or build changes them.

## Approvers
| Gate | Who |
|---|---|
| G1 to G4 | Project owner (Maddie), in chat |

## Learned rules
If the user corrects the same thing twice, propose a one-line rule. Add it only when approved.

- None yet.
