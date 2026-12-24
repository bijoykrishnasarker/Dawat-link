# ADR-006: Upgrade ownership

- **Date:** 2026-12-22
- **Status:** Accepted
- **Summary:** `.agents/kit-files.txt` lists everything an upgrade replaces.

## Context
Upgrades must not overwrite project content.

## Options Considered
Merge by hand, or keep one list of kit-owned files.

## Decision
Replace exactly the listed files. `rules.project.md`, `docs/`, `README.md` and `.github/` stay with the project. `AGENTS.md` holds no project facts.

## Consequences
CI improvements are copied by hand.
