# Naming and code style

Test for every name: a new team member can guess what is inside without opening it. Owned by the kit.

## Files and folders
- Lowercase words joined by hyphens: `reset-password`, not `rstPwd` or `ResetPassword2`.
- Spell words out: `property-manager`, not `pm`. Short forms every developer knows are fine: `adr`, `api`, `auth`, `db`, `docs`, `lib`, `ops`, `src`, `ui`.
- The stack's own rules win where they differ (React component files, framework route files). Record exceptions in `rules.project.md`.
- A double underscore separates an ID or date from a name: `001__signin.md`, `2026-12-22__fahad.md`. Skill folders use hyphens only: `01-requirements`.
- Group code by feature, not by file type, and reuse the spec's name: spec `001__signin` lives in `src/features/signin/`.
- Code used by two or more features goes in `src/shared/`.
- Banned names: `utils`, `helpers`, `misc`, `common`, `temp`, `new`, `final`, `v2`. Name the purpose: `format-currency`, not `utils`.
- If a folder needs a README to explain why it exists, rename the folder first.

## Names in code
- Full words. Functions start with a verb: `sendResetEmail`.
- Booleans read as a question: `isExpired`, `hasAccess`.
- Include units: `timeoutSeconds`.
- One word per concept across the project. Do not mix `user`, `member` and `account` for the same thing.
- Test names state the behaviour: `rejects an expired reset link`.
- Branches `feat/001-signin`, commits `feat(001): add sign-in form`.
- Refer to decisions as `ADR-001` so they are not confused with spec `001`.

## Code a person can fix by hand
- Write the plain version. No clever one-liners, nested ternaries, hidden side effects or language tricks.
- One function does one job. Aim for under 40 lines per function, 300 per file and 3 levels of nesting.
- Return early instead of nesting.
- Follow SOLID, but add an interface, layer or pattern only when there is a real second use today.
- Three similar lines beat a wrong abstraction.
- Keep business rules out of UI, route and database code, so each rule is in one place.
- No unexplained numbers or strings: give them a named constant.
- Never swallow an error. Messages say what failed and what to check next.

## Comments
- Default is none. If code needs a comment to say *what* it does, rename or simplify it.
- Allowed: *why* something surprising is there, a workaround with its link, a legal or security reason, or public API docs the types cannot express.
- Never: commented-out code, change history, section banners, or `TODO` without a spec number.
