# Ebb Tide

OpenSpec (`openspec/`) is the source of truth for behavior; project context is in `openspec/config.yaml`.

- Features and real decisions start as a change and are archived once built. Fixes and small styling tweaks need none; update the spec if behavior changes.
- Run OpenSpec with `npm run spec -- <command>`, for example `npm run spec -- validate --all --strict`.
- Anything that costs money, or could create a bill, needs the owner's explicit approval first.

## Shared standards and checklist
Before working here, read the private `standards` repo: `STANDARDS.md` (rules and the owner's preferences),
`PROJECTS.md` and `CHECKLIST.md`. If you cannot reach it, say so instead of guessing.
This project's own requirements are in `openspec/`. If the project departs from either, write it down here with
the reason and tell the owner.
