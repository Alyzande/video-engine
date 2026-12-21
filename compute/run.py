"""Generate lesson data:  python3 compute/run.py kmeans [--check]

--check  regenerates in memory and fails if the committed JSON differs (determinism / staleness).
"""
from __future__ import annotations

import argparse
import importlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))

from edu.common import to_jsonable, write_json  # noqa: E402


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("topic")
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()
    mod = importlib.import_module(f"edu.topics.{args.topic}")
    # The main data, then any language variants (e.g. Russian amounts in roubles): <topic>.<lang>.json
    jobs = [(ROOT / "data" / "generated" / f"{args.topic}.json", {})]
    for lang, kwargs in getattr(mod, "VARIANTS", {}).items():
        jobs.append((ROOT / "data" / "generated" / f"{args.topic}.{lang}.json", kwargs))
    for out, kwargs in jobs:
        payload = mod.build(**kwargs)
        if args.check:
            fresh = json.dumps(to_jsonable(payload), indent=1, ensure_ascii=False) + "\n"
            if not out.exists() or out.read_text(encoding="utf-8") != fresh:
                print(f"STALE: {out} differs from regenerated data. Run without --check.")
                return 1
            print(f"OK: {out} is up to date.")
            continue
        write_json(out, payload)
        print(f"wrote {out.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
