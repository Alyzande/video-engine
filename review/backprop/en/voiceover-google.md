# Google Gemini TTS script — Backpropagation (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A government service wants to spot online applications that will need a follow-up, so staff can help sooner. This small neural network has nine weights, all set at random. |
| 2 | `s1.c2` | How does it learn which weights to change? |
| 3 | `s2.c3` | First, one application's data flows forward through the network. It predicts zero point two eight. This application did need a follow-up. |
| 4 | `s2.c4` | The loss measures how wrong that is: here, one point two six. |
| 5 | `s3.c5` | To improve, we need to know how much each weight is to blame. That's the gradient: how much the loss changes if we nudge that weight. |
| 6 | `s4.c6` | Backpropagation starts at the output and works backwards, layer by layer. |
| 7 | `s4.c7` | Each layer passes the blame back to the layer before, multiplied by its own local slope. This is the chain rule from calculus. |
| 8 | `s5.c8` | Then every weight takes a small step in the direction that lowers the loss. The step size is the learning rate. |
| 9 | `s5.c9` | Run the same application through again, and the prediction rises from zero point two eight to zero point four nine. |
| 10 | `s6.c10` | Repeat for every application, many times over. The loss falls from zero point six eight to zero point four two. |
| 11 | `s7.c11` | One backward pass gives the gradient for every weight, for about the cost of a forward pass. That's what makes networks with billions of weights trainable. |
| 12 | `s7.c12` | Libraries like PyTorch and TensorFlow do it automatically. |
| 13 | `s8.c13` | Recap: run forward to make a prediction, measure the loss, pass the blame backwards with the chain rule, and nudge every weight. Repeat. |
| 14 | `s8.c14` | Follow for more machine learning, visualised. |
