How a model splits your words.

A holiday cottage company wants a model to read thousands of guest reviews. But a model only works with numbers, so first the text is cut into pieces called tokens.

→ Whole words? Any word the model hasn't seen, like "unbookable", becomes unknown. Single letters? Nothing is unknown, but one 53-character review becomes 53 tokens
→ Modern models use subwords: common words stay whole, rare words split into familiar parts. "unreliable" → "un" + "reliable"; "unbookable" → "un" + "book" + "able"
→ Byte-pair encoding learns the pieces: start from single letters, merge the most frequent neighbouring pair into a new token, and repeat. Here, the first merge is t + h → th, and 587 merges give a vocabulary of 646 tokens. Large models use tens of thousands or more
→ Each token has an ID, so the review becomes a list of 13 numbers. That's what the model reads
→ Models are priced and limited by tokens, not words. A tokeniser trained mostly on English splits other languages and numbers into more pieces: the same review in German takes 30 tokens instead of 13, and "£1,249.99" takes 9
→ The model sees tokens, not letters: "strawberry" arrives as s · tra · w · berry, which is why counting its r's is surprisingly hard
→ Always use the tokeniser that came with the model: the same IDs mean something else in another vocabulary

Illustrative data, real method: the tokeniser was trained for this video with byte-pair encoding on 4,200 made-up reviews (4,000 English, 200 German). Its splits won't match any commercial model's exactly.

#MachineLearning #NLP #LLM #Tokenisation #MLEngineering #Apprenticeship
