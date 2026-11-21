# BOOK LIBRARY VERIFICATION â€” BATCH 1 (2026-11-15)

> Source of truth: filesystem scan of `.claude/knowledge/books/`
> Scope: all files required by mission + any additional files discovered in folder
> Rule: no assumption from filename alone; metadata/status verified where directly evidenced on disk. PDF deep metadata extraction tools (pdfinfo) not invoked in this batch; verification basis recorded per item.

## 1. Inventory (all files present)

| # | Required title (mission) | PDF on disk | TXT on disk | PDF bytes | TXT bytes | Pair status | Notes |
|---|---|---:|---:|---:|---:|---|---|
| 1 | Active Portfolio Management.pdf | Yes | Yes | 385,610 | 29,967 | COMPLETE | TXT is extract/TOC-level (small vs PDF) â€” needs adequacy review vs PDF |
| 2 | MODERN_PORTFOLIO.pdf | Yes | Yes | 31,235,159 | 23,533 | COMPLETE | MPT 9th ed (Elton et al.) per existing evidence |
| 3 | portfolio-optimization-book.pdf | Yes | Yes | 24,434,683 | 10,353 | COMPLETE | Palomar per existing evidence |
| 4 | Investments-Textbook-12th.pdf | Yes | **No** | 75,480,302 | - | **PDF ONLY** | Must create TXT/OCR/extraction; do not skip |
| 5 | Advances in Financial Machine Learning.pdf | Yes | Yes | 8,893,995 | 11,364 | COMPLETE | LÃ³pez de Prado per existing evidence |
| 6 | Algorithmic Trading Winning Strategies and their rationale ernest chan.pdf | Yes | Yes | 2,314,526 | 9,083 | COMPLETE | Ernie Chan per existing evidence |
| 7 | analysis-of-financial-time-series-copy-2ffgm3v.pdf | Yes | Yes | 4,595,723 | 7,171 | COMPLETE | Tsay (edition/year must be verified vs PDF; possible 2nd ed per prior notes) |
| 8 | wiley-series-in-probability-and-statistics-ruey-s.-tsay-analysis-of-financial-time-series_-financial-econometrics-wiley-sons-2002.pdf | Yes | Yes | 4,435,445 | 14,782 | COMPLETE | Tsay Wiley 2002 per filename; must verify not same edition as #7 before merge |
| 9 | Corporate Finance-13th.pdf | Yes | **No** | 33,682,308 | - | **PDF ONLY** | Ross et al. 13th ed per prior inventory; must create extraction |
| 10 | CORPORATE-FINANCE-AND-INVESTMENT.pdf | Yes | **No** | 9,291,924 | - | **PDF ONLY** | Metadata/content must be verified from PDF |
| 11 | Prentice Hall Spreadsheet Modeling in Corporate Finance (1).pdf | Yes | Yes | 1,561,210 | 20,123 | COMPLETE | Holden per prior inventory |
| 12 | Theory_and_Practice_06_01.pdf | Yes | Yes | 549,224 | 31,276 | COMPLETE | Likely Damodaran-related note per prior inventory; verify from PDF |
| 13 | Financial-Modeling-Textbook5th-Ed.pdf | Yes | Yes | 43,786,629 | 5,406 | COMPLETE | Benninga 5th per prior evidence |
| 14 | Financial-Modeling.pdf | Yes | Yes | 9,018,952 | 8,985 | COMPLETE | Benninga 4th per prior evidence; different edition/version from #13 â€” do not merge without verification |
| 15 | Excel-eBook.pdf | Yes | Yes | 6,615,125 | 4,920 | COMPLETE | Cheng per prior inventory |
| 16 | Financial Analysis with Microsoft Excel ( PDFDrive ).pdf | Yes | Yes | 8,565,395 | 15,100 | COMPLETE | Mayes/Shank 7th ed per prior evidence |
| 17 | Trading-Exchanges-Market-Microstructure-Practitioners Draft Copy.pdf | Yes | Yes | 620,148 | 18,683 | COMPLETE | Harris draft copy per prior evidence; encrypted-print-only noted previously |
| 18 | Domain-Driven-Design.pdf | Yes | Yes | 3,784,410 | 11,150 | COMPLETE | "Learning Domain-Driven Design" (Khononov) per prior inventory note â€” must verify actual title/author vs filename before use as "DDD" |

