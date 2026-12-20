# Google Gemini TTS script — Wholesale: which customers are about to stop ordering (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A food wholesaler supplies three thousand cafés, restaurants and shops. They don't sign contracts or cancel; they just stop ordering, often to a competitor. The sales team can call one hundred customers a week. Which ones should they call? |
| 2 | `s2.c2` | First, define what "stopped" means. With no cancellation, the team sets a rule: a customer is lost if they go eight weeks without ordering. The model predicts, from what we know today, who will cross that line in the next eight weeks. |
| 3 | `s3.c3` | The signs are in the order history. Weeks since the last order, compared with that customer's usual gap. Order values falling over recent months. A narrower range of products, as they buy some lines elsewhere. Late payments help too. |
| 4 | `s4.c4` | A model trained on past customers scores everyone each week, and the sales team works down the ranking. In a test on a past week, twenty-four of the top one hundred stopped ordering within eight weeks, against about three from one hundred picked at random. |
| 5 | `s5.c5` | Risk isn't the whole story. A big restaurant at moderate risk may matter more than a small account at high risk. Ranking by risk times yearly spend puts the calls where they protect the most revenue: thirty-seven percent of the at-risk revenue sits in the top one hundred. |
| 6 | `s6.c6` | Then check that the calls actually help. Hold back a random part of the list and don't call them. Comparing the two groups shows how many customers the calls really kept: here, six fewer stopped ordering out of every hundred called. |
| 7 | `s7.c7` | Watch out: by the time someone has stopped for weeks, it may be too late, so act on early signs. Seasonal businesses, like a café that closes every winter, can look lost when they're not. And some customers will leave whatever you do; spend the calls where they can make a difference. |
| 8 | `s8.c8` | Recap: define "stopped" clearly, build features from each customer's own order rhythm, and rank by risk and value. Test whether the calls help with a group you don't call, and act early. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
