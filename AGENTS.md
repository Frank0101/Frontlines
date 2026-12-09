# AGENTS.md

Instructions for AI agents (and humans) working on Frontlines, a browser game built with
Phaser 4, Vite and TypeScript.

## Workflow: ADR first, then code

This project follows an ADR-driven workflow. Decisions are agreed and written down
before any code is written.

1. **Discuss.** When the user asks questions or explores options, answer and discuss.
   Do not create or modify files, install packages or run setup while discussing.
2. **Draft an ADR.** When a decision takes shape, write it as a new ADR with status
   `Draft`. The user reviews it and asks for changes.
3. **Implement.** Only when the user explicitly says to proceed, set the ADR to
   `Accepted` and implement exactly what it describes, nothing more.
4. **Close.** Commit the code together with the ADR and reference it in the commit
   message (e.g. `Add save system (ADR-0002)`).

**Never write code that is not covered by an `Accepted` ADR and an explicit go-ahead
from the user.**

## Read the ADRs before writing code

Before changing any code, read the ADRs in [`docs/adr/`](docs/adr/) that concern the
area you are touching, and follow them. If the change you need would contradict an
`Accepted` ADR, stop and propose a new ADR that supersedes it instead of working around
it.

## ADR rules

- **Location and naming:** `docs/adr/NNNN-short-title.md`, numbered sequentially
  (`0001`, `0002`, …). Numbers are never reused.
- **Format:** Michael Nygard's: a title (`# ADR-NNNN: Title`), status and date, then
  `## Context`, `## Decision`, `## Consequences`.
- **Status:**
  - `Draft`: under discussion, can change freely.
  - `Accepted`: the user gave the go-ahead and it is being, or has been, implemented.
    An ADR that only documents decisions already implemented is `Accepted` from the
    start.
  - `Superseded by ADR-NNNN`: replaced by a later decision.
  - `Rejected`: discarded; add one line saying why, and keep the file.
- **Changes:** an `Accepted` ADR may be amended, after asking the user, only while its
  implementation is still in progress. Once the work is committed, the ADR is frozen:
  any change goes through a new ADR that supersedes it.

## Project conventions

See [ADR-0001](docs/adr/0001-project-foundation.md) for the full rationale.

- **Language:** everything written in the repository (code, comments, docs, ADRs, commit
  messages) is in English, even when the conversation with the user is not.
- **Branching:** commit directly on `master`. Create branches only when the user asks.
- **Commits and pushes:** only when the user asks.
- **Before committing:** run `npm run format` and make sure `npm run build` passes. Every
  push to `master` deploys to production
  (https://frank0101.github.io/Frontlines/).
- **Scenes:** work in logical 1280×720 coordinates (`GAME_WIDTH` × `GAME_HEIGHT`) and call
  `setupHiDpiCamera(this)` at the start of `create()`.
- **Assets:** files loaded by Phaser go in `public/`.

## Commands

```bash
npm run dev           # dev server at http://localhost:5173
npm run build         # type check + production build into dist/
npm run preview       # serve the production build locally
npm run format        # format everything with Prettier
npm run format:check  # check formatting without changing files
```
