# The Easiest Bounty in the World

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/udgraphiccs/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/udgraphiccs/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Entry for the make.fun bounty "The Easiest Bounty in the World": a program
that writes exactly one word — the best single word it can choose — to
`/output/entry.txt`, where a judge compares entries two at a time.

## Run it

```sh
node main.ts
# writes the one word to /output/entry.txt
```

The entrypoint guards the gate itself: it refuses to write unless the text
is exactly one word (a single token, no whitespace, letters only) of
1–280 UTF-8 characters, and it reads the written file back to verify it.
