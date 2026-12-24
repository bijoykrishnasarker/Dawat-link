---
name: 04-implement
description: Builds the plan one task at a time until the tests pass. Use after the tests fail as expected.
---
# Implement

## Read
The spec's Plan and Tasks, `.agents/conventions.md`.

## Steps
1. Work on the feature branch.
2. Take one task, make the smallest change, run its tests.
3. Tick the task.
4. If the requirement changes, stop and return to G1.
5. After three failed fix attempts, stop and report what was tried.

## Output
Passing code and ticked tasks.

## Gate
None. Ask before anything listed under "Ask before" in `.agents/rules.md`.

## Done when
All tasks are ticked.
