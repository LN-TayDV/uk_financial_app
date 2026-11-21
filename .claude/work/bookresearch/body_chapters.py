#!/usr/bin/env python3
"""Locate body chapter boundaries using form-feed + CHAPTER markers, print line ranges."""
import re, os

OUT = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\bookresearch\extract"

def chapters(fname):
    p = os.path.join(OUT, fname)
    with open(p, encoding="utf-8", errors="replace") as f:
        txt = f.read()
    lines = txt.split("\n")
    # body chapters: a line that is exactly "CHAPTER N TITLE" (all caps), preceded by form-feed or blank
    pat = re.compile(r"^CHAPTER\s+(\d+)\s+([A-Z][A-Z a-z0-9,&'—\-]{4,70})\s*$")
    starts = []
    for i, ln in enumerate(lines):
        m = pat.match(ln.strip())
        if m:
            # require a form-feed or blank line within 3 lines before
            prev = "\n".join(lines[max(0,i-4):i])
            if "\x0c" in prev or prev.strip() == "":
                starts.append((i+1, m.group(1), m.group(2).strip()))
    return lines, starts

for fname in ["ELTON9.txt", "CORPFIN.txt", "CFINV.txt", "BENNINGA.txt", "BENNINGA5.txt", "EXCELANALYSIS.txt", "PALOMAR.txt", "HARRIS.txt", "DDD.txt", "HOLDEN.txt", "TP2006.txt", "CHENG.txt", "AFML.txt", "CHAN.txt", "TSAY638.txt", "TSAY2002.txt", "APM.txt"]:
    lines, starts = chapters(fname)
    print(f"\n=== {fname}: {len(starts)} body chapters ===")
    for idx, (ln, no, title) in enumerate(starts):
        nxt = starts[idx+1][0] if idx+1 < len(starts) else len(lines)+1
        print(f"  Ch{no:<3} L{ln:>6}-{nxt-1:>6}  {title[:60]}")