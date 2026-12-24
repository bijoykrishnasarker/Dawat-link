---
name: 08-release
description: Prepares and checks a deployment. Use when shipping merged work.
---
# Release

## Read
`docs/ops/runbook.md`.

## Steps
1. Check CI is green, migrations are tested, a backup exists and rollback steps are written.
2. Show what will be deployed and where.
3. Production: a person triggers the deployment. Never ask for or hold production credentials.
4. After deployment, run smoke checks that need no production credentials, or ask the person to.
5. Record the result in `docs/audit/`. Turn problems into new specs.

## Output
Release checklist and smoke check result.

## Gate
**G4:** wait for an explicit yes before any deployment.

## Done when
Smoke checks pass, or the release is rolled back and the problem has a spec.
