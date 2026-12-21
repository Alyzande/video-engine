"""Back-translation sheet (run from the repo root): python3 scripts/localise/bt.py <lesson> <lang> <N> — each key's localised text beside the English, with notes."""
import json, sys
sys.path.insert(0, __import__("os").path.dirname(__import__("os").path.abspath(__file__)))
from notes import NOTES, HEAD
lesson, lang, num = sys.argv[1], sys.argv[2], sys.argv[3]
en = json.load(open(f"i18n/en/{lesson}.json")); tr = json.load(open(f"i18n/{lang}/{lesson}.json"))
NAME = {"fr": "French", "de": "German", "ru": "Russian"}[lang]
SUF = {"fr": "f", "de": "g", "ru": "r"}[lang]
def text(v):
    if isinstance(v, dict):
        s, c = v["say"], v.get("caption")
        return s if not c or c == s else f"{c}  \n  _Spoken:_ {s}"
    return ", ".join(v) if isinstance(v, list) else v
notes = NOTES.get(lesson, {}).get(lang, {})
out = [f"# Back-translation: {en['lesson.title']} ({num}{SUF}, {NAME})", "",
       f"Each line: the {NAME} text, then the English it was translated from. Notes mark anything that differs in meaning or setting.", ""]
for h in HEAD.get(lesson, {}).get(lang, []): out += [h, ""]
for k in en:
    if k in ("_meta", "linkedin.post"): continue
    out.append(f"- **{k}**: {text(tr[k])}  \n  _EN:_ {text(en[k])}")
    if k in notes: out.append(f"  \n  **Note:** {notes[k]}")
out += ["", "**linkedin.post**", "", f"{NAME}:", ""] + ["> " + l if l else ">" for l in tr["linkedin.post"].rstrip().split("\n")]
out += ["", "English:", ""] + ["> " + l if l else ">" for l in en["linkedin.post"].rstrip().split("\n")]
if "linkedin.post" in notes: out += ["", f"**Note:** {notes['linkedin.post']}"]
open(f"review/{lesson}/{lang}/back-translation.md", "w").write("\n".join(out) + "\n")
print("wrote", f"review/{lesson}/{lang}/back-translation.md")
