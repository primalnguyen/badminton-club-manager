# Badminton Club Manager — Design Log

Game name locked 2026-12-21: **Badminton Club Manager**. Repo: github.com/primalnguyen/badminton-club-manager

Started 2026-12-21. Dong + friend vibe-coding with Muse (lead/teacher) and GPT (friend has no Claude).

## Locked decisions

1. **Fantasy: Pro club.** Start managing a professional club with established players (not an academy of unknowns).
2. **Player ratings: base + year modifier (FIFA-style).** Each legend has a general base score, then a rating per era/year based on real performance history (BWF, ~1990–present).
   - Prime years can exceed 100 (e.g. Kento Momota 2019 = peak, 100+).
   - Aging and incidents lower the score (e.g. Momota after his 2020 car accident; older Lin Dan / Lee Chong Wei years rate below their primes, like 2015 vs 2026 Messi/Ronaldo).
3. **Stack (from research):** Vite + React + TypeScript, browser-first, no backend, localStorage/IndexedDB saves + JSON export, GitHub Pages deploy. Sim engine as pure TypeScript separate from UI.
4. **All five disciplines from day one** (Dong overrode singles-first, 2026-12-21): MS, WS, MD, WD, XD — because every real tournament has all five. User's club must field all five. A singles player CAN be put into doubles, but compatibility will be poor; in-game AI assistant warns about bad pair compatibility. Pair-chemistry system to be designed (front/back court roles, handedness, style clash, familiarity).

