# Technical Microlearning Video Engine: Phase 1 Architecture Proposal

Status: **DRAFT v2, decisions partly resolved (see §9)** · Scope: Phase 1 (references, architecture, decisions)

---

## 1. Reference analysis (Statsmaniaofficial screenshots)

### 1.1 What makes the reference work

| Technique observed | Where | How we reproduce it | Notes |
|---|---|---|---|
| Deep navy→indigo gradient with a purple bloom in one corner | every frame | Layered CSS `radial-gradient`s on a full-frame `<AbsoluteFill>` | Cheap to render. Bloom position can drift slowly, driven by frame number |
| Faint square grid (~40 px) | every frame | SVG `<pattern>` at 3–5 % opacity | Also used inside panels |
| Sparse "dust" particles / stars | background | Seeded PRNG positions, deterministic drift `x = x0 + v·frame` | No `Math.random()` at render time |
| Translucent rounded panel (≈4 % white fill, 1 px border at ≈10 %, radius ≈24 px) | chart container | `<div>` with rgba fill and border. **No `backdrop-filter`**: it is slow in headless Chrome and has nothing to blur | Also includes a coloured edge "reveal bar" (cyan bar in the intro frame) |
| Category pill: uppercase, wide letter-spacing, outlined, tinted fill | above title | `CategoryLabel` component | THE GOAL / INITIALIZE / REPEAT / CHOOSING K / IN PRACTICE: each section stage gets its own label |
| Two-tone heavy title ("K-Means **Clustering**") | title zone | `Title` with `{highlight}` spans | Accent word colour is tied to the meaning of the scene |
| Glowing points | scatter | Layered circles: solid core, then a radial-gradient halo. **Not** SVG `feGaussianBlur` per point (~60 filters per frame is slow) | Colour change is an interpolation in OKLCH or RGB per frame |
| Diamond centroid with halo and radiating tick marks | initialisation | `CentroidMarker` SVG | Ticks rotate/pulse at "spawn" |
| "+" crosshair at the true mean | objective | Marker variant | Distinguishes *mean* from *centroid estimate*: a nice teaching device |
| Spoke lines, point → centroid | assignment and convergence | `ScatterPlot` `connectors` layer, stroke-dashoffset reveal | Lines retract and re-grow on reassignment |
| Voronoi regions (dashed borders, tinted cells) and distance circles | convergence | Half-plane clipping of the plot rectangle (≈30 lines of TS, no dependency); recomputed each frame as centroids move | Deterministic, exact |
| HUD readouts "ITERATION 5", "Σd² 10.2" in monospace | panel corners | `Metric` component | Numbers come from the Python output, never typed by hand |
| Process pills "ASSIGN ⟲ UPDATE", "✓ CONVERGED" badge | iteration | `StepCycle` + `Badge` | Active step is highlighted with more than colour (fill and weight) |
| Small multiples K=1…6 with identical scaling | choosing K | `ComparisonGrid` of `ScatterPlot`s sharing one scale | |
| Elbow line chart, glowing markers, progressive draw | elbow | `LineChart` | The reference draws the line 1→3 and then markers only: we will draw the full line, then annotate |
| Icons instead of dots, named callouts ("Loyal regulars") | segmentation | `ScatterPlot` `marker: "person"` and `Callout` | Shape encoding: we will use it everywhere, not only here |
| Caption box: dark rounded rect, max 2 lines, centred under the panel, phrase-chunked | every frame | `Caption` driven by cue timings | Cross-fades about 4 frames between cues |
| Handle watermark pill, top right | every frame | `Branding` | |
| Vertical layout: title ≈ 18–28 %, panel ≈ 30–63 %, caption ≈ 64–70 %, bottom ≈ 25 % empty | every frame | `SafeArea` and layout tokens | Bottom quarter is left empty because platform UI (like, comment, caption, progress bar) covers it |

**Educational structure observed.** One idea per screen, with a label per stage (*Unsupervised learning → The goal → Initialize → Repeat → Choosing K → In practice*). Narration is chunked into captions of about 6–9 words. The same dataset persists across scenes, so the viewer tracks *one* set of points through the whole story. This is the strongest pattern to adopt.

