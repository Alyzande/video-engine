# Google Gemini TTS script — Loss functions (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A florist uses a model to decide how many bouquets to make each day before Valentine's Day. But what counts as a good forecast? That depends on how you score its mistakes. That score is the loss function. |
| 2 | `s2.c2` | A loss function turns each mistake into a single number, a penalty. Training means adjusting the model to make the average penalty as small as possible. Change the loss, and you change what the model learns. |
| 3 | `s3.c3` | The most common choice is squared error. Square each mistake, then average. Big mistakes count far more: missing by twenty costs a hundred times more than missing by two. Minimising it gives you the mean. |
| 4 | `s4.c4` | Absolute error just takes the size of each mistake. It's gentler on big misses, so one unusual day, like a huge wedding order, pulls the forecast less: sixty-one bouquets with squared error, fifty-five with absolute error. Minimising it gives you the median. |
| 5 | `s5.c5` | But for the florist, mistakes aren't equal. An unsold bouquet wastes eight pounds of flowers; a missed sale loses twenty-four pounds of profit. A loss that charges more for running out pushes the forecast up, to sixty-six bouquets a day, and cuts the cost of mistakes by twelve percent compared with squared error. |
| 6 | `s6.c6` | For yes-or-no predictions, the usual choice is log loss. It rewards confident right answers, and punishes confident wrong ones hard: saying ninety-nine percent sure and being wrong costs far more than saying sixty percent. |
| 7 | `s7.c7` | Watch out: the loss you train on is a choice, not a law. If it doesn't match what mistakes really cost, the model can score well and still make bad decisions. Pick it from the problem, not out of habit. |
| 8 | `s8.c8` | Recap: a loss function scores mistakes, and training minimises it. Squared error punishes big misses and aims for the mean; absolute error aims for the median. When mistakes cost different amounts, choose a loss that says so. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
