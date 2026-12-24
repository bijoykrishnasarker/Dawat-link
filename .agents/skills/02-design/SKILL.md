---
name: 02-design
description: Writes the implementation plan for an approved spec. Use after G1.
---
# Design

## Read
The spec, `.agents/conventions.md`, `docs/architecture/components.md`, `docs/adr/README.md`.

## Steps
1. List existing components to reuse in Reuse Notes.
2. Write the Plan:
   - files to change
   - data and API changes
   - migration and rollback
   - error handling
   - what to log
   - test plan
3. Add task checkboxes.
4. If the decision is architectural, propose an ADR.

## Output
The spec's Plan and Tasks filled in.

## Gate
**G2:** show the plan and wait for an explicit yes.

## Done when
G2 is approved and recorded in `docs/audit/`.
