# Voiceover script — DBSCAN (en) — Alyzande

Version 1 · 11 lines · 326 words · about 139 s of video.

## Before you press record

1. **Audacity settings:** Project Rate **48000 Hz**, recording channels **1 (Mono)**. Input level so your loudest words peak around **−12 dB** (the meter should never hit 0).
2. Quiet room, phone on silent, a glass of water. Soft furnishings help.
3. Microphone about a hand-span (15–20 cm) from your mouth, slightly off to the side.
4. Press record, then stay silent for **3 seconds** (room tone — the tool uses it to measure background noise).

## How to read it

- Read in **one take**, top to bottom, at a relaxed teaching pace.
- **⏸** means pause: **count two in your head** (about 1.5 s). The splitting tool cuts the recording at these pauses, so please don't skip them — and try not to pause that long mid-line.
- **⏸⏸** between scenes: pause a little longer (count three).
- **Mistake?** Stop, pause (count three), and say the **whole line again** from its start. Keep going. You can either delete the bad attempt in Audacity afterwards, or leave it and tell me the line number; I'll cut it out.
- Commas are breaths, not pauses.
- End with 3 seconds of silence, then stop.

## Pronunciation

- **K-means** — “kay-means”.
- **K** on its own — the letter “kay”.
- **Numbers** are written out below exactly as they should be read.

## Export

File → Export → Export as WAV, **signed 16-bit PCM**, mono. Name it:

`dbscan-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · DBSCAN

**1.** A council's highways team gets five hundred and fifty-six pothole reports a season, pinned on a map. It wants to find the hotspots, so crews can fix whole stretches of road, rather than chase one-off reports.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Not round blobs

**2.** K-means isn't a good fit here. You have to choose the number of clusters up front, it puts every report into a cluster, even the lonely ones, and it likes round blobs, while hotspots follow roads.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Look for crowds

**3.** DBSCAN looks for crowded places instead. It has two settings: a radius, and a minimum number of neighbours. A report with at least five others within two hundred and fifty metres is a core point: it's in a crowd.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Crowds link up

**4.** Core points that are close together link up into one cluster, and reports near a core point join it, so clusters can take any shape, like a stretch of road. Reports that are near no crowd are labelled noise.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · Pick the radius

**5.** The settings matter. Too small a radius, here fifty metres, and eighty-seven percent of reports are noise. Too big, at two kilometres, and fifty-nine percent of them merge into one cluster.  <sub>`s5.c5`</sub>

⏸

**6.** A k-distance plot, the distance from each report to its fifth nearest neighbour, in order, shows a bend that's a good place to start.  <sub>`s5.c6`</sub>

⏸⏸

### Scene 6 · Hotspots, ranked

**7.** Here, DBSCAN finds twelve hotspots, and flags twenty-seven percent of reports as one-offs. The biggest hotspot, sixty-six reports along one road, goes to the top of the list.  <sub>`s6.c7`</sub>

⏸⏸

### Scene 7 · One radius for everything

**8.** Watch out: one radius has to suit the whole map. At two hundred and fifty metres, the town's hotspots stay separate, but a quiet lane with eleven reports is all noise. At six hundred, the lane is found, but the whole town merges into one.  <sub>`s7.c8`</sub>

⏸

**9.** Variants like HDBSCAN handle varying density. And scale your features, so distance means the same in every direction.  <sub>`s7.c9`</sub>

⏸⏸

### Scene 8 · Recap

**10.** Recap: DBSCAN finds crowded regions of any shape, using a radius and a minimum number of neighbours, and labels the strays as noise. No need to choose the number of clusters, but choose the radius with care.  <sub>`s8.c10`</sub>

⏸

**11.** Follow for more machine learning, visualised.  <sub>`s8.c11`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
