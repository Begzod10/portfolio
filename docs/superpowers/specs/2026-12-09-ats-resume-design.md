# ATS-friendly resume — design (small change)

**Why:** employers' ATS (Applicant Tracking System) parse the PDF text and score it against vacancy keywords. Extracting the current PDF with pypdf showed problems that hurt parsing.

**Goal:** one resume (EN + RU) that ATS parse cleanly, used both on the site and for applications. **Non-goals:** per-vacancy variants, rewriting experience/project text, site code changes.

## Approaches
- **A. Fix `resume/resume.html` and `resume_ru.html` in place** — chosen by owner. Small CSS/content edits, one file per language stays the single source.
- B. Separate plain `resume_ats.html` — safest for ATS, but two resumes to keep in sync; rejected.

## Changes (both languages)
1. Font → Arial and `font-variant-ligatures: none` (bold Helvetica Neue text extracted word-per-line; fi/fl came out as ligature glyphs).
2. Single column: contacts and Languages/Certificates no longer in a 2-column grid.
3. Languages: English B2, Russian B2 (CEFR) instead of percentages.
4. Dates: Turon `Sep 2019 – Present`, Gennis `Nov 2021 – Present`; CutZilla and PM/Tech Lead stay year-only.
5. Email → begzod0766@gmail.com.
6. Certificates: add the Udacity certificate (details from owner).
7. Regenerate both PDFs; no Education section (owner has certificates only).

## Checks
`scripts/check_data.py` gets ATS checks on the PDF text: no ligature glyphs (ﬁ ﬂ ﬃ), multi-word headings extract on one line (e.g. "Project Manager / Tech Lead"), CEFR levels present, new email present, max 2 pages.
