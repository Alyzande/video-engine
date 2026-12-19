# Google Gemini TTS script — DBSCAN (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A council's highways team gets five hundred and fifty-six pothole reports a season, pinned on a map. It wants to find the hotspots, so crews can fix whole stretches of road, rather than chase one-off reports. |
| 2 | `s2.c2` | K-means isn't a good fit here. You have to choose the number of clusters up front, it puts every report into a cluster, even the lonely ones, and it likes round blobs, while hotspots follow roads. |
| 3 | `s3.c3` | DBSCAN looks for crowded places instead. It has two settings: a radius, and a minimum number of neighbours. A report with at least five others within two hundred and fifty metres is a core point: it's in a crowd. |
| 4 | `s4.c4` | Core points that are close together link up into one cluster, and reports near a core point join it, so clusters can take any shape, like a stretch of road. Reports that are near no crowd are labelled noise. |
| 5 | `s5.c5` | The settings matter. Too small a radius, here fifty metres, and eighty-seven percent of reports are noise. Too big, at two kilometres, and fifty-nine percent of them merge into one cluster. |
| 6 | `s5.c6` | A k-distance plot, the distance from each report to its fifth nearest neighbour, in order, shows a bend that's a good place to start. |
| 7 | `s6.c7` | Here, DBSCAN finds twelve hotspots, and flags twenty-seven percent of reports as one-offs. The biggest hotspot, sixty-six reports along one road, goes to the top of the list. |
| 8 | `s7.c8` | Watch out: one radius has to suit the whole map. At two hundred and fifty metres, the town's hotspots stay separate, but a quiet lane with eleven reports is all noise. At six hundred, the lane is found, but the whole town merges into one. |
| 9 | `s7.c9` | Variants like HDBSCAN handle varying density. And scale your features, so distance means the same in every direction. |
| 10 | `s8.c10` | Recap: DBSCAN finds crowded regions of any shape, using a radius and a minimum number of neighbours, and labels the strays as noise. No need to choose the number of clusters, but choose the radius with care. |
| 11 | `s8.c11` | Follow for more machine learning, visualised. |
