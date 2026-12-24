---
name: 06-security
description: Reviews the change for security problems. Use after verification, in every mode.
---
# Security

## Read
The diff, and the spec's Security Notes. In Express mode, only the diff.

## Steps
Check the change for:
- access control
- input validation
- injection
- output encoding
- secrets
- dependency vulnerabilities
- personal data in logs
- rate limits

Fix each finding, or record it in the spec as a risk the user accepted.

## Output
Findings and what was done about each.

## Gate
None. Accepting a risk needs the user's explicit yes.

## Done when
No finding is left unfixed or unaccepted.
