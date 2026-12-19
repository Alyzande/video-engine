One word at a time.

A garden centre adds a chatbot for plant-care questions. Ask how often to water a cactus and the answer appears word by word. That's not a typing effect: it's how the model works.

→ A language model gives a probability for every possible next token. After "How often should I water a cactus? Water it", our model gives "every" 53%, "only" 30%, "once" 16%
→ It picks one, appends it and feeds everything back in, until it picks a stop token. A whole answer is that loop, run many times
→ Temperature sets how adventurous the picks are. At 0.3, 25 of 50 answers were identical. At 1.8, 47 were different, and 37 went off the rails ("Water it direct, it the morning day completely winter.")
→ Top-p trims the long tail: keep the fewest tokens covering 90% of the probability. Here that's 6 of 104 tokens, and at 1.8 the off-the-rails answers fell from 37 to 18
→ The probabilities come from training: predict each next word across lots of text (real models: trillions of tokens), then a second stage on example conversations so it answers like an assistant
→ It predicts what sounds likely, not what's true. Asked about a lithops, a succulent it never saw, it says: "Water it every day in summer, in the morning, but never leave it standing in water." Fluent, confident and wrong. For facts that matter, give it trusted sources and check what it says

How it was made: a tiny next-word model (a neural network with one hidden layer, reading the last 8 words) trained here on 4,000 made-up plant-care chats. Its tokens are whole words, from a vocabulary of 104; real LLMs use subword tokens, far bigger networks (transformers) and far more text, but generate the same way. The care-sheet answer is shown for illustration.

#MachineLearning #LLM #GenerativeAI #LanguageModels #MLEngineering #Apprenticeship
