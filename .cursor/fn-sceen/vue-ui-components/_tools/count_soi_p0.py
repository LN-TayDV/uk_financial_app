#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Count SoI P0 (exclude frp/fov/ffr/siif/hbm/demo)."""
from __future__ import annotations
import sys
from collections import defaultdict
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from audit_screen_shell import collect

SOI = {"home", "data", "gov", "cfo", "cf", "apar", "form", "sys", "func"}
SKIP = {"frp", "fov", "ffr", "siif", "hbm", "demo"}

def main() -> None:
    scores = collect(None)
    by_rule: dict[str, int] = defaultdict(int)
    left = []
    for key, sc in scores.items():
        mod = key.split("/")[0]
        if mod in SKIP or mod not in SOI:
            continue
        for f in sc.findings:
            if f.severity != "P0":
                continue
            by_rule[f.rule] += 1
            left.append(f"{f.rule}\t{f.path}:{f.line}\t{f.snippet[:120]}")
    total = sum(by_rule.values())
    print(f"SoI P0={total}")
    for r, c in sorted(by_rule.items(), key=lambda x: -x[1]):
        print(f"  {r}: {c}")
    if left:
        print("--- remaining ---")
        for line in left:
            print(line)

if __name__ == "__main__":
    main()
