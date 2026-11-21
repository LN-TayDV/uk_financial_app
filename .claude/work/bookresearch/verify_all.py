#!/usr/bin/env python3
"""Verify all 18 book PDFs: metadata (pdfinfo) + full-text extract presence."""
import subprocess, os, json

BOOKS = "C:\\Users\\PC\\Documents\\AI_project\\uk_financial_app\\.claude\\knowledge\\books"
OUT = "C:\\Users\\PC\\Documents\\AI_project\\uk_financial_app\\.claude\\work\\bookresearch\\extract"

PDFS = sorted(f for f in os.listdir(BOOKS) if f.lower().endswith(".pdf"))
print(f"Total PDFs: {len(PDFS)}")

# Map PDF -> extract key
KEY = {
    "Active Portfolio Management.pdf": "APM.txt",
    "Advances in Financial Machine Learning.pdf": "AFML.txt",
    "Algorithmic Trading Winning Strategies and their rationale ernest chan.pdf": "CHAN.txt",
    "analysis-of-financial-time-series-copy-2ffgm3v.pdf": "TSAY638.txt",
    "Corporate Finance-13th.pdf": "CORPFIN.txt",
    "CORPORATE-FINANCE-AND-INVESTMENT.pdf": "CFINV.txt",
    "Domain-Driven-Design.pdf": "DDD.txt",
    "Excel-eBook.pdf": "CHENG.txt",
    "Financial Analysis with Microsoft Excel ( PDFDrive ).pdf": "EXCELANALYSIS.txt",
    "Financial-Modeling-Textbook5th-Ed.pdf": "BENNINGA5.txt",
    "Financial-Modeling.pdf": "BENNINGA.txt",
    "MODERN_PORTFOLIO.txt": None,  # txt in books/ is only TOC
    "MODERN_PORTFOLIO.pdf": "ELTON9.txt",
    "portfolio-optimization-book.pdf": "PALOMAR.txt",
    "Prentice Hall Spreadsheet Modeling in Corporate Finance (1).pdf": "HOLDEN.txt",
    "Theory_and_Practice_06_01.pdf": "TP2006.txt",
    "Trading-Exchanges-Market-Microstructure-Practitioners Draft Copy.pdf": "HARRIS.txt",
    "wiley-series-in-probability-and-statistics-ruey-s.-tsay-analysis-of-financial-time-series_-financial-econometrics-wiley-sons-2002.pdf": "TSAY2002.txt",
    "Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf": "BODIE_VN_ocr.txt",
}

rows = []
for pdf in PDFS:
    src = os.path.join(BOOKS, pdf)
    # pdfinfo
    try:
        r = subprocess.run(["pdfinfo", src], capture_output=True, text=True, timeout=60)
        info = {}
        for line in r.stdout.splitlines():
            if ":" in line:
                k, v = line.split(":", 1)
                info[k.strip()] = v.strip()
        pages = info.get("Pages", "?")
        title = info.get("Title", "?")
        author = info.get("Author", "?")
        producer = info.get("Producer", "?")
    except Exception as e:
        pages = title = author = producer = f"ERR:{e}"
    key = KEY.get(pdf)
    if key:
        dst = os.path.join(OUT, key)
        if os.path.exists(dst):
            sz = os.path.getsize(dst)
            with open(dst, "r", encoding="utf-8", errors="replace") as fh:
                nlines = sum(1 for _ in fh)
            status = f"EXTRACT {key} {sz//1024}KB {nlines}L"
        else:
            status = "NO EXTRACT"
    else:
        status = "NO EXTRACT (MODERN_PORTFOLIO.txt is TOC-only)"
    rows.append((pdf[:60], pages, title[:40], author[:40], status))

for r in rows:
    print(f"{r[0]:62} | p.{r[1]:>5} | {r[2]:42} | {r[3]:42} | {r[4]}")