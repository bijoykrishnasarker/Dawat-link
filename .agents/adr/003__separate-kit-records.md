# ADR-003: Kit records kept apart

- **Date:** 2026-12-22
- **Status:** Accepted
- **Summary:** The kit's own decisions and approvals live under `.agents/`.

## Context
A template copies every file, and a new project must start with empty `docs/`.

## Options Considered
Keep them in `docs/` and clean up later, or keep them under `.agents/`.

## Decision
Decisions go in `.agents/adr/`, approvals in `.agents/audit/`.

## Consequences
A second location for decisions and audit lines. Agents do not read either by default.
