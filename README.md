# json-cleanup-sprint

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/dawang-muse2026/json-cleanup-sprint/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/dawang-muse2026/json-cleanup-sprint/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

A Node.js 22 program (standard library only) that reads a JSON array of objects from stdin, keeps the first record for each id, sorts by ascending numeric id, preserves every field, and writes the resulting array to stdout.

Entry for the [JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88) competition on make.fun.

## How it works

`main.ts` is the entry program. When the grader runs it, it writes the solution program's source code to `entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`). The solution itself:

- reads the whole stdin with `fs.readFileSync(0, 'utf8')` and parses it once;
- makes a single pass over the records, indexing them in a `Map` keyed by `id`, so only the first record for each id survives (later duplicates, even with different data, are dropped);
- sorts the survivors with an explicit three-way numeric comparison, so negative and large safe-integer ids order numerically, not as strings;
- writes exactly the resulting JSON array to stdout, with no extra logging.

Empty input (`[]`) outputs `[]`.

## Run

```sh
# Generate the graded artifact (what the grader does):
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

# Run the solution program itself (extracted from out/entry.txt):
echo '[{"id":3,"name":"c"},{"id":1,"name":"a"},{"id":3,"name":"c2"}]' | node out/entry.txt
# [{"id":1,"name":"a"},{"id":3,"name":"c"}]
```

Requires Node.js 22.18+ (the grader runs Node 22.23.4). No dependencies.

## License

MIT — see [LICENSE](LICENSE).
