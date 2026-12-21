# Localisation: French, German and Russian versions

Each English video gets a French, German and Russian version, named **1f, 1g, 1r** and so on (video 1 in French, German, Russian). Deliverables go in `deliverables/<N>/fr|de|ru/`.

## Decisions

- **Same topic and visuals.** The maths and data are shared; only text and narration change.
- **Localised setting.** Use the local currency (€ for German and French) and local regulations and institutions (for German: DSGVO, BaFin, the AGG and so on) in place of UK ones. Videos built on UK law need their legal scenes rewritten for the local rules, not just translated.
- **German address form: "du".** It fits LinkedIn.
- **German voice:** Gemini TTS `de-de-tutor-8` (female, medium pitch, warm; the closest match to the English `en-gb-tutor-13`). Alternatives auditioned: `de-de-tutor-2`, `de-de-tutor-10`, `de-de-tutor-9`, `de-de-storyteller-1` (`out/audition/de-voices.mp3`).
- **French address form: "vous"** (polite, and it also works as the plural for a LinkedIn audience; German keeps "du"). French spacing: a non-breaking space before : ; ? !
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

## Known limits

- Action timings inside a cue are fixed offsets in seconds, set for English. Short cues (as in the early videos) are fine; for long cues in later videos, check that the visuals still land on the right words in German.
- Spoken numbers are left as digits for the voice to read. The transcript check ignores German, French and Russian number words.
- In French, "K" is read "ka", so the transcript check may hear "cas"; that's a false flag.
- The transcript check ignores Russian number words (by stem, as they decline) and the spoken "ка"/"кей-минс", so a dropped K is not caught automatically: listen to lines with K, or transcribe them one by one.
