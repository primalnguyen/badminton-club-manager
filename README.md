# Badminton Manager (working title)

Football Manager-style club management, but badminton. You run a pro club.
Player base: 2000-2026, Vietnamese players included. FIFA-style ratings:
base rating + season modifier, prime years can exceed 100.

## Team
- Dong + friend: decisions, playtesting, merging PRs
- Muse: design lead, teacher, reviewer, research
- GPT: second coder (friend's AI)

## Start here
1. Read `DESIGN.md` (locked decisions) and `AGENTS.md` (rules for humans + AIs).
2. Pick a task from `TASKS.md`. One task = one branch = one PR.
3. Run locally: `npm install` then `npm run dev`.

## Plan pages
- Game plan: https://muse.ai/s/badminton-manager-game-plan-fxm6x0zfxnzjxjxp/G-LmlhH-bjJIefFO1VDBCI2bnz3t1x9jwQzp48ifHNs
- Legends ratings history: https://muse.ai/s/badminton-legends-ratings-history-axm6x0zfxqxx71m/bA0nysNWQZTdXCJcNaNpKBHtCntW0JiAO9ta9TLtwXM

## Stack
Vite + React + TypeScript, plain CSS, no backend. Sim engine = pure TS in
`src/engine/` (never import React there). Deploy: GitHub Pages.
