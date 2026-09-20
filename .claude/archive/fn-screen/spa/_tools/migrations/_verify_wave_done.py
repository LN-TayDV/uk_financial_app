# -*- coding: utf-8 -*-
from pathlib import Path
t = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\spa.html").read_text(encoding="utf-8")
checks = {
    "Policy inbox": "Policy inbox",
    "DEFER banner": "DEFER",
    "FORM ref banner": "khong dinh vi" in t.lower() or "không định vị" in t,
    "CFO-04": "Buồng chỉ huy",
    "CFO-01": "drill từ Pulse",
    "CFO-02": "distress",
    "CF-01 R1": "thanh khoản · R1" in t or "Thanh khoản · R1" in t or "R1" in t and "MAIN-CF-01" in t,
    "gauge": "cfo02-gauge-chart",
    "ech1": "ech-chart-1",
    "app-main": "app-main",
    "G0 inbox channels": "Kênh A–F" in t or "Kênh A-F" in t or "A–F" in t,
}
for k, v in checks.items():
    ok = (v in t) if isinstance(v, str) else bool(v)
    print(("OK" if ok else "MISS"), k)
print("screen-section count", t.count('class="screen-section"'))
print("DEFER inject count", t.count("DEFER · ngoài journey"))
print("FORM banner count", t.count("Tham chiếu · không định vị"))
