# Batch 10: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

New sectors this batch, to keep the range wide: rail maintenance (track faults), social housing (repair requests) and public libraries (staffing and complaints).

---

## 1. Imbalanced classes

**Category:** Evaluating models · **Thumbnail title:** "98% accurate, totally useless" · **~290 words**

**Scene 1 · The question**

*A rail network split into short sections of track. Each section has sensor readings (vibration, gauge, temperature swings). A few are flagged red: faults.*

1. A rail operator wants a model to flag sections of track that need an urgent inspection. Out of {n} sections, only {nFault} have a fault: about {rate}.

**Scene 2 · The accuracy trap**

*A model that answers "fine" for every section. Its accuracy counter climbs to {accLazy}. The fault counter stays at zero.*

2. Here's a model that's {accLazy} accurate. It says every section is fine.
3. It never finds a single fault. When one class is rare, accuracy hides the thing you care about.

**Scene 3 · What a normal model does**

*A model trained as usual. Its scores for faulty sections mostly sit below the default 0.5 line. Recall: {recallPlain}.*

4. A model trained the usual way does little better. Faults are so rare that it learns playing safe is almost always right. At the usual cut-off, it finds only {recallPlain} of the faults.

**Scene 4 · Measure the right thing**

*Precision and recall replace accuracy on the dashboard.*

5. So measure what matters: recall, the share of real faults it finds, and precision, the share of its alarms that are real.

**Scene 5 · Three fixes**

*Three panels: class weights (each fault counts {weight} times as much), resampling (copies of faults, or fewer "fine" examples), and a lower threshold.*

6. Then fix the training. Give each fault more weight, so missing one costs more. Or rebalance the data, by repeating faults or using fewer of the fine sections.
7. Or keep the model and lower the threshold for raising an alarm.

**Scene 6 · The result**

*Before and after: recall {recallPlain} → {recallWeighted}; precision {precisionPlain} → {precisionWeighted}; accuracy dips from {accPlain} to {accWeighted}.*

8. With class weights, the model now finds {recallWeighted} of the faults. Accuracy drops to {accWeighted}, and more alarms turn out to be false. For a railway, that's a good trade.

**Scene 7 · Watch out**

*A split where all faults landed in training: the test set has none. Then a stratified split with faults in every part.*

9. Watch out: split your data so every part gets its share of the rare class. And reweighting changes the scores, so don't read them as probabilities without checking.

**Scene 8 · Recap**

10. Recap: accuracy can lie when one class is rare. Measure precision and recall, reweight or rebalance the training, and choose the threshold for the cost of a miss.
11. Follow for more machine learning, visualised.

---

## 2. Attention and transformers

**Category:** Deep learning · **Thumbnail title:** "How a model knows what 'it' means" · **~330 words**

*Uses a tiny model trained here on made-up repair messages (see question 3), so the attention weights shown are real outputs, not drawn by hand.*

**Scene 1 · The question**

*A repair request arrives at a housing association: "The boiler in the kitchen is leaking and it keeps banging."*

1. A housing association gets thousands of repair requests a week. A model reads each one and sends it to the right trade. But take this one: what does "it" mean?

**Scene 2 · Words as numbers**

*Each word becomes a list of numbers: an embedding. On a map, similar words sit together: boiler, radiator, heating; leak, drip, damp; window, door, lock.*

2. First, each word becomes a list of numbers, called an embedding. The model learns these so that words used in similar ways end up close together.

**Scene 3 · The problem**

*"It" has one embedding, the same in every message. It sits nowhere near boiler or window.*

3. But a word on its own isn't enough. "It" could be the boiler, the window or the door. The meaning comes from the rest of the message.

**Scene 4 · Attention**

*Lines from "it" to every other word, thickness = attention weight. "Boiler" gets {wBoiler}, "kitchen" {wKitchen}, the rest share the remainder.*

4. Attention lets each word look at every other word and decide how much to listen. Here, "it" gives {wBoiler} of its attention to "boiler".
5. Its new embedding is a blend of the words it attends to, so "it" now carries the meaning of "boiler".

**Scene 5 · Queries, keys and values**

*Each word sends out a query (what am I looking for?), shows a key (what do I contain?) and offers a value (what do I pass on?). Query × key → score → weights that add up to 1 → blend of values.*

6. Under the hood, each word asks a question, called a query. Every word shows a key. Where a query matches a key, the score is high, and that word's value is passed on.

**Scene 6 · The transformer**

*Blocks stacked: attention, then a small network, repeated. Several attention "heads" side by side, each linking different words. Output: "Plumber, urgent".*

