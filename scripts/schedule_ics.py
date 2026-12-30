"""Make a calendar (.ics) of weekend scheduling sessions from deliverables/SCHEDULE.md.

Run:  python3 scripts/schedule_ics.py
Out:  deliverables/schedule.ics

Posts go out on Tuesdays and Thursdays at 4pm. Each week's posts are scheduled on LinkedIn the weekend
before, so there is one event per week, on the Saturday before (10:00 to 11:00, UK time), listing that
week's posts with their language, status, files and the text to paste. Posts already scheduled on
LinkedIn are left out; a week with nothing left to do gets no event.

It also checks that every video has a date (or is in the published table): every English video, and lists
the French, German and Russian videos made so far that the schedule doesn't include yet.
"""
from __future__ import annotations

import datetime as dt
import hashlib
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCHEDULE = os.path.join(ROOT, "deliverables", "SCHEDULE.md")
OUT = os.path.join(ROOT, "deliverables", "schedule.ics")
REPO = "https://github.com/Alyzande/video-engine/tree/main/deliverables/"
FLAG = {"English": "EN", "French": "FR", "German": "DE", "Russian": "RU"}
MONTHS = {m: i for i, m in enumerate(["January", "February", "March", "April", "May", "June", "July", "August",
                                      "September", "October", "November", "December"], 1)}
FIRST_YEAR = 2026  # the schedule starts in December 2026; January onwards is 2027

POST = re.compile(r"^### Post (\d+) · (\w+) (\d+) (\w+) · (.+)$")
STATUS = re.compile(r"^\*\*(.+?)\*\*\s*$")
INFO = re.compile(r"^(English|French|German|Russian), (.+?)\. \[Files\]\(([^)]+)\)\s*$")


def parse(path: str) -> list[dict]:
    lines = open(path, encoding="utf-8").read().split("\n")
    posts, cur = [], None
    for line in lines:
        m = POST.match(line)
        if m:
            n, wday, day, month, title = m.groups()
            year = FIRST_YEAR if MONTHS[month] == 12 else FIRST_YEAR + 1
            date = dt.date(year, MONTHS[month], int(day))
            assert date.strftime("%A") == wday, f"Post {n}: {wday} {day} {month} is a {date:%A}"
            cur = {"n": int(n), "date": date, "title": title, "status": "", "lang": "", "what": "", "files": "", "text": []}
            posts.append(cur)
            continue
        if cur is None:
            continue
        if line.startswith("## "):  # a section or month heading ends the post
            cur = None
            continue
        if not cur["status"] and (m := STATUS.match(line)):
            cur["status"] = m.group(1)
        elif not cur["lang"] and (m := INFO.match(line)):
            cur["lang"], cur["what"], cur["files"] = m.groups()
        elif line.startswith(">"):
            cur["text"].append(line[1:].lstrip() if line != ">" else "")
    for p in posts:
        assert p["status"] and p["lang"], f"Post {p['n']}: missing status or language line"
        v = re.match(r"video (\d+)", p["what"])
        p["video"] = int(v.group(1)) if v else None
        p["scheduled"] = "Scheduled on LinkedIn" in p["status"]
        p["url"] = REPO + p["files"] if not p["files"].startswith("../") else REPO.replace("deliverables/", "") + p["files"][3:]
    return posts


def esc(s: str) -> str:
    return s.replace("\\", "\\\\").replace(";", "\\;").replace(",", "\\,").replace("\n", "\\n")


def fold(line: str) -> str:
    """Fold a content line at 75 octets without splitting a UTF-8 character (RFC 5545, 3.1)."""
    out, cur = [], b""
    for ch in line:
        b = ch.encode("utf-8")
        if len(cur) + len(b) > (75 if not out else 74):
            out.append(cur.decode("utf-8"))
            cur = b""
        cur += b
    out.append(cur.decode("utf-8"))
    return "\r\n ".join(out)


VTIMEZONE = """BEGIN:VTIMEZONE
TZID:Europe/London
BEGIN:DAYLIGHT
TZOFFSETFROM:+0000
TZOFFSETTO:+0100
TZNAME:BST
DTSTART:19700329T010000
RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU
END:DAYLIGHT
BEGIN:STANDARD
TZOFFSETFROM:+0100
TZOFFSETTO:+0000
TZNAME:GMT
DTSTART:19701025T020000
RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU
END:STANDARD
END:VTIMEZONE"""


def describe(p: dict) -> str:
    when = f"{p['date']:%A} {p['date'].day} {p['date']:%B} at 4pm"
    head = f"[{FLAG[p['lang']]}] Post {p['n']} · {when} · {p['title']}\n{p['lang']}, {p['what']}"
    status = p["status"]
    if "Not in LinkedIn" in status:
        status = "CHECK: marked as done, but not in LinkedIn's scheduled list. Schedule it if it hasn't gone out."
    text = "\n".join(p["text"]).strip()
    return f"{head}\nStatus: {status}\nFiles: {p['url']}\n\nText to paste:\n{text}"


