"""Retrieval-augmented generation (RAG) lesson data. Illustrative.

Run:  python3 compute/run.py rag
Out:  data/generated/rag.json

A made-up university student handbook, cut into short chunks by topic. Positions on the "map of meaning"
are illustrative (a 2-D picture of embeddings), placed by hand so chunks on a topic sit together. Similarity is
derived from distance on that map, s = exp(-(d / `scale`)²), so the picture and the scores agree; it stands
in for cosine similarity between real embeddings. The language model's answers are written for
illustration; nothing here runs a language model.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {"scale": 0.25, "threshold": 0.5, "topK": 3}

TOPICS = {
    "exams": (0.30, 0.66), "fees": (0.72, 0.62), "library": (0.62, 0.26),
    "housing": (0.22, 0.24), "wellbeing": (0.46, 0.86), "it": (0.86, 0.88),
}
# id, section, topic, title, text
CHUNKS = [
    ("defer", "4.3", "exams", "Deferring an exam", "Requests to defer an exam must be made at least 10 working days before the exam, using the deferral form."),
    ("timetable", "4.1", "exams", "Exam timetable", "The exam timetable is published six weeks before the exam period."),
    ("ec", "4.4", "exams", "Extenuating circumstances", "If illness affects an exam, submit an extenuating circumstances claim within 5 working days."),
    ("results", "4.6", "exams", "Results", "Results are released on the student portal after the exam board meets."),
    ("resits", "4.5", "exams", "Resits", "Students who fail a module may resit it once in the August resit period."),
    ("tuition", "7.1", "fees", "Tuition fees", "Tuition fees are payable in three instalments: October, January and April."),
    ("resitfee", "7.4", "fees", "Resit fees", "A fee of £50 applies to each resit exam, payable when you register."),
    ("plans", "7.2", "fees", "Payment plans", "Payment plans can be arranged with the finance office."),
    ("refunds", "7.3", "fees", "Refunds", "If you withdraw, fees are refunded in proportion to the term remaining."),
    ("fines", "9.4", "library", "Library fines", "Overdue loans are charged at 20p a day, up to £5 per item."),
    ("loans", "9.2", "library", "Borrowing", "Undergraduates may borrow up to 15 items at a time."),
    ("hours", "9.1", "library", "Opening hours", "The main library is open 24 hours a day during term."),
    ("rooms", "9.3", "library", "Study rooms", "Group study rooms can be booked for up to three hours."),
    ("halls", "11.1", "housing", "Halls of residence", "First-year students are guaranteed a place in halls if they apply by 30 June."),
    ("rent", "11.2", "housing", "Paying rent", "Hall rent is paid termly by direct debit."),
    ("repairs", "11.3", "housing", "Repairs", "Report repairs in halls through the accommodation portal."),
    ("counselling", "12.1", "wellbeing", "Counselling", "Free, confidential counselling is available to all students."),
    ("disability", "12.2", "wellbeing", "Disability support", "Students with a disability can request reasonable adjustments, including extra exam time."),
    ("wifi", "13.1", "it", "Wi-Fi", "Connect to campus Wi-Fi with your university login."),
    ("printing", "13.2", "it", "Printing", "Each student gets £10 of printing credit a year."),
]
QUESTION = "How many days before an exam can I ask to defer it?"
FAIL_QUESTION = "How much does it cost to resit an exam?"
# known questions with the chunk that should come back, for testing retrieval
TESTS = [
    ("When is the exam timetable published?", "timetable"),
    ("How do I book a group study room?", "rooms"),
    ("Can I pay my fees in instalments?", "tuition"),
    ("How much does it cost to resit an exam?", "resitfee"),
    ("Is counselling free?", "counselling"),
]
NO_ANSWER_QUESTION = "Where can I park my car on campus?"


def similarity(p, q, scale):
    d = float(np.hypot(p[0] - q[0], p[1] - q[1]))
    return float(np.exp(-((d / scale) ** 2)))


def build(config: dict = CONFIG) -> dict:
    pos = {
        "defer": (0.24, 0.60), "timetable": (0.33, 0.70), "ec": (0.17, 0.68), "results": (0.30, 0.53), "resits": (0.38, 0.60),
        "tuition": (0.72, 0.74), "resitfee": (0.80, 0.57), "plans": (0.83, 0.70), "refunds": (0.68, 0.64),
        "fines": (0.64, 0.40), "loans": (0.72, 0.32), "hours": (0.60, 0.22), "rooms": (0.70, 0.20),
        "halls": (0.18, 0.30), "rent": (0.27, 0.20), "repairs": (0.16, 0.18),
        "counselling": (0.42, 0.88), "disability": (0.50, 0.84),
        "wifi": (0.85, 0.92), "printing": (0.92, 0.86),
    }
    # the question sits beside the deferral chunk; the resit-cost question falls between fees and the library,
    # nearer the library fines chunk (money words), which is the retrieval failure
    q = (0.16, 0.55)
    qf = (0.67, 0.50)
    qn = (0.06, 0.95)  # parking: nothing nearby
    scale = config["scale"]

    def rank(point):
        sims = sorted(((similarity(point, pos[c[0]], scale), c[0]) for c in CHUNKS), reverse=True)
        return [{"id": cid, "s": round(s, 2)} for s, cid in sims]

    top = rank(q)[: config["topK"]]
    fail = rank(qf)[: config["topK"]]
    test_points = {"timetable": None, "rooms": None, "tuition": None, "resitfee": qf, "counselling": None}
    tests = []
    for question, want in TESTS:
        p = test_points[want]
        if p is None:  # a question close to its intended chunk
            cx, cy = pos[want]
            p = (cx + 0.03, cy - 0.02)
        got = rank(p)[0]
        tests.append({"q": question, "want": want, "got": got["id"], "s": got["s"], "ok": got["id"] == want})
    none_best = rank(qn)[0]
    meta = {c[0]: {"section": c[1], "topic": c[2], "title": c[3], "text": c[4]} for c in CHUNKS}
    return {
        "provenance": provenance(),
        "config": config,
        "question": QUESTION,
        "failQuestion": FAIL_QUESTION,
        "noAnswerQuestion": NO_ANSWER_QUESTION,
        "nChunks": len(CHUNKS),
        "topics": {k: list(v) for k, v in TOPICS.items()},
        "chunks": [{"id": c[0], **meta[c[0]], "x": round(pos[c[0]][0], 3), "y": round(pos[c[0]][1], 3)} for c in CHUNKS],
        "query": list(q),
        "failQuery": list(qf),
        "noneQuery": list(qn),
        "top": top,
        "s1": top[0]["s"], "s2": top[1]["s"], "s3": top[2]["s"],
        "topSection": meta[top[0]["id"]]["section"],
        "deferDays": 10,
        "fail": fail,
        "failGot": meta[fail[0]["id"]]["title"],
        "tests": tests,
        "nTestsOk": sum(t["ok"] for t in tests),
        "noneBest": none_best,
    }
