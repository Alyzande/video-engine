# Localisation helpers

Run everything from the repo root. The process is described in [docs/LOCALISATION.md](../../docs/LOCALISATION.md).

| File | What it does |
|---|---|
| `strings/<lesson>.py` | The French, German and Russian strings for a lesson; writes `i18n/<lang>/<lesson>.json` after checking keys, `{variables}`, highlights and emphasis (`common.py`). Edit translations here, then rerun. `str_kmeans_*.py` are the earlier one-language versions for video 1. |
| `notes.py`, `bt.py` | Back-translation notes, and the sheet generator: `python3 scripts/localise/bt.py <lesson> <lang> <N>` → `review/<lesson>/<lang>/back-translation.md`. (`bt_kmeans_ru.py`: video 1 Russian.) |
| `voice_all.sh` | Voices and transcript-checks a list of lessons in all three languages (edit the lesson list inside). |
| `cues.ts`, `cues_silent.ts` | Cue timings with real audio (`npx tsx scripts/localise/cues.ts <lesson> <lang>`), or estimated without audio. |
| `frames.sh <lesson> <lang>` | One still per scene plus the thumbnail, as a montage in `out/localise-check/`, to check for overflow. |
| `frames_silent.sh <lesson> <lang>` | The same check before the narration exists (estimated timing), so visuals can be checked without using the TTS quota. |
| `ship.sh <lesson> <lang> <N> <name>` | Renders, packages to `deliverables/<N>/<lang>/` (mp4 at −16 LUFS, thumbnail, srt, LinkedIn post) and runs the audit. |
| `aud_de.py`, `aud_fr.py`, `aud_ru.py` | Voice auditions → `out/audition/<lang>-voices.wav`. |
