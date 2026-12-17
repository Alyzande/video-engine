# Narration script: ml.supervised.nbayes (en)

Estimated length **116.1 s** (target 70–130 s) · 267 spoken words · timings are estimates until audio is recorded.

Spoken text is shown first; if the on-screen caption differs it is shown underneath.

## 1. Naive Bayes  _(hook, 0.0–12.9 s)_

- **0.3 s** · A broadband provider gets 2,000 customer messages a day. Each one needs to reach the billing team or the technical team.
- **8.6 s** · Can a model route them from the words alone?

## 2. Words as clues  _(definition, 12.9–27.6 s)_

- **13.2 s** · Some words are strong clues. "Refund" turns up in 20% of billing messages, but only 4% of fault messages.
- **20.8 s** · Naive Bayes learns, for every word, how often it appears in each kind of message.

## 3. Combine the clues  _(principle, 27.6–48.1 s)_

- **27.8 s** · For a new message, it starts with how common each kind is. Then each word tips the balance, by how much more likely it is in one kind than the other.
- **39.6 s** · Here, "charged" pulls towards billing, but "router" and "dropping" pull harder towards fault. Fault wins, with 89%.

## 4. Why "naive"?  _(limitations, 48.1–66.6 s)_

- **48.4 s** · It's called naive because it treats every word as a separate clue, as if words didn't go together. "Router" and "dropping" often appear together, so it counts that evidence twice.
- **59.8 s** · That makes its probabilities too confident, but it still picks the right team surprisingly often.

## 5. Words it's never seen  _(configuration, 66.6–81.7 s)_

- **66.9 s** · One catch: a word never seen in billing messages would get a chance of zero, and wipe out all the other clues. So we add a small count to every word. This is called smoothing.

## 6. How well it does  _(application, 81.7–90.5 s)_

- **82.0 s** · On messages it hasn't seen, it routes 94% correctly, and it trains in a fraction of a second.

## 7. Naive Bayes in practice  _(application, 90.5–100.4 s)_

- **90.8 s** · Naive Bayes is a fast, simple first model for text, like routing, tagging or spam filters. Try it before anything heavier.

## 8. Naive Bayes in short  _(summary, 100.4–116.1 s)_

- **100.7 s** · Recap: learn how often each word appears in each class, start from how common each class is, let every word tip the balance, and smooth so no word scores zero.
- **112.4 s** · Follow for more machine learning, visualised.

## Automated checks

- ✓ no issues
