# Google Gemini TTS script — Missing data (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A car insurer has one thousand applications. twenty-four percent of them left the income box blank. |
| 2 | `s1.c2` | What should we do with the blanks? |
| 3 | `s2.c3` | The quickest fix is to drop every row with a blank. We'd lose twenty-four percent of our data. |
| 4 | `s2.c4` | Worse, the rows that are left might not represent everyone. |
| 5 | `s3.c5` | Here, higher earners skip the question more often. So the average income of people who answered is thirty-one thousand one hundred pounds but the true average is thirty-six thousand pounds. |
| 6 | `s3.c6` | When the reason for a blank is linked to the missing value itself, dropping rows gives a biased picture. |
| 7 | `s4.c7` | Another quick fix is to fill each blank with the average or the median. We keep every row. |
| 8 | `s4.c8` | But every blank gets the same number. The spread shrinks, and links to other columns get weaker. |
| 9 | `s5.c9` | Better: predict each blank from the other columns, for example from similar applicants. This is called imputation. |
| 10 | `s6.c10` | Also add a column that records which values were blank. The fact that someone skipped a question can itself be useful to the model. |
| 11 | `s7.c11` | Learn the fill-in values from the training data only, then apply them to the test data. Otherwise information leaks from the test set. |
| 12 | `s8.c12` | Always ask why data is missing. And some tree-based models can handle blanks directly. |
| 13 | `s9.c13` | Recap: blanks are rarely random. Dropping rows or filling in the average can bias your model. Predict the blanks, keep a flag, and learn from training data only. |
| 14 | `s9.c14` | Follow for more machine learning, visualised. |
