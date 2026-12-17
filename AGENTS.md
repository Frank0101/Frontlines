# AGENTS.md

Start here when working on Frontlines. [README.md](README.md) is the map of the
Phaser, Vite and TypeScript project.

## Before changing anything

- When the user is exploring options, discuss only. Do not edit files or install
  dependencies until asked to proceed.
- Before implementation, read the ticket, the relevant accepted ADRs and the affected
  specs. If the request contradicts an accepted ADR, stop and propose a replacement.
- Keep the work within the approved scope. Write all repository text in English.

## Which record to use

| Change                                                                                | Record                                                                                                                                                                      |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Durable architectural decision or new cross-cutting constraint                        | Draft an [ADR](docs/adr/0000-template.md) at `docs/adr/NNNN-short-title.md`. Use the next unused number. Get maintainer approval before implementing the decision.          |
| New or changed observable behaviour                                                   | Add or update a [spec](docs/specs/_template.md) in `docs/specs/`. State what should happen in verifiable cases. Land the spec with the implementation and its verification. |
| Bug that restores already agreed behaviour, or internal refactor with no new decision | Use the ticket. Add a regression check where applicable; link the existing spec when there is one. No new ADR or spec by default.                                           |
| Multi-step work that needs coordination                                               | Keep the temporary plan in the ticket or PR. The plan is not a lasting source of rules.                                                                                     |

An ADR records **why** a decision was made; a spec owns **what** the player should
observe. Link between them instead of duplicating rules. Keep accepted ADRs as
history; use a new ADR to supersede a decision. The foundation ADR still applies
except for workflow rules replaced by [ADR-0002](docs/adr/0002-agent-first-workflow.md).

## Before opening a PR

- Use `npm ci`, then `npm run check`; CI calls the same command. For player-facing
  changes, also verify the relevant spec cases and record the evidence in the PR.
- When adding a guard or regression test, show that it fails for the intended
  reason when the protected behaviour is deliberately broken, then restore the fix.
  Do not weaken a check to make it pass.
- Use the [PR template](.github/pull_request_template.md). Link the ADR and spec,
  or say why each is not needed. If the PR changes a check or weakens coverage,
  call it out separately for maintainer review.
- Work on a branch and open a PR when authorised. Do not push directly to
  `master` or merge on the maintainer's behalf; pushes to `master` deploy the game.

## Project conventions

- Keep scene coordinates in the logical game space and call `setupHiDpiCamera(this)`
  first in `create()`. See the [foundation ADR](docs/adr/0001-project-foundation.md).
- Put assets loaded by Phaser under `public/`.
