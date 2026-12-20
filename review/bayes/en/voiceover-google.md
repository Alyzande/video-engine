# Google Gemini TTS script — Probability and Bayes' theorem (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A chocolate maker uses a camera to spot faulty bars on the line. It catches ninety-six percent of the faulty ones. The camera flags a bar. How likely is it that the bar really is faulty? Most people guess about ninety-six percent. |
| 2 | `s2.c2` | A probability is how often something happens, as a share between zero and one. On this line, faults are rare: about one bar in two hundred. |
| 3 | `s3.c3` | The camera's ninety-six percent answers one question: if a bar is faulty, how often is it flagged? We want the reverse: if a bar is flagged, how often is it faulty? Those are different, and mixing them up is a very common mistake. |
| 4 | `s4.c4` | Picture ten thousand bars. fifty are faulty, and the camera flags forty-eight of them. But it also wrongly flags four percent of good bars: that's three hundred and ninety-eight more. So of four hundred and forty-six flagged bars, only forty-eight are faulty: about eleven percent. |
| 5 | `s5.c5` | Bayes' theorem does that counting in one line. Start with what you believed before, the prior: faults are rare. Update it with the evidence, how much likelier a flag is for a faulty bar. The result is the posterior. |
| 6 | `s6.c6` | Each new piece of evidence updates the belief again. If a second, independent check also flags the bar, the chance it's faulty rises to seventy-four percent. Today's posterior becomes tomorrow's prior. |
| 7 | `s7.c7` | Watch out: when the thing you're looking for is rare, even a good test produces mostly false alarms. Always ask how common it is to begin with. Ignoring that base rate is how good tests get misread. |
| 8 | `s8.c8` | Recap: a probability is a share of outcomes. "Faulty given flagged" is not "flagged given faulty". Bayes' theorem combines what you knew before with new evidence, and base rates matter more than they seem. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
