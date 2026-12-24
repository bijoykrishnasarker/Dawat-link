---
name: 00-start-project
description: Sets up a new project from the kit. Use when current-state.md says "Project status not started", before any code.
---
# Start a project

## Read
`docs/state/current-state.md`, then `questions.md` in this folder.

## Steps
1. Unless the user already said, ask: "Is this a new project, or a change to the kit itself?" Then stop.
2. **Changing the kit:** skip the rest. Read `.agents/adr/README.md`. Follow the same stages and gates, but with no spec file, number or state row: show criteria and plan in chat. Decisions go in `.agents/adr/`, approvals in `.agents/audit/`.
3. **New project:** ask all of `questions.md` in one message, then stop. Never invent answers. "You decide" means propose options with reasons.
4. Propose, then stop:
   - a compact design: stack, data, hosting, auth and security, environments, UI, monthly cost, scale limit
   - risks, lock-in and anything hard to reverse
   - ADRs, one line each with the main trade-off
   - files to fill in, and `docs/examples/` to delete
   - existing code: what to add or move. Never restructure it during setup
5. After an explicit yes, fill in:
   - `README.md`, including the licence the project chose
   - `.agents/rules.project.md`: every command or `none: <reason>`, approvers, naming exceptions
   - `docs/architecture/system-design.md`, `docs/ops/runbook.md`
   - `docs/design/ui-spec.md` (delete it if there is no UI)
   - `docs/adr/`: one file per approved ADR, marked `Accepted`, plus the index
   - `.env.example`, `.gitignore`, `.github/CODEOWNERS`
   - `.github/workflows/ci.yml`: toolchain setup for the stack
   - linter and formatter settings that limit function length, nesting and unused code
6. Delete `docs/examples/`. Per first feature: a spec from `docs/specs/template.md` with the goal only, and a row `| NNN__name | 01-requirements | not started | owner | feat/NNN-name |`.
7. Set `Project status: started`; fill in Current Goal and Next Steps. Add the audit line in `docs/audit/YYYY-MM-DD__name.md`: `time | gate or event | feature | who | decision`.

## Output
A filled-in repository, with no application code unless asked.

## Gate
Stop for answers after steps 1 and 3. Stop for an explicit yes after step 4.

## Done when
`node scripts/check-kit.mjs` passes and the user has the list of manual steps (branch protection, CI secrets, reviewers).
