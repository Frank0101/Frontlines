# ADR-0002: Make the development workflow discoverable in the repository

- **Status:** Draft on the proposal branch; accepted when the maintainer merges this PR.
- **Date:** 2026-12-17
- **Supersedes in part:** [ADR-0001](0001-project-foundation.md), only its direct-commit
  workflow. The game stack and deployment design remain unchanged.

## Context

The foundation records the stack and explains how to work through an ADR, but it
does not distinguish durable decisions from observable behaviour or routine fixes.
A new contributor should be able to start with a ticket and find the right
instructions without relying on a conversation. Since `master` deploys to Pages,
there should be a review point before changes reach it.

## Decision

Use the root [AGENTS.md](../../AGENTS.md) as the workflow entry point for humans and
agents. Keep architectural decisions in ADRs and behaviour in specs, and keep
temporary plans out of those records. Route changes through PR review. A single
`npm run check` runs formatting, type checking and the build both locally and in
PR CI; preview and player-facing checks still matter when behaviour changes.

We considered retaining an ADR for every change or importing a larger toolchain.
Neither is necessary to make this workflow discoverable in a small single-package
game.

## Consequences

The maintainer reviews documentation scope and test changes before merging. A
routine fix does not create new design paperwork. The existing Pages deployment
is unchanged. This PR adds a CI check, not a GitHub branch protection rule.
