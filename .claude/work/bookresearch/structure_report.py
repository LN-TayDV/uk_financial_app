#!/usr/bin/env python3
"""Print structural markers (Part/Chapter/CHAPTER/Preface/Introduction/Appendix/Index) per book."""
import re, os

OUT = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\bookresearch\extract"
BOOKS = ["DDD.txt","HARRIS.txt","HOLDEN.txt","TP2006.txt","CHENG.txt","EXCELANALYSIS.txt",
         "BENNINGA5.txt","PALOMAR.txt","TSAY2002.txt","BODIE_VN_ocr.txt","CHAN.txt","AFML.txt",
         "TSAY638.txt","APM.txt","CFINV.txt","CORPFIN.txt","ELTON9.txt","BENNINGA.txt"]

pat = re.compile(r"^(Part|PART|Chapter|CHAPTER|Preface|Preface to|Introduction|Appendix|Index|References|Bibliography|Contents|Summary|Conclusion|Exercises|Mathematical|Before All Else)\b.{0,70}$")

for fname in BOOKS:
    p = os.path.join(OUT, fname)
    with open(p, encoding="utf-8", errors="replace") as f:
        lines = f.readlines()
    print(f"\n=== {fname} ({len(lines)} lines) ===")
    shown = 0
    for i, ln in enumerate(lines):
        s = ln.strip()
        if pat.match(s) and shown < 40:
            print(f"  L{i+1:>6} {s[:75]}")
            shown += 1
    if shown == 40:
        print("  ... (truncated)")