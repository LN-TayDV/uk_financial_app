# BOOK SOURCE QUALITY — PDF/TXT Extraction Assessment

**Generated:** 2026-11-15  
**Source:** Direct analysis of PDF and TXT files in `.claude/knowledge/books/`  
**Purpose:** Assess quality of source materials for research reliability

---

## QUALITY ASSESSMENT FRAMEWORK

| Dimension | Criteria |
|-----------|----------|
| **PDF Readability** | Text selectable, no scanned images, proper encoding |
| **TOC Extractability** | `pdftotext` can extract table of contents from first pages |
| **Full Text Extraction** | `pdftotext` extracts readable text from body chapters |
| **Structure Preservation** | Chapter/section headers identifiable in extracted text |
| **Formula Preservation** | Mathematical notation readable (or at least identifiable) |
| **Table Preservation** | Tabular data extractable (not just images) |
| **TXT Completeness** | TXT file contains full book text vs just TOC |
| **Encoding** | UTF-8 compatible, no mojibake |
| **File Integrity** | Not corrupted, not password-protected (or known password) |

---

## PER-BOOK QUALITY ASSESSMENT

### 1. Advances in Financial Machine Learning (López de Prado)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Excellent — modern PDF, text selectable |
| TOC Extractability | ✅ Good — TOC in first ~20 pages |
| Full Text Extraction | ✅ Good — `pdftotext` works well |
| Structure Preservation | ✅ Good — chapter headers clear |
| Formula Preservation | ⚠️ Partial — math notation may lose formatting |
| Table Preservation | ⚠️ Partial — tables as text blocks |
| TXT Completeness | ❌ Poor — 174 lines only (TOC + minimal) |
| Encoding | ✅ UTF-8 |
| File Integrity | ✅ Clean |
| **Overall** | **HIGH QUALITY PDF** — Use PDF directly for research |

### 2. Algorithmic Trading (Chan)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Excellent |
| TOC Extractability | ✅ Good |
| Full Text Extraction | ✅ Good |
| Structure Preservation | ✅ Good |
| Formula Preservation | ✅ Good — formulas readable as text |
| Table Preservation | ⚠️ Partial |
| TXT Completeness | ❌ Poor — 181 lines only |
| Encoding | ✅ UTF-8 |
| File Integrity | ✅ Clean (optimized) |
| **Overall** | **HIGH QUALITY PDF** — Use PDF directly |

### 3. Analysis of Financial Time Series (Tsay, 638p copy)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Good |
| TOC Extractability | ✅ Good |
| Full Text Extraction | ✅ Good |
| Structure Preservation | ✅ Good |
| Formula Preservation | ✅ Good — econometric notation readable |
| Table Preservation | ⚠️ Partial |
| TXT Completeness | ❌ Poor — 239 lines only |
| Encoding | ✅ UTF-8 |
| File Integrity | ✅ Clean (optimized) |
| **Overall** | **HIGH QUALITY PDF** — Use PDF directly |

### 4. Corporate Finance 13th Edition (Ross) — 1057p, 33.7MB
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Good — ISE ebook format |
| TOC Extractability | ⚠️ Needs testing — large file |
| Full Text Extraction | ⚠️ Needs testing — 1057 pages |
| Structure Preservation | ? Unknown |
| Formula Preservation | ? Unknown |
| Table Preservation | ? Unknown |
| TXT Completeness | ❌ NONE — no TXT file |
| Encoding | ? Unknown |
| File Integrity | ✅ Clean (not encrypted) |
| **Overall** | **UNTESTED LARGE PDF** — Must test extraction first |

### 5. Corporate Finance and Investment (787p, 9.3MB)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ? Unknown — metadata missing |
| TOC Extractability | ? Unknown |
| Full Text Extraction | ? Unknown |
| Structure Preservation | ? Unknown |
| Formula Preservation | ? Unknown |
| Table Preservation | ? Unknown |
| TXT Completeness | ❌ NONE — no TXT file |
| Encoding | ? Unknown |
| File Integrity | ✅ Clean (not encrypted) |
| **Overall** | **COMPLETELY UNKNOWN** — Full assessment needed |

