# Google Gemini TTS script — Gradients, the intuition (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A TV channel sets two dials: how many minutes of adverts to show each hour, and how much to spend promoting its new drama. Revenue depends on both. Right now it runs eight minutes and spends thirty K a week. Which way should it turn the dials? |
| 2 | `s2.c2` | Think of revenue as a landscape. Each spot on the map is one choice of the two dials, and the height is the revenue it brings in. More adverts earn more per viewer, but too many drive viewers away, so somewhere there's a hilltop. |
| 3 | `s3.c3` | Nudge one dial and hold the other still. One more minute of adverts changes revenue by about twenty-five K a week. Another ten thousand pounds of promotion changes it by about twenty-two K. Each of those is a partial derivative: the slope in one direction. |
| 4 | `s4.c4` | Put the two slopes together and you get the gradient: an arrow pointing in the direction where revenue rises fastest. It always crosses the contour lines at right angles, and the steeper the hill, the longer the arrow. |
| 5 | `s5.c5` | Take a small step that way, work out the gradient again, and repeat. The path climbs towards the top, where the ground is flat and the gradient is zero. Here, that's about eleven minutes of adverts and sixty K of promotion. |
| 6 | `s6.c6` | Training a model is the same idea, turned upside down. The landscape is the model's error, with one dial for every weight, and the model steps against the gradient, downhill, to reduce the error. |
| 7 | `s7.c7` | Watch out: the gradient only describes the ground right where you stand. It can lead you up a smaller hill and stop there. And it depends on units: measure promotion in pounds instead of tens of thousands, and the arrow points somewhere else. |
| 8 | `s8.c8` | Recap: a gradient is the set of slopes in every direction at once. It points the way up, fastest, and its length shows how steep the ground is. It's zero at the top, it only sees nearby, and it depends on your units. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