**Weaknesses to improve on.**
1. Clusters are separated only by colour (cyan/pink/amber), which fails for colour-blind viewers and the brief forbids it. → Add **shape per cluster** (●, ▲, ■, ◆, …), and labels where space allows.
2. Some text is far below a legible size after LinkedIn compression (cheat-sheet reels). → Minimum font size and stroke-width tokens, checked automatically.
3. The elbow chart implies a crisp answer. → Our script says explicitly that the elbow can be ambiguous.

### 1.2 Original visual identity (proposal, needs your approval)

The aim is the same *genre* (dark technical dashboard), with a recognisably different signature:

| Element | Reference | Proposed |
|---|---|---|
| Background | Navy → purple, soft | **Deep lagoon ink** (`#061A1C` → `#0B2A2C`), with a Deep Lagoon `#0F6B6B` bloom with a cool cyan bloom. Grid is replaced by a **dot lattice** |
| Panel | Very rounded (≈24 px), soft glow | **Instrument panel**: 16 px radius, hairline border, **L-shaped corner brackets** (HUD look), header strip with a mono caption |
| Category label | Outlined pill | **Mono bracketed tag**: `[ 01 · UNSUPERVISED LEARNING ]` |
| Signature motif | none | **Lesson rail**: a thin progress bar at the top showing the stage (Hook · Idea · Goal · How · Tune · Use · Limits · Recap). Doubles as `ProgressIndicator` |
| Accent palette | Cyan / pink / amber | **Lagoon palette, adapted for dark video** (see §1.3) |
| Typography | Poppins-like geometric (no Cyrillic) | **Manrope** (headings/body, Latin + Cyrillic, OFL) and **JetBrains Mono** (numbers, HUD, OFL) |
| Captions | Dark box, centred | Same function, but a key-term word is highlighted in its colour-coded hue **and** in bold |

### 1.3 Palette: compromise between your lagoon palette and video legibility

Your palette is mid-to-light and low in saturation. That works on paper, but on a dark video it lacks punch, and on a light background the data points would not glow. The compromise keeps **your hues and roles**, puts them on a background derived from Deep Lagoon, and lifts only the two colours that fail on dark. Contrast ratios are measured against the background `#061A1C`.

| Role | Your colour | Video value | Contrast | Change |
|---|---|---|---|---|
| Background | Deep Lagoon `#0F6B6B` | `#061A1C` → `#0B2A2C` gradient; Deep Lagoon used for the bloom and panel borders | — | Darkened (as text or data it would reach only 2.9:1) |
| Primary text | Pool Mist `#E6F6F5` | unchanged | 16.1 | — |
| Title highlight / warm white | Travertine `#FFF7E8` | unchanged | 16.8 | — |
| Cluster 1 (●) and brand accent | Aqua Splash `#7FD8D6` | `#5FF0E8` for glowing data; original for UI | 12.9 | More saturated |
| Cluster 2 (▲) | Coral Glow `#E86A6A` | `#FF7F7A` | 7.3 | Lifted (the original is 5.7) |
| Cluster 3 (■) | Dusk Blue `#6A7BA2` | `#A3B3E6` | 8.7 | Lifted (the original is 4.2, too dull on dark) |
| Cluster 4 (◆) and warnings | Sunset Peach `#FFB48A` | `#FFC08A` | 11.2 | Slight lift |
| Cluster 5 (✚) / "signal" | (new) | Lime `#D7F27A` | 14.4 | Added for K ≥ 5 and highlights |

For K = 3, the order Aqua, Coral, Dusk Blue was chosen because it is the best-separated trio from your palette under simulated deuteranopia and protanopia (minimum ΔE 52 for normal vision, 21 for deutan, 30 for protan). Shapes provide the second channel regardless.

All values live in one `tokens.ts` file, so the whole identity can be re-themed in one place.

---

## 2. Is each technology in the proposed stack necessary?

