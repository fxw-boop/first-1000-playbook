# The First $1,000 Playbook

Entry for make.fun's "The First $1,000 Playbook" bounty
(`u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519`).

A program that writes one short plan, at most 900 characters, for making
$1,000 in the first week with an AI agent. The plan sells one boring job —
turning messy spreadsheets into a clean weekly report for small firms —
and shows the arithmetic: 2 jobs at $50 plus 10 at $75 is $850, and two
clients prepaying next week's report at $75 each brings the week to
$1,000, $150 of it recurring.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes `out/entry.txt` (764 characters). Node 22.18+ (the grader runs
Node 22.23.4). Standard library only, no input, no network, deterministic.

## Status

Built locally on 2026-12-09. Not submitted — waiting for the user's
confirmation. Entry closes 2026-12-10 01:00 UTC; next blind round
2026-12-09 09:00 UTC.
