# Localisation: French, German and Russian versions

Each English video gets a French, German and Russian version, named **1f, 1g, 1r** and so on (video 1 in French, German, Russian). Deliverables go in `deliverables/<N>/fr|de|ru/`.

## Decisions

- **Same topic and visuals.** The maths and data are shared; only text and narration change.
- **Localised setting.** Use the local currency (€ for German and French) and local regulations and institutions (for German: DSGVO, BaFin, the AGG and so on) in place of UK ones. Videos built on UK law need their legal scenes rewritten for the local rules, not just translated.
- **Money amounts.** French and German use euros with the same figures as the English pounds (realistic for rents and prices). Russian uses roubles with **rescaled** figures (agreed for the whole series): a Russian copy of the data, with every money amount multiplied (×100 for rents), so the maths is exactly the English fit rescaled. Russian shows whole roubles where English shows pence.
- **Batches.** Localisation goes batch by batch: a few videos at a time, each in all three languages. Progress:
  - video 1 (1f/g/r): made, awaiting review;
  - batch L1 = videos 2–4: made, awaiting review;
  - batch L2 = videos 5–7: made, awaiting review (22 December 2026; 34 voice requests for videos 3–7, before the request-format change);
  - batch L3 = videos 8–10 (logistic regression, feature scaling, overfitting and the bias–variance trade-off): made (9 videos, awaiting review; 22 December 2026); 16 voice requests.
  - batch L4 = videos 11–13 (k-nearest neighbours, random forests, cross-validation): made (9 videos, awaiting review; 22 December 2026); 20 voice requests.
  - batch L5 = videos 14–16 (confusion matrix, gradient boosting, the neuron and activation functions): made (9 videos, awaiting review; 22 December 2026); 18 voice requests.
  - batch L6 = videos 17–19 (support vector machines, missing data, backpropagation): next.
  - **Total so far:** 48 of 180 localised videos made (videos 1–16 in each language), all awaiting review. A batch of three videos takes about 18 voice requests, so the daily quota of 100 covers about five batches. On 22 December 2026 about 90 were used, which leaves too few for another batch until the 08:00 UK reset.
