# One Pound, One Perfect Banana Cake

[![make.fun · u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/real-aminmaghfuri/banana-cake-realmcfury/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/real-aminmaghfuri/banana-cake-realmcfury/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

Entry for make.fun bounty `u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5`
by @real-mcfury.

One pound each of flour, butter, sugar, eggs and very ripe bananas — a classic
banana cake with every amount in pounds and grams, timed steps, two variations
and three fail-proof tips, written for a beginner in under 1,000 characters.

## How it works

`main.ts` (Node 22, standard library only) writes the recipe text to
`/output/entry.txt` (`$MAKEFUN_OUTPUT_DIR` outside the grader). The text is
fixed, so the program is deterministic and makes no network request.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Verification

- Entry A-fixed: ONE-POUND BANANA CAKE — 987 characters / 1006 bytes,
  8 lines, no trailing newline — inside the 1–1000 character gate.
- `main.ts` (Node 22, standard library only). Run twice locally: exit 0 both
  times, output byte-identical
  (sha256 `94443adc183ad78da5dd56730fd122984e8a7975afa1c4a36cc6c7367d03f161`).
- Mika verdict: SIAP SUBMIT — candidate A wins the 3-way tournament 2–0
  (margin 2 over B and C); fix #1 (explicit preheat, +14 characters) applied
  and re-checked: preheat closes C's K1 edge and narrows its K2 edge, no
  regression (see `MIKA-REPORT.md` and `MIKA-REPORT-RECHECK.md`).
