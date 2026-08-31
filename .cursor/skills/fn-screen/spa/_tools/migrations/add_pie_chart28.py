# -*- coding: utf-8 -*-
"""Append ECharts pie for bank allocation (replaces CSS donut)."""
from __future__ import annotations

import json
import re
from pathlib import Path

SPA = Path(__file__).resolve().parents[1] / "spa.html"
text = SPA.read_text(encoding="utf-8")

m = re.search(r"var DEFS = (\[.*?\]);\n  var map", text, re.S)
if not m:
    raise SystemExit("DEFS block not found")

defs = json.loads(m.group(1))
ids = {d["id"] for d in defs}
if "ech-chart-28" in ids:
    print("ech-chart-28 already present")
else:
    defs.append(
        {
            "id": "ech-chart-28",
            "height": 200,
            "option": {
                "color": ["#0a5c45", "#2563eb", "#f79009", "#7c3aed"],
                "animation": False,
                "tooltip": {"trigger": "item", "formatter": "{b}: {c}%"},
                "series": [
                    {
                        "type": "pie",
                        "radius": ["52%", "78%"],
                        "center": ["50%", "50%"],
                        "label": {
                            "show": True,
                            "position": "center",
                            "formatter": "154 tỷ",
                            "fontSize": 16,
                            "fontWeight": 700,
                            "color": "#0f1216",
                        },
                        "labelLine": {"show": False},
                        "data": [
                            {"name": "VCB", "value": 53.5},
                            {"name": "TCB", "value": 29.3},
                            {"name": "BIDV", "value": 12.0},
                            {"name": "Quỹ TM", "value": 5.2},
                        ],
                    }
                ],
            },
        }
    )
    new_block = "var DEFS = " + json.dumps(defs, ensure_ascii=False, separators=(",", ":")) + ";\n  var map"
    text = text[: m.start()] + new_block + text[m.end() :]
    SPA.write_text(text, encoding="utf-8")
    print(f"Added pie ech-chart-28; DEFS={len(defs)}")

# verify hosts
hosts = set(re.findall(r'id="(ech-chart-\d+)"', SPA.read_text(encoding="utf-8")))
defs2 = json.loads(re.search(r"var DEFS = (\[.*?\]);\n  var map", SPA.read_text(encoding="utf-8"), re.S).group(1))
ids2 = {d["id"] for d in defs2}
print("hosts", sorted(hosts, key=lambda x: int(x.split("-")[-1])))
print("missing", sorted(hosts - ids2))
print("extra", sorted(ids2 - hosts))
print("polyline", SPA.read_text(encoding="utf-8").count("polyline"))
print("conic-gradient donut?", "conic-gradient" in SPA.read_text(encoding="utf-8"))
