# -*- coding: utf-8 -*-
"""Extract text from the 3 blocked PDFs (Bodie 12th, Ross 13th, Pike 5th).
Read-only on source PDFs. Outputs to work/bookresearch/extract/.
"""
import sys
import os
import io
from pypdf import PdfReader

BOOKS_DIR = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\knowledge\books"
OUT_DIR = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\bookresearch\extract"

FILES = {
    "BODIE12": "Investments-Textbook-12th.pdf",
    "ROSS13": "Corporate Finance-13th.pdf",
    "PIKE5": "CORPORATE-FINANCE-AND-INVESTMENT.pdf",
}

def dump(key, fname, start=0, end=None):
    path = os.path.join(BOOKS_DIR, fname)
    if not os.path.exists(path):
        print(f"NOT FOUND: {path}")
        return None, 0
    r = PdfReader(path)
    n = len(r.pages)
    end = n if end is None else min(end, n)
    out_path = os.path.join(OUT_DIR, f"{key}.txt")
    with io.open(out_path, "w", encoding="utf-8") as f:
        for i in range(start, end):
            try:
                t = r.pages[i].extract_text() or ""
            except Exception as e:
                t = f"<<EXTRACT_ERROR {e}>>"
            f.write(f"\n===== PDFPAGE {i+1} =====\n{t}")
    print(f"WROTE {out_path} total_pages={n} extracted={end-start}")
    return out_path, n

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python extract_blocked.py <KEY> [START] [END]")
        print("Keys:", list(FILES.keys()))
        sys.exit(1)
    key = sys.argv[1]
    if key not in FILES:
        print(f"Unknown key: {key}")
        sys.exit(1)
    start = int(sys.argv[2]) if len(sys.argv) > 2 else 0
    end = int(sys.argv[3]) if len(sys.argv) > 3 else None
    dump(key, FILES[key], start, end)