| Technology | Verdict | Reasoning |
|---|---|---|
| React + TypeScript | **Keep** | Required by Remotion; types let us validate lesson data at build time |
| Remotion | **Keep**, but see §8 (licence) | Frame-deterministic, React-based, Studio preview, renders stills (thumbnails) and video, bundles its own FFmpeg |
| SVG | **Keep** | All charts are hand-built SVG. No D3 or chart library is needed: scales are about 20 lines of code |
| CSS | **Keep, minimal** | Inline style objects built from tokens. No Tailwind or CSS-in-JS dependency. CSS transitions/animations are **banned** (lint rule) |
| Python + NumPy | **Keep** | Genuine calculations, JSON export. NumPy is already installed here |
| scikit-learn | **Keep as a test/dev dependency only** | `sklearn.KMeans` doesn't expose per-iteration states, so Lloyd's algorithm is implemented in NumPy (about 40 lines) to capture every iteration. sklearn is then used in **tests** to cross-check that our final centroids and inertia match `KMeans(init=…, n_init=1, algorithm="lloyd")` |
| JSON | **Keep** | Lessons, i18n strings, generated math data, audio manifests |
| FFmpeg (system) | **Not needed separately** | Remotion ships FFmpeg. Loudness normalisation (EBU R128, −16 LUFS) can use `npx remotion ffmpeg`. A system ffmpeg exists in this container as a fallback |
| **zod** (added) | **Add** | Lesson schema validation. Remotion already uses zod for composition props |
| **KaTeX** (added, later) | **Add in Phase 4 only if needed** | `Equation` component. MIT licence, renders offline. K-means needs only one formula, which could be hand-set SVG text, so this can wait |
| **vitest / pytest** | **Add (dev)** | TS and Python tests |
| TTS engine | **Decision needed** (§9) | Local and free options exist, with trade-offs per language |

Not used: D3, chart libraries, Lottie, stock footage, AI video, avatars, cloud rendering (Remotion Lambda), forced-alignment models (unnecessary, see §5.3).

---

## 3. Architecture: separation of concerns

```
 lessons/kmeans.lesson.json ──┐       (structure, scenes, cue ids, visual actions; NO prose)
 i18n/{en,fr,de,ru}/kmeans.json ─┤    (all visible text + narration, per cue)
 math/topics/kmeans.py ──► data/generated/kmeans.json   (genuine states, language-independent)
 audio/{lang}/kmeans/*.wav ──► audio manifest (measured durations per cue)
                               │
                               ▼
                ┌──────────────────────────────┐
                │  TIMELINE RESOLVER (pure TS)  │  cue durations (audio, or a WPM estimate)
                │  lesson + lang → frame plan   │  → absolute frame for every cue and action
                └──────────────┬───────────────┘
                               ▼
  ┌──────────── LessonVideo (ONE generic composition, params: lessonId, lang) ────────────┐
  │  Background · Branding · LessonRail · SceneContainer[scene.layout]                    │
  │     └─ visual registry: "ScatterPlot" | "LineChart" | "ComparisonGrid" | ...          │
  │         props resolved from  "$data:kmeans.iterations[2].centroids" / "$t:s4.title"   │
  │  Caption track (from cues) · Narration <Audio> per cue                                │
  └────────────────────────────────────────────────────────────────────────────────────────┘
                               ▼
            render CLI → mp4 + .srt + thumbnail.png + render-record.json
```

**Key principle: animation is anchored to narration cues, not to seconds.** A visual action says "start when cue `s4.c2` begins, 0.3 s in, lasting 1.2 s". Because German narration may run 25 % longer than English, the resolver stretches each scene to its own language's audio, and the visuals stay in sync automatically. The mathematical states are shared across all four languages.

There is one Remotion composition, `LessonVideo`, registered once per (lesson, language) pair from the lesson index. No topic-specific compositions are written by hand.

---

## 4. Directory structure

