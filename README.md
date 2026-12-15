# Lantern Twins

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/WaterRainCat/lantern-twins/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/WaterRainCat/lantern-twins/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Two pictures, seven sneaky differences, one very smug cat.

**Lantern Twins** is a complete spot-the-difference game in plain static
files — no build step, no network, no libraries, no image assets. Every
scene is hand-drawn canvas art, rendered twice: once as the original and
once as its twin, with seven differences switched on. Click a difference
in either picture and it is ringed on both, with a counter of how many
remain.

## The three scenes

1. **Night Market** — lantern strings, two stalls, a crescent moon and a
   cat who may or may not be wearing a bow.
2. **Cat Café** — a rainy window, a clock that lies, cake cherries and a
   sleeping cat on a cushion.
3. **Rainy Garden** — a rainbow, a duck in a puddle and a cat under a
   very large umbrella.

Each scene hides more possible differences than the seven in play, and the
seven are shuffled every run, so replays are never quite the same hunt.

## How to play

- **Mouse:** click a difference in either picture.
- **Keyboard:** arrow keys move the ring on the twin, `Enter` guesses,
  `H` spends a hint, `R` restarts the level.
- Found differences earn points; wrong clicks and hints cost a few.
  Finish fast for a time bonus and up to three stars per scene.

## How to run

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `game/index.html` through any static file server. The hand-in
program is `main.ts` (Node 22): it copies `game/` and `screenshots/` to
`/output` and writes `dossier.json` with the vendored make.fun library.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — page, HUD and styles
- `game/src/scenes.js` — the three hand-drawn scenes and their differences
- `game/src/main.js` — game state, input, markers, hints, scoring
- `game/src/audio.js` — WebAudio chimes (no audio files)
- `vendor/makefun-game.ts` — make.fun dossier library, copied unchanged
- `screenshots/` — real renders of the game, one per scene plus the win card

MIT licensed. Original art, names and sounds throughout.
