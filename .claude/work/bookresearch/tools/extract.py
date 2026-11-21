# -*- coding: utf-8 -*-
"""Extract PDF text to .txt files under bookresearch/extract/. Read-only on books."""
import sys, os, io, json
from pypdf import PdfReader

BOOKS_DIR = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\knowledge\books"
OUT = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\bookresearch\extract"

FILES = {
  "AFML": "Advances in Financial Machine Learning.pdf",
  "CHAN": "Algorithmic Trading Winning Strategies and their rationale ernest chan.pdf",
  "BENNINGA": "Financial-Modeling.pdf",
}

def dump(key, fname, start=0, end=None):
    r = PdfReader(os.path.join(BOOKS_DIR, fname))
    n = len(r.pages)
    end = n if end is None else min(end, n)
    path = os.path.join(OUT, f"{key}.txt")
    with io.open(path, "w", encoding="utf-8") as f:
        for i in range(start, end):
            try:
                t = r.pages[i].extract_text() or ""
            except Exception as e:
                t = f"<<EXTRACT_ERROR {e}>>"
            f.write(f"\n===== PDFPAGE {i+1} =====\n{t}")
    return path, n

if __name__ == "__main__":
    key = sys.argv[1]
    start = int(sys.argv[2]) if len(sys.argv) > 2 else 0
    end = int(sys.argv[3]) if len(sys.argv) > 3 else None
    p, n = dump(key, FILES[key], start, end)
    print("WROTE", p, "total_pages", n)
