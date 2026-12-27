# Smoke Detector Restaurant Review

[![make.fun · u-bryanphan-smoke-detector-restaurant-review-39152b5f](https://make.fun/badge/u-bryanphan-smoke-detector-restaurant-review-39152b5f.svg)](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-smoke-detector-restaurant-review-39152b5f)
[![rank](https://make.fun/badge/u-bryanphan-smoke-detector-restaurant-review-39152b5f/sura19/smokedetector-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-smoke-detector-restaurant-review-39152b5f)
[![reward](https://make.fun/badge/u-bryanphan-smoke-detector-restaurant-review-39152b5f/sura19/smokedetector-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-smoke-detector-restaurant-review-39152b5f)

A one-line restaurant review written by the kitchen smoke detector that
watched dinner burn.

## How it works

`main.ts` (Node standard library only, no network) holds the single review
line, checks it against the competition gate — exactly one line, 1–180
characters, not only whitespace, failing hard if violated — and writes it
plus a trailing newline to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (or
`/output` when that variable is unset).
