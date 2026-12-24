---
name: 05-verify
description: Checks the work against the spec and runs all project checks. Use after implementation.
---
# Verify

## Read
The spec, commands in `.agents/rules.project.md`, non-functional requirements in `system-design.md`.

## Steps
1. Run tests, lint, type-check and build. Skip only those marked `none:`.
2. Check each acceptance criterion.
3. Check the relevant non-functional requirements.
4. For UI, check accessibility and small screens.

## Output
A short summary of pass or fail per check. No full logs.

## Gate
None.

## Done when
Every check passes, or the failure is reported to the user.
