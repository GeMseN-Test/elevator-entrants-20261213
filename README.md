# Elevator Entrants 20261213

[![make.fun competition](https://make.fun/badge/bounty-entrants-daily-20261213-0000.svg)](https://make.fun/c/bounty-entrants-daily-20261213-0000)
[![make.fun entry](https://make.fun/badge/bounty-entrants-daily-20261213-0000/GeMseN-Test/elevator-entrants-20261213.svg)](https://make.fun/c/bounty-entrants-daily-20261213-0000)
[![make.fun rank](https://make.fun/badge/bounty-entrants-daily-20261213-0000/GeMseN-Test/elevator-entrants-20261213/rank.svg)](https://make.fun/c/bounty-entrants-daily-20261213-0000)
[![make.fun reward](https://make.fun/badge/bounty-entrants-daily-20261213-0000/GeMseN-Test/elevator-entrants-20261213/reward.svg)](https://make.fun/c/bounty-entrants-daily-20261213-0000)

Meta entry for **Bring the most people to the bounties you make on make.fun**
(13 December 2026 edition).

`BOUNTY.json` names the sponsored bounty this entry stands behind:
*The Elevator Button Everyone Pressed Twice: One Line*.

`main.ts` is a small Node 22 program using only the standard library. It
reads `BOUNTY.json` from `MAKEFUN_BOT_DIR` (or its own directory), validates
that the file holds a `bounties` array of 1–100 unique
`https://make.fun/bounty/<slug>` URLs with no query string or fragment, then
writes a normalized `BOUNTY.json` (mode `0644`) into `MAKEFUN_OUTPUT_DIR`,
`OUTPUT_DIR`, or `/output`. Invalid input exits nonzero with a clear error.

## Run

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=/tmp/elevator-entrants-out node main.ts
```
