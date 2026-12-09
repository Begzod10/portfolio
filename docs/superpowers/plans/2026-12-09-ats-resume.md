# ATS-friendly Resume Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** EN and RU resume PDFs whose extracted text is clean for ATS parsers.

**Architecture:** Edit the two HTML sources in place, regenerate PDFs with headless Chrome (command in the HTML header comment), guard with new ATS checks in `scripts/check_data.py`.

**Tech Stack:** HTML/CSS, headless Google Chrome, Python + pypdf (`/Users/mac/Projects/my_bot/venv/bin/python`).

**Spec:** `docs/superpowers/specs/2026-12-09-ats-resume-design.md`

## Global Constraints

- Font `Arial, Helvetica, sans-serif`; `font-variant-ligatures: none` on `body`.
- No 2-column grids for `.contacts` and `.two` (single column). `.skills` label/value grid stays (row-wise, parses in order).
- Email `begzod0766@gmail.com` everywhere (href and text).
- Languages EN: `English — B2 (Upper-Intermediate)`, `Russian — B2 (Upper-Intermediate)`; RU: `Английский — B2 (выше среднего)`, `Русский — B2 (выше среднего)`.
- Dates EN: Turon `Sep 2019 – Present`, Gennis `Nov 2021 – Present`; RU: `сен. 2019 – н.в.`, `нояб. 2021 – н.в.`. Others unchanged.
- Udacity cert line EN: `Full Stack Development Track — Udacity, One Million Uzbek Coders (September 2020)` + `Verify: confirm.udacity.com/XWK2WDKC` linking `https://confirm.udacity.com/XWK2WDKC`; RU: `(сентябрь 2020)`, `Проверить:` (mirror the existing Coursera line's wording).
- Each PDF ≤ 2 pages. No experience/project text changes. No "Senior".

## Review Focus

- Bold multi-word text (name, `.head` titles, `<b>` in certificates) must extract on one line — covered by the raw-text check in Task 1.
- Ligature glyphs ﬁ ﬂ ﬃ ﬀ ﬄ must not appear in either PDF — Task 1.
- Old email `rimefara22` must not remain in HTML or PDF — Task 1.
- Page count may grow after removing grids — Task 1 keeps the ≤ 2 pages check; tighten spacing if it fails.
- RU file gets the same fixes as EN — Task 1 applies every check to both.

---

### Task 1: ATS fixes for both resumes

**Files:**
- Modify: `scripts/check_data.py` (section 7–8)
- Modify: `resume/resume.html`, `resume/resume_ru.html`
- Regenerate: `public/images/Begzod_Jumaniyozov_Resume.pdf`, `public/images/Begzod_Jumaniyozov_Resume_RU.pdf`

- [ ] **Step 1: Add failing checks** — a helper `ats_checks(label: str, raw_text: str, html: str, must_lines: list[str]) -> None` in `check_data.py`, called for EN and RU, where `raw_text` is the un-collapsed `extract_text()` join. It fails when: any of `ﬁﬂﬃﬀﬄ` is in `raw_text`; `rimefara22` is in `raw_text` or `html`; `begzod0766@gmail.com` is missing from `raw_text`; any string of `must_lines` is not found in `raw_text` as-is (spaces, not newlines). EN `must_lines`: `"Begzod Jumaniyozov"`, `"Project Manager / Tech Lead"`, `"Crash Course on Python"`, `"Full Stack Development Track"`, `"English — B2"`, `"Sep 2019 – Present"`, `"Nov 2021 – Present"`. RU `must_lines`: `"Begzod Jumaniyozov"`, `"Project Manager / Tech Lead"`, `"Full Stack Development Track"`, `"Английский — B2"`, `"сен. 2019 – н.в."`. Also drop the stale "Chrome emits some lines word-per-text-run" comment.
- [ ] **Step 2: Run** `/Users/mac/Projects/my_bot/venv/bin/python scripts/check_data.py` — expected FAIL listing ligature / split-line / email / B2 errors.
- [ ] **Step 3: Edit both HTML files** per Global Constraints (CSS: font + ligatures, `.contacts` and `.two` → block / single column; content: email, languages, dates, Udacity line).
- [ ] **Step 4: Regenerate both PDFs** with the Chrome command from each HTML's header comment (RU output `Begzod_Jumaniyozov_Resume_RU.pdf`).
- [ ] **Step 5: Run** the check script — expected `OK: all checks passed`, both PDFs ≤ 2 pages. If a split still shows, inspect `raw_text` around it and fix the CSS (e.g. drop `letter-spacing` on that element).
- [ ] **Step 6: Commit** spec, plan, script, both HTML, both PDFs:

```bash
git add docs/superpowers/specs/2026-12-09-ats-resume-design.md docs/superpowers/plans/2026-12-09-ats-resume.md scripts/check_data.py resume/resume.html resume/resume_ru.html public/images/Begzod_Jumaniyozov_Resume.pdf public/images/Begzod_Jumaniyozov_Resume_RU.pdf
git commit -m "Make resume PDFs ATS-friendly (clean text, CEFR, dates, Udacity)"
```
