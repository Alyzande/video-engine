# Voiceover script — Retrieval-augmented generation (RAG) (en) — Alyzande

Version 1 · 10 lines · 298 words · about 127 s of video.

## Before you press record

1. **Audacity settings:** Project Rate **48000 Hz**, recording channels **1 (Mono)**. Input level so your loudest words peak around **−12 dB** (the meter should never hit 0).
2. Quiet room, phone on silent, a glass of water. Soft furnishings help.
3. Microphone about a hand-span (15–20 cm) from your mouth, slightly off to the side.
4. Press record, then stay silent for **3 seconds** (room tone — the tool uses it to measure background noise).

## How to read it

- Read in **one take**, top to bottom, at a relaxed teaching pace.
- **⏸** means pause: **count two in your head** (about 1.5 s). The splitting tool cuts the recording at these pauses, so please don't skip them — and try not to pause that long mid-line.
- **⏸⏸** between scenes: pause a little longer (count three).
- **Mistake?** Stop, pause (count three), and say the **whole line again** from its start. Keep going. You can either delete the bad attempt in Audacity afterwards, or leave it and tell me the line number; I'll cut it out.
- Commas are breaths, not pauses.
- End with 3 seconds of silence, then stop.

## Pronunciation

- **Numbers** are written out below exactly as they should be read.

## Export

File → Export → Export as WAV, **signed 16-bit PCM**, mono. Name it:

`rag-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Retrieval-augmented generation (RAG)

**1.** A university adds a chatbot to answer students' questions. Ask it how late you can ask to defer an exam, and a plain language model will guess. It's never seen this university's rules, but it answers fluently anyway.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Look it up first

**2.** Retrieval-augmented generation, or RAG, fixes that. Before answering, the system looks up the relevant passages in the university's own handbook and gives them to the model along with the question.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Chunks and embeddings

**3.** First, split the handbook into chunks, a paragraph or so each, and turn each chunk into a vector, called an embedding, that captures what it's about. Chunks on similar topics end up close together.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Find the closest chunks

**4.** When a question comes in, turn it into a vector the same way, and find the chunks closest to it. Here, the best match, with a similarity of zero point eight seven, is the section on deferring exams.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · Answer from the sources

**5.** Then the model gets the question, the top chunks, and an instruction: answer only from these passages, and say which section you used. Now the answer is the university's actual rule, with a source the student can check.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Current, private, checkable

**6.** RAG keeps answers up to date: change the handbook, and the next answer changes, with no retraining. It works on private documents the model never saw in training. And every answer can point to its source.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Test the retrieval

**7.** Watch out: if retrieval brings back the wrong passage, the answer will be wrong, just as confidently. Ask what a resit costs, and the closest chunk is about library fines.  <sub>`s7.c7`</sub>

⏸

**8.** So test retrieval on its own, with questions you know the answers to, and let the system say "I couldn't find that" when nothing relevant comes back.  <sub>`s7.c8`</sub>

⏸⏸

### Scene 8 · Recap

**9.** Recap: RAG looks up relevant passages, then answers from them. Embed the documents, find the closest chunks, answer with sources, and test the retrieval.  <sub>`s8.c9`</sub>

⏸

**10.** Follow for more machine learning, visualised.  <sub>`s8.c10`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
