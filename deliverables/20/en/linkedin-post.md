Spot the words that give it away.

A broadband provider's help desk gets 2,000 messages a day. Each needs to reach the billing team or the technical team. Naive Bayes routes them from the words alone:

→ Some words are strong clues: "refund" turns up in 20% of billing messages but only 4% of fault messages
→ For a new message, start with how common each kind is (43% are billing), then let each word tip the balance
→ "I was charged twice and my router keeps dropping": "charged" pulls towards billing, but "router" and "dropping" pull harder. Fault wins, with 89%
→ It's "naive" because it treats every word as a separate clue. "Router" and "dropping" often appear together, so it counts that evidence twice: its probabilities are too confident
→ A word never seen in billing messages would score zero and wipe out every other clue, so we add a small count to every word (smoothing)

On messages it hasn't seen, it routes 94% correctly. The misses are mostly messages that raise both a billing and a fault issue. It trains in a fraction of a second: a fast, simple first model for text.

Illustrative data. Built with scikit-learn's MultinomialNB.

#MachineLearning #DataScience #NLP #NaiveBayes #Telecoms #MLEngineering #Apprenticeship
