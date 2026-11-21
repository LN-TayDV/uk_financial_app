#!/usr/bin/env python3
"""Generate full-text extracts for the 5 book PDFs that lack a full-text .txt extract."""
import subprocess, os, sys

BOOKS = "C:\\Users\\PC\\Documents\\AI_project\\uk_financial_app\\.claude\\knowledge\\books"
OUT = "C:\\Users\\PC\\Documents\\AI_project\\uk_financial_app\\.claude\\work\\bookresearch\\extract"

JOBS = [
    ("Domain-Driven-Design.pdf", "DDD.txt"),
    ("Corporate Finance-13th.pdf", "CORPFIN.txt"),
    ("CORPORATE-FINANCE-AND-INVESTMENT.pdf", "CFINV.txt"),
    ("wiley-series-in-probability-and-statistics-ruey-s.-tsay-analysis-of-financial-time-series_-financial-econometrics-wiley-sons-2002.pdf", "TSAY2002.txt"),
    ("Active Portfolio Management.pdf", "APM.txt"),
]

for pdf, outname in JOBS:
    src = os.path.join(BOOKS, pdf)
    dst = os.path.join(OUT, outname)
    if not os.path.exists(src):
        print(f"MISSING SOURCE: {pdf}")
        continue
    cmd = ["pdftotext", "-layout", "-enc", "UTF-8", src, dst]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(f"FAIL {pdf}: {r.stderr[:300]}")
        continue
    size = os.path.getsize(dst)
    lines = 0
    with open(dst, "r", encoding="utf-8", errors="replace") as fh:
        for _ in fh:
            lines += 1
    print(f"OK {outname}: {size} bytes, {lines} lines  <- {pdf}")