# ADR-004: Commands written once

- **Date:** 2026-12-22
- **Status:** Accepted
- **Summary:** CI reads commands from `rules.project.md`.

## Context
Copying commands into CI would put one fact in two places.

## Options Considered
Write commands in both places, or have CI read the rules file.

## Decision
`scripts/run-command.mjs` reads them. `none: <reason>` is allowed. An empty command fails once the project has started.

## Consequences
One small extra script. Toolchain setup still lives in `ci.yml`.
