# -*- coding: utf-8 -*-
from pathlib import Path
import re

h = Path("spa/spa.html").read_text(encoding="utf-8")
leaks = []
for m in re.finditer(r"Chạy mô phỏng", h):
    before = h[max(0, m.start() - 8000) : m.start()]
    ids = re.findall(r'id="(MAIN-[^"]+|SET-[^"]+|HOME-00)"', before)
    sid = ids[-1] if ids else "UNKNOWN"
    if sid != "MAIN-CFO-04":
        leaks.append(sid)
print("leak_near_other_screens", leaks)
print("zone1_local", h.count("data-fd-zone1-local"))
print("cfo04_attrs", h.count("data-fd-cfo04"))
print("orphan_visible_btn_row", len(re.findall(r'<div class="btn-row"[^>]*style="margin-top:0\.85rem">\s*<button[^>]*>Chạy mô phỏng', h)))
