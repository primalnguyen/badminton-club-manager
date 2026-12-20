# Badminton Manager — Design Log

Started 2026-12-21. Dong + friend vibe-coding with Muse (lead/teacher) and Claude.

## Locked decisions

1. **Fantasy: Pro club.** Start managing a professional club with established players (not an academy of unknowns).
2. **Player ratings: base + year modifier (FIFA-style).** Each legend has a general base score, then a rating per era/year based on real performance history (BWF, ~1990–present).
   - Prime years can exceed 100 (e.g. Kento Momota 2019 = peak, 100+).
   - Aging and incidents lower the score (e.g. Momota after his 2020 car accident; older Lin Dan / Lee Chong Wei years rate below their primes, like 2015 vs 2026 Messi/Ronaldo).
3. **Stack (from research):** Vite + React + TypeScript, browser-first, no backend, localStorage/IndexedDB saves + JSON export, GitHub Pages deploy. Sim engine as pure TypeScript separate from UI.
4. **MVP scope:** ~12 players, men's + women's singles, 12-tournament season, rally-by-rally sim, training/fatigue, simple money, rankings, save/load. Doubles/mixed/transfers/team cups = v0.2+.

5. **Player base: 2000–2026.** Legends and players from 2000 through 2026, including Vietnamese players (e.g. Nguyễn Tiến Minh era to today).
6. **Team tools:** Muse (lead) + GPT (friend's second coder; friend has no Claude).

## Open questions (one at a time)

- Q2b: Starting season mechanic — pick any year 2000–2026 at game start, or one fixed start year?
- Real names vs fictional names for public launch (licensing) — prototype can use real legends privately.
- Platform, visual style, session length, roles split with friend, game name.

## Research tasks

- [x] BWF history 1990–present (done 2026-12-21): rating model = Base (career-prime anchor: Lin Dan 97, Lee Chong Wei 96, Axelsen 96, Momota 95, An Se-young 95, Marín 94, Tai Tzu-ying 94) + season modifier (-20 to +7), displayed 60–105; 100+ only for major title + season-long dominance. Examples: Lin Dan 2008 = 103, 2019 = 86; Lee capped 99 (no major gold), 2017 = 92; Momota 2019 = 101, 2021 post-accident = 88, 2024 = 80; Axelsen 2022 = 100; Marín 2016 = 99, 2019 ACL = 87; An Se-young 2024 = 99. Age plateau 25–28, then -1/-2/-3 per year; major injury -6 to -10; post-incident permanent base -3 to -5. Some recent-season claims (An 2025/26 titles) need verification on bwfbadminton.com before shipping.
