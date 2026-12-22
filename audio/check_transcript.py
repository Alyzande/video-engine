"""Listen-back check for narration clips: transcribe each clip with Gemini and flag lines where the
voice said something that isn't in the script (for example a "[long pause]" cue read out loud).

  python3 audio/check_transcript.py --lesson normal --lang en     # one lesson
  python3 audio/check_transcript.py --all --lang en               # every lesson with Google clips

Writes review/<lesson>/<lang>/transcript-check.json and prints the flagged clips. Exit code 1 if any
clip is flagged. The API key is added by the network proxy; this script never reads it.
"""
from __future__ import annotations

import argparse
import base64
import difflib
import json
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODEL = "gemini-3.8-flash"
API = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
PROMPT = ("Transcribe this narration exactly, word for word, including any words that sound like stage "
          "directions or bracketed instructions. Output only the transcript, nothing else.")
# Words a TTS model may read out from markup or the style tag ([clear, warm, calm teacher]);
# a line is only flagged if its script doesn't contain the word.
SUSPECT = re.compile(r"\b(pause|pauses|bracket|brackets|teacher)\b", re.I)


def _wav16k(path: Path) -> bytes:
    return subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-i", str(path), "-ac", "1", "-ar", "16000", "-f", "wav", "-"],
                          capture_output=True, check=True).stdout


def transcribe(path: Path) -> str:
    return transcribe_wav(_wav16k(path))


def transcribe_wav(wav: bytes) -> str:
    """Transcript of WAV bytes (any rate; 16 kHz mono keeps the request small)."""
    body = {"contents": [{"parts": [{"text": PROMPT},
                                    {"inlineData": {"mimeType": "audio/wav", "data": base64.b64encode(wav).decode()}}]}],
            "generationConfig": {"temperature": 0}}
    req = urllib.request.Request(API.format(model=MODEL), data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                d = json.load(r)
            parts = (d.get("candidates") or [{}])[0].get("content", {}).get("parts")
            if not parts:  # an empty reply now and then: ask again
                time.sleep(3)
                continue
            return "".join(p.get("text", "") for p in parts).strip()
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 503) and attempt < 5:
                time.sleep(10 * (attempt + 1))
                continue
            raise SystemExit(f"Gemini error {e.code}: {e.read().decode(errors='replace')[:400]}")
    return ""  # no transcript after retries: flagged as words missing, so a person listens


def problems(heard: str, script: str) -> list[str]:
    """Reasons a clip looks wrong: markup words read out, words added or dropped at either end (a block
    split in the wrong place), or a run of several words added or dropped in the middle."""
    out = []
    # The transcriber may write a spoken "squared" as "²" ("R²"); read it back as the word in the script's language.
    sq = "квадрат" if re.search(r"[а-яё]", script.lower()) else "carré" if " carré" in script else "squared"
    heard = heard.replace("²", f" {sq}")
    heard = re.sub(r"\bpour ?cent\b", " % ", heard, flags=re.I)  # French "pour cent" is the script's "%"
    if not SUSPECT.search(script):
        out += [f'said "{w}"' for w in SUSPECT.findall(heard)]
    # Compare words with numbers, units and "and" removed: the transcriber writes numbers as digits.
    sw, hw = _joined(_plain(script), _plain(heard)), _plain(heard)
    ops = difflib.SequenceMatcher(a=sw, b=hw, autojunk=False).get_opcodes()
    for tag, i1, i2, j1, j2 in ops:
        if tag == "equal":
            continue
        at_edge = i1 == 0 or i2 == len(sw)
        dropped, added = sw[i1:i2], hw[j1:j2]
        if at_edge or len(dropped) >= 3 or len(added) >= 3:
            if dropped:
                out.append(f'dropped "{" ".join(dropped)}"')
            if added:
                out.append(f'added "{" ".join(added)}"')
    return out


def _joined(sw: list[str], hw: list[str]) -> list[str]:
    """Script words with neighbours joined where the transcript writes them as one word ("Mini-Batch"
    heard as "Minibatch", "data set" as "dataset"): a spelling difference, not a wrong line."""
    heard, out, i = set(hw), [], 0
    while i < len(sw):
        if i + 1 < len(sw) and sw[i] + sw[i + 1] in heard and sw[i] not in heard:
            out.append(sw[i] + sw[i + 1])
            i += 2
        else:
            out.append(sw[i])
            i += 1
    return out


