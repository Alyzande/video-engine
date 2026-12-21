import json, re
NB = "\u00a0"
def typo(s):  # French spacing: non-breaking space before : ; ? !
    return re.sub(r" ([:;?!])", NB + r"\1", s)
def walk(v, f):
    if isinstance(v, str): return f(v)
    if isinstance(v, list): return [walk(x, f) for x in v]
    if isinstance(v, dict): return {k: walk(x, f) for k, x in v.items()}
    return v
META = {"fr": "fr-FR", "de": "de-DE", "ru": "ru-RU"}
def write(lesson, lang, S):
    en = json.load(open(f"i18n/en/{lesson}.json"))
    missing = (set(en) - {"_meta"}) ^ set(S)
    assert not missing, missing
    def vs(v): return sorted(re.findall(r"\{\w+\}", json.dumps(v, ensure_ascii=False)))
    for k in S:
        if isinstance(S[k], dict) and isinstance(en[k], dict):
            assert set(vs(S[k])) == set(vs(en[k])), (lesson, lang, k, vs(S[k]), vs(en[k]))
            for e in S[k].get("emphasis", []):
                assert e in S[k].get("caption", S[k]["say"]), (lesson, lang, k, e)
        if k.endswith("highlight") and k[:-9] + "title" in S:
            assert S[k] in S[k[:-9] + "title"], (lesson, lang, k)
        if k.endswith(".emphasis"):
            for e in S[k]: assert e in S[k[:-9] + ".caption"], (lesson, lang, k)
    if lang == "fr": S = walk(S, typo)
    out = {"_meta": {"language": META[lang], "status": "draft-for-review", "reviewedBy": None, "lessonVersion": 1, "translatedFrom": "en-GB"}, **S}
    p = f"i18n/{lang}/{lesson}.json"
    json.dump(out, open(p, "w"), indent=1, ensure_ascii=False); open(p, "a").write("\n")
    print("wrote", p)
