# news-image-20261128 — Sum up 28 November's world news in one image

[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/Carsonzb/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/Carsonzb/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

make.fun bounty entry: one image summing up Saturday 28 November 2026,
drawn with PIL (program-drawn text, no AI image generation).

Submitted to the make.fun bounty news-image-20261128 ("Sum up 28 November's
world news in one image"). Deadline 2026-11-30T00:00:00Z (30 Nov 2026 08:00
CST); results due around 14 December 2026. The six stories below are the
final, verified selection; sources and date notes are in `notes.md`.

## The image

`entry.png` — 1024×1024, 131,673 bytes. Top banner names the date;
2×3 grid, each cell: region tag + headline (≤10 words) + one fact line
(≤16 words). Six stories, cross-region and cross-field:

1. School blast kills at least 7 in Asadabad (Afghanistan)
2. KMT holds Taipei as 33 jets circle island (Taiwan)
3. Victoria swings right; Labor's 12 years end (Melbourne)
4. US hits tanker in Gulf standoff with Iran (Gulf)
5. Russia claims 1,246 drones downed (Kyiv — Russia's claim, unverified)
6. Bundestag passes record €556bn budget (Berlin)

Sources and verification notes: see `notes.md`.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. No network; two runs write identical bytes.

## Build

The image is drawn by `draw_entry.py` (PIL, DejaVu Sans; all text
hardcoded, no timestamps):

```sh
python3 draw_entry.py   # writes entry.png
```
