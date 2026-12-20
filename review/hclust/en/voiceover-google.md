# Google Gemini TTS script — Hierarchical clustering (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A hospital runs twenty-four outpatient clinics, and its operations team wants to group them by how they're booked: how far ahead, how many appointments are missed, how many are held by phone or video, how many are follow-ups. Similar clinics could share booking rules. |
| 2 | `s2.c2` | Hierarchical clustering starts with every clinic in a group of its own. It finds the two most similar and merges them. Then it repeats, merging the two closest groups each time, until everything is one big group. |
| 3 | `s3.c3` | The result is a family tree called a dendrogram. Clinics sit along the bottom. Each join shows a merge, and the height of the join shows how different the two groups were when they merged. Low joins are close relatives. |
| 4 | `s4.c4` | To get groups, cut the tree at a chosen height. Cut here, and the clinics fall into three families. Cut higher for fewer, broader groups; lower for more, tighter ones. You don't have to choose the number of groups before you start. |
| 5 | `s5.c5` | The families make sense. One books far ahead and rarely sees a missed appointment. Another books at short notice, and sixteen percent of its appointments are missed. A third is mostly follow-ups by phone or video. Each could get its own reminder and booking rules. |
| 6 | `s6.c6` | There's a choice to make: how to measure the distance between two groups. Use their closest members, their furthest members, or how much the spread grows when they merge. Each choice gives a slightly different tree. |
| 7 | `s7.c7` | Watch out: scale the measures first, or the one with the biggest numbers, like days ahead, decides everything. Merges are never undone, so an early mistake stays. And comparing every pair gets slow for very large datasets. |
| 8 | `s8.c8` | Recap: hierarchical clustering merges the closest groups, step by step, into a family tree. Cut the tree to choose the number of groups. Pick a linkage, scale your measures, and keep it to datasets of a sensible size. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
