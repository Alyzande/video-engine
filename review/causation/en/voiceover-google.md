# Google Gemini TTS script — Correlation vs causation (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A council looks at its ninety library branches. The ones with more staff get more complaints: the correlation is zero point six nine. Should it cut staff? |
| 2 | `s2.c2` | Not so fast. Busy branches have more visitors, so they get more staff. And more visitors means more complaints. |
| 3 | `s2.c3` | Visits drive both. That's a confounder: a hidden factor behind both numbers, which makes them move together. |
| 4 | `s3.c4` | Compare branches with similar visitor numbers, and the picture flips: more staff, fewer complaints. |
| 5 | `s3.c5` | Count complaints per thousand visits, and the trend points down too. |
| 6 | `s3.c6` | A model that accounts for visits agrees: each extra member of staff means about one fewer complaint a month, not two more. |
| 7 | `s4.c7` | A model trained on staff alone would still predict complaints fairly well. Staff explains forty-seven percent of the differences between branches. |
| 8 | `s4.c8` | But predicting isn't the same as knowing what happens when you change something. Cut one member of staff, and that model expects two fewer complaints a month. In fact, there'd be about one more. |
| 9 | `s5.c9` | There are other traps too. The arrow can point the other way: complaints may be why staff were added. And compare enough things, and some will line up by pure chance. |
| 10 | `s6.c10` | The strongest test is a trial. Pick forty-five branches at random, and give each one an extra member of staff for three months. |
| 11 | `s6.c11` | Randomising breaks the link with visits: both halves average about three thousand two hundred visitors a week. So any difference comes from the staff. |
| 12 | `s6.c12` | Complaints at the branches with extra staff fell by about one a month, while the others stayed level. |
| 13 | `s7.c13` | Watch out: adjusting only removes the confounders you measured. Something you didn't record, like the age of a building, could still drive both. When a trial isn't possible, say clearly what you couldn't rule out. |
| 14 | `s8.c14` | Recap: correlation shows things move together. A hidden factor can drive both. Compare like with like. And a fair trial tells you what a change really does. |
| 15 | `s8.c15` | Follow for more machine learning, visualised. |