### 6. Domain-Driven Design (Khononov, 340p, 3.8MB)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Good |
| TOC Extractability | ✅ Good |
| Full Text Extraction | ✅ Good |
| Structure Preservation | ✅ Good |
| Formula Preservation | N/A — methodology book |
| Table Preservation | N/A |
| TXT Completeness | ⚠️ Fair — 562 lines (better than finance books) |
| Encoding | ✅ UTF-8 |
| File Integrity | ✅ Clean |
| **Overall** | **GOOD QUALITY** — But note: this is "Learning DDD" by Khononov, not Evans' original |

### 7. Excel eBook (Cheng, 206p, 6.6MB)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Good — Word-generated PDF |
| TOC Extractability | ✅ Good |
| Full Text Extraction | ✅ Good |
| Structure Preservation | ✅ Good |
| Formula Preservation | ⚠️ Partial — Excel formulas as text |
| Table Preservation | ⚠️ Partial |
| TXT Completeness | ⚠️ Fair — 317 lines |
| Encoding | ✅ UTF-8 |
| File Integrity | ✅ Clean |
| **Overall** | **GOOD QUALITY** — Practical Excel content |

### 8. Financial Analysis with Microsoft Excel 7th (546p, 8.6MB)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Good |
| TOC Extractability | ✅ Good |
| Full Text Extraction | ✅ Good — heavily used in WP2 |
| Structure Preservation | ✅ Good |
| Formula Preservation | ✅ Excellent — Excel formulas preserved as text |
| Table Preservation | ✅ Good — pivot tables, data tables readable |
| TXT Completeness | ✅ Good — 536 lines (best of finance books) |
| Encoding | ✅ UTF-8 |
| File Integrity | ✅ Clean |
| **Overall** | **HIGH QUALITY PDF + DECENT TXT** — Best extraction of finance books |

### 9. Financial Modeling 4th Ed. (Benninga, 1143p, 9.0MB)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Excellent — InDesign, optimized |
| TOC Extractability | ✅ Excellent — full TOC extracted (39 chapters) |
| Full Text Extraction | ✅ Good — `pdftotext` works |
| Structure Preservation | ✅ Excellent — chapter/section headers clear |
| Formula Preservation | ✅ Good — mathematical notation readable |
| Table Preservation | ✅ Good — data tables, matrices readable |
| TXT Completeness | ❌ Poor — 484 lines only (TOC + minimal) |
| Encoding | ✅ UTF-8 |
| File Integrity | ✅ Clean |
| **Overall** | **HIGH QUALITY PDF** — Canonical reference, use PDF directly |

### 10. Financial Modeling 5th Ed. (Benninga, 1056p, 43.8MB)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Good — Internet Archive scan |
| TOC Extractability | ✅ Good — TOC extracted but OCR artifacts |
| Full Text Extraction | ⚠️ Fair — OCR quality varies |
| Structure Preservation | ⚠️ Fair — some garbled headers |
| Formula Preservation | ⚠️ Fair — math notation sometimes garbled |
| Table Preservation | ⚠️ Poor — tables often scrambled |
| TXT Completeness | ❌ Poor — 434 lines only |
| Encoding | ⚠️ Issues — some mojibake observed |
| File Integrity | ✅ Clean (large file) |
| **Overall** | **MEDIUM QUALITY** — OCR scan, prefer 4th ed. for canonical content; use 5th for new chapters (R/Python) |

### 11. Modern Portfolio Theory 9th Ed. (Elton/Gruber, 754p, 31.2MB)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Good |
| TOC Extractability | ✅ Good |
| Full Text Extraction | ✅ Good |
| Structure Preservation | ✅ Good |
| Formula Preservation | ✅ Good — portfolio math readable |
| Table Preservation | ⚠️ Partial |
| TXT Completeness | ⚠️ Fair — 415 lines |
| Encoding | ✅ UTF-8 |
| File Integrity | ✅ Clean |
| **Overall** | **HIGH QUALITY PDF** — Core portfolio theory reference |

