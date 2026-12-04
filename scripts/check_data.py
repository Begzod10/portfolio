#!/usr/bin/env python3
"""Sanity checks for the portfolio content (data/*.json, app/, resume).

Run with a Python that has pypdf for the PDF checks, e.g.:
    /path/to/venv/bin/python scripts/check_data.py
Everything except the PDF text check uses the standard library only.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
PUBLIC = ROOT / "public"
RESUME_HTML = ROOT / "resume" / "resume.html"
RESUME_PDF = PUBLIC / "images" / "Begzod_Jumaniyozov_Resume.pdf"

GITHUB = "https://github.com/Begzod10/"
REQUIRED_PROJECT_KEYS = {"id", "title", "description", "images", "tags", "bullets", "links", "tech", "meta"}
NEW_PROJECT_IDS = {"andoza_ai", "andoza_ai_mobile", "management_v2", "gennis_turon_v2"}
FORBIDDEN = re.compile(r"\bSenior\b", re.IGNORECASE)

errors = []


def fail(msg):
    errors.append(msg)


def public_file_exists(src):
    return (PUBLIC / src.lstrip("/")).is_file()


# 1. every data/*.json parses
data = {}
for f in sorted(DATA.glob("*.json")):
    try:
        data[f.stem] = json.loads(f.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        fail(f"{f.name}: invalid JSON ({e})")

# 2. no "Senior" in data/, app/, components/, resume HTML
text_files = [*DATA.glob("*.json"), *(ROOT / "app").rglob("*.ts*"), *(ROOT / "components").rglob("*.tsx")]
if RESUME_HTML.exists():
    text_files.append(RESUME_HTML)
for f in text_files:
    for n, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
        if FORBIDDEN.search(line):
            fail(f"{f.relative_to(ROOT)}:{n}: contains 'Senior'")

# 3. projects.json shape, new ids, local assets exist
projects = data.get("projects", [])
ids = [p.get("id") for p in projects]
if len(ids) != len(set(ids)):
    fail("projects.json: duplicate ids")
for p in projects:
    missing = REQUIRED_PROJECT_KEYS - p.keys()
    if missing:
        fail(f"projects.json[{p.get('id')}]: missing keys {sorted(missing)}")
    srcs = ([p["mainImage"]] if p.get("mainImage") else []) + [i["src"] for i in p.get("images", [])]
    for src in srcs:
        if not public_file_exists(src):
            fail(f"projects.json[{p.get('id')}]: image not found {src}")
for missing_id in sorted(NEW_PROJECT_IDS - set(ids)):
    fail(f"projects.json: new project '{missing_id}' missing")

# 4. skills icons exist
for group, items in data.get("skills", {}).items():
    for item in items:
        if item.get("icon") and not public_file_exists(item["icon"]):
            fail(f"skills.json[{group}/{item['name']}]: icon not found {item['icon']}")

# 5. about page: certificates + languages
about = data.get("aboutPage", {})
if not about.get("certificates"):
    fail("aboutPage.json: no certificates")
for c in about.get("certificates", []):
    if c.get("file") and not public_file_exists(c["file"]):
        fail(f"aboutPage.json: certificate file not found {c['file']}")
if not about.get("languages"):
    fail("aboutPage.json: no languages")

# 6. GitHub link consistent
contact_gh = [l["url"] for l in data.get("contact", {}).get("links", []) if l.get("name", "").lower() == "github"]
home_gh = data.get("home", {}).get("contact", {}).get("links", {}).get("github")
for where, url in [("contact.json", contact_gh[0] if contact_gh else None), ("home.json", home_gh)]:
    if url != GITHUB:
        fail(f"{where}: GitHub link is {url!r}, expected {GITHUB!r}")
all_data_text = "\n".join(f.read_text(encoding="utf-8") for f in DATA.glob("*.json"))
for other in set(re.findall(r"https://github\.com/([A-Za-z0-9_-]+)", all_data_text)) - {"Begzod10", "Begzod0766"}:
    fail(f"data/: unexpected GitHub account link github.com/{other}")

# 7. resume HTML + PDF
if not RESUME_HTML.exists():
    fail("resume/resume.html missing")
else:
    html = RESUME_HTML.read_text(encoding="utf-8")
    if "Middle Backend Developer" not in html:
        fail("resume.html: 'Middle Backend Developer' title missing")
    if GITHUB not in html:
        fail("resume.html: GitHub link missing")
try:
    import pypdf
except ImportError:
    fail("pypdf not available: run with a Python that has pypdf for the PDF checks")
else:
    reader = pypdf.PdfReader(str(RESUME_PDF))
    # Chrome emits some lines word-per-text-run; collapse whitespace before matching.
    pdf_text = re.sub(r"\s+", " ", " ".join(page.extract_text() or "" for page in reader.pages))
    if FORBIDDEN.search(pdf_text):
        fail("resume PDF: contains 'Senior'")
    if "Middle Backend Developer" not in pdf_text:
        fail("resume PDF: 'Middle Backend Developer' missing")
    if len(reader.pages) > 2:
        fail(f"resume PDF: {len(reader.pages)} pages, max 2")
    for word in ["Andoza AI", "Management V2", "Crash Course on Python"]:
        if word not in pdf_text:
            fail(f"resume PDF: '{word}' missing")
    print(f"resume PDF pages: {len(reader.pages)}")

if errors:
    print(f"FAIL ({len(errors)}):")
    for e in errors:
        print("  -", e)
    sys.exit(1)
print("OK: all checks passed")
