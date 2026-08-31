# -*- coding: utf-8 -*-
"""Structural CLICK_PROOF markers in built spa + src (no browser)."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPA = ROOT / "spa" / "spa.html"
OUT = Path(__file__).resolve().parent / "click-proof-struct.json"

html = SPA.read_text(encoding="utf-8")
checks = {}


def near_ok(anchor: str, need: list[str], before: int = 1600, after: int = 2200) -> dict:
    i = html.find(anchor)
    if i < 0:
        return {"ok": False, "missing_anchor": True}
    c = html[max(0, i - before) : i + after]
    found = {n: (n in c) for n in need}
    return {"ok": all(found.values()), **found}


pairs = [
    (
        "MAIN-CFO-05-order",
        "cfo05-order-table",
        ["fd-viz-pair", "fd-viz-pair__table", "fd-viz-pair__chart", "ech-chart-cfo05-room"],
    ),
    (
        "MAIN-CFO-05-snap",
        "cfo05-tctd-snap",
        ["fd-viz-pair", "fd-viz-pair__table", "fd-viz-pair__chart", "ech-chart-cfo05-snap"],
    ),
    (
        "MAIN-CF-04",
        "cf04-fx-table",
        ["fd-viz-pair", "fd-viz-pair__table", "fd-viz-pair__chart", "ech-chart-23"],
    ),
    ("MAIN-CFO-06", "ech-chart-9", ["fd-viz-pair", "fd-viz-pair__table", "fd-viz-pair__chart"]),
    ("MAIN-CFO-03", "ech-chart-4", ["fd-viz-pair", "fd-viz-pair__table", "fd-viz-pair__chart"]),
]
for name, anchor, need in pairs:
    checks[name] = near_ok(anchor, need)

shared = list((ROOT / "spa").rglob("*.html")) + list((ROOT / "spa").rglob("*.js"))
dlg = any(
    "fd-product-dialog" in p.read_text(encoding="utf-8", errors="ignore")
    for p in shared
    if p.is_file() and p.stat().st_size < 5_000_000
)
proof = (ROOT / "src" / "FIN012" / "screen.js").read_text(encoding="utf-8")
checks["fd_product_dialog"] = dlg or ("fd-product-dialog" in html)
checks["no_modalMask"] = "modalMask" not in html
checks["fd_proof_cfo05"] = "__FD_PROOF" in proof and "MAIN-CFO-05" in proof

css = (ROOT / "spa" / "_src" / "css" / "spa-product.css").read_text(encoding="utf-8", errors="ignore")
checks["css_stack_639_for_viz"] = "@media (max-width: 639px)" in css and "fd-viz-pair" in css
checks["no_960_viz_pair_stack"] = "@media (max-width: 960px)" not in css or (
    "fd-viz-pair" not in css[css.find("@media (max-width: 960px)") : css.find("@media (max-width: 960px)") + 200]
    if "@media (max-width: 960px)" in css
    else True
)

fail = [k for k, v in checks.items() if isinstance(v, dict) and not v.get("ok", True)]
fail += [k for k, v in checks.items() if isinstance(v, bool) and not v]

out = {"checks": checks, "fail": fail, "pass": len(fail) == 0}
OUT.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
print("pass" if out["pass"] else "FAIL", fail)
print("report", OUT)
