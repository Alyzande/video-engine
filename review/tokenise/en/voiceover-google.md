# Google Gemini TTS script — Tokenisation (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A holiday cottage company wants a model to read thousands of guest reviews. But a model only works with numbers. So first, the text has to be cut into pieces, called tokens. |
| 2 | `s2.c2` | One option is whole words. But any word the model hasn't seen, like "unbookable", is unknown. Another is single letters: nothing is unknown, but this review becomes fifty-three tokens long. |
| 3 | `s3.c3` | Modern models sit in between. Common words stay whole, and rarer words split into familiar parts: "unreliable" becomes "un" and "reliable". |
| 4 | `s4.c4` | The pieces are learned from text. Start with single letters. Find the pair that appears side by side most often, and merge it into a new token. Repeat: here, five hundred and eighty-seven times, and in large models, tens of thousands. This is byte-pair encoding. |
| 5 | `s5.c5` | Each token has a number in the vocabulary. The review becomes a list of thirteen numbers, and that's what the model actually reads. |
| 6 | `s6.c6` | Tokens matter in practice. Models are priced and limited by tokens, not words. And a tokeniser trained mostly on English splits numbers, and other languages, into more pieces: the same review in German takes thirty tokens instead of thirteen. |
| 7 | `s7.c7` | Watch out: the model sees tokens, not letters. "Strawberry" arrives as four pieces, so counting its r's is surprisingly hard. |
| 8 | `s7.c8` | And always use the tokeniser that came with the model. The same numbers mean something completely different in another vocabulary. |
| 9 | `s8.c9` | Recap: text is split into tokens before a model reads it. Subwords balance vocabulary size against length, byte-pair encoding learns them from data, and tokens decide cost and limits. |
| 10 | `s8.c10` | Follow for more machine learning, visualised. |
