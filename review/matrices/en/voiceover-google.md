# Google Gemini TTS script — Matrices as transformations (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | An asset manager's client holds forty thousand pounds in a growth fund and twenty thousand pounds in an income fund. The risk team doesn't think in funds, though. It wants to know how much of the client's money is really in shares, and how much in bonds. |
| 2 | `s2.c2` | Each fund has a recipe. Every pound in the growth fund is eighty percent shares and twenty percent bonds; every pound in the income fund is thirty percent shares and seventy percent bonds. Write those recipes side by side, one column per fund, and you have a matrix. |
| 3 | `s3.c3` | Multiply the matrix by the client's holdings, and out comes a new list: thirty-eight thousand pounds in shares and twenty-two thousand pounds in bonds. Each row of the matrix takes a weighted sum of the inputs. The matrix is a machine that turns one list of numbers into another. |
| 4 | `s4.c4` | Picture every possible portfolio as a point on a grid. The matrix moves every point at once: it stretches and tilts the whole grid. Each column tells you where one unit of an input lands. That's why a matrix is called a linear transformation. |
| 5 | `s5.c5` | Transformations chain together. A second matrix could split shares into UK and overseas. Multiply the two matrices, and you get a single machine that goes straight from funds to UK shares, overseas shares and bonds. |
| 6 | `s6.c6` | Matrices are everywhere in machine learning. A dataset is a matrix: one row per example, one column per feature. A layer of a neural network is a matrix of weights, turning one list of numbers into the next. |
| 7 | `s7.c7` | Watch out: order matters. Stretching then turning isn't the same as turning then stretching, so A times B usually differs from B times A. And the shapes must match: the matrix needs one column for every number you feed in. |
| 8 | `s8.c8` | Recap: a matrix is a table of recipes. Multiplying it by a vector takes weighted sums, turning one list of numbers into another. Its columns show where each input lands, matrices chain by multiplying, and order matters. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