def _plain(s: str) -> list[str]:
    # Plural endings are dropped: in French "vrais positifs" sounds like "vrai positif", so the
    # transcriber picks either (and German "beiden"/"beidem" style endings are not touched).
    # French -er/-ez/-é verb endings sound alike too ("classer"/"classez").
    return [re.sub(r"(?<=\w{3})(ez|er|ée|é)$", "é", re.sub(r"(?<=\w{3})[sx]$", "", w)) for w in _words(s) if not re.fullmatch(r"\d+k?", w) and w not in NUMBER_WORDS and w not in UNIT_WORDS
            and not DE_NUMBER.fullmatch(w) and w not in FR_NUMBER_WORDS and not RU_NUMBER.fullmatch(w)
            and w not in RU_LETTER_WORDS]


UNIT_WORDS = {"and", "pound", "pounds", "pence", "percent", "s", "k", "euro", "cent", "prozent"}
# Russian letter names: A is "а", B "бэ"; K is said "ка" (k-means "кей-минс"), R "эр", F "эф"; the transcriber may write them in Latin.
RU_LETTER_WORDS = {"ка", "кей", "минс", "means", "эр", "р", "r", "эф", "f", "f1", "а", "a", "бэ", "б", "b"}  # A, B: car labels

# French number words (compounds such as "quatre-vingt" are split on the hyphen by _words).
FR_NUMBER_WORDS = set("zéro un une deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize "
                      "vingt vingts trente quarante cinquante soixante cent cents mille virgule et euros".split())

# German numbers are written as one word ("zweihundertneunundvierzig"), so match them by their parts.
DE_NUMBER = re.compile(r"(?:null|eins|ein|zwei|drei|vier|fünf|sechs|sech|sieben|sieb|acht|neun|zehn|elf|zwölf|zwanzig|"
                       r"dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig|hundert|tausend|und|komma|millionen|million)+")


# Russian number words decline by case ("четырёхсот семи", "двухсот сорока девяти"), so match by stem.
RU_NUMBER = re.compile(r"ноль|нол[яюеь]|нул[яюеь]|один|одн(а|о|ого|ому|ой|ом|у|им|их)|дв(а|е|ух|ум|умя)|тр(и|[её]х|[её]м|емя)|"
                       r"четыр\w*|пят\w*|шест\w*|сем(ь|и|ью|ьдесят\w*|исот\w*|ьсот)|восем\w*|восьм\w*|девят\w*|десят\w*|"
                       r"сорок\w*|девяност\w*|сто|ста|сот\w*|двест\w*|двухсот\w*|тр[её]хсот\w*|тысяч\w*|запят\w*|"
                       r"рубл\w*|процент\w*")


NUMBER_WORDS = set("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen "
                   "sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred "
                   "thousand million point".split())


def _words(s: str) -> list[str]:
    # British and American spellings count as the same word (-ise/-ize, -our/-or, -tre/-ter).
    out = []
    # Russian ё is often written е (уйдёт/уйдет): the same word.
    for w in re.findall(r"[a-z0-9äöüßàâæçéèêëîïôœùûÿа-яё]+", s.lower().replace("ё", "е")):
        w = re.sub(r"iz(e|ed|es|ing|ation)$", r"is\1", w)
        w = re.sub(r"our(s?)$", r"or\1", w)
        w = re.sub(r"tre(s?)$", r"ter\1", w)
        out.append(w)
    return out


def check(lesson: str, lang: str) -> list[dict]:
    review = ROOT / "review" / lesson / lang
    cues = json.loads((review / "tts-input.json").read_text())["cues"]
    out, flagged = [], []
    for c in cues:
        wav = ROOT / "public" / "audio" / lang / lesson / "google" / f"{c['id']}.wav"
        heard = transcribe(wav)
        issues = problems(heard, c["text"])
        row = {"id": c["id"], "script": c["text"], "heard": heard, "issues": issues}
        out.append(row)
        if issues:
            flagged.append(row)
    (review / "transcript-check.json").write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    return flagged


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--lesson")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--from", dest="start", help="with --all: start at this lesson (alphabetical)")
    ap.add_argument("--lang", default="en")
    a = ap.parse_args()
    lessons = sorted(p.parent.name for p in (ROOT / "public" / "audio" / a.lang).glob("*/google")) if a.all else [a.lesson]
    if a.start:
        lessons = [x for x in lessons if x >= a.start]
    bad = 0
    for lesson in lessons:
        if not (ROOT / "review" / lesson / a.lang / "tts-input.json").exists():
            print(f"{lesson}: no tts-input.json, skipped")
            continue
        flagged = check(lesson, a.lang)
        bad += len(flagged)
        print(f"{lesson}: {'OK' if not flagged else f'{len(flagged)} flagged'}", flush=True)
        for f in flagged:
            print(f"   {f['id']}: heard “{f['heard']}”")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
