# Alyzande Video Engine

A programmatic engine for short, faceless, mathematically accurate technical explainer videos
(portrait 1080×1920, 30 fps), built with Remotion (React + SVG), with calculations done in Python and NumPy.

Status: **Phase 2 (design system) and Phase 3 (K-means maths) complete.** See `docs/ARCHITECTURE.md`.

## Requirements

| Tool | Version | Notes |
|---|---|---|
| Node.js | ≥ 18 (tested 22) | `node -v` |
| Python | ≥ 3.10 (tested 3.13) | NumPy for data; scikit-learn and pytest for tests only |
| Chrome | automatic | Remotion downloads its own headless Chrome on first render |

## Install

```bash
npm install
python3 -m pip install numpy scikit-learn pytest
```

## Everyday commands

```bash
npm run studio                 # live preview in your browser (scrub, play, inspect)
npm run math -- kmeans         # regenerate data/generated/kmeans.json from compute/edu/topics/kmeans.py
npm run test:math              # mathematical correctness tests (pytest, incl. sklearn cross-check)
npm test                       # TypeScript tests (geometry, accessibility tokens, determinism rules)
npm run typecheck

# Style frames (PNG) and the motion sample (MP4)
npx remotion still StyleFrame-assign out/stills/assign.png
npx remotion render MotionSample out/motion-sample.mp4
```

If Chrome cannot be downloaded (restricted networks), point Remotion at a local Chromium build with
`--browser-executable=/path/to/chrome-headless-shell`.

## Layout

```
compute/           Python: genuine calculations → data/generated/*.json
  edu/kmeans_core.py   Lloyd's algorithm with every iteration recorded, k-means++, elbow detection
  edu/topics/          one module per lesson (config + build())
  tests/               pytest correctness tests
data/generated/    committed JSON (checked for staleness by the tests)
i18n/{lang}/       all visible text and narration, per lesson
lessons/           lesson definitions (Phase 5)
public/fonts/      Manrope and JetBrains Mono (Latin, Latin-ext, Cyrillic, Greek), SIL OFL
src/
  design/          tokens.ts (the single place for colours, sizes, layout, motion) and fonts.ts
  animation/       deterministic frame-based primitives (progress, stagger, OKLab colour mix, seeded PRNG)
  engine/geometry/ Voronoi cells via half-plane clipping
  components/      chrome (Background, Branding, LessonRail, CategoryLabel, Title, Panel, Caption),
                   charts (ScatterPlot), markers, ui (Metric, Badge, StepCycle)
  compositions/    StyleFrame + MotionSample (Phase 2 sign-off); LessonVideo comes in Phase 5
tests/             vitest
docs/              architecture and decisions
```

## Principles

* **No invented numbers.** Every value on screen comes from `data/generated/*.json`, produced by tested Python.
* **Deterministic.** No `Math.random`, `Date` or CSS transitions in `src/` (enforced by a test). Any randomness is seeded.
* **Not colour alone.** Every data series has a colour **and** a shape. Text contrast is tested against WCAG AA.
* **Text is never hardcoded in components.** It comes from `i18n/{lang}/…json`.
* **British English** for the English source text (en-GB).

## Licences

Remotion is free for individuals and organisations of up to 3 people (https://www.remotion.dev/docs/license).
Fonts: SIL Open Font License 1.1 (see `public/fonts/OFL-*.txt`). NumPy and scikit-learn: BSD-3.