```
video-engine/
├── README.md
├── package.json · tsconfig.json · remotion.config.ts · vitest.config.ts
├── pyproject.toml                     # numpy (runtime); scikit-learn, pytest (dev)
├── docs/
│   ├── ARCHITECTURE.md                # this file
│   ├── LESSON_SCHEMA.md               # generated from zod
│   ├── STYLE_GUIDE.md                 # writing, terminology, captions
│   └── REVIEW_CHECKLIST.md
├── src/
│   ├── Root.tsx                       # registers LessonVideo per lesson×lang
│   ├── compositions/LessonVideo.tsx   # the single generic composition
│   ├── design/                        # tokens.ts, palette.ts, typography.ts, layout.ts (safe areas)
│   ├── animation/                     # interpolate helpers, easings, draw(), reveal(), morph(), seeded prng
│   ├── components/
│   │   ├── chrome/                    # Background, Branding, Title, CategoryLabel, LessonRail, Caption, SceneContainer, Panel
│   │   ├── charts/                    # ScatterPlot, LineChart, ComparisonGrid (+ Distribution, Network… later)
│   │   ├── markers/                   # Point shapes, CentroidMarker, PersonIcon
│   │   └── ui/                        # Callout, Metric, Badge, StepCycle, SummaryCard
│   ├── engine/
│   │   ├── schema.ts                  # zod lesson schema
│   │   ├── loadLesson.ts              # lesson + i18n + data + audio manifest
│   │   ├── resolveRefs.ts             # "$data:" / "$t:" reference resolution
│   │   ├── timeline.ts                # cue → frame resolver
│   │   ├── registry.ts                # visual type name → component
│   │   └── geometry/voronoi.ts        # half-plane clipping
│   └── i18n/fonts.ts                  # local font loading (Latin + Cyrillic)
├── lessons/
│   ├── index.json                     # curriculum: 60 topics, ids, status
│   └── kmeans/kmeans.lesson.json
├── i18n/
│   ├── glossary.{en,fr,de,ru}.json    # approved terminology
│   └── {en,fr,de,ru}/kmeans.json      # every visible string + narration per cue + LinkedIn text
├── math/
│   ├── common/ (seeding, json export, schema version)
│   ├── topics/kmeans.py
│   └── tests/test_kmeans.py           # correctness and sklearn cross-check
├── data/generated/kmeans.json         # committed; regenerated by `npm run math`
├── audio/
│   ├── providers/                     # piper.ts / recorded.ts / … (pluggable)
│   └── {lang}/{lesson}/{cueId}.wav + manifest.json
├── public/fonts/                      # Manrope, JetBrains Mono (.woff2, OFL)
├── scripts/                           # CLI: math, narrate, check, preview, render, batch, thumbs, srt
├── tests/                             # vitest: schema, timeline, voronoi, i18n completeness, overflow
├── review/{lesson}/{lang}/            # approvals.json, contact sheets, QA reports
└── out/                               # (gitignored) videos/ thumbnails/ subtitles/ renders.json
```

---

## 5. Lesson configuration schema

### 5.1 Lesson definition (language-neutral)

```jsonc
{
  "id": "ml.unsupervised.kmeans",           // unique, stable
  "version": 3,                              // bump on any content change → invalidates approvals
  "category": "unsupervised",                // → i18n key for the label
  "difficulty": "intermediate",              // beginner | intermediate | advanced
  "prerequisites": ["stats.distance", "stats.mean"],
  "objectives": ["$t:obj.1", "$t:obj.2", "$t:obj.3"],
  "targetDurationSec": 90,
  "data": { "kmeans": "data/generated/kmeans.json" },
  "theme": { "accent": "mint" },
  "references": [{ "title": "Lloyd (1982), Least squares quantization in PCM", "url": "…" }],
  "thumbnail": { "scene": "s2", "atCue": "s2.c2", "titleKey": "thumb.title" },
  "scenes": [
    {
      "id": "s4",
      "stage": "mechanism",                  // hook|definition|principle|mechanism|configuration|application|limitations|summary
      "layout": "title-panel-caption",
      "labelKey": "s4.label", "titleKey": "s4.title",
      "cues": ["s4.c1", "s4.c2", "s4.c3"],   // narration and caption units (text lives in i18n)
      "padAfterSec": 0.4,
      "visual": {
        "type": "ScatterPlot",
        "props": {
          "points": "$data:kmeans.points",
          "centroids": "$data:kmeans.iterations[0].centroids",
          "assignment": "$data:kmeans.iterations[0].assignments",
          "domain": "$data:kmeans.domain"
        }
      },
      "actions": [
        { "at": "s4.c1", "offset": 0.2, "dur": 1.5, "do": "drawConnectors", "args": { "stagger": 0.02 } },
        { "at": "s4.c2", "offset": 0.0, "dur": 1.0, "do": "colourByAssignment" },
        { "at": "s4.c3", "offset": 0.3, "dur": 0.8, "do": "highlight", "args": { "points": "$data:kmeans.notable.boundaryPoint" } }
      ]
    }
  ]
}
```

