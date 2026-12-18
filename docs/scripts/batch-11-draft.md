# Batch 11: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

New sectors this batch, to keep the range wide: a building society (savings deposits), an online plant shop (a checkout test) and holiday cottage reviews (tokenisation).

---

## 1. Regularisation

**Category:** Supervised learning · **Thumbnail title:** "Too many columns, too few months" · **~300 words**

**Scene 1 · The question**

*A building society's monthly history as a table: {nMonths} rows, {nFeatures} columns (Bank Rate, its own savings rate, rivals' rates, inflation, wage growth, unemployment, house prices, share prices, month of year…). Target: money deposited by savers that month.*

1. A building society wants to predict how much its savers will deposit next month. It has {nMonths} months of history and {nFeatures} economic indicators for each one.

**Scene 2 · The problem**

*A linear model fitted on all the columns. Training error falls almost to zero; error on months it hasn't seen is large: {trainErr} vs {testErr} (£ million). The weight bars are huge and swing between plus and minus.*

2. Fit a straight-line model on every column, and it scores almost perfectly on the past. On months it hasn't seen, it's out by {testErr} million pounds.
3. With so many columns and so few months, the model can tune its weights to fit the noise. Look at them: huge, and pulling in opposite directions.

**Scene 3 · The idea**

*The training loss as a bar, plus a second bar: a penalty that grows with the size of the weights. A dial labelled "strength".*

4. Regularisation adds a cost for big weights. The model now has to balance two things: fitting the data, and keeping its weights small. A single setting controls how strong that pull is.

**Scene 4 · Ridge**

*The strength dial turns up. Every weight bar shrinks smoothly towards zero. Test error falls to {testErrRidge}.*

5. Ridge regression penalises the squared weights. Turn it up and every weight shrinks, the swings calm down, and the error on new months falls to {testErrRidge} million.

**Scene 5 · Lasso**

*The same with lasso: weights drop to exactly zero one by one. {nKept} columns remain, mostly its own savings rate, rivals' rates and wage growth.*

6. Lasso penalises the size of the weights instead. As it gets stronger, weights don't just shrink; many hit exactly zero. Here it keeps only {nKept} of the {nFeatures} columns, so it picks features as well.

**Scene 6 · Choosing the strength**

*A U-shaped curve: cross-validated error against strength. Too weak (left): overfits. Too strong (right): every weight near zero, the model predicts the average. The best point marked.*

7. Too little and you still overfit. Too much and the model ignores the data and just predicts the average. Pick the strength with cross-validation: try a range and keep the one with the lowest error on held-out data.

**Scene 7 · Watch out**

*Two columns on very different scales (Bank Rate in percent, house prices in pounds) get very different penalties. Then the same after scaling.*

8. Watch out: the penalty treats every weight the same, so put your columns on the same scale first. Otherwise a column measured in big units gets off lightly.

**Scene 8 · Recap**

9. Recap: regularisation adds a cost for big weights. Ridge shrinks them all, lasso sets many to zero, and cross-validation picks the strength. Scale your data first.
10. Follow for more machine learning, visualised.

---

## 2. Hypothesis tests and p-values

**Category:** Maths and statistics · **Thumbnail title:** "Is the new checkout really better?" · **~320 words**

**Scene 1 · The question**

*An online plant shop splits visitors at random: half see the old checkout page, half see a new one. Old: {convA} buy. New: {convB} buy.*

1. An online plant shop tests a new checkout page on half its visitors. Out of {nEach} visitors each, {convA} buy with the old page and {convB} with the new one. Is the new page better, or was that luck?

**Scene 2 · The null hypothesis**

*Text: "Suppose the page makes no difference." Both groups pour into one pool of {nTotal} visitors.*

2. Start by assuming the page makes no difference. That's the null hypothesis. Then ask: if that were true, how often would we see a gap this big just by chance?

**Scene 3 · Shuffle and see**

*The visitors are shuffled and dealt into two new groups at random, over and over. Each shuffle's gap is dropped into a histogram, which builds into a bell shape centred on zero.*

3. We can check by shuffling. Mix all the visitors together, deal them into two random groups, and measure the gap. Do it {nShuffles} times. This is what chance alone looks like.

**Scene 4 · The p-value**

*Our real gap, {gap}, marked on the histogram. The tail beyond it (both sides) shaded: {p}.*

4. Now mark the gap we actually saw. Only {p} of the shuffles gave a gap at least as big. That's the p-value.
5. A small p-value means the result would be surprising if the page made no difference. A common rule is to call anything under 5% significant.

**Scene 5 · What it doesn't mean**

*Three crossed-out statements: "{p} chance the new page is no better", "The new page is much better", "Proven". One correct statement underneath.*

6. A p-value is not the chance that the page makes no difference. And significant doesn't mean big: with enough visitors, a tiny gap can be significant. So report the size of the effect too: here, about {lift} more people buying, give or take {ci}.

**Scene 6 · Too many tests**

*Twenty tests of changes that do nothing (button colours, fonts, wording). One of them comes up "significant" by chance.*

