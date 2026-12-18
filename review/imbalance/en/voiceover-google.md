# Google Gemini TTS script — Imbalanced classes (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A rail operator wants a model to flag sections of track that need an urgent inspection. Out of ten thousand sections, only one hundred and ninety-five have a fault: about two percent. |
| 2 | `s2.c2` | Here's a model that's ninety-eight percent accurate. It says every section is fine. |
| 3 | `s2.c3` | It never finds a single fault. When one class is rare, accuracy hides the thing you care about. |
| 4 | `s3.c4` | A model trained the usual way does little better. Faults are so rare that it learns playing safe is almost always right. At the usual cut-off, it finds only thirty-three percent of the faults. |
| 5 | `s4.c5` | So measure what matters: recall, the share of real faults it finds, and precision, the share of its alarms that are real. |
| 6 | `s5.c6` | Then fix the training. Give each fault more weight, so missing one costs more. Or rebalance the data, by repeating faults or using fewer of the fine sections. |
| 7 | `s5.c7` | Or keep the model and lower the threshold for raising an alarm. |
| 8 | `s6.c8` | With class weights, the model now finds ninety-one percent of the faults. Accuracy drops to ninety percent, and more alarms turn out to be false. For a railway, that's a good trade. |
| 9 | `s7.c9` | Watch out: split your data so every part gets its share of the rare class. And reweighting changes the scores, so don't read them as probabilities without checking. |
| 10 | `s8.c10` | Recap: accuracy can lie when one class is rare. Measure precision and recall, reweight or rebalance the training, and choose the threshold for the cost of a miss. |
| 11 | `s8.c11` | Follow for more machine learning, visualised. |
