# -*- coding: utf-8 -*-
"""OCR the Vietnamese Bodie scan (Đầu Tư Tài Chính) with Tesseract -l vie.

Read-only on the source PDF. Renders each page with PyMuPDF at 200 DPI,
runs Tesseract (vie), appends text with a page marker, deletes the temp PNG.
Incremental + resumable: pass START END (1-based, inclusive).

Usage:
  python ocr_bodie.py [START] [END]
Defaults: START=1, END=last page.
"""
import os
import sys
import time
import shutil
import subprocess
import tempfile

import pymupdf

# ASCII copy of the Bodie PDF (original filename has decomposed Unicode).
PDF = r"C:\Users\PC\AppData\Local\Temp\kilo\bodie_copy.pdf"
OUT_DIR = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\bookresearch\extract"
OUT = os.path.join(OUT_DIR, "BODIE_VN_ocr.txt")
LOG = os.path.join(OUT_DIR, "BODIE_VN_ocr.log")
TESS = r"C:\Program Files\Tesseract-OCR\tesseract.exe"
TESSDATA = r"C:\Users\PC\AppData\Local\Temp\kilo\tessdata"
DPI = 200


def log(msg: str) -> None:
    line = f"[{time.strftime('%H:%M:%S')}] {msg}"
    print(line, flush=True)
    with open(LOG, "a", encoding="utf-8") as f:
        f.write(line + "\n")


def ocr_page(doc, idx: int) -> str:
    """Render page idx (0-based) and OCR it. Returns text."""
    page = doc[idx]
    pix = page.get_pixmap(dpi=DPI)
    tmpdir = tempfile.mkdtemp(prefix="ocrtmp_")
    png = os.path.join(tmpdir, "page.png")
    base = os.path.join(tmpdir, "out")
    try:
        pix.save(png)
        subprocess.run(
            [TESS, png, base, "--tessdata-dir", TESSDATA, "-l", "vie", "--psm", "3"],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        with open(base + ".txt", "r", encoding="utf-8", errors="replace") as f:
            return f.read()
    finally:
        shutil.rmtree(tmpdir, ignore_errors=True)


def main() -> None:
    start = int(sys.argv[1]) if len(sys.argv) > 1 else 1
    end = int(sys.argv[2]) if len(sys.argv) > 2 else None
    doc = pymupdf.open(PDF)
    n = len(doc)
    if end is None:
        end = n
    start = max(1, start)
    end = min(end, n)
    os.makedirs(OUT_DIR, exist_ok=True)
    log(f"START OCR pages {start}-{end} of {n} (dpi={DPI}, lang=vie)")
    t0 = time.time()
    done = 0
    with open(OUT, "a", encoding="utf-8") as out:
        for i in range(start - 1, end):
            try:
                txt = ocr_page(doc, i)
            except Exception as e:  # noqa: BLE001
                txt = f"<<OCR_ERROR {e}>>"
            out.write(f"\n\n=== PAGE {i + 1} ===\n{txt}")
            out.flush()
            done += 1
            if done % 20 == 0:
                rate = done / (time.time() - t0)
                eta = (end - start + 1 - done) / rate if rate else 0
                log(f"progress {i + 1}/{end} ({done} done, {rate:.2f} pg/s, ETA {eta/60:.1f} min)")
    log(f"DONE pages {start}-{end} in {(time.time() - t0)/60:.1f} min")


if __name__ == "__main__":
    main()