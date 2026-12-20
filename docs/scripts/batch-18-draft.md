# Batch 18: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

This batch covers the last two maths foundations and one unsupervised-learning topic. None of the three has been started yet.

Sectors follow the preference for industry: asset management (client money turned into exposures), a TV company (advert minutes and promo spend), and hospital operations (grouping outpatient clinics by how they're booked).

---

## 1. Matrices as transformations

**Category:** Maths and statistics · **Thumbnail title:** "A matrix is a machine" · **~300 words**

**Scene 1 · The question**

*A client's portfolio: £{fundA} in a growth fund, £{fundB} in an income fund. A question mark over "how much is in shares, and how much in bonds?"*

1. An asset manager's client holds £{fundA} in a growth fund and £{fundB} in an income fund. The risk team doesn't think in funds, though. It wants to know how much of the client's money is really in shares, and how much in bonds.

**Scene 2 · The matrix**

*A small table: one column per fund, one row per asset class. Growth: {growthEq}% shares, {growthBd}% bonds. Income: {incomeEq}% shares, {incomeBd}% bonds.*

2. Each fund has a recipe. Every pound in the growth fund is {growthEq}% shares and {growthBd}% bonds; every pound in the income fund is {incomeEq}% shares and {incomeBd}% bonds. Write those recipes side by side, one column per fund, and you have a matrix.

**Scene 3 · Matrix times vector**

*The client's holdings as a column of two numbers, fed into the matrix; out comes a new column: shares £{eq}, bonds £{bd}.*

3. Multiply the matrix by the client's holdings, and out comes a new list: £{eq} in shares and £{bd} in bonds. Each row of the matrix takes a weighted sum of the inputs. The matrix is a machine that turns one list of numbers into another.

**Scene 4 · A transformation of space**

*A grid of every possible portfolio. Applying the matrix stretches and tilts the whole grid; the two basis arrows land on the two fund recipes.*

4. Picture every possible portfolio as a point on a grid. The matrix moves every point at once: it stretches and tilts the whole grid. Each column tells you where one unit of an input lands. That's why a matrix is called a linear transformation.

**Scene 5 · Chaining**

*A second matrix splitting shares into UK and overseas; the two matrices multiplied into one.*

5. Transformations chain together. A second matrix could split shares into UK and overseas. Multiply the two matrices, and you get a single machine that goes straight from funds to UK shares, overseas shares and bonds.

**Scene 6 · Where you'll see it**

*A dataset as a table of rows and columns; a neural network layer as a matrix of weights.*

6. Matrices are everywhere in machine learning. A dataset is a matrix: one row per example, one column per feature. A layer of a neural network is a matrix of weights, turning one list of numbers into the next.

**Scene 7 · Watch out**

*Two matrices multiplied in both orders, giving different results; shapes that don't line up, crossed out.*

7. Watch out: order matters. Splitting then combining isn't the same as combining then splitting, so A times B usually differs from B times A. And the shapes must match: the matrix needs one column for every number you feed in.

**Scene 8 · Recap**

8. Recap: a matrix is a table of recipes. Multiplying it by a vector takes weighted sums, turning one list of numbers into another. Its columns show where each input lands, matrices chain by multiplying, and order matters.
9. Follow for more machine learning, visualised.

---

## 2. Gradients, the intuition

**Category:** Maths and statistics · **Thumbnail title:** "Which way is uphill?" · **~300 words**

**Scene 1 · The question**

*A TV channel's two dials: advert minutes per hour, and promo spend for a new drama. A dial-and-gauge panel showing weekly advertising revenue.*

1. A TV channel sets two dials: how many minutes of adverts to show each hour, and how much to spend promoting its new drama. Revenue depends on both. Right now it runs {ads} minutes and spends £{promo}K a week. Which way should it turn the dials?

**Scene 2 · A landscape**

*A contour map: advert minutes across, promo spend up; revenue as height, with contour lines.*

2. Think of revenue as a landscape. Each spot on the map is one choice of the two dials, and the height is the revenue it brings in. More adverts earn more per viewer, but too many drive viewers away, so somewhere there's a hilltop.

**Scene 3 · One dial at a time**

*Nudging advert minutes by one: revenue changes by £{dAds}K. Nudging promo by £1K: revenue changes by £{dPromo}K.*

3. Nudge one dial and hold the other still. One more minute of adverts changes revenue by about £{dAds}K a week. Another thousand pounds of promotion changes it by about £{dPromo}K. Each of those is a partial derivative: the slope in one direction.

**Scene 4 · The gradient**

*The two slopes combined into an arrow on the contour map, pointing straight uphill, at right angles to the contour lines.*

4. Put the two slopes together and you get the gradient: an arrow pointing in the direction where revenue rises fastest. It always crosses the contour lines at right angles, and the steeper the hill, the longer the arrow.

**Scene 5 · Following it**

*Small steps along the arrow, recomputing it each time; the path curving up to the hilltop, where the arrow shrinks to nothing.*

5. Take a small step that way, work out the gradient again, and repeat. The path climbs towards the top, where the ground is flat and the gradient is zero. Here, that's about {bestAds} minutes of adverts and £{bestPromo}K of promotion.

**Scene 6 · Why it matters**

*The same picture flipped: a valley of model error, with the arrow pointing downhill.*

6. Training a model is the same idea, turned upside down. The landscape is the model's error, with one dial for every weight, and the model steps against the gradient, downhill, to reduce the error.

**Scene 7 · Watch out**

*A second, lower hill on the map; a path stuck on it. Then the map stretched when promo is measured in pounds instead of thousands.*

7. Watch out: the gradient only describes the ground right where you stand. It can lead you up a smaller hill and stop there. And it depends on units: measure promotion in pounds instead of thousands, and the arrow points somewhere else.

**Scene 8 · Recap**

8. Recap: a gradient is the set of slopes in every direction at once. It points the way up, fastest, and its length shows how steep the ground is. It's zero at the top, it only sees nearby, and it depends on your units.
9. Follow for more machine learning, visualised.

---

## 3. Hierarchical clustering

**Category:** Unsupervised learning · **Thumbnail title:** "Families of clinics" · **~300 words**

**Scene 1 · The question**

*{nClinics} outpatient clinics as cards, each with four booking measures: how far ahead appointments are booked, the share of missed appointments, the share held by video or phone, and the share of follow-ups.*

1. A hospital runs {nClinics} outpatient clinics, and its operations team wants to group them by how they're booked: how far ahead, how many appointments are missed, how many are held by phone or video, how many are follow-ups. Similar clinics could share booking rules.

**Scene 2 · The idea**

*Every clinic as its own dot; the two closest dots joined, then the next closest, building up.*

2. Hierarchical clustering starts with every clinic in a group of its own. It finds the two most similar and merges them. Then it repeats, merging the two closest groups each time, until everything is one big group.

**Scene 3 · The dendrogram**

*A tree diagram: clinics along the bottom, merges as joins, the height of each join showing how different the two groups were.*

3. The result is a family tree called a dendrogram. Clinics sit along the bottom. Each join shows a merge, and the height of the join shows how different the two groups were when they merged. Low joins are close relatives.

**Scene 4 · Cutting the tree**

*A horizontal line across the dendrogram; below it, {nGroups} coloured families.*

4. To get groups, cut the tree at a chosen height. Cut here, and the clinics fall into {nGroups} families. Cut higher for fewer, broader groups; lower for more, tighter ones. You don't have to choose the number of groups before you start.

**Scene 5 · What the families mean**

*Each family's average profile as a small bar chart: e.g. long waits and few missed; short notice and many missed; mostly virtual follow-ups.*

5. The families make sense. One books far ahead and rarely sees a missed appointment. Another books at short notice, and {highDna}% of its appointments are missed. A third is mostly follow-ups by phone or video. Each could get its own reminder and booking rules.

**Scene 6 · Linkage**

*Three ways to measure the distance between two groups: closest members, furthest members, and the increase in spread; three slightly different trees.*

6. There's a choice to make: how to measure the distance between two groups. Use their closest members, their furthest members, or how much the spread grows when they merge. Each choice gives a slightly different tree.

**Scene 7 · Watch out**

*The same clinics clustered before and after scaling the measures; a large dataset with an hourglass, slow.*

7. Watch out: scale the measures first, or the one with the biggest numbers, like weeks ahead, decides everything. Merges are never undone, so an early mistake stays. And comparing every pair gets slow for very large datasets.

**Scene 8 · Recap**

8. Recap: hierarchical clustering merges the closest groups, step by step, into a family tree. Cut the tree to choose the number of groups. Pick a linkage, scale your measures, and keep it to datasets of a sensible size.
9. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Topics approved: matrices as transformations; gradients, the intuition; hierarchical clustering.
2. Sectors approved: asset management, a TV company, hospital operations.
3. Data: simulated, with real calculations.
4. Gradients: words only on screen (no ∂ or ∇ notation).
5. Hierarchical clustering: linkage described in plain words only (no method names).

## Original questions

1. **Topics:** matrices as transformations; gradients, the intuition; hierarchical clustering. OK, or swap one?
2. **Sectors:** asset management (funds turned into shares and bonds), a TV company (advert minutes and promo spend), hospital operations (grouping outpatient clinics by booking patterns). OK?
3. **Data:** all three simulated, with real calculations (matrix products; a revenue surface with its gradient and a step-by-step climb; agglomerative clustering with scikit-learn and SciPy). OK?
4. **Gradients:** show the notation (∂R/∂ads, ∇R) on screen next to the words, or words only?
5. **Hierarchical clustering:** name the linkage methods on screen (single, complete, Ward), or describe them in plain words only, as in the script?
