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
RESUME_RU_HTML = ROOT / "resume" / "resume_ru.html"
RESUME_RU_PDF = PUBLIC / "images" / "Begzod_Jumaniyozov_Resume_RU.pdf"
RESUME_FS_HTML = ROOT / "resume" / "resume_fullstack.html"
RESUME_FS_PDF = PUBLIC / "images" / "Begzod_Jumaniyozov_Resume_Fullstack.pdf"
RESUME_FS_RU_HTML = ROOT / "resume" / "resume_fullstack_ru.html"
RESUME_FS_RU_PDF = PUBLIC / "images" / "Begzod_Jumaniyozov_Resume_Fullstack_RU.pdf"

GITHUB = "https://github.com/Begzod10/"
REQUIRED_PROJECT_KEYS = {"id", "title", "description", "images", "tags", "bullets", "links", "tech", "meta"}
NEW_PROJECT_IDS = {
    "andoza_ai", "andoza_ai_mobile", "management_v2", "gennis_turon_v2",
    "programming_platform", "life_tracker", "interview_prep", "mahalla_platform", "yoshlar_agentligi",
}
PM_ROLE = "Project Manager / Tech Lead"
REQUIRED_SKILLS = {
    "WebSocket", "PostGIS", "GitHub Actions CI/CD", "pytest", "Turborepo monorepo",
    "Sentry / structlog", "AI-assisted development (Claude Code)",
}
FORBIDDEN = re.compile(r"\bSenior\b", re.IGNORECASE)

errors = []


def fail(msg):
    errors.append(msg)


LIGATURES = "\ufb01\ufb02\ufb03\ufb00\ufb04"
OLD_EMAIL = "rimefara22"
NEW_EMAIL = "begzod0766@gmail.com"


def orphan_heading_checks(label, reader, html):
    """A section heading must not be the last line of a page (its content starts on the next page)."""
    headings = {re.sub(r"<[^>]+>", "", h).strip().upper() for h in re.findall(r"<h2>(.*?)</h2>", html)}
    for i, page in enumerate(reader.pages[:-1], 1):
        lines = [ln.strip() for ln in (page.extract_text() or "").splitlines() if ln.strip()]
        if lines and lines[-1].upper() in headings:
            fail(f"{label}: heading {lines[-1]!r} is alone at the bottom of page {i}")


def ats_checks(label, raw_text, html, must_lines, name_line="Begzod Jumaniyozov"):
    """ATS parsers read the raw PDF text: no ligature glyphs, phrases on one line, current email."""
    found = sorted({ch for ch in raw_text if ch in LIGATURES})
    if found:
        fail(f"{label}: ligature glyphs {found} in PDF text")
    if OLD_EMAIL in raw_text or OLD_EMAIL in html:
        fail(f"{label}: old email {OLD_EMAIL!r} still present")
    if NEW_EMAIL not in raw_text:
        fail(f"{label}: {NEW_EMAIL!r} missing from PDF text")
    if not raw_text.startswith(name_line):
        fail(f"{label}: name heading does not extract as one line")
    for line in must_lines:
        if line not in raw_text:
            fail(f"{label}: {line!r} not on one line in PDF text")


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
if RESUME_RU_HTML.exists():
    text_files.append(RESUME_RU_HTML)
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

by_id = {p.get("id"): p for p in projects}
if by_id.get("gennis_turon_v2", {}).get("meta", {}).get("role") != PM_ROLE:
    fail(f"projects.json[gennis_turon_v2]: role should be {PM_ROLE!r}")

# 4. skills icons exist, required skills present
for group, items in data.get("skills", {}).items():
    for item in items:
        if item.get("icon") and not public_file_exists(item["icon"]):
            fail(f"skills.json[{group}/{item['name']}]: icon not found {item['icon']}")

skill_names = {i["name"] for items in data.get("skills", {}).values() for i in items}
for missing_skill in sorted(REQUIRED_SKILLS - skill_names):
    fail(f"skills.json: missing skill {missing_skill!r}")

# 5. about page: PM experience, certificates + languages
about = data.get("aboutPage", {})
if not any(PM_ROLE in e.get("role", "") for e in about.get("experiences", [])):
    fail(f"aboutPage.json: no experience with role {PM_ROLE!r}")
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
    if PM_ROLE not in html:
        fail(f"resume.html: {PM_ROLE!r} missing")
    if GITHUB not in html:
        fail("resume.html: GitHub link missing")
try:
    import pypdf
except ImportError:
    fail("pypdf not available: run with a Python that has pypdf for the PDF checks")
