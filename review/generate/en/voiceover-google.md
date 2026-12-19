# Google Gemini TTS script — How LLMs generate text (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A garden centre adds a chatbot to answer plant-care questions. Ask it how often to water a cactus, and the answer appears one word at a time. That's not a typing effect. It's how the model works. |
| 2 | `s2.c2` | A language model does one thing: given the text so far, it gives a probability for every possible next token. Here, "every" is the most likely, at fifty-three percent. |
| 3 | `s3.c3` | It picks one token, adds it to the text, and feeds everything back in to predict the next one. It repeats until it picks a stop token. A whole answer is just this loop, run many times. |
| 4 | `s4.c4` | It doesn't have to pick the top token. Temperature controls how adventurous it is. At a low temperature, it almost always takes the most likely word: safe, and repetitive. twenty-five of fifty answers were identical. |
| 5 | `s4.c5` | Higher temperatures spread the chances out: more varied, but more likely to wander into nonsense. |
| 6 | `s5.c6` | Most systems also cut off the long tail of unlikely tokens, keeping only the top few that cover, say, ninety percent of the probability. That's called top-p. Here, it keeps six of one hundred and four tokens. |
| 7 | `s5.c7` | At a high temperature, thirty-seven of fifty answers went off the rails. With top-p, eighteen. |
| 8 | `s6.c8` | The model learns these probabilities by predicting each next word across lots of text. Ours saw four thousand made-up chats; real models see trillions of tokens. A second stage of training on example conversations teaches it to answer like an assistant. |
| 9 | `s7.c9` | Watch out: the model predicts what sounds likely, not what's true. Ask about a lithops, a succulent it has never seen, and it confidently says to water it every day. |
| 10 | `s7.c10` | For facts that matter, give it trusted sources to answer from, and check what it says. |
| 11 | `s8.c11` | Recap: a language model predicts the next token, picks one, and repeats. Temperature and top-p control how adventurous it is, and fluent isn't the same as true. |
| 12 | `s8.c12` | Follow for more machine learning, visualised. |
