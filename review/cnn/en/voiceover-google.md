# Google Gemini TTS script — Convolutional networks (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | An archive is digitising handwritten record cards. Each digit is a small grid of sixty-four pixels. Can a network read them? |
| 2 | `s2.c2` | A plain network flattens the image into one long row of numbers. It loses which pixels are neighbours. |
| 3 | `s2.c3` | And move the digit one pixel to the right, and the network sees a completely different input. |
| 4 | `s3.c4` | A convolutional network looks at small patches instead. A filter, a tiny three by three grid of weights, slides across the image. |
| 5 | `s3.c5` | At each position, it multiplies and adds. Where the patch matches the filter's pattern, say a vertical edge, the output lights up. |
| 6 | `s4.c6` | The network doesn't use hand-made filters. It learns eight of them during training, each picking out a different pattern. |
| 7 | `s4.c7` | And the same filter is used everywhere in the image, so a pattern is found wherever it appears. |
| 8 | `s5.c8` | Pooling shrinks each map by keeping the strongest response in each small block. Later layers combine edges into loops, strokes and whole digits. |
| 9 | `s6.c9` | On digits it hasn't seen, the convolutional network gets ninety-eight point five percent right, with two thousand six hundred and ninety-eight weights. A plain network with four thousand nine hundred and seventy weights gets the same: ninety-eight point five percent. |
| 10 | `s6.c10` | Shift every test digit by one pixel, and the plain network drops to forty-seven percent. The convolutional network drops less, to sixty-six percent. |
| 11 | `s7.c11` | Convolutional networks work on images, video frames, audio and other grids. In practice, teams usually start from a network pretrained on millions of images and fine-tune it. |
| 12 | `s8.c12` | Recap: filters slide across the image, the same weights find a pattern anywhere, pooling shrinks the maps, and layers build edges into shapes. |
| 13 | `s8.c13` | Follow for more machine learning, visualised. |
