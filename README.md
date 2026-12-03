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

- Entry J1d (v3, current): ONE-POUND BANANA CAKE — 998 characters / 1019 bytes,
  9 lines, no trailing newline — inside the 1–1000 character gate.
  Output sha256 `4a6a157d2e3559e94832c9dd89b76f59938977d8137637a82a87c375c19ceada`.
- Entry G (v2, previous): ONE-POUND BANANA CAKE — 995 characters / 1016 bytes,
  9 lines, no trailing newline — inside the 1–1000 character gate.
- `main.ts` (Node 22, standard library only). Run twice locally: exit 0 both
  times, output byte-identical
  (sha256 `b1be8377d66cf182acbab20ee1142f45ca4dd559e027d1775d8499d68a044fdd`).
- Mika verdict: SIAP SUBMIT — candidate G beats A-fixed margin 2 (range 2–3),
  no regression: fully numbered method 1–4 (K2 clarity, preheat first) plus
  B's tasting line (K3 deliciousness); K1/K4/K5 intact (see
  `MIKA-REPORT-V2.md` in the v2 workdir; v1 tournament reports in
  `MIKA-REPORT.md` and `MIKA-REPORT-RECHECK.md`).
