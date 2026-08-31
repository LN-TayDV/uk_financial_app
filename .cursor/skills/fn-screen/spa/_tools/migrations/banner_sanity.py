# -*- coding: utf-8 -*-
"""Detect wrong banner text leaked into wrong screens."""
from pathlib import Path
import re

SPA = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\spa.html")
text = SPA.read_text(encoding="utf-8")
sections = re.findall(
    r'<section class="screen-section" id="([^"]+)">(.*?)</section>',
    text,
    re.S,
)
checks = {
    "MAIN-CFO-01": ("Không phải cửa vào", "What-if phải"),
    "MAIN-CFO-04": ("R1 · R4 đang mở", "Trần VB-11"),
    "MAIN-CFO-05": ("R5", "What-if phải"),
    "MAIN-CF-02": ("Đèn xanh trên Pulse", "Lịch phải trả"),
    "MAIN-APAR-02": ("Hỗ trợ R4 / R1", "What-if phải"),
    "MAIN-CF-04": ("DEFER", "Lịch phải trả"),
}
lines = []
for sid, body in sections:
    if sid not in checks:
        continue
    must, must_not = checks[sid]
    ok = must in body and must_not not in body
    lines.append(f"{'OK' if ok else 'BAD'} {sid} has={must in body} leak={must_not in body}")

Path(__file__).with_name("banner_sanity.txt").write_text("\n".join(lines), encoding="utf-8")
print("\n".join(lines))
