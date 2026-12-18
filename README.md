[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88) [![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/syarifuddin14okt-svg/make-fun-json-cleanup-01/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard) [![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/syarifuddin14okt-svg/make-fun-json-cleanup-01/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup Sprint: One Program, Perfect Output

The entry text is the source code of a Node.js 22 standard-library
program that reads a JSON array of objects from stdin, keeps the first
record for each id (one linear pass through a `Map`, so later duplicates
carrying different data are dropped), sorts the survivors by ascending
numeric id — comparing ids directly, so negatives and large safe
integers order numerically, never as strings — and writes exactly the
resulting JSON array to stdout with every field preserved. An empty
array returns an empty array. `main.ts` validates the source against
the 1-1000 character gate, writes it to `entry.txt`, and reads it back.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` by default; set `MAKEFUN_OUTPUT_DIR` to write
elsewhere, e.g. `MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts`. To run the
judged program itself: `node main.ts` writes it, then
`echo '[{"id":2},{"id":-1},{"id":2,"x":9}]' | node entry.txt`
prints `[{"id":-1},{"id":2}]`.
