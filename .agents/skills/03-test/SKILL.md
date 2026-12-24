---
name: 03-test
description: Writes failing tests from the acceptance criteria. Use after G2, or first in a bugfix.
---
# Test

## Read
The spec, `.agents/conventions.md`, commands in `.agents/rules.project.md`.

## Steps
1. Turn each acceptance criterion into at least one test.
2. Name each test after the behaviour.
3. Run the tests. Confirm each new one fails for the right reason.
4. Bugfix: the first test reproduces the bug.

## Output
Failing tests, and which criterion each one covers.

## Gate
None.

## Done when
Every criterion has a test that fails for the expected reason.
