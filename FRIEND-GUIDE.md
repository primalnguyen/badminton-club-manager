# Friend Guide — Badminton Club Manager

You are the main coder. Dong is product/design lead with Muse. GPT is your coding partner.

## First session (30 min)
1. Open the repo: https://github.com/primalnguyen/badminton-club-manager
2. Read README.md, DESIGN.md, AGENTS.md, TASKS.md.
3. Give GPT this prompt:

> Read AGENTS.md and DESIGN.md from this repo. Explain the game back to me in 10 lines.
> Then take the first unchecked task in TASKS.md. Work on a branch named feat/<task>.
> Small PR only. Explain what you changed and how I test it.

4. Run locally: `npm install` then `npm run dev`. Screenshot what you see, send to Dong.

## Keywords (use these exact words with GPT)
- **MVP** smallest playable version | **sim engine** match-deciding code in src/engine/
- **state** game memory (squad, money, date) | **component** one UI building block
- **branch** safe copy to work in | **PR** request to merge into main
- **seeded RNG** same seed = same random result, bugs reproducible
- **chemistry (PCS)** pair compatibility 0-100 | **salary cap** squad cost limit
- **gacha / pity** pack opening / guaranteed elite after X packs
- **tick** one in-game day step (market prices, missions reset)

## Golden rules
1. One task = one branch = one PR. Never commit to main directly.
2. Engine code (src/engine/) never imports React.
3. No new libraries without Dong approving.
4. If design is unclear, ask Dong — do not invent.
5. A human merges every PR. Muse reviews.