def build(posts: list[dict]) -> tuple[str, list[tuple[dt.date, list[dict]]]]:
    weeks: dict[dt.date, list[dict]] = {}
    for p in posts:
        if p["scheduled"]:
            continue
        monday = p["date"] - dt.timedelta(days=p["date"].weekday())
        weeks.setdefault(monday - dt.timedelta(days=2), []).append(p)  # the Saturday before
    stamp = dt.datetime.now(dt.timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Alyzande//LinkedIn posting schedule//EN",
             "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:LinkedIn posting schedule",
             "X-WR-TIMEZONE:Europe/London", *VTIMEZONE.split("\n")]
    out = []
    for sat, ps in sorted(weeks.items()):
        ps.sort(key=lambda p: p["date"])
        flags = " ".join(f"{p['date']:%a}[{FLAG[p['lang']]}]" for p in ps)
        summary = f"Schedule LinkedIn for week of {sat + dt.timedelta(days=2):%-d %b}: {flags}"
        if any("Not in LinkedIn" in p["status"] for p in ps):
            summary += " (check one first)"
        desc = ("Schedule these posts on LinkedIn for 4pm on the day. Watch any video marked "
                "\"Watch the video first\" before scheduling it.\n\n" + "\n\n----------\n\n".join(describe(p) for p in ps))
        uid = hashlib.sha1(f"alyzande-schedule-{sat.isoformat()}".encode()).hexdigest()[:16] + "@alyzande-video-engine"
        lines += ["BEGIN:VEVENT", f"UID:{uid}", f"DTSTAMP:{stamp}",
                  f"DTSTART;TZID=Europe/London:{sat:%Y%m%d}T100000",
                  f"DTEND;TZID=Europe/London:{sat:%Y%m%d}T110000",
                  f"SUMMARY:{esc(summary)}", f"DESCRIPTION:{esc(desc)}",
                  "BEGIN:VALARM", "ACTION:DISPLAY", f"DESCRIPTION:{esc(summary)}", "TRIGGER:-PT0M", "END:VALARM",
                  "END:VEVENT"]
        out.append((sat, ps))
    lines.append("END:VCALENDAR")
    return "\r\n".join(fold(l) for l in lines) + "\r\n", out


def check(posts: list[dict]) -> list[str]:
    """Every English video has a date (1–3 are published); list translations made but not yet scheduled."""
    problems = []
    dated = {(p["lang"], p["video"]) for p in posts if p["video"]}
    # posts already published are listed in a table, not as post blocks
    src = open(SCHEDULE, encoding="utf-8").read()
    pub = src.split("## Already published", 1)[1].split("\n## ", 1)[0]
    dated |= {(lang, int(n)) for n, lang in re.findall(r"^\| [^|]+ \| (\d+) \| .+? \| (\w+) \|$", pub, re.M)}
    missing_en = [v for v in range(1, 61) if ("English", v) not in dated]
    if missing_en:
        problems.append(f"English videos with no date: {missing_en}")
    made_dir = os.path.join(ROOT, "deliverables")
    for lang, code in [("French", "fr"), ("German", "de"), ("Russian", "ru")]:
        made = sorted(int(d) for d in os.listdir(made_dir) if d.isdigit()
                      and os.path.isdir(os.path.join(made_dir, d, code))
                      and any(f.endswith(f"-{code}.mp4") for f in os.listdir(os.path.join(made_dir, d, code))))
        missing = [v for v in made if (lang, v) not in dated]
        if missing:
            problems.append(f"{lang} videos made but not on the schedule: {missing}")
    return problems


def main() -> int:
    posts = parse(SCHEDULE)
    ics, weeks = build(posts)
    open(OUT, "w", encoding="utf-8", newline="").write(ics)
    todo = sum(len(ps) for _, ps in weeks)
    print(f"{len(posts)} posts in the schedule, {sum(p['scheduled'] for p in posts)} already scheduled on LinkedIn, "
          f"{todo} to schedule in {len(weeks)} weekend sessions → {os.path.relpath(OUT, ROOT)}")
    for sat, ps in weeks:
        print(f"  Sat {sat:%d %b %Y}: " + ", ".join(f"Post {p['n']} {p['date']:%a %d %b} [{FLAG[p['lang']]}]" for p in ps))
    problems = check(posts)
    for pr in problems:
        print("CHECK:", pr)
    if not problems:
        print("Every video made so far has a date.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
