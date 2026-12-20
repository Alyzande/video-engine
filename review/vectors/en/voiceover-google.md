# Google Gemini TTS script — Vectors, dot products and distance (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | An independent bookshop wants to suggest a next book to a customer who loved a slow, dark mystery. To a computer, "similar" has to be a number. That starts with turning each book into a vector. |
| 2 | `s2.c2` | A vector is just a list of numbers. Count each book's fast-paced, dark and funny chapters, add its length in chapters, and every book becomes a list of four numbers: a point, or an arrow, in space. |
| 3 | `s3.c3` | One way to measure similarity is distance. Take the difference on each feature, square them, add them up, and take the square root. Small distance means similar books. Here, the closest match is The Lantern Keeper, at a distance of three point two. |
| 4 | `s4.c4` | The dot product multiplies matching numbers and adds them up. When two vectors point the same way, it's large. When they're at right angles, it's zero. When they point opposite ways, it's negative. |
| 5 | `s5.c5` | Divide the dot product by both lengths, and you get cosine similarity: it only cares about direction. A short novella and a long saga with the same feel are far apart in distance, forty-eight point three, but their cosine similarity is zero point nine nine nine, almost a perfect match. |
| 6 | `s6.c6` | Real systems use hundreds of numbers per item, often learned rather than hand-scored. You can't picture it, but the maths is the same: distances and dot products, just with more terms. |
| 7 | `s7.c7` | Watch out: features on bigger scales dominate. If length is in pages and everything else is counted in chapters, distance mostly measures length, and the nearest book becomes a romance of about the same length. Put features on comparable scales first, and choose cosine or distance on purpose. |
| 8 | `s8.c8` | Recap: a vector is a list of numbers describing something. Distance measures how far apart two vectors are; the dot product and cosine similarity measure whether they point the same way. Scale your features first. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