### 12. Portfolio Optimization (Palomar, 608p, 24.4MB)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Excellent — LaTeX/pandoc generated |
| TOC Extractability | ✅ Excellent |
| Full Text Extraction | ✅ Excellent — clean text extraction |
| Structure Preservation | ✅ Excellent — mathematical structure preserved |
| Formula Preservation | ✅ Excellent — LaTeX math renders as readable text |
| Table Preservation | ✅ Good |
| TXT Completeness | ⚠️ Fair — 582 lines |
| Encoding | ✅ UTF-8 |
| File Integrity | ✅ Clean |
| **Overall** | **EXCELLENT QUALITY PDF** — Best technical extraction |

### 13. Spreadsheet Modeling in Corporate Finance (Holden, 168p, 1.6MB)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Good — old Word 9.0 PDF |
| TOC Extractability | ✅ Good |
| Full Text Extraction | ✅ Good |
| Structure Preservation | ✅ Good |
| Formula Preservation | ✅ Good — Excel formulas as text |
| Table Preservation | ✅ Good |
| TXT Completeness | ✅ Good — 386 lines (small book, good ratio) |
| Encoding | ✅ UTF-8 |
| File Integrity | ✅ Clean |
| **Overall** | **GOOD QUALITY** — Practical modeling reference |

### 14. Theory and Practice 2006 (Damodaran?, 103p, 0.55MB)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Good |
| TOC Extractability | ✅ Good |
| Full Text Extraction | ✅ Good |
| Structure Preservation | ✅ Good |
| Formula Preservation | ✅ Good |
| Table Preservation | ✅ Good |
| TXT Completeness | ✅ Excellent — 368 lines (small book) |
| Encoding | ✅ UTF-8 |
| File Integrity | ✅ Clean |
| **Overall** | **HIGH QUALITY** — Likely Damodaran valuation notes |

### 15. Trading Exchanges (Harris, 113p, 0.62MB)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ⚠️ Encrypted (print only) |
| TOC Extractability | ⚠️ Limited by encryption |
| Full Text Extraction | ⚠️ Limited |
| Structure Preservation | ⚠️ Limited |
| Formula Preservation | N/A |
| Table Preservation | N/A |
| TXT Completeness | ✅ Good — 683 lines (extracted before encryption?) |
| Encoding | ✅ UTF-8 |
| File Integrity | ⚠️ Encrypted (RC4, print:yes copy:no change:no) |
| **Overall** | **LOW QUALITY FOR EXTRACTION** — Encrypted PDF, but TXT exists |

### 16. Analysis of Financial Time Series (Tsay, 458p, 4.4MB) — Wiley 2002
| Metric | Assessment |
|--------|------------|
| PDF Readability | ✅ Good |
| TOC Extractability | ✅ Good |
| Full Text Extraction | ✅ Good |
| Structure Preservation | ✅ Good |
| Formula Preservation | ✅ Good |
| Table Preservation | ⚠️ Partial |
| TXT Completeness | ❌ Poor — 341 lines |
| Encoding | ✅ UTF-8 |
| File Integrity | ✅ Clean (optimized) |
| **Overall** | **HIGH QUALITY PDF** — Duplicate of Book 3 (1st vs 2nd ed.) |

### 17. Investments 12th Ed. (Bodie/Kane/Marcus, ~1000p, 75.5MB)
| Metric | Assessment |
|--------|------------|
| PDF Readability | ? Unknown — large file, `pdfinfo` timed out |
| TOC Extractability | ⚠️ Needs testing with page ranges |
| Full Text Extraction | ⚠️ Needs testing — 75MB may be slow |
| Structure Preservation | ? Unknown |
| Formula Preservation | ? Unknown |
| Table Preservation | ? Unknown |
| TXT Completeness | ❌ NONE — no TXT file |
| Encoding | ? Unknown |
| File Integrity | ✅ Clean (not encrypted) |
| **Overall** | **UNTESTED VERY LARGE PDF** — Must extract TOC in chunks |

---

## TXT FILE QUALITY SUMMARY

