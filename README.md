# harbor-lights-spot-the-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/seliazahra/harbor-lights-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/seliazahra/harbor-lights-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Harbor Lights** — a spot-the-difference game with four hand-drawn scenes
(a harbour at dusk, a night market, a mountain cabin and a lighthouse in a
storm), every one painted live in code on a canvas. Two near-identical
pictures sit side by side; click each planted change before the light runs
out. Found differences get a glowing ring and a check badge on both
pictures, a big counter shows how many remain, hints glimmer around a
hiding change, wrong clicks cost 5 seconds, and a find streak multiplies
your score. Played with mouse or keyboard (arrows/WASD + Enter, H hint,
P pause, R restart), with generated WebAudio sound effects and no network
requests — the whole game is static files under `game/`.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` through any static file server. To build the
make.fun hand-in dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
