# Google Gemini TTS script — Naive Bayes (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A broadband provider gets two thousand customer messages a day. Each one needs to reach the billing team or the technical team. |
| 2 | `s1.c2` | Can a model route them from the words alone? |
| 3 | `s2.c3` | Some words are strong clues. "Refund" turns up in twenty percent of billing messages, but only four percent of fault messages. |
| 4 | `s2.c4` | Naive Bayes learns, for every word, how often it appears in each kind of message. |
| 5 | `s3.c5` | For a new message, it starts with how common each kind is. Then each word tips the balance, by how much more likely it is in one kind than the other. |
| 6 | `s3.c6` | Here, "charged" pulls towards billing, but "router" and "dropping" pull harder towards fault. Fault wins, with eighty-nine percent. |
| 7 | `s4.c7` | It's called naive because it treats every word as a separate clue, as if words didn't go together. "Router" and "dropping" often appear together, so it counts that evidence twice. |
| 8 | `s4.c8` | That makes its probabilities too confident, but it still picks the right team surprisingly often. |
| 9 | `s5.c9` | One catch: a word never seen in billing messages would get a chance of zero, and wipe out all the other clues. So we add a small count to every word. This is called smoothing. |
| 10 | `s6.c10` | On messages it hasn't seen, it routes ninety-four percent correctly, and it trains in a fraction of a second. |
| 11 | `s7.c11` | Naive Bayes is a fast, simple first model for text, like routing, tagging or spam filters. Try it before anything heavier. |
| 12 | `s8.c12` | Recap: learn how often each word appears in each class, start from how common each class is, let every word tip the balance, and smooth so no word scores zero. |
| 13 | `s8.c13` | Follow for more machine learning, visualised. |
