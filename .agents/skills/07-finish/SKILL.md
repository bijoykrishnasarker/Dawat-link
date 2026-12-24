---
name: 07-finish
description: Updates docs, summarises the change and asks to push. Use after the security check.
---
# Finish

## Read
The spec and the diff summary.

## Steps
1. Update `components.md`, `README.md` and `runbook.md` if affected.
2. Write How It Works in the spec for someone fixing it by hand: where it starts, the steps in order, which files matter, what usually breaks.
3. Set your state row to `done` inside this pull request, so it reaches the default branch only on merge.
4. Add the audit entry.
5. Show a summary, the diff size, and the files a person must read before approving. Always include auth, payments, permissions and anything that deletes data.

Express mode skips steps 2 and 3.

## Output
The summary above.

## Gate
**G3:** wait for an explicit yes before push, pull request or merge.

## Done when
The change is merged. If review changes it, verify again and repeat G3.