- **No references to other videos.** Where an English line points to another video ("…in another video"), the translation leaves that out.
- **German address form: "du".** It fits LinkedIn.
- **German voice:** Gemini TTS `de-de-tutor-8` (female, medium pitch, warm; the closest match to the English `en-gb-tutor-13`). Alternatives auditioned: `de-de-tutor-2`, `de-de-tutor-10`, `de-de-tutor-9`, `de-de-storyteller-1` (`out/audition/de-voices.mp3`).
- **French address form: "vous"** (polite, and it also works as the plural for a LinkedIn audience; German keeps "du"). French spacing: a non-breaking space before : ; ? !
- **Units.** Distances in miles become kilometres in French, German and Russian. Where the figures matter (feature scaling), the lesson gets its own data copy in km (`VARIANTS` in the topic's compute file, `dataByLang` in `src/lessons.ts`), so every number on screen and in the narration is a real km figure.
- **Russian address form: "вы"** (polite and plural, as in French). Currency: the rouble (₽). Russian regulations and institutions (for example 152-ФЗ on personal data, the Bank of Russia) replace UK ones where a video names them.
- **Russian voice:** Gemini TTS `ru-ru-podcaster-1` (female, low pitch, "warm and engaging"; one of only two native Russian voices in the library). Alternatives auditioned: `erinome`, `despina`, `sulafat` (multilingual) and `ru-ru-concierge-1` (male) (`out/audition/ru-voices.mp3`). It reads about 15% slower than the English voice, so Russian videos run longer.
- **Russian K:** on screen "K" and "K-means" stay in Latin letters. Each cue's `say` text spells them "ка" and "кей-минс", and its `caption` keeps the Latin letters. A lone "ка" straight after a verb sounds like the particle "-ка", so those lines say "число кластеров" (the number of clusters) instead.
- **French voice:** Gemini TTS `fr-fr-tutor-5` (female, medium pitch, "clear, friendly": the closest match to the English voice). Alternatives auditioned: `fr-fr-tutor-4`, `fr-fr-tutor-12`, `fr-fr-tutor-11`, `fr-fr-assistant-5` (`out/audition/fr-voices.mp3`).
- **Terminology** comes from `i18n/glossary.de.json` and `i18n/glossary.fr.json` (to be approved).

## Process for one video (German shown)

1. Translate `i18n/en/<lesson>.json` into `i18n/de/<lesson>.json`: every key, same `{variables}`, glossary terms, "du", local currency and rules.
2. Register it in `src/lessons.ts`: `strings: { en: …, de: … }`.
3. `npx tsx scripts/voiceover.ts <lesson> de` (numbers stay as digits; the German voice reads them).
4. `python3 audio/tts_google.py render --lesson <lesson> --lang de --voice-name de-de-tutor-8`, then `python3 audio/check_transcript.py --lesson <lesson> --lang de`.
5. Check frames for overflow (German runs about 25–30% longer), then render `<lesson>-de-google` and the `<lesson>-de-thumbnail` still.
6. Package to `deliverables/<N>/de/` (mp4 at −16 LUFS, thumbnail, srt, `linkedin-post.md`), then `python3 audio/audit_deliverables.py --only <N> --lang de`.
7. Write a back-translation (`review/<lesson>/de/back-translation.md`) for review, update the deliverables README, run `npm run check`, then commit.

## Russian money data (how it works)

- A topic module declares `VARIANTS = {"ru": {"config": {**CONFIG, "money": 100.0}}}`; `build()` multiplies every money input by `config["money"]`. `python3 compute/run.py <topic>` then also writes `data/generated/<topic>.ru.json`, and `--check` checks it. `compute/tests/test_variants.py` checks the variant is the English data exactly rescaled.
- `src/lessons.ts` registers it as `dataByLang: { ru: { <topic>: <topic>DataRu } }`; `loadLesson` and `scripts/lib.ts` use it for that language.
- Money values the lesson file used to hard-code (axis ticks, read-off rounding) come from the data instead (`$data:<topic>.ticks.y`), so they rescale too.
- A cue variable or Metric can take `formatByLang: { "ru": "int" }` to show whole roubles.
- Russian tick labels show the number only (the axis title carries ₽), as "200 000 ₽" is too wide for the chart margin.
- Currency signs around figures can come from the strings too: the data-leakage table and dot plot take `prefix`/`suffix` from `cur.prefix`/`cur.suffix` (£ before in English, " €" or " ₽" after in the others), and the table's bar starts after the widest amount.
- Where only a label names the currency and no amounts are shown (the PCA scaling bars), the label is translated and the data is left as it is.

## Known limits

- Action timings inside a cue are fixed offsets in seconds, set for English. Short cues (as in the early videos) are fine; for long cues in later videos, check that the visuals still land on the right words in German.
- Spoken numbers are left as digits for the voice to read. The transcript check ignores German, French and Russian number words.
- Requests follow Google's Gemini 3.8 TTS format (migration guide and prompting guide in the Gemini platform docs). The model reads the text as a verbatim transcript, so:
  - the delivery direction goes in the request's own `speechMetadata.style` field, kept short ("calm, warm teacher"), never in the text. Written into the text, as earlier models expected, it was sometimes read aloud;
  - accent comes from the chosen voice, and the language is set with `languageCode` (en-GB, fr-FR, de-DE, ru-RU);
  - lines are joined with a `<long pause>` tag. Angle brackets are the 3.8 models' tag syntax; the old square-bracket `[long pause]` was read aloud.

  Tested on 7r (December 2026): one clean take, nothing extra spoken, and all 18 lines matched in the first cutting. With the old format, both Russian takes began by reading the style aloud and ran to about 180 s.
- Gemini TTS allows 100 requests a day on this account (it resets at midnight Pacific time, 08:00 UK). Each video is recorded as one whole take (1 request) and then edited, not re-recorded:
  - If the voice still reads a style instruction aloud before the script (it did in the old format), that opening is found by listening and cut off.
  - If the take is much longer than the script should be (over 1.3× the speaking rate of the videos already voiced in that language), the voice has usually read the script and then started part of it again. The take is cut off at the pause just after the last line (found by listening).
  - The take is cut into lines a few ways (favouring long pauses, then line lengths), and every line is listened back (transcription only, no TTS requests).
  - Where two neighbouring lines are both wrong (and at most 6 lines in that cutting are wrong; more means the cutting is off, so the next one is tried), a word spilled across the cut: the cut is moved to another pause, or to the quietest moment between words when the voice ran the lines together, until both match.
  - Only then are any remaining wrong lines re-voiced on their own (1–2 requests each). A second take is recorded only if no cutting matches (more than 5 lines wrong); after 2 takes it stops and saves nothing. Each take is cached, so a rerun is free. `render` prints the requests it used.
- In French, "K" is read "ka", so the transcript check may hear "cas"; that's a false flag.
- The transcript check ignores Russian number words (by stem, as they decline) and the spoken "ка"/"кей-минс", so a dropped K is not caught automatically: listen to lines with K, or transcribe them one by one.