7. A transformer stacks these attention layers, with small networks in between. Several heads run side by side, each looking for a different kind of link.
8. Here, the model routes {acc} of test messages to the right trade.

**Scene 7 · Watch out**

*Attention grid growing as the message gets longer: 10 words, 100 links; 1,000 words, a million.*

9. Watch out: every word looks at every other word, so the work grows with the square of the length. And attention weights hint at what the model used, but they're not a full explanation.
10. In practice, teams start from a model pretrained on huge amounts of text and fine-tune it on their own messages.

**Scene 8 · Recap**

11. Recap: embeddings turn words into numbers, attention lets each word borrow meaning from the others, and transformers stack many attention layers.
12. Follow for more machine learning, visualised.

---

## 3. Correlation vs causation

**Category:** Maths and statistics · **Thumbnail title:** "More staff, more complaints?" · **~290 words**

**Scene 1 · The question**

*A scatter plot of a council's {n} library branches: staff on duty (across) against complaints per month (up). A clear upward trend: r = {rNaive}.*

1. A council looks at its {n} library branches and finds that the ones with more staff get more complaints. Should it cut staff?

**Scene 2 · A hidden third factor**

*The dots coloured by visitors per week. The busy branches are top right.*

2. Not so fast. Busy branches have more visitors, so they get more staff, and more visitors means more complaints.
3. Visits drive both. That's a confounder: a hidden factor behind both numbers.

**Scene 3 · Compare like with like**

*Branches grouped by visitor numbers. Within each group, the trend points down. Then complaints per 1,000 visits against staff.*

4. Compare branches with similar visitor numbers, and the picture flips: more staff, fewer complaints.
5. A model that accounts for visits agrees: each extra member of staff means about {effectAdj} fewer complaints a month, not {effectNaive} more.

**Scene 4 · Prediction isn't action**

*A model predicting complaints from staff alone: decent accuracy. An arrow "cut staff" → complaints go up, not down.*

6. A model trained on staff alone would still predict complaints quite well. But predicting isn't the same as knowing what happens when you change something.

**Scene 5 · Other traps**

*Two small cards: "Reverse": complaints lead the council to add staff. "Chance": test enough pairs and some will line up by luck.*

7. There are other traps too. The arrow can point the other way: complaints may be why staff were added. And compare enough things, and some will line up by pure chance.

**Scene 6 · The test**

*A trial: branches randomly split; half get an extra member of staff for three months. Complaints in each group.*

8. The strongest test is a trial. Pick branches at random to get extra staff. Randomising breaks the link with visits, so any difference comes from the staff. Here, complaints fell by {trialEffect}.

**Scene 7 · Watch out**

*A confounder that wasn't measured (for example, a building's age) shown as a grey question mark.*

9. Watch out: adjusting only removes the confounders you measured. When a trial isn't possible, say clearly what you couldn't rule out.

**Scene 8 · Recap**

10. Recap: correlation shows things move together, a hidden factor can drive both, compare like with like, and a fair trial tells you what a change really does.
11. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Sectors approved: rail track maintenance (imbalanced classes), a housing association's repair requests (attention and transformers), council library branches (correlation vs causation).
2. Imbalanced classes: leave SMOTE out.
3. Attention: numbers are illustrative (no model trained); the post says so.
4. Attention: keep every scene, including queries, keys and values.
5. Correlation vs causation: the trial is simulated and presented as made-up data.
6. Batch 11 approved: regularisation, hypothesis tests and p-values, tokenisation.

## Original questions

1. **Sectors:** rail track maintenance (imbalanced classes), a housing association's repair requests (attention and transformers) and council library branches (correlation vs causation). Happy with these?
2. **Imbalanced classes, scene 5:** I name three fixes (class weights, resampling, threshold) but only show the numbers for class weights, to keep it short. Mention SMOTE (making synthetic faults) by name, or leave it out?
3. **Attention:** I'd train a tiny transformer here on a few thousand made-up repair messages, so the attention weights and accuracy are real outputs. It won't look like a large language model, but the mechanism is the same. OK, or would you rather keep the numbers illustrative?
4. **Attention, length:** this is the densest topic so far (embeddings, attention, queries/keys/values, heads). It runs to about 2½ minutes. Keep everything, or drop queries/keys/values (scene 5) for a shorter video?
5. **Correlation vs causation, scene 6:** the trial is simulated like the rest of the data. OK to present it as a made-up trial, with the "Illustrative data" line in the post?
6. **Batch 11:** I suggest regularisation, hypothesis tests and p-values, and tokenisation, to mix classic machine learning, statistics and language models. OK, or swap any?
