"""Extract text from the DDD source book PDF."""
import pdfplumber
from pathlib import Path

SRC = Path(__file__).parent / "e779b302-00aa-4653-af30-574c60bd2293.pdf"
OUT = Path(__file__).parent / "book_full_text.md"

with pdfplumber.open(SRC) as pdf:
    total = len(pdf.pages)
    print(f"Total pages: {total}")
    parts = []
    for i, page in enumerate(pdf.pages):
        text = page.extract_text() or ""
        parts.append(f"\n\n=== PAGE {i+1} ===\n{text}")

OUT.write_text("\n".join(parts), encoding="utf-8")
print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")