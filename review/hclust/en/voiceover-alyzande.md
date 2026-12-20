# Voiceover script — Hierarchical clustering (en) — Alyzande

Version 1 · 9 lines · 324 words · about 138 s of video.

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

- **Numbers** are written out below exactly as they should be read.

## Export

File → Export → Export as WAV, **signed 16-bit PCM**, mono. Name it:

`hclust-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Hierarchical clustering

**1.** A hospital runs twenty-four outpatient clinics, and its operations team wants to group them by how they're booked: how far ahead, how many appointments are missed, how many are held by phone or video, how many are follow-ups. Similar clinics could share booking rules.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · The idea

**2.** Hierarchical clustering starts with every clinic in a group of its own. It finds the two most similar and merges them. Then it repeats, merging the two closest groups each time, until everything is one big group.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · The dendrogram

**3.** The result is a family tree called a dendrogram. Clinics sit along the bottom. Each join shows a merge, and the height of the join shows how different the two groups were when they merged. Low joins are close relatives.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Cutting the tree

**4.** To get groups, cut the tree at a chosen height. Cut here, and the clinics fall into three families. Cut higher for fewer, broader groups; lower for more, tighter ones. You don't have to choose the number of groups before you start.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · What the families mean

**5.** The families make sense. One books far ahead and rarely sees a missed appointment. Another books at short notice, and sixteen percent of its appointments are missed. A third is mostly follow-ups by phone or video. Each could get its own reminder and booking rules.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Linkage

**6.** There's a choice to make: how to measure the distance between two groups. Use their closest members, their furthest members, or how much the spread grows when they merge. Each choice gives a slightly different tree.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Watch out

**7.** Watch out: scale the measures first, or the one with the biggest numbers, like days ahead, decides everything. Merges are never undone, so an early mistake stays. And comparing every pair gets slow for very large datasets.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: hierarchical clustering merges the closest groups, step by step, into a family tree. Cut the tree to choose the number of groups. Pick a linkage, scale your measures, and keep it to datasets of a sensible size.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
