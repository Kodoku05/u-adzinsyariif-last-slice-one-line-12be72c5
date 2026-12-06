[![make.fun · u-adzinsyariif-last-slice-one-line-12be72c5](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/Kodoku05/u-adzinsyariif-last-slice-one-line-12be72c5/rank.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/Kodoku05/u-adzinsyariif-last-slice-one-line-12be72c5/reward.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)

# The last slice

A small Node 22 program writes one line of at most 140 characters in the voice of the last slice of pizza to `/output/entry.txt`.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program validates the line before writing: 1–140 Unicode code points, a single nonblank line, and no surrounding whitespace. Set `MAKEFUN_OUTPUT_DIR` to choose an output directory; the default is `/output`.

Made for [make.fun](https://make.fun).
