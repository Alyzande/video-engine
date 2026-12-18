How a model knows what "it" means.

A housing association gets thousands of repair requests a week, and a model sends each one to the right trade. Take: "The boiler in the kitchen is leaking and it keeps banging." What does "it" mean?

→ Embeddings: each word becomes a list of numbers. The model learns them so that words used in similar ways sit close together (boiler, radiator, heating; leak, drip, damp)
→ A word on its own isn't enough: "it" could be the boiler, the window or the door. The meaning comes from context
→ Attention: each word looks at every other word and decides how much to listen. Here "it" gives 65% of its attention to "boiler", and its new embedding is a blend weighted that way
→ Under the hood: each word sends a query, every word shows a key; query · key gives a score, softmax turns the scores into weights that add up to 1, and the words' values are blended by those weights
→ A transformer stacks attention layers with small networks in between. Several heads run side by side, each looking for a different kind of link (what "it" means, where, what's wrong)
→ Watch out: every word attends to every other word, so the work grows with the square of the length (1,000 words → 1,000,000 links). Attention weights hint at what the model used, but aren't a full explanation
→ In practice: start from a model pretrained on huge amounts of text and fine-tune it on your own messages

Illustrative numbers. The word positions, keys and query are set by hand to show the mechanism; the weights are computed from them with the standard formula (softmax of query · key ÷ √d). No model was trained for this video.

#DeepLearning #Transformers #NLP #MachineLearning #Housing #MLEngineering #Apprenticeship