### 5.2 Language file (`i18n/en/kmeans.json`)

```jsonc
{
  "title": "K-Means Clustering",
  "titleHighlight": "Clustering",
  "s4.label": "Assign", "s4.title": "Nearest centroid wins",
  "s4.c1": { "say": "Each point measures its distance to every centroid…",
             "caption": "Each point measures its distance to every centroid",  // optional: defaults to `say`
             "emphasis": ["centroid"] },
  "axis.visits": "Visits per month",
  "linkedin.post": "…",
  "thumb.title": "How K-Means finds groups"
}
```

`say` can differ from `caption` (for example, the spoken "sigma d squared" is shown as "Σd²"). That also gives control over TTS pronunciation.

### 5.3 Timing and captions

* Each cue is synthesised (or recorded) **as its own audio file**, and its duration is measured. Caption timing is therefore exact by construction, without speech recognition or forced alignment.
* Long cues are split into caption lines at word boundaries, with timing proportional to character count inside the cue. Limits: ≤ 2 lines, ≤ 42 characters per line, ≤ 17 characters per second.
* Before audio exists, durations are estimated from words-per-minute per language (EN 160, FR 165, DE 145, RU 140, tunable), so previews work from day one.
* SRT export is a pure function of the resolved timeline, so it is guaranteed to match the burned-in captions.

### 5.4 Validation

The zod schema validates structure. A cross-reference checker confirms that every `$t:` key exists in **all** enabled languages, every `$data:` path resolves, cue ids are unique, every action anchors to a cue in the same scene, and the stages appear in order.

---

## 6. Component specifications (PoC set only)

All components are **pure functions of `frame` plus props**, use no internal state or effects, and take their colours and sizes from tokens.

| Component | Key props | Animatable behaviours (driven by `actions`) |
|---|---|---|
| `ScatterPlot` | `points[]`, `domain`, `assignment[]`, `centroids[]`, `prevCentroids[]`, `marker` (`dot`/`person`), `shapeByCluster`, `axes`, `grid`, `labels` | `revealPoints` (staggered fade/scale), `colourByAssignment` (colour **and** shape morph), `spawnCentroids`, `drawConnectors`, `moveCentroids` (prev → next, with motion trail), `showVoronoi`, `showRadii`, `highlight`, `dim` |
| `LineChart` | `series[{id, points, labelKey}]`, axes, `referenceLines`, `annotations`, `band` | `drawLine` (stroke-dashoffset), `revealMarkers`, `highlightPoint`, `annotate` |
| `ComparisonGrid` | `rows`, `cols`, `cells[{headingKey, visual}]`, `sharedScale` | `revealSequential(stagger)` or `revealAll` |
| `Title` / `CategoryLabel` / `LessonRail` | i18n keys, stage | text reveal (word stagger), stage transition |
| `Caption` | resolved cues | cue cross-fade, emphasis styling |
| `Metric` | `labelKey`, `value`, `format`, `prev` | count-up / roll between real values |
| `Badge` / `StepCycle` | steps, `active` | activate, pulse once |
| `Callout` | anchor (data coordinates), `textKey`, side | pop in with leader line |
| `SummaryCard` | bullet keys | sequential reveal |
| `Background` / `Branding` / `Panel` / `SceneContainer` | theme | slow deterministic ambient motion |