| Book | TXT Lines | PDF Pages | Ratio | Assessment |
|------|-----------|-----------|-------|------------|
| AFML | 174 | 393 | 0.44 | TOC only |
| Chan | 181 | 225 | 0.80 | TOC + minimal |
| Tsay (638p) | 239 | 638 | 0.37 | TOC + minimal |
| Benninga 4th | 484 | 1143 | 0.42 | TOC + minimal |
| Benninga 5th | 434 | 1056 | 0.41 | TOC + minimal |
| Elton 9th | 415 | 754 | 0.55 | TOC + minimal |
| Palomar | 582 | 608 | 0.96 | Better but still partial |
| Holden | 386 | 168 | 2.30 | Good (small book) |
| Damodaran Theory | 368 | 103 | 3.57 | Good (small book) |
| Harris | 683 | 113 | 6.04 | Good (small book) |
| Tsay (458p) | 341 | 458 | 0.74 | TOC + minimal |
| Excel Analysis 7th | 536 | 546 | 0.98 | Good extraction |
| DDD Khononov | 562 | 340 | 1.65 | Good extraction |
| Excel eBook | 317 | 206 | 1.54 | Good extraction |

**KEY FINDING:** TXT files are **NOT full book extractions**. They are primarily tables of contents with minimal body text. Research MUST use PDF files directly with `pdftotext` for chapter content extraction.

---

## EXTRACTION TOOL RECOMMENDATIONS

### For PDF Text Extraction:
```bash
# Extract specific page range (avoid memory issues on large files)
pdftotext -f <start> -l <end> "input.pdf" "output.txt"

# Extract full book (small/medium files)
pdftotext "input.pdf" "output.txt"

# Preserve layout (better for tables)
pdftotext -layout "input.pdf" "output.txt"
```

### For Large Files (Ross 1057p, Bodie 75MB):
```bash
# Extract TOC only (first 50 pages)
pdftotext -f 1 -l 50 "large.pdf" "toc.txt"

# Extract in chunks of 100 pages
pdftotext -f 1 -l 100 "large.pdf" "ch1-100.txt"
pdftotext -f 101 -l 200 "large.pdf" "ch101-200.txt"
# etc.
```

### For Encrypted PDFs (Harris):
- Use existing TXT file (already extracted)
- Cannot extract more from PDF due to copy protection

### For OCR Scans (Benninga 5th):
- Expect mojibake and garbled math
- Cross-reference with 4th edition for canonical formulas
- Use 5th edition only for new content (R/Python chapters)

---

## RESEARCH RELIABILITY MATRIX

| Book | PDF Reliability | TXT Usability | Research Approach |
|------|-----------------|---------------|-------------------|
| AFML | HIGH | TOC only | PDF direct extraction |
| Chan | HIGH | TOC only | PDF direct extraction |
| Tsay (both) | HIGH | TOC only | PDF direct extraction |
| Ross 13th | UNKNOWN | NONE | **Test first**, then PDF extraction |
| Corp Fin & Inv | UNKNOWN | NONE | **Test first**, then PDF extraction |
| DDD Khononov | GOOD | Fair | PDF or TXT |
| Excel eBook | GOOD | Fair | PDF or TXT |
| Excel Analysis 7th | HIGH | GOOD | PDF preferred, TXT usable |
| Benninga 4th | HIGH | TOC only | PDF direct extraction |
| Benninga 5th | MEDIUM | TOC only | Cross-ref with 4th ed., PDF for new content |
| Elton 9th | HIGH | TOC only | PDF direct extraction |
| Palomar | EXCELLENT | Fair | PDF direct extraction |
| Holden | GOOD | GOOD | PDF or TXT |
| Damodaran Theory | HIGH | GOOD | PDF or TXT |
| Harris | LOW (encrypted) | GOOD | Use TXT only |
| Bodie 12th | UNKNOWN | NONE | **Test first**, chunked PDF extraction |

---

## NEXT ACTIONS FOR SOURCE QUALITY

1. **Immediate:** Test `pdftotext` on Ross 13th (first 50 pages for TOC)
2. **Immediate:** Test `pdftotext` on Bodie 12th (first 50 pages for TOC)
3. **Immediate:** Test `pdftotext` on Corporate Finance & Investment (first 50 pages)
4. **Parallel:** Map Benninga 4th ↔ 5th chapter correspondence using TOC
5. **Parallel:** Map Tsay 638p ↔ 458p chapter correspondence
6. **Document:** Create extraction scripts for each book in `.claude/scripts/book_extraction/`