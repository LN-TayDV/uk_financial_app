#!/usr/bin/env python3
"""Print first N detected chapter lines per book to validate regex."""
import json, os

REPORT = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\bookresearch\chapter_index.json"
with open(REPORT, encoding="utf-8") as f:
    data = json.load(f)

for fname in ["CORPFIN.txt", "CFINV.txt", "ELTON9.txt", "EXCELANALYSIS.txt", "BENNINGA5.txt", "BODIE_VN_ocr.txt", "CHENG.txt", "TP2006.txt", "PALOMAR.txt"]:
    d = data[fname]
    print(f"\n=== {fname} ({d.get('title','?')}) ===")
    ch = d.get("chapters", [])
    for c in ch[:25]:
        print(f"  L{c['line']:>6} Ch{c['no']:<4} {c['text'][:80]}")
    if len(ch) > 25:
        print(f"  ... and {len(ch)-25} more")