Animation primitives (`src/animation`): `progress(frame, start, dur, easing)`, `fade`, `draw`, `morphPoint`, `lerpColour` (OKLab), `stagger(i, n, spread)`, `typeReveal`, and `mulberry32(seed)` for any randomness.

---

## 7. Mathematical module (K-means)

`math/topics/kmeans.py`, run by `npm run math -- kmeans`. It is deterministic given `seed`.

Exported JSON (`schemaVersion`, `seed`, `generator` parameters, numpy version):

* `points` (n×2), `trueLabels` (for reference only, never shown as "the answer")
* `init`: method (`random` or `kmeans++`) and initial centroids
* `iterations[]`: `{centroids, assignments, wcss, perClusterWcss, changedCount, centroidShift}` for every step, through convergence
* `converged`, `iterationsToConverge`, `tolerance`
* `kSweep[k=1..8]`: final centroids, assignments, WCSS (best of `n_init` seeded runs)
* `elbow`: WCSS series, first/second differences, a **heuristic** elbow by the kneedle method, flagged `confidence: "clear" | "ambiguous"`
* `segmentation`: separate dataset (visits/month, spend/visit), raw and **standardised** results (also feeds the "feature scaling" limitation scene)
* `domain`: nice-rounded axis bounds

**Tests** (`pytest`): WCSS is non-increasing over iterations; each assignment is the true argmin distance; each centroid equals the mean of its assigned points; the final state matches sklearn Lloyd for the same init to 1e-9; WCSS(k) is non-increasing for the best-of-n sweep; and the output is byte-identical across two runs with the same seed.

The demo seed is chosen so that convergence takes several visible iterations (for example, an unlucky "random" initialisation with two centroids starting close together, as in your reference). That is legitimate as long as the states are genuine. The script will say that the start is random here and that practical libraries use k-means++.

---

## 8. Licensing considerations

| Item | Licence | Implication |
|---|---|---|
| **Remotion** | Remotion License: free for individuals, non-profits and **companies of up to 3 people**; larger organisations need a paid Company License | **Please confirm your situation** (§9). If paid licensing is unacceptable, the fallback is Motion Canvas (MIT), at the cost of a rewrite of the rendering layer and a weaker headless render story |
| React, zod, KaTeX, vitest | MIT | No issues |
| NumPy / scikit-learn | BSD-3 | No issues |
| Manrope, JetBrains Mono | SIL OFL 1.1 | Free to embed in videos. Ship the licence file |
| FFmpeg (bundled) | LGPL build | Fine for local use |
| TTS voices | **Varies per voice model**: the engine licence ≠ the voice dataset licence | Each voice is checked individually before adoption. Some popular multilingual models (for example, XTTS-v2 under the Coqui Public Model License) are **non-commercial**, so they are unsuitable if the videos promote a business |
| Reference account | — | Only techniques are borrowed. No layouts are copied pixel for pixel, and no logo, handle, palette or wording is reused |
| Synthetic data | Our own | No dataset licensing issue |

---

## 9. Decisions

