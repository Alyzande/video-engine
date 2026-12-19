# Google Gemini TTS script — Bias and fairness (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | An apprenticeship training provider uses a model to shortlist applicants for an engineering apprenticeship. It learned from past applicants: who was offered a place and finished the programme. |
| 2 | `s2.c2` | Overall, the model is seventy-five percent accurate. But split the shortlist by age, and it picks thirty-seven percent of applicants under twenty-five, against twenty percent of those aged twenty-five and over. |
| 3 | `s3.c3` | The model learned from history, and past cohorts were mostly school leavers. Removing the age column doesn't fix it: other features, like the year someone took their GCSEs, or how many years they've worked, carry much of the same information. They act as proxies. |
| 4 | `s4.c4` | To measure fairness, compare groups. One check is the share of each group that gets shortlisted. Another looks only at applicants who'd go on to finish the programme, and asks: what share of them did the model shortlist? Here, it's sixty-two percent of under-twenty-fives, and thirty percent of those aged twenty-five and over. |
| 5 | `s5.c5` | These measures can pull against each other: when groups differ in the data, you usually can't make every one equal at once. So decide which matters most for this decision, and involve the people it affects. |
| 6 | `s6.c6` | Then act on it: gather broader data, test and drop proxy features, check how the cut-off treats each group, and have a person review borderline cases. Here, after removing the proxies and retraining, the gap in finishers shortlisted narrows from thirty-three to two points. |
| 7 | `s7.c7` | Watch out: fairness isn't one number to tick off. In the UK, the Equality Act protects characteristics like sex, age, disability and race, so check those groups, document what you checked and why, and keep measuring after launch. |
| 8 | `s8.c8` | Recap: a model can be accurate overall and still unfair to a group. Bias comes from history and proxies. Measure by group, choose the measure that fits the decision, fix what you can, and keep checking. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
