---
name: 01-requirements
description: Turns a request into a spec with testable acceptance criteria. Use at the start of a new or changed feature.
---
# Requirements

## Read
`docs/state/current-state.md`, the feature's spec (or `docs/specs/template.md`).

## Steps
1. Choose the mode and say it in one line.
2. Claim the number if not claimed (see `AGENTS.md`, Working in parallel).
3. Ask all open questions in one batch.
4. Write `docs/specs/NNN__name.md`: goal, numbered Given/When/Then criteria, out of scope, security notes.
5. Bugfix: write only symptom, expected, cause.

## Output
A spec a tester could work from without asking you.

## Gate
**G1:** show the criteria and wait for an explicit yes.

## Done when
G1 is approved and recorded in `docs/audit/`.