7. Run twenty tests of changes that do nothing, and on average one will pass the 5% bar by luck. Plan your test before you start, and don't keep checking until you see the result you want.

**Scene 7 · Watch out**

*A small test (200 visitors each) with the same gap: p = {pSmall}, not significant. Label: "Not significant ≠ no effect".*

8. Watch out: a result that isn't significant doesn't prove there's no effect. With only {nSmall} visitors each, the same gap would give a p-value of {pSmall}. The test may simply be too small to tell.

**Scene 8 · Recap**

9. Recap: assume no effect, see what chance alone produces, and ask how surprising your result is. Report the size of the effect, plan your tests before you start, and make sure they're big enough.
10. Follow for more machine learning, visualised.

---

## 3. Tokenisation

**Category:** Language models · **Thumbnail title:** "How a model splits your words" · **~310 words**

*Uses a small tokeniser trained here on a few thousand made-up holiday cottage reviews with the real byte-pair encoding method, so the splits and counts shown are real outputs.*

**Scene 1 · The question**

*A guest review: "Cosiest cottage ever, though the wifi was unreliable." A language model can't read letters; it needs numbers.*

1. A holiday cottage company wants a model to read thousands of guest reviews. But a model only works with numbers. So first, the text has to be cut into pieces called tokens.

**Scene 2 · Two simple options**

*Option 1: whole words; "unreliable" is in the vocabulary, but a new word like "unbookable" isn't: [unknown]. Option 2: single letters; no unknowns, but the review becomes {nChars} tokens.*

2. One option is whole words. But any word the model hasn't seen, like "unbookable", is unknown. Another is single letters: nothing is unknown, but every review becomes very long.

**Scene 3 · Subwords**

*The review split into subwords: "cos | iest | cottage | ever | , | though | the | wifi | was | un | reliable". Common words stay whole, rare words split into familiar parts.*

3. Modern models sit in between. Common words stay whole, and rarer words split into familiar parts: "unreliable" becomes "un" and "reliable".

**Scene 4 · Learning the pieces**

*Byte-pair encoding: start with letters. Count every pair of neighbours; the most common pair ("t" + "h") merges into one token. Repeat; the vocabulary grows: "th", "the", "ing", "cott", "cottage"…*

4. The pieces are learned from text. Start with single letters. Find the pair that appears side by side most often, and merge it into a new token. Repeat, thousands of times. This is byte-pair encoding.

**Scene 5 · From tokens to numbers**

*Each token gets an ID from the vocabulary: "cottage" → {idCottage}. The review becomes a list of {nTokens} numbers, ready for the model.*

5. Each token has a number in the vocabulary. The review becomes a list of {nTokens} numbers, and that's what the model actually reads.

**Scene 6 · Why it matters**

*A counter: models are charged and limited by tokens, not words. The same review in English: {nEn} tokens; in German: {nDe}; a price "£1,249.99": {nPrice} tokens.*

6. Tokens matter in practice. Models are priced and limited by tokens, not words. And a tokeniser trained mostly on English splits other languages, and numbers, into more pieces: the same review in German takes {nDe} tokens instead of {nEn}.

**Scene 7 · Watch out**

*"Strawberry" split into "straw | berry": the model never sees the individual letters, so counting the r's is hard. Then a mismatch: a model paired with the wrong tokeniser reads nonsense IDs.*

7. Watch out: the model sees tokens, not letters, which is why tasks like spelling or counting letters can trip it up. And always use the tokeniser that came with the model: the same text gives different numbers in a different vocabulary.

**Scene 8 · Recap**

8. Recap: text is split into tokens before a model reads it. Subwords balance vocabulary size against length, byte-pair encoding learns them from data, and tokens decide cost and limits.
9. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Sectors: building society savings deposits (replacing the theatre), online plant shop checkout test, holiday cottage reviews.
2. Regularisation goes ahead; the old "no dedicated video" note is dropped.
3. Hypothesis tests: explained by shuffling; z-test or t-test only in the LinkedIn post.
4. Tokenisation: real byte-pair tokeniser trained here on made-up reviews.
5. Keep the "strawberry" example.

## Original questions

1. **Sectors:** a building society (regularisation), an online plant shop (hypothesis tests) and holiday cottage reviews (tokenisation). Happy with these?
2. **Regularisation:** the curriculum notes said "no dedicated video for now; decide from viewer response", but you approved it for this batch. I'll go ahead and drop that note, unless you'd rather swap it for something else.
3. **Hypothesis tests:** I explain the p-value with shuffling (a permutation test) instead of formulas, because it shows what "chance alone" means. I'd mention the usual z-test or t-test only in the LinkedIn post. OK?
4. **Tokenisation:** I'd train a small byte-pair tokeniser here on made-up reviews and a matching German set, so the splits and counts are real outputs. They won't match any commercial model's exact tokens. OK, or would you rather keep it illustrative?
5. **Tokenisation, scene 7:** the "strawberry" example is well known in the ML community. Keep it, or use a different word?