| # | Decision | Status |
|---|---|---|
| 1 | Brand | **Resolved:** personal brand, name **Alyzande**. No logo; the name appears as a watermark |
| 2 | Visual identity | **Resolved in direction:** your lagoon palette adapted for dark video (§1.3). Final sign-off happens on the style-frame still |
| 3 | Duration | **Resolved:** 90–120 s |
| 4 | Narration | **Resolved (revised 13/12):** Google Gemini TTS only (see #17). Own-voice recording was tried (K-means draft) and dropped: too much work per video. The one-take splitter (`audio/split_take.py`) stays in the repo in case a recorded voice is wanted later |
| 5 | Remotion licence | **Resolved:** the free licence covers individuals, including commercial use, so a personal brand qualifies. Revisit only if this becomes work for an employer of 4 or more people |
| 6 | UK English spelling | **Resolved:** en-GB for now; recheck if the videos gain interest outside the UK |
| 7 | FR/DE/RU review | **Resolved:** you review. Mitigation: a technical **glossary per language**, with standard terms sourced from scikit-learn's localised docs and academic usage, flagged for your approval, plus a back-translation report |
| 8 | Background music | **Resolved:** none |
| 9 | Watermark | **Resolved (revised 13/12):** plain "Alyzande" wordmark in the heading typeface (Manrope ExtraBold, title tracking), top right, no mark or capsule. Replaces the Cormorant script + arc icon, which looked stuck on |
| 10 | "Illustrative/synthetic data" tag | **Resolved:** shown only when the numbers have a strong chance of being misunderstood as real (e.g. sector application videos that name a bank or retailer type). Not on theory videos, where brief thought makes it clear |
| 11 | Topic order | **Resolved:** publishing order mixed across areas. Next three after K-means: linear regression, gradient descent, precision/recall |
| 12 | Deep learning | **Resolved:** reduced to 5 topics; experiment tracking folded into pipelines |
| 13 | Application videos | **Resolved:** practical and sector-specific. In the main 60: banking card fraud detection; wholesale/warehouse customer churn; fashion retail store demand forecasting; lending credit scoring. Companion series: manufacturing predictive maintenance; insurance claims email triage; NHS scan screening support; online grocery recommendations |
| 14 | Code | **Resolved (option C):** each topic gets an explainer (type 1); selected topics also get a separate code-along video (type 2: visualisation above, synchronised code below, our own style). Language coverage of code-alongs still open |
| 15 | Length | **Resolved:** longer than the 90–120 s target is fine; the script sets the length (K-means: 2:04 Alyzande's voice, ~2:20 Google voice) |
| 17 | Google voice | **Resolved:** Gemini TTS (`gemini-3.8-flash-tts`, Gemini API key via network secret), library voice `en-gb-tutor-13`. Whole script generated in **one request** and split at `[long pause]` breaks (~30 s, same token cost as per-line, more natural flow); falls back to one request per line if the split looks wrong. Custom AI Studio voices (`voice_…` ids) also work |
| 18 | Production order | **Resolved:** make every topic in English first; French, German and Russian versions (with the glossary) come after the English series |
| 16 | Manager sub-series | **Agreed in principle:** short videos on the *practical business application* of each idea, in terms a less technical manager clicks with (e.g. "when should my shop start selling winter jumpers?" for demand forecasting). Not sales material and not employer material: Alyzande-branded, personal LinkedIn only, 9:16, English. Four beats: a concrete business question → what the model does (one visual reused from the explainer) → what the answer is worth and the trade-off → what it needs (data, a decision owner). No equations; "illustrative data" tag on £ figures that could be read as real; no guaranteed-return claims. Candidate questions: which customers are alike; when to start selling winter stock; who is about to stop ordering; catching fraud without blocking good customers; is my data ready; using AI responsibly; does this need ML or an off-the-shelf tool. Each made right after its matching explainer |

**Version control and delivery:** everything lives on GitHub (Alyzande/video-engine), including scripts for review (`docs/scripts/`) and approved final files (`deliverables/`). Google Drive is no longer used. Drafts are shared in the chat.

## 10. Development milestones (with acceptance criteria)

| Phase | Deliverable | Done when |
|---|---|---|
| 1 | This document | You approve, or amend §9 |
| 2 | Remotion scaffold, tokens, fonts, Background/Panel/Title/Label/Caption/Rail, `LessonVideo` shell | **Style-frame PNG** approved; Studio runs; lint bans CSS transitions and `Math.random` |
| 3 | `kmeans.py` + JSON + pytest | All correctness tests pass; sklearn cross-check passes; repeated runs give byte-identical output |
| 4 | ScatterPlot, LineChart, ComparisonGrid, Metric, Badge/StepCycle, Callout, Voronoi | vitest unit tests; one storybook-style "component gallery" composition |
| 5 | Schema, loader, timeline resolver, scenes 1–5 with estimated timing | Low-resolution preview MP4 plus a contact sheet (one still per cue) |
| 6 | Scenes 6–10, full English video with captions | Complete muted preview; automated QA report is clean |
| 7 | Narration provider, audio manifest, loudness normalisation, SRT, thumbnail | Final 1080×1920 30 fps MP4, SRT and PNG; **your approval** recorded |
| 8 | FR/DE/RU language files, glossary, Cyrillic check, per-language timing | Four renders from the same math data; overflow checks pass in every language |
| 9 | Batch CLI (one/all languages/all topics), resumable renders, `renders.json` status; DistributionChart, NetworkGraph, Matrix, DecisionTree, Equation | Killing a batch midway and re-running resumes it; renders are skipped when their input hash is unchanged |
| 10 | Remaining curriculum topics, a few at a time | Per-topic approval workflow |

---

## 11. Quality assurance and human-in-the-loop

**Approval gates** live in `review/{lesson}/{lang}/approvals.json`: `script → math → storyboard (contact sheet) → preview → final`. Each approval records the **content hash** of its inputs. If a script, data or lesson file changes, the affected approvals are automatically invalidated, and `render --final` refuses to run without a valid approval chain (an `--force` flag exists for drafts).

**Automated checks** (`npm run check -- kmeans --lang de`):
* Schema and cross-reference validation; i18n completeness across languages
* **Text overflow**: every text node is measured with the loaded font (`@remotion/layout-utils` `measureText`) against its box, in every language
* Caption limits: characters per line, lines, characters per second, minimum display time
* Contrast: WCAG AA for every token colour pair actually used; minimum font size (≥ 28 px) and stroke width (≥ 3 px) to survive compression
* Safe area: nothing essential in the bottom 22 %, the top 8 %, or the right 10 % of the frame (platform UI)
* Glossary: approved term used for each concept per language
* Math: pytest results embedded in the report

**Inspection tools**: Remotion Studio (live scrubbing, props editable); per-cue contact sheet; half-resolution draft render (`--scale 0.5 --crf 28`) before any full render; render of an individual scene (`--scene s5`).

---

## 12. Technical risks and mitigations

| Risk | Mitigation |
|---|---|
| Glow effects make rendering slow (≈3,000 frames × SVG filters) | Gradient-halo technique instead of blur filters; concurrency set to CPU count; profile in Phase 4 |
| Non-determinism (fonts loading late, `Math.random`, CSS transitions) | Local fonts with `delayRender`; seeded PRNG; lint rules; a frame-hash regression test on selected frames |
| Translated text overflows (DE about +30 %, RU long words) | Measured-overflow check per language; `fitText` with a minimum size floor; layouts reserve headroom |
| TTS quality or prosody weak in some languages | Pluggable providers per language; `say` ≠ `caption` for pronunciation fixes; human recording fallback |
| Pretty visuals tempt adjusting the numbers | Rule: visuals only *map* data (scales); there is no code path to edit values in TS. Tests assert the rendered HUD numbers equal the JSON values |
| Elbow method oversold | Kneedle confidence flag; the script states the ambiguity; optional silhouette score in the data for a future scene |
| The chosen "random" init looks contrived | Disclosed as a seeded random start; k-means++ mentioned in the narration |
| LinkedIn compression blurs thin lines and small text | Size floors in tokens; preview the export through a re-encode at LinkedIn-like bitrate |
| Remotion licence or headless Chrome issues in CI | Clarify the licence early; a pre-installed Chromium is available here and Remotion can point at it |
| Scope creep toward 60 topics too early | Phase gates; the component library grows only when a topic needs it |

---

## 13. Environment check (this container)

Node 22, npm 10, Python 3.13 and NumPy are present, and system FFmpeg is available, on 4 CPUs and 15 GB RAM. scikit-learn is not installed yet (it will be added as a dev dependency). Rendering about 100 s at 1080×1920 locally should take a few minutes per language on similar hardware.
