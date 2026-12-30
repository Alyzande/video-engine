# Alyzande Video Engine

A programmatic engine for short, faceless, mathematically accurate technical explainer videos
(portrait 1080×1920, 30 fps), built with Remotion (React + SVG), with calculations done in Python and NumPy.

Status: **in production.** English: all 60 explainer videos made (4 posted, 4 scheduled on LinkedIn, 1 approved, 51 awaiting review). French, German and Russian: videos 1–16 made in each (5 scheduled on LinkedIn, the rest awaiting review). Everything is scheduled on LinkedIn up to 28 January 2027; posting dates in [deliverables/SCHEDULE.md](deliverables/SCHEDULE.md). Progress per video: [deliverables/README.md](deliverables/README.md); plan: [docs/CURRICULUM.md](docs/CURRICULUM.md); localisation: [docs/LOCALISATION.md](docs/LOCALISATION.md).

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

npm run check                  # everything: types, TS tests, maths tests, data freshness

# Review before rendering
npm run script -- kmeans en    # narration script + timing + caption checks → review/kmeans/en/script.md
npm run storyboard -- kmeans en  # one frame per cue → review/kmeans/en/contact-sheet.png
npm run preview                # half-resolution draft MP4

# Final outputs
npx remotion render kmeans-en out/kmeans-en.mp4   # full 1080×1920
npm run srt -- kmeans en       # subtitles → out/subtitles/kmeans-en.srt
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
  engine/          schema.ts (zod lesson schema), refs.ts ($data/$t references, locale numbers),
                   timeline.ts (cue → frame timing, caption chunks, SRT), animate.ts (set/tween/macros),
                   registry.tsx (element type → component, ComparisonGrid)
  compositions/    LessonVideo (the one generic composition), StyleFrame, BrandingOptions
  lessons.ts       lesson index (lesson + data + language files)
lessons/<id>/      language-neutral lesson definitions (scenes, cues, elements, actions)
scripts/           script report, storyboard, SRT export
review/            generated review material (script, contact sheet)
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

## How a lesson is defined

`lessons/kmeans/kmeans.lesson.json` lists scenes. Each scene has:

* **cues**: narration units (the text lives in `i18n/<lang>/kmeans.json`, so every language times itself)
* **elements**: visuals placed in slots (`sub`, `panel`, `panelHeaderLeft/Right`, `overlay`), with props that
  reference data (`"$data:kmeans.demo.iterations[0].assignments"`) or text (`"$t:axis.visits"`)
* **actions**: animations anchored to a cue (`"at": "s4.c1", "offset": 0.6, "dur": 1.8`) using `set`, `tween`
  or a macro (`recolour`, `moveCentroids`, `spawnCentroids`, `fadeIn`, `fadeOut`)

Spoken numbers use placeholders bound to data (`"vars": {"w": {"ref": "$data:…wcss", "format": "int"}}`),
so narration can never disagree with the maths, and numbers are formatted for each language (89.3 / 89,3).

## Narration

1. `npm run voiceover -- kmeans en` writes the recording script, the Google TTS script and `tts-input.json` to `review/kmeans/en/`.
2. Record the whole script in one take (pauses between lines), export a mono WAV.
3. `npm run split -- path/to/take.wav --lesson kmeans --lang en --voice alyzande` normalises loudness (-16 LUFS), finds the line breaks, and writes one clip per cue plus `manifest.json` to `public/audio/en/kmeans/alyzande/` and a report to `review/kmeans/en/split-alyzande.md`. Fixes go in `review/kmeans/en/split-alyzande.overrides.json` (`cut` ranges for fluffed lines, or forced `boundaries`).
4. Render `kmeans-en-alyzande` (or `kmeans-en-google`): the timeline now follows the real recording.

`public/audio/` is not committed (large WAVs); keep the original takes safe elsewhere.
