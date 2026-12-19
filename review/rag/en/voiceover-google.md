# Google Gemini TTS script — Retrieval-augmented generation (RAG) (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A university adds a chatbot to answer students' questions. Ask it how late you can ask to defer an exam, and a plain language model will guess. It's never seen this university's rules, but it answers fluently anyway. |
| 2 | `s2.c2` | Retrieval-augmented generation, or RAG, fixes that. Before answering, the system looks up the relevant passages in the university's own handbook and gives them to the model along with the question. |
| 3 | `s3.c3` | First, split the handbook into chunks, a paragraph or so each, and turn each chunk into a vector, called an embedding, that captures what it's about. Chunks on similar topics end up close together. |
| 4 | `s4.c4` | When a question comes in, turn it into a vector the same way, and find the chunks closest to it. Here, the best match, with a similarity of zero point eight seven, is the section on deferring exams. |
| 5 | `s5.c5` | Then the model gets the question, the top chunks, and an instruction: answer only from these passages, and say which section you used. Now the answer is the university's actual rule, with a source the student can check. |
| 6 | `s6.c6` | RAG keeps answers up to date: change the handbook, and the next answer changes, with no retraining. It works on private documents the model never saw in training. And every answer can point to its source. |
| 7 | `s7.c7` | Watch out: if retrieval brings back the wrong passage, the answer will be wrong, just as confidently. Ask what a resit costs, and the closest chunk is about library fines. |
| 8 | `s7.c8` | So test retrieval on its own, with questions you know the answers to, and let the system say "I couldn't find that" when nothing relevant comes back. |
| 9 | `s8.c9` | Recap: RAG looks up relevant passages, then answers from them. Embed the documents, find the closest chunks, answer with sources, and test the retrieval. |
| 10 | `s8.c10` | Follow for more machine learning, visualised. |
