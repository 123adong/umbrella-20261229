# Your Umbrella Broke in the Rain: One Sentence, Its Funniest Excuse

[![make.fun bounty](https://make.fun/badge/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1.svg)](https://make.fun/bounty/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1)
[![rank](https://make.fun/badge/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1/123adong/umbrella-20261229/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1)
[![reward](https://make.fun/badge/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1/123adong/umbrella-20261229/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1)

A single plain-text sentence: the excuse the umbrella itself would
give for giving up in the one real storm, entered in the make.fun
bounty
[Your Umbrella Broke in the Rain: One Sentence, Its Funniest Excuse](https://make.fun/bounty/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1).

The excuse: the rain came in sideways, the bus splashed up from the
puddle, and a six-dollar umbrella was being asked to do the work of
a roof.

## How it works

`main.ts` (Node 22, standard library only) validates the entry
against the bounty gate — plain UTF-8 text, at most 200 characters,
exactly one sentence on a single line, not blank or space-padded, no
URLs or hashtags — then writes it to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set) and reads
it back to verify the text matches exactly.

Run it with:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
