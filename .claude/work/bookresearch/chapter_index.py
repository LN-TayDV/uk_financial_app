#!/usr/bin/env python3
"""Build chapter boundary index for each book extract (find Chapter N markers + page numbers)."""
import re, os, json

OUT = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\bookresearch\extract"
REPORT = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\bookresearch\chapter_index.json"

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

out = {}
for fname, title in BOOKS.items():
    p = os.path.join(OUT, fname)
    if not os.path.exists(p):
        out[fname] = {"title": title, "error": "missing"}
        continue
    with open(p, encoding="utf-8", errors="replace") as f:
        txt = f.read()
    lines = txt.split("\n")
    # detect chapter-like lines
    chaps = []
    pat = re.compile(r"^\s*(?:Chapter|CHAPTER)\s+(\d+|[IVX]+)\b[\.:\s]*([A-Z][^\n]{3,70})?")
    for i, ln in enumerate(lines):
        m = pat.match(ln)
        if m:
            chaps.append({"no": m.group(1), "title": (m.group(2) or "").strip(), "line": i+1, "text": ln.strip()[:90]})
    out[fname] = {"title": title, "nlines": len(lines), "nbytes": os.path.getsize(p), "chapters": chaps}

with open(REPORT, "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)

for fname, d in out.items():
    if "error" in d:
        print(f"{fname}: ERROR {d['error']}")
    else:
        print(f"{fname}: {len(d['chapters'])} chapters, {d['nlines']} lines")