# Google Gemini TTS script — Fine-tuning vs prompting (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A media company wants a language model to suggest headlines in its house style: short, active, no puns on serious stories. Out of the box, the model's headlines are accurate but don't sound like the paper. Should the team tell the model what it wants, or teach it? |
| 2 | `s2.c2` | Prompting means telling. You put instructions in the request itself: the style rules, the audience, the length. The model's weights don't change at all. It's quick to try, and you can change it in minutes. |
| 3 | `s3.c3` | Showing works better than describing. Add a handful of the paper's best past headlines as examples, and the model picks up the pattern. Editors accept sixty-one percent of these suggestions, against thirty-eight percent with instructions alone. |
| 4 | `s4.c4` | Fine-tuning means teaching. You train the model further on thousands of your own examples, an article and the headline it got. Its weights change, so the house style is built in, and the prompt can be short. Here, editors accept seventy-eight percent. |
| 5 | `s5.c5` | Each has a cost. Prompting needs no training data and changes instantly, but long prompts cost more on every request. Fine-tuning needs thousands of clean examples and a training run, and every style change means training again. |
| 6 | `s6.c6` | Start with prompting and examples; often that's enough. Fine-tune when you need a consistent style or format, at high volume, and prompts can't get you there. And if the model needs facts, like today's news, look them up and put them in the prompt instead. |
| 7 | `s7.c7` | Watch out: fine-tuning teaches style and habits, not reliable facts. It copies whatever is in the examples, mistakes included, so clean them first. And whichever you choose, keep humans checking before anything is published. |
| 8 | `s8.c8` | Recap: prompting tells the model what you want, and changes nothing inside it. Fine-tuning teaches it from your examples, and changes its weights. Try prompts and examples first, fine-tune for style at scale, and look facts up. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
