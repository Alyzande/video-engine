# Google Gemini TTS script — Explainability: feature importance (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A vet practice uses a model to predict which appointments will be missed, so staff can call ahead. It works well. But the practice manager asks: what is it actually basing that on? |
| 2 | `s2.c2` | Feature importance gives each column a score for how much the model relies on it. Here, the top three are past missed appointments, how far ahead it was booked, and the appointment type. |
| 3 | `s3.c3` | One reliable way to measure it: shuffle one column, so it no longer lines up with the outcome, and see how much worse the model gets. Shuffling past missed appointments drops the model's score from zero point seven four to zero point six five. Shuffling a column it ignores changes almost nothing. |
| 4 | `s4.c4` | Many tree models also give a built-in importance score. But it can favour columns with lots of distinct values. Add a meaningless pet ID number, and the built-in score ranks it second of eight. Permutation importance gives it almost nothing. |
| 5 | `s5.c5` | When two columns carry the same information, like distance and travel time, they share the credit. Each can look unimportant on its own, even though together they matter. |
| 6 | `s6.c6` | Importance describes the whole model. To explain one prediction, local methods show what pushed it up or down. For this booking, the biggest pushes were being booked thirty-four days ahead, and two missed visits before. |
| 7 | `s7.c7` | Watch out: importance tells you what the model uses, not what causes no-shows. Sending reminders may matter because of who gets them. Use it to check the model makes sense, spot leaks and explain decisions, not as proof of cause. |
| 8 | `s8.c8` | Recap: feature importance shows what a model relies on. Shuffle a column to measure it, beware built-in scores and shared credit, explain single predictions locally, and don't read importance as cause. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
