# Kit decisions

Decisions about the starter kit itself. Not read by default.

| ID | Title | Status | Summary |
|---|---|---|---|
| ADR-001 | [Stack-neutral template](001__stack-neutral-template.md) | Accepted | One GitHub template for all stacks. |
| ADR-002 | [Dependency-free scripts](002__dependency-free-scripts.md) | Accepted | Kit scripts need only Node and git. |
| ADR-003 | [Kit records kept apart](003__separate-kit-records.md) | Accepted | The kit's own decisions and approvals live under `.agents/`. |
| ADR-004 | [Commands written once](004__commands-written-once.md) | Accepted | CI reads commands from `rules.project.md`. |
| ADR-005 | [State changes on protected branches](005__state-changes-on-protected-branches.md) | Accepted | Claim by small pull request; set `done` inside the feature's pull request. |
| ADR-006 | [Upgrade ownership](006__upgrade-ownership.md) | Accepted | `.agents/kit-files.txt` lists everything an upgrade replaces. |
| ADR-007 | [Kit licence](007__kit-licence.md) | Accepted | The kit is proprietary to Wide Reach Media, for internal use. |
