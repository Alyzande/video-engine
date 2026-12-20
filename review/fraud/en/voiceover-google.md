# Google Gemini TTS script — Banking: card fraud detection (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A bank processes two million card payments a day, and about one in two thousand is fraud. For each payment it must decide, in a fraction of a second: let it through, or stop it. Get it wrong one way and a customer loses money; the other way, a genuine payment is declined at the till. |
| 2 | `s2.c2` | Fraud rarely looks odd on its own; it looks odd for that customer. So the strongest features compare each payment with the cardholder's habits: an unusual amount, a new country, a first payment to this kind of shop, several attempts in a few minutes. |
| 3 | `s3.c3` | A gradient-boosted tree model, trained on past payments labelled fraud or genuine, gives each payment a risk score. With so few frauds, plain accuracy is useless: a model that never flags anything is right ninety-nine point nine five percent of the time. So the team judges it on the fraud it catches and the genuine payments it stops. |
| 4 | `s4.c4` | Where to set the threshold is a business decision. A missed fraud costs about one hundred and thirty pounds on average; a wrongly declined payment costs about ten pounds, in calls and annoyed customers. Adding up both costs, the cheapest threshold catches eighty-nine percent of fraud, while stopping two point four genuine payments in every ten thousand. |
| 5 | `s5.c5` | It doesn't have to be all or nothing. Low scores go through; the highest are declined; in between, the customer is asked to confirm in their banking app. That catches more fraud while annoying fewer genuine customers. |
| 6 | `s6.c6` | In production, the model runs inside the payment itself, within fifty milliseconds. And the labels arrive late: a fraud is often only confirmed weeks later, when the customer spots it. So the latest data always under-counts fraud, and the team allows for that when it retrains. |
| 7 | `s7.c7` | Watch out: fraudsters adapt. Once a pattern is blocked, they try another, so the model's catch rate drifts down over time. Monitor it, retrain often, and keep fraud analysts reviewing cases: they spot new tricks before the data does. |
| 8 | `s8.c8` | Recap: compare each payment with the customer's own habits. Judge the model on fraud caught and genuine payments stopped, not accuracy. Set the threshold by cost, use a middle band, and keep retraining, because fraud keeps changing. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
