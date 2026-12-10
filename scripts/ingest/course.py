"""Which course the ingest scripts are working on.

Pick the course with the COURSE env var (default "1592"):

    COURSE=1692 npm run ingest:all

Per-course settings (source file names, textbook) live in content/courses.json,
shared with the server (src/server/course.ts). Outputs go to content/<COURSE>/.
"""

from __future__ import annotations

import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONTENT_ROOT = ROOT / "content"

COURSE_ID = os.environ.get("COURSE", "").strip() or "1592"
_all = json.loads((CONTENT_ROOT / "courses.json").read_text(encoding="utf-8"))
if COURSE_ID not in _all:
    sys.exit(f"Unknown COURSE {COURSE_ID!r}. Known: {', '.join(_all)} (see content/courses.json)")
_cfg = _all[COURSE_ID]

COURSE_CODE: str = _cfg["code"]

# Outputs for this course.
CONTENT = CONTENT_ROOT / COURSE_ID
UNITS_DIR = CONTENT / "units"
BANK_DIR = CONTENT / "question-bank"

# Raw source materials (gitignored).
MATERIALS = ROOT / _cfg["materials"]["dir"]
TERMS_XLSX = MATERIALS / _cfg["materials"]["terms"]
EXAM_KEY_DOCX = MATERIALS / _cfg["materials"]["exam_key"]
STUDY_GUIDES_DIR = ROOT / _cfg["materials"]["study_guides_dir"]

# Open textbook (shared store; both books are fetched by fetch_pressbooks.py).
TEXTBOOK_LABEL: str = _cfg["textbook"]["label"]
TEXTBOOK_DIR = CONTENT_ROOT / "textbooks" / _cfg["textbook"]["slug"]
TEXTBOOK_INDEX = TEXTBOOK_DIR / "index.json"