else:
    reader = pypdf.PdfReader(str(RESUME_PDF))
    raw_text = "\n".join(page.extract_text() or "" for page in reader.pages)
    pdf_text = re.sub(r"\s+", " ", raw_text)
    orphan_heading_checks("resume PDF", reader, html if RESUME_HTML.exists() else "")
    ats_checks("resume PDF", raw_text, html if RESUME_HTML.exists() else "", [
        "Project Manager / Tech Lead — Turon V2", "Crash Course on Python", "Full Stack Development Track",
        "English — B2", "Russian — B1", "Sep 2019 – Present", "Nov 2021 – Present",
        "LLM API integration (OpenAI, Gemini)", "PostGIS (geospatial data)",
    ])
    if FORBIDDEN.search(pdf_text):
        fail("resume PDF: contains 'Senior'")
    if "Middle Backend Developer" not in pdf_text:
        fail("resume PDF: 'Middle Backend Developer' missing")
    if len(reader.pages) > 2:
        fail(f"resume PDF: {len(reader.pages)} pages, max 2")
    for word in ["Andoza AI", "Management V2", "Crash Course on Python", PM_ROLE, "Programming Platform",
                 "Life Tracker", "Interview Prep", "Mahalla Development Platform", "Yoshlar Agentligi",
                 "AI-assisted development (Claude Code)"]:
        if word not in pdf_text:
            fail(f"resume PDF: '{word}' missing")
    print(f"resume PDF pages: {len(reader.pages)}")

    # 8. Russian resume (translation of resume.html)
    if not RESUME_RU_HTML.exists() or not RESUME_RU_PDF.exists():
        fail("resume_ru.html or Begzod_Jumaniyozov_Resume_RU.pdf missing")
    else:
        ru_html = RESUME_RU_HTML.read_text(encoding="utf-8")
        for word in ["Middle Backend", PM_ROLE, GITHUB]:
            if word not in ru_html:
                fail(f"resume_ru.html: {word!r} missing")
        ru = pypdf.PdfReader(str(RESUME_RU_PDF))
        ru_raw = "\n".join(page.extract_text() or "" for page in ru.pages)
        ru_text = re.sub(r"\s+", " ", ru_raw)
        orphan_heading_checks("RU resume PDF", ru, ru_html)
        ats_checks("RU resume PDF", ru_raw, ru_html, [
            "Project Manager / Tech Lead — Turon V2", "Full Stack Development Track",
            "Английский — B2", "Русский — B1", "сен. 2019 – н.в.", "нояб. 2021 – н.в.",
            "Интеграция LLM API (OpenAI, Gemini)", "PostGIS (геоданные, geospatial)",
        ], name_line="Бегзод Жуманиязов (Begzod Jumaniyozov)")
        if FORBIDDEN.search(ru_text) or re.search(r"сеньор|синьор", ru_text, re.IGNORECASE):
            fail("RU resume PDF: contains 'Senior'")
        if len(ru.pages) > 2:
            fail(f"RU resume PDF: {len(ru.pages)} pages, max 2")
        print(f"RU resume PDF pages: {len(ru.pages)}")

    # 9. Fullstack variant (same facts as resume.html, fullstack title/summary/skills order)
    if not RESUME_FS_HTML.exists() or not RESUME_FS_PDF.exists():
        fail("resume_fullstack.html or Begzod_Jumaniyozov_Resume_Fullstack.pdf missing")
    else:
        fs_html = RESUME_FS_HTML.read_text(encoding="utf-8")
        fs = pypdf.PdfReader(str(RESUME_FS_PDF))
        fs_raw = "\n".join(page.extract_text() or "" for page in fs.pages)
        if FORBIDDEN.search(fs_raw):
            fail("fullstack resume PDF: contains 'Senior'")
        if len(fs.pages) > 2:
            fail(f"fullstack resume PDF: {len(fs.pages)} pages, max 2")
        orphan_heading_checks("fullstack resume PDF", fs, fs_html)
        ats_checks("fullstack resume PDF", fs_raw, fs_html, [
            "Fullstack Developer", "Project Manager / Tech Lead — Turon V2", "React", "TypeScript",
            "LLM API integration (OpenAI, Gemini)", "English — B2", "Russian — B1", "Sep 2019 – Present", "Nov 2021 – Present",
            "Full Stack Development Track",
        ])
        print(f"fullstack resume PDF pages: {len(fs.pages)}")

    # 10. Russian fullstack variant (translation of resume_fullstack.html)
    if not RESUME_FS_RU_HTML.exists() or not RESUME_FS_RU_PDF.exists():
        fail("resume_fullstack_ru.html or Begzod_Jumaniyozov_Resume_Fullstack_RU.pdf missing")
    else:
        fsr_html = RESUME_FS_RU_HTML.read_text(encoding="utf-8")
        fsr = pypdf.PdfReader(str(RESUME_FS_RU_PDF))
        fsr_raw = "\n".join(page.extract_text() or "" for page in fsr.pages)
        if FORBIDDEN.search(fsr_raw) or re.search(r"сеньор|синьор", fsr_raw, re.IGNORECASE):
            fail("RU fullstack resume PDF: contains 'Senior'")
        if len(fsr.pages) > 2:
            fail(f"RU fullstack resume PDF: {len(fsr.pages)} pages, max 2")
        orphan_heading_checks("RU fullstack resume PDF", fsr, fsr_html)
        ats_checks("RU fullstack resume PDF", fsr_raw, fsr_html, [
            "Middle Fullstack-разработчик", "Project Manager / Tech Lead — Turon V2", "React", "TypeScript",
            "Интеграция LLM API (OpenAI, Gemini)", "Английский — B2", "Русский — B1", "сен. 2019 – н.в.",
            "Full Stack Development Track",
        ], name_line="Бегзод Жуманиязов (Begzod Jumaniyozov)")
        print(f"RU fullstack resume PDF pages: {len(fsr.pages)}")

if errors:
    print(f"FAIL ({len(errors)}):")
    for e in errors:
        print("  -", e)
    sys.exit(1)
print("OK: all checks passed")
