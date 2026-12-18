# Google Gemini TTS script — Attention and transformers (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A housing association gets thousands of repair requests a week. A model reads each one and sends it to the right trade. But take this one: what does "it" mean? |
| 2 | `s2.c2` | First, each word becomes a list of numbers, called an embedding. The model learns these so that words used in similar ways end up close together. |
| 3 | `s3.c3` | But a word on its own isn't enough. "It" could be the boiler, the window or the door. The meaning comes from the rest of the message. |
| 4 | `s4.c4` | Attention lets each word look at every other word and decide how much to listen. Here, "it" gives sixty-five percent of its attention to "boiler". |
| 5 | `s4.c5` | Its new embedding is a blend of the words it attends to, so "it" now carries the meaning of "boiler". |
| 6 | `s5.c6` | Under the hood, each word asks a question, called a query. Every word shows a key. Where a query matches a key, the score is high, and that word's value is passed on. |
| 7 | `s6.c7` | A transformer stacks these attention layers, with small networks in between. Several heads run side by side, each looking for a different kind of link. |
| 8 | `s6.c8` | For this message, it picks a heating engineer and marks the job urgent. |
| 9 | `s7.c9` | Watch out: every word looks at every other word, so the work grows with the square of the length. And attention weights hint at what the model used, but they're not a full explanation. |
| 10 | `s7.c10` | In practice, teams start from a model pretrained on huge amounts of text and fine-tune it on their own messages. |
| 11 | `s8.c11` | Recap: embeddings turn words into numbers, attention lets each word borrow meaning from the others, and transformers stack many attention layers. |
| 12 | `s8.c12` | Follow for more machine learning, visualised. |
