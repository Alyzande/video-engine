How close are two books?

An independent bookshop wants to suggest a next book to a customer who loved a slow, dark mystery. To a computer, "similar" has to be a number, and that starts with vectors.

→ A vector is a list of numbers. Count each book's fast-paced, dark and funny chapters, add its length, and every book becomes four numbers: a point, or an arrow, in space
→ Distance: the square root of the summed squared differences. The closest match here is another slow, dark mystery, at a distance of 3.2
→ The dot product multiplies matching numbers and adds them up: large when vectors point the same way, zero at right angles, negative when opposite
→ Cosine similarity divides the dot product by both lengths, so it only cares about direction. A short novella and a long saga with the same feel are 48.3 apart, but their cosine similarity is 0.999
→ Real systems use hundreds of numbers per item, often learned. Same maths, more terms: it powers search, recommendations and language models
→ Watch out: bigger scales dominate. Measure length in pages while everything else is in chapters, and the "nearest" book becomes a romance of about the same length. Scale features first, and choose cosine or distance on purpose

Illustrative data: the books and their numbers are made up for this video.

#MachineLearning #DataScience #LinearAlgebra #Embeddings #Recommendations #MLEngineering #Apprenticeship
