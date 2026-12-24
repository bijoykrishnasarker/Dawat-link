# ADR-002: Dependency-free scripts

- **Date:** 2026-12-22
- **Status:** Accepted
- **Summary:** Kit scripts need only Node and git.

## Context
Developers may be on Windows, Mac or Linux.

## Options Considered
Shell scripts, Node with npm packages, or plain Node.

## Decision
Plain Node with no npm packages. Scripts support Node 24 or later; CI runs Node 26.

## Consequences
Some checks are hand-written. CI downloads gitleaks and osv-scanner at pinned versions with checksums.
