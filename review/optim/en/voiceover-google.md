# Google Gemini TTS script — Optimisers (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A water company trains a model to predict tomorrow's demand. Training means finding the weights with the lowest error: the bottom of this valley. |
| 2 | `s1.c2` | The optimiser decides how to step downhill. Different optimisers take very different paths. |
| 3 | `s2.c3` | The simplest: measure the slope and step downhill. The step size is the learning rate. |
| 4 | `s3.c4` | With lots of data, measuring the slope on every example is slow. Stochastic gradient descent uses a small random batch for each step: here, thirty-two days instead of all seven hundred and thirty. The steps are noisier, but much cheaper. |
| 5 | `s4.c5` | In a long, narrow valley, it zigzags from side to side and crawls along the floor. Turning up the learning rate makes the zigzag worse. |
| 6 | `s5.c6` | Momentum works like a ball rolling downhill. Each step keeps some of the previous direction. |
| 7 | `s5.c7` | The side-to-side moves cancel out, and the steady move along the valley builds up speed. |
| 8 | `s6.c8` | Adam goes further. It keeps momentum, and also gives every weight its own step size, based on how big its recent slopes have been. |
| 9 | `s6.c9` | It's the usual first choice for neural networks, because it works well with little tuning. |
| 10 | `s7.c10` | From the same start, after sixty steps, plain SGD reaches an error of two point nine megalitres a day, momentum two point four, and Adam one point six, close to the best possible, one point six. |
| 11 | `s8.c11` | Start with Adam, but still tune the learning rate. Some teams switch to SGD with momentum when it generalises better. Real results vary from problem to problem. |
| 12 | `s9.c12` | Recap: SGD steps downhill on small batches, momentum smooths the path, and Adam adds a step size for every weight. |
| 13 | `s9.c13` | Follow for more machine learning, visualised. |
