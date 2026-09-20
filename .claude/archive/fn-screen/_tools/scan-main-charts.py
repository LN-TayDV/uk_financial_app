# -*- coding: utf-8 -*-
import os, re
root = os.path.join(os.path.dirname(__file__), "..", "src")
fins = ["FIN001", "FIN002", "FIN003", "FIN004", "FIN005", "FIN006", "FIN007", "FIN009", "FIN019"]
for fin in fins:
    sp = os.path.join(root, fin, "section.html")
    jp = os.path.join(root, fin, "screen.js")
    s = open(sp, encoding="utf-8").read()
    j = open(jp, encoding="utf-8").read() if os.path.exists(jp) else ""
    ids = re.findall(r'id="([^"]+)"', s)
    chart_ids = [i for i in ids if "chart" in i.lower() or i.startswith("ech-")]
    has_ec = "echarts" in j.lower() or "setOption" in j
    listeners = len(re.findall("addEventListener", j))
    stub = "reserved" in j and listeners == 0
    print(
        fin,
        "charts=",
        chart_ids,
        "echarts_js=",
        has_ec,
        "listeners=",
        listeners,
        "stub=",
        stub,
    )
