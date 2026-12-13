# Google Gemini TTS script — Precision and Recall (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Imagine one thousand card payments, and ten of them are fraud. |
| 2 | `s1.c2` | A model that says "never fraud" is ninety-nine percent accurate, and completely useless. |
| 3 | `s2.c3` | So split the predictions four ways. |
| 4 | `s2.c4` | Fraud caught: true positives. Good payments flagged: false positives. |
| 5 | `s2.c5` | Fraud missed: false negatives. And good payments left alone: true negatives. |
| 6 | `s3.c6` | Precision asks: of the payments we flagged, how many really were fraud? |
| 7 | `s3.c7` | Here, eight of fourteen: fifty-seven percent. |
| 8 | `s4.c8` | Recall asks: of all the fraud, how much did we catch? |
| 9 | `s4.c9` | Here, eight of ten: eighty percent. |
| 10 | `s5.c10` | The model gives each payment a risk score, and we choose the cut-off. |
| 11 | `s5.c11` | Lower it, and we catch more fraud, but flag more good customers. |
| 12 | `s5.c12` | Raise it, and we flag fewer good customers, but miss more fraud. |
| 13 | `s6.c13` | You can't usually max out both. This curve shows the trade-off. |
| 14 | `s7.c14` | A spam filter needs high precision, so real emails aren't binned. |
| 15 | `s7.c15` | Screening for a common condition, like diabetes, needs high recall: a false alarm means a second test, but a missed case goes untreated. |
| 16 | `s8.c16` | To sum up both in one number, use the Fone score, a balance of the two. |
| 17 | `s8.c17` | Here, Fone is zero point six seven. |
| 18 | `s9.c18` | Recap: accuracy can mislead when one class is rare. |
| 19 | `s9.c19` | Check precision and recall, and choose the cut-off for the cost of each mistake. |
| 20 | `s9.c20` | Follow for more machine learning, visualised. |
