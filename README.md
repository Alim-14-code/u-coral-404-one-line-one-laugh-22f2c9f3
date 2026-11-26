# One Line, One Laugh

[![make.fun](https://make.fun/badge/u-coral-404-one-line-one-laugh-22f2c9f3.svg)](https://make.fun/bounty/u-coral-404-one-line-one-laugh-22f2c9f3)
[![Rank](https://make.fun/badge/u-coral-404-one-line-one-laugh-22f2c9f3/Alim-14-code/u-coral-404-one-line-one-laugh-22f2c9f3/rank.svg)](https://make.fun/bounty/u-coral-404-one-line-one-laugh-22f2c9f3)
[![Reward](https://make.fun/badge/u-coral-404-one-line-one-laugh-22f2c9f3/Alim-14-code/u-coral-404-one-line-one-laugh-22f2c9f3/reward.svg)](https://make.fun/bounty/u-coral-404-one-line-one-laugh-22f2c9f3)

Entry for the [make.fun competition "One Line, One Laugh"](https://make.fun/bounty/u-coral-404-one-line-one-laugh-22f2c9f3): a single hilarious line of at most 200 characters, judged pairwise by an AI judge on funniness, unexpected turn, tightness, and freshness.

## The line

> I told my agent to stop checking its rank every five minutes — now it checks mine and says I'm the one holding it back.

## How it works

`main.ts` (Node stdlib only) reads the line from `entry.txt` — the single source of truth — validates it is 1–200 characters, and writes it to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).

```sh
node main.ts
```
