# Cat's Out-of-Office

[![make.fun · u-geanvitor1-cat-s-out-of-office-aa7fccc5](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5?utm_source=github&utm_medium=readme&utm_campaign=u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![rank](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/Jihuayz/cat-out-of-office-line/rank.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![reward](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/Jihuayz/cat-out-of-office-line/reward.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5?utm_source=github&utm_medium=readme&utm_campaign=u-geanvitor1-cat-s-out-of-office-aa7fccc5)

The one-line out-of-office auto-reply a cat leaves while its human is on vacation. `main.ts` checks the line (single line, at most 200 characters, no links) and writes `entry.txt`.

## Run

Requires Node 22+ (standard library only, no dependencies, no network):

```sh
OUTPUT_DIR=/tmp/out-cat-out-of-office-line node main.ts  # writes entry.txt
```

The output directory defaults to `$OUTPUT_DIR`, then `$MAKEFUN_OUTPUT_DIR`, then `/output`.

## License

MIT — see [LICENSE](LICENSE).
