# -*- coding: utf-8 -*-
"""Remove stale ech-chart-28 from DEFS; widen resizeAll to all .chart-host instances."""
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
before = len(defs)
defs = [d for d in defs if d.get("id") != "ech-chart-28"]
print(f"DEFS: {before} -> {len(defs)}")

new_block = "var DEFS = " + json.dumps(defs, ensure_ascii=False, separators=(",", ":")) + ";\n  var map"
text2 = text[: m.start()] + new_block + text[m.end() :]

old_resize = """  function resizeAll() {
    Object.keys(map).forEach(function(k){ try { map[k].resize(); } catch(e){} });
  }"""
new_resize = """  function resizeAll() {
    Object.keys(map).forEach(function(k){ try { map[k].resize(); } catch(e){} });
    document.querySelectorAll('.chart-host').forEach(function(el){
      var c = echarts.getInstanceByDom(el);
      if (c) { try { c.resize(); } catch(e){} }
    });
  }"""
if old_resize not in text2:
    raise SystemExit("resizeAll block not found")
text2 = text2.replace(old_resize, new_resize, 1)

SPA.write_text(text2, encoding="utf-8")
print("Updated spa.html")
