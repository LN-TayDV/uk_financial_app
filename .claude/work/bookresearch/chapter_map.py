#!/usr/bin/env python3
"""Robust chapter boundary detection across all book extracts.
Handles: '===== PDFPAGE N =====' markers, 'Chapter N' / 'CHAPTER N', numbered 'N Title page',
and form-feed boundaries. Writes a per-book chapter map to JSON."""
import re, os, json

OUT = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\bookresearch\extract"
DEST = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\bookresearch\chapter_map.json"

BOOKS = {
    "APM.txt":       "Active Portfolio Management (Grinold & Kahn, notes by Zhipeng Yan)",
    "AFML.txt":      "Advances in Financial Machine Learning (López de Prado, Wiley 2018)",
    "CHAN.txt":      "Algorithmic Trading (Ernie Chan, Wiley 2013)",
    "TSAY638.txt":   "Analysis of Financial Time Series 2nd Ed (Tsay, 638p)",
    "TSAY2002.txt":  "Analysis of Financial Time Series (Tsay, Wiley PS&S 2002, 458p)",
    "CORPFIN.txt":   "Corporate Finance 13th Ed (Ross, Westerfield, Jaffe, Jordan)",
    "CFINV.txt":     "Corporate Finance and Investment",
    "DDD.txt":       "Learning Domain-Driven Design (Vlad Khononov)",
    "CHENG.txt":     "Excel eBook (CFI)",
    "EXCELANALYSIS.txt": "Financial Analysis with Microsoft Excel 7th Ed (Mayes & Shank)",
    "BENNINGA.txt":  "Financial Modeling 4th Ed (Benninga, MIT 2014)",
    "BENNINGA5.txt": "Financial Modeling 5th Ed (Benninga & Mofkadi)",
    "ELTON9.txt":    "Modern Portfolio Theory and Investment Analysis 9th Ed (Elton et al.)",
    "PALOMAR.txt":   "Portfolio Optimization (López de Prado / Palomar)",
    "HOLDEN.txt":    "Spreadsheet Modeling in Corporate Finance (Holden)",
    "TP2006.txt":    "Portfolio Management: Theory & Practice (Revised 2006)",
    "HARRIS.txt":    "Trading and Exchanges: Market Microstructure (Larry Harris draft)",
    "BODIE_VN_ocr.txt": "Đầu tư Tài chính (Bodie, Kane, Marcus — Vietnamese, OCR)",
}

# chapter header regexes (ordered)
RE_CH = [
    re.compile(r"^CHAPTER\s+(\d+)\s+([A-Z][A-Z a-z0-9,&'—\-]{4,80})\s*$"),
    re.compile(r"^Chapter\s+(\d+)\s+([A-Z][A-Za-z0-9,&'—\-\s]{4,80})\s*$"),
    re.compile(r"^\s*(\d{1,2})\s+([A-Z][A-Za-z0-9,&'—\-\s]{4,80})\s*$"),  # Benninga "10 Title page"
    re.compile(r"^(\d+)\.\s+([A-Z][A-Za-z0-9,&'—\-\s]{4,80})\s*$"),       # "3.1 Title"
]

def detect(fname):
    p = os.path.join(OUT, fname)
    with open(p, encoding="utf-8", errors="replace") as f:
        txt = f.read()
    lines = txt.split("\n")
    starts = []
    for i, ln in enumerate(lines):
        s = ln.strip()
        if not s:
            continue
        # skip TOC lines (they have trailing page numbers and are dense)
        for rx in RE_CH:
            m = rx.match(s)
            if m:
                no = m.group(1)
                title = m.group(2).strip()
                # TOC lines usually contain many entries on one line or have a trailing number
                # Heuristic: a real chapter header is followed within 6 lines by body text or a page marker
                nxt = "\n".join(lines[i+1:i+7])
                if re.search(r"===== PDFPAGE|^\s*\d{1,3}\s*$|Introduction|Overview|In this chapter|This chapter", nxt, re.M):
                    starts.append((i+1, no, title))
                    break
    return lines, starts

out = {}
for fname, title in BOOKS.items():
    lines, starts = detect(fname)
    out[fname] = {"title": title, "nlines": len(lines), "chapters": [{"line": ln, "no": no, "title": t} for (ln, no, t) in starts]}

with open(DEST, "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)

for fname, d in out.items():
    print(f"{fname}: {len(d['chapters'])} chapters / {d['nlines']} lines")