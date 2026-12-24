# ADR-005: State changes on protected branches

- **Date:** 2026-12-22
- **Status:** Accepted
- **Summary:** Claim by small pull request; set `done` inside the feature's pull request.

## Context
Protected branches block direct commits to the state file.

## Options Considered
Allow bypass, use follow-up pull requests, or carry `done` in the feature pull request.

## Decision
Teams claim a number with a small pull request; solo developers commit directly. `done` is set in the feature's own pull request. The default branch shows owner and branch; the live stage is on the feature branch.

## Consequences
Teams wait for a quick review to claim. The default branch does not show live progress.
