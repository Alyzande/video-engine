# Google Gemini TTS script — Lending: credit scoring, accuracy vs fairness (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A lender receives ten thousand applications for personal loans a month. A model scores each applicant's chance of repaying, and everyone above a cut-off is approved. The lender wants the model to be accurate, profitable, and fair. |
| 2 | `s2.c2` | Where to set the cut-off is a business decision. A loan repaid earns about six hundred pounds in interest; a default loses about four thousand pounds. Lower the cut-off and more people are approved, but more of them default. The most profitable cut-off approves fifty-four percent of applicants. |
| 3 | `s3.c3` | Lenders judge a score two ways. Does it rank people well? Here the Gini is zero point five zero, a common measure in credit scoring. And is it calibrated: of applicants given a five percent chance of default, do about five in one hundred actually default? Here, they do. |
| 4 | `s4.c4` | Now split the results by group. The model approves fifty percent of women and fifty-seven percent of men. Look only at applicants who went on to repay, and it approves fifty-six percent of the women against sixty-two percent of the men. Sex isn't in the model, but features like part-time work and years with the same employer carry some of it. |
| 5 | `s5.c5` | Fixing it has a cost, so measure it. Train candidate models: without those proxy features, with a fairer feature, like years in work out of the last ten, and with extra weight on women who repaid. Plot each one's profit against its gap. Dropping the proxies outright costs fifteen percent of profit. The best option narrows the gap from six point two to one point five points, for two percent of profit. That's a choice for the business, made openly. |
| 6 | `s6.c6` | One shortcut isn't allowed: separate cut-offs for men and women. Under the Equality Act two thousand and ten, treating people differently because of their sex is unlawful discrimination. So fix the gap in the data and the model, keep one rule for everyone, and tell declined applicants the main reasons. |
| 7 | `s7.c7` | Watch out: you only ever see repayments from people you approved, so the data hides how declined applicants would have done. Results drift as the economy changes, so keep monitoring both accuracy and fairness. And the FCA's Consumer Duty expects good outcomes for all groups of customers, so document what you checked. |
| 8 | `s8.c8` | Recap: set the cut-off by profit, check that the score ranks well and is calibrated, and split the results by group. Measure what closing a gap costs, keep one rule for everyone, and keep monitoring. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