**Mission-required count covered:** all 17 mission-listed titles present as PDFs. **Additional discovery:** none beyond mission list. **Total library files:** 33 (17 PDF + 16 TXT).

## 2. Pair/adequacy flags (Batch 1)

| Book | Flag | Action required |
|---|---|---|
| Investments-Textbook-12th.pdf | MISSING_TXT | Produce chapter-aware extraction/TXT artifact in work area (no overwrite of source PDF) |
| Corporate Finance-13th.pdf | MISSING_TXT | Produce extraction artifact |
| CORPORATE-FINANCE-AND-INVESTMENT.pdf | MISSING_TXT | Produce extraction artifact + verify metadata |
| analysis-of-financial-time-series-copy-2ffgm3v + wiley...tsay...2002 | EDITION_VERIFICATION_REQUIRED | Do not merge; verify author/edition/year/content overlap from PDFs |
| Financial-Modeling.pdf + Financial-Modeling-Textbook5th-Ed.pdf | EDITION_VERIFICATION_REQUIRED | Different editions confirmed by prior evidence; keep separate, synthesize |
| Most TXTs (very small vs large PDFs) | LIKELY_TOC_ONLY | Prior BOOK_SOURCE_QUALITY indicates many TXTs are TOC/minimal; chapter research must use PDF-derived extraction, not TXT alone |
| Domain-Driven-Design.pdf filename vs actual title | TITLE_VERIFICATION_REQUIRED | Prior note indicates Khononov "Learning DDD", not Evans; verify and use accordingly for domain design improvement |

## 3. Existing research infrastructure (reuse, do not duplicate)

- `.claude/work/bookresearch/extract/` contains richer extracts for some books (AFML, APM, BENNINGA/BENNINGA5, BODIE_VN_*, CF_ROSS13, CFINV, CHAN, CHENG, DDD, ELTON9, EXCELANALYSIS, HARRIS, HOLDEN, PALOMAR, TP2006, TSAY2002/TSAY638, TOC_*). **Gap:** no dedicated full extract found for `Investments-Textbook-12th.pdf` under this folder name; `CORPORATE-FINANCE-AND-INVESTMENT` extract exists as `CFINV.txt` but TXT pair missing in books folder.
- `.claude/work/bookresearch/chapter_map.json`, `chapter_index.json` exist (coverage/quality to be validated per book).
- `.claude/work/evidence/book-research/` has BR-01..BR-12 artifacts and `evidence-registry.md` with substantial but incomplete coverage (many chapters NOT_STARTED per BOOK_CHAPTER_COVERAGE.md; 3 books inventoried in BR-01 originally, later waves added others partially).

## 4. Batch 1 execution decision

- Create master evolution workspace: `.claude/work/book-research-evolution/`
- Create required tracking artifacts as living documents (initialized, evidence-backed status only).
- Start chapter-level research program by: (a) reconciling existing chapter maps/coverage, (b) building per-book research ledger, (c) extracting knowledge items with dispositions from already-evidenced BR findings first, then expanding to uncovered chapters/books.
- **No domain/screen edits in this batch** until knowledge items are traced and dispositioned with evidence.

## 5. Immediate next batches

1. **B2 â€” Book/chapter ledger:** generate per-book chapter inventory from existing chapter_map/index/extracts + TOCs; mark VERIFIED/DERIVED/NEEDS_PDF_CHECK per chapter.
2. **B3 â€” Knowledge extraction seed:** convert existing BR evidence-registry items into knowledge items with disposition fields; create initial KNOWLEDGE_DISPOSITION_REGISTER and UTILIZATION matrix.
3. **B4+ â€” Deep chapter research (uncovered):** prioritize Investments-12th, Corporate Finance-13th, CFINV, Benninga 4th/5th remaining chapters, MPT/Palomar/APM remaining, Tsay pair remaining, Excel/modeling books remaining, Harris/DDD remaining; produce chapter artifacts with formulas/assumptions/limits/applicability.
4. **B5+ â€” Cross-book synthesis, domain impact, spec evolution** (evidence-gated edits to `.claude/screens/**`).

## 6. Integrity statement

- Prototype/runtime code untouched.
- `uk.fn`, `uk.vue`, `uk.core` untouched.
- No source PDFs overwritten.
- This batch establishes verified filesystem inventory and execution scaffold only; it does not claim chapter research completion.
