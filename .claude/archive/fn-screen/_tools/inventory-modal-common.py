# -*- coding: utf-8 -*-
"""Inventory custom modal shells (not .fd-dialog / ProductModals)."""
from __future__ import annotations

import json
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
SPA_JS = os.path.join(os.path.dirname(__file__), "..", "spa", "_src", "js")
OUT = os.path.join(os.path.dirname(__file__), "modal-common-inventory.json")


def main() -> None:
    fails = []
    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN"):
            continue
        d = os.path.join(ROOT, name)
        for fn in os.listdir(d):
            if not fn.endswith((".html", ".js", ".css")):
                continue
            p = os.path.join(d, fn)
            t = open(p, encoding="utf-8").read()
            reasons = []
            if re.search(r"\bmodalMask\b|\bmodalBox\b", t):
                reasons.append("modalMask")
            if fn.endswith(".css") and re.search(r"\.fd-dialog\s*\{|\.my-modal", t):
                reasons.append("fin_modal_css")
            if re.search(r"\.classList\.add\(\s*['\"]show['\"]\s*\)", t) and re.search(
                r"modal|Modal|Mask", t
            ):
                # chỉ khi còn mở overlay kiểu show trên mask/modal
                if re.search(
                    r"(modal|Mask|panel-host).{0,80}classList\.add\(\s*['\"]show['\"]",
                    t,
                    re.S,
                ) or re.search(
                    r"classList\.add\(\s*['\"]show['\"]\s*\).{0,40}(modal|Mask)",
                    t,
                    re.S,
                ):
                    if "ProductModals.openHost" not in t or "else" in t:
                        # fallback else show vẫn chấp nhận nếu có openHost primary path
                        if "ProductModals.openHost" not in t:
                            reasons.append("show_overlay")
            if reasons:
                fails.append({"fin": name, "file": fn, "reasons": sorted(set(reasons))})

    for fn in ("fd-crud.js", "fd-chi-tiet.js"):
        p = os.path.join(SPA_JS, fn)
        if not os.path.isfile(p):
            continue
        t = open(p, encoding="utf-8").read()
        if re.search(r"\bmodalMask\b|\bmodalBox\b", t):
            fails.append({"fin": "SHARED", "file": fn, "reasons": ["modalMask"]})
        if "ProductModals" not in t:
            fails.append({"fin": "SHARED", "file": fn, "reasons": ["no_ProductModals"]})

    json.dump(
        {"n": len(fails), "custom_modal_fail": fails},
        open(OUT, "w", encoding="utf-8"),
        ensure_ascii=False,
        indent=2,
    )
    print("custom_modal_fail", len(fails))
    for f in fails[:40]:
        print(" ", f)
    print("report", OUT)


if __name__ == "__main__":
    main()
