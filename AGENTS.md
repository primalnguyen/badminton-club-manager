# AGENTS.md — Badminton Manager (shared instructions for Muse, GPT, and humans)

> Put this file in the root of the game repo. Every AI agent and human reads it before working.

## The game
Football Manager-style club management, but badminton. You run a pro club.
Players have a base rating + year/era modifier (FIFA-style); prime years can exceed 100.
Design decisions live in `DESIGN.md` — if this file and DESIGN.md disagree, DESIGN.md wins.

## Stack
- Vite + React + TypeScript, plain CSS. No backend, no router (state-based tabs).
- Sim engine = pure TypeScript functions in `src/engine/`, never import React there.
- UI in `src/ui/`. Shared types in `src/types.ts` — change only via a joint PR both humans approve.
- Saves: localStorage for MVP + JSON export/import from day one.
- Deploy: GitHub Pages via GitHub Actions on push to `main`.

## Rules for agents
1. One task = one branch = one PR. Branch names: `feat/<short-name>`, `fix/<short-name>`.
2. Never commit directly to `main`. Never force-push. Never delete files you didn't create.
3. Small PRs: one feature or fix. Explain in the PR: what changed, how to test it, screenshots for UI.
4. Engine code must be deterministic with a seeded RNG (same seed = same result) so bugs are reproducible.
5. No new libraries without a human approving in the PR description.
6. Fictional names for public builds; real legend names only in private prototype data files marked `PRIVATE`.
7. If a task is ambiguous, ask the human — do not invent game design.

## Roles
- Muse: design lead, teacher, reviewer, research.
- GPT: second coder, implementation tasks from the task list.
- Dong + friend: decisions, playtesting, merging PRs. A human merges every PR.

## How to test before opening a PR
- `npm run dev` — game loads, no console errors.
- Engine changes: run the balance harness (1,000 simulated matches) and paste the summary in the PR.
