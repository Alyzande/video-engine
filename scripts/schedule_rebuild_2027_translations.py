"""One-off: add every French, German and Russian video made so far to deliverables/SCHEDULE.md.

English posts (and the posts without a video) keep their dates. Translations follow the plan: French and
German at least 3 weeks after their English video, Russian at least 3 weeks after both of those. They go on
Wednesdays at 4pm and on the Thursdays that held a translation; a Wednesday is used only when two or more are
ready, so a Thursday is never left empty without need. After 30 September (English finished) they carry on
Tuesdays and Thursdays. Posts already scheduled on LinkedIn or awaiting a check don't move. Post numbers
follow the date order. Post text comes from deliverables/<N>/<lang>/linkedin-post.md.
"""
import datetime as dt, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import schedule_ics as S

D = dt.timedelta; GAP = D(weeks=3)
LANG = {"French": "fr", "German": "de", "Russian": "ru"}
text = open(S.SCHEDULE, encoding="utf-8").read()
posts = S.parse(S.SCHEDULE)

# raw blocks of the posts, to keep their status, info and text lines as they are
blocks = {}
for m in re.finditer(r"^### Post (\d+) · .+?\n(.*?)(?=^### |^## |\Z)", text, re.M | re.S):
    blocks[int(m.group(1))] = m.group(2).rstrip("\n")

en = {p["video"]: p["date"] for p in posts if p["lang"] == "English" and p["video"]}
en.update({1: dt.date(2026, 12, 13), 2: dt.date(2026, 12, 17), 3: dt.date(2026, 12, 18)})
title = {p["video"]: p["title"] for p in posts if p["lang"] == "English" and p["video"]}
title.update({1: "K-means", 2: "Linear regression", 3: "Gradient descent"})

stay = [p for p in posts if p["lang"] == "English" or p["scheduled"] or "Not in LinkedIn" in p["status"]]
movable = [p for p in posts if p not in stay]
taken = {p["date"] for p in stay}
made = sorted((g, int(n)) for n in os.listdir("deliverables") if n.isdigit() for g, c in LANG.items()
              if os.path.exists(f"deliverables/{n}/{c}/linkedin-post.md"))
placed = {(p["lang"], p["video"]): p["date"] for p in stay if p["lang"] in LANG}
rest = [it for it in made if it not in placed]
order = {"French": 0, "German": 1, "Russian": 2}

def ready(it):
    g, v = it
    if g != "Russian":
        return en[v] + GAP
    f, d = placed.get(("French", v)), placed.get(("German", v))
    return None if f is None or d is None else max(f, d) + GAP

thu = [p["date"] for p in movable]
wed = [dt.date(2027, 1, 6) + D(weeks=i) for i in range(39)]
days = sorted(set(thu + wed))
d = dt.date(2027, 9, 30)
while d < dt.date(2028, 12, 31):
    d += D(days=1)
    if d.weekday() in (1, 3) and d not in taken:
        days.append(d)
last = None
for day in days:
    if not rest:
        break
    el = [it for it in rest if ready(it) is not None and ready(it) <= day]
    if len(el) < (2 if day.weekday() == 2 else 1):
        continue
    el.sort(key=lambda it: (ready(it), it[1], order[it[0]]))
    it = next((x for x in el if x[0] != last), el[0])
    placed[it] = day; rest.remove(it); last = it[0]
assert not rest, rest

old_status = {(p["lang"], p["video"]): p["status"] for p in movable}
entries = []
for p in stay:
    entries.append({"date": p["date"], "title": p["title"], "body": blocks[p["n"]], "p": p})
for (g, v), day in placed.items():
    if any(e["p"].get("lang") == g and e["p"].get("video") == v for e in entries):
        continue
    c = LANG[g]
    status = old_status.get((g, v), "👀 Watch the video first, then schedule")
    body_text = open(f"deliverables/{v}/{c}/linkedin-post.md", encoding="utf-8").read().rstrip()
    quote = "\n".join("> " + l if l else ">" for l in body_text.split("\n"))
    body = f"\n**{status}**  \n{g}, video {v}. [Files]({v}/{c})\n\n{quote}"
    entries.append({"date": day, "title": title[v], "body": body, "p": {"scheduled": False, "status": status}})
entries.sort(key=lambda e: e["date"])
for i, e in enumerate(entries, 1):
    e["n"] = i

def head(e):
    return f"### Post {e['n']} · {e['date']:%A} {e['date'].day} {e['date']:%B} · {e['title']}"

sched = [e for e in entries if e["p"].get("scheduled")]
check = [e for e in entries if "Not in LinkedIn" in e["p"]["status"]]
todo = [e for e in entries if e not in sched and e not in check]

top, rest_text = text.split("## Scheduled on LinkedIn", 1)
top = top.replace("Posts go out on Tuesdays and Thursdays at 4pm, in the order below.",
                  "Posts go out at 4pm, in the order below: English on Tuesdays and Thursdays; the French, German and "
                  "Russian versions on Wednesdays and some Thursdays (French and German about 3 weeks after the English "
                  "video, Russian about 3 weeks after those). From October, when the English videos are all out, the "
                  "translations carry on Tuesdays and Thursdays.")
top = re.sub(r"Last updated: .*", f"Last updated: {dt.date.today().day} {dt.date.today():%B %Y}", top)
top = re.sub(r"\| Still to schedule \| \d+ \|", f"| Still to schedule | {len(todo)} |", top)
intro_sched = rest_text.split("### Post", 1)[0]
check_intro = re.search(r"## To check\n\n(.*?)\n\n### Post", text, re.S).group(1)
out = [top + "## Scheduled on LinkedIn" + intro_sched.rstrip("\n") + "\n"]
for e in sched:
    out.append("\n" + head(e) + "\n" + e["body"].rstrip("\n") + "\n")
out.append("\n## To check\n\n" + check_intro + "\n")
for e in check:
    out.append("\n" + head(e) + "\n" + e["body"].rstrip("\n") + "\n")
out.append("\n## Still to schedule\n\nWork down from the top.\n")
month = None
for e in todo:
    mth = f"{e['date']:%B %Y}"
    if mth != month:
        out.append(f"\n## {mth}\n")
        month = mth
    out.append("\n" + head(e) + "\n" + e["body"].rstrip("\n") + "\n")
open(S.SCHEDULE, "w", encoding="utf-8").write("".join(out))
print(f"{len(entries)} posts: {len(sched)} scheduled, {len(check)} to check, {len(todo)} to schedule; last {entries[-1]['date']}")