5. **Player base: 2000–2026.** Legends and players from 2000 through 2026, including Vietnamese players (e.g. Nguyễn Tiến Minh era to today).
6. **Team tools:** Muse (lead) + GPT (friend's second coder; friend has no Claude).
7. **Gacha economy: totally free game.** Premium currency is EARNED only — ranked competition, tasks, daily missions (no real-money purchase). Premium packs/pool are different/better than standard pool (featured legends, better rates). Era banners, season cards, duplicates -> training shards, pity guarantee.

8. **Pure PvE auto-battler** (2026-12-21): matches play automatically (FIFA Online 4 manager-mode style), AI vs AI. The user's job: market/trading, team building, upgrading cards/players. Ranked = PvE ladder vs AI clubs. No online PvP.

9. **Market: demand-driven simulated market** (FC Online-inspired, researched 2026-12-21): base price by rating/edition/scarcity, daily price tick from form + AI-club demand/supply, price band 0.70–1.60x base, ±8%/day cap, 12% sell tax (NOT FC Online's 40%), AI clubs list/buy, buy orders fill over ticks, scout alerts instead of sniping. Copy: salary/cost cap, team synergies, manager ladder, duplicates-as-progress. Avoid: enhancement gambling (use deterministic +0..+5 merge), price-fixing traps, inflation, AFK premium mining.

10. **Salary cap** (2026-12-21): every card has a cost; matchday squad (5 disciplines) must fit under cap. Forces choices, prevents five-legend squads.

11. **Visual style: Dark arena neon** (chosen from 3 generated mockups 2026-12-21): dark navy/black, neon cyan + lime, esports broadcast look.

12. **Roles & pace:** Friend is main coder (with GPT); Dong is product/design lead (with Muse) giving guidelines/keywords, reviewing, playtesting. Pace: a few evenings a week.

12b. **Time: Football Manager-style in-game days + small real daily login bonus** (2026-12-21, Dong took expert call). Continue/Next Day advances calendar, fixtures, market ticks, missions, aging. No real-time punishment.

13. **All era cards coexist in one collection** (Q13, 2026-12-21): no era-locked seasons and no fixed starting year. A Momota 2019 card can face Lin Dan 2008 and An Se-young 2024 in the same squad, balanced by the salary cap. The calendar is Season 1, Season 2, … for tournaments and ranked.

14. **Language: English first** (Q14, 2026-12-21). Vietnamese can come later as a language pack.

15. **First 5 minutes: tutorial + default starter squad** (Q15, 2026-12-21), FC Online-style. Proposed flow: name club/pick colours → starter squad covering all five disciplines (mostly 72–84, one ~88 captain) → guided first match (lineup, chemistry, salary cap) → auto-match with commentary → first coins/premium-currency rewards and first pack → market tutorial (buy a value pick, sell a duplicate) → free play.

16. **Choose your country, fictional world** (Q16, 2026-12-21): country choice gives identity/flavour and a country-flavoured starter squad, but never restricts the player — e.g. a USA user can buy Lin Dan in the marketplace like anyone else. Any country synergy is a small bonus, never a wall.

## Open questions (one at a time)

- Q17: Card art direction — A stylized illustration, B silhouette + colours, C photo-style AI art, or mix (A for legends, B for normal cards)? Three examples generated 2026-12-21; unanswered. Dong's position: the project is non-commercial and he wants to copy from BWF, accepting any strike risk himself. Muse's position: will not copy BWF photos/logos/assets; offers original art evoking era/kit/style + real names/ratings as data + links out to BWF. No agreement yet — do not treat either art style or asset source as locked.
- Real names vs fictional names for public launch (licensing) — prototype can use real legends privately.

## Research tasks

- [x] BWF history 1990–present (done 2026-12-21): rating model = Base (career-prime anchor: Lin Dan 97, Lee Chong Wei 96, Axelsen 96, Momota 95, An Se-young 95, Marín 94, Tai Tzu-ying 94) + season modifier (-20 to +7), displayed 60–105; 100+ only for major title + season-long dominance. Examples: Lin Dan 2008 = 103, 2019 = 86; Lee capped 99 (no major gold), 2017 = 92; Momota 2019 = 101, 2021 post-accident = 88, 2024 = 80; Axelsen 2022 = 100; Marín 2016 = 99, 2019 ACL = 87; An Se-young 2024 = 99. Age plateau 25–28, then -1/-2/-3 per year; major injury -6 to -10; post-incident permanent base -3 to -5. Some recent-season claims (An 2025/26 titles) need verification on bwfbadminton.com before shipping.

17. **Name: "Badminton Club Manager" is working title only** (decided 2026-12-26). Two other products already use the exact name (IncubusLab mobile management game, same genre; club-organizer tool on Product Hunt 13 Dec 2026). Keep it internally so repo/design/kickoff don't churn; pick a distinct public name before title screens/UI branding/store page/SEO. Brainstorm scheduled for next session.
18. **Public name locked: Smash Manager** (2026-12-26, Dong's pick over Feather Empire/Shuttle Empire/Rally Empire). No game found using exact name; generic for search vs SMASH Badminton app, so use subtitle "Smash Manager — Badminton Club Tycoon" in store/SEO contexts. Repo/working title stays badminton-club-manager internally.
19. **Card + gameplay art: flat vector chibi** (Q17 resolved 2026-12-26). Dong rejected realistic/stylized AI card art as "AI slop" and typography-only cards; he wants AI art with chibi characters featured in auto-battler gameplay. Chose A flat vector chibi (bold outlines, cel shading, dark arena neon) over 3D toy and anime chibi. Original chibi characters evoking era/kit/style; real names/ratings as data; no BWF asset copying.
20. **Court view: angled top-down** (Q19, 2026-12-26, Dong overrode side-view recommendation). All doubles positioning/chemistry visible; accept harder animation/depth sorting.
21. **Match presentation: highlight points only** (Q20, 2026-12-26). Animate game points/long rallies/smashes; fast-forward rest with score ticker (~60-90s/match).
22. **Launch roster: 120 cards** (Q22, 2026-12-26) incl. era variants and Vietnamese players.
23. **Rarity: 4 tiers Bronze/Silver/Gold/Legend** (Q23, 2026-12-26, Dong overrode 5-tier Prime Icon).
24. **Upgrading: training XP levels** (Q24, 2026-12-26, Dong overrode duplicate-merge). No duplicates needed to upgrade.
25. **Duplicates become training XP items** (Q25, 2026-12-26), XP by rarity.
26. **Platform: web first, mobile-friendly portrait browser game** (Q26, 2026-12-26). App wrap later if traction.
