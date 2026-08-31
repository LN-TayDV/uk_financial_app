# -*- coding: utf-8 -*-
from pathlib import Path
import re
p = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\spa.html")
t = p.read_text(encoding="utf-8")
print("echarts CDN", "echarts@5.5.1" in t)
print("gauge host", "cfo02-gauge-chart" in t)
print("bottleneck host", 'id="siif00-bottleneckChart"' in t)
print("setZGauge", "setZGauge" in t)
print("renderBottleneck echarts", 'echarts.init(el, null, { renderer: "canvas" })' in t or "renderer: \"canvas\"" in t)
print("polyline", t.count("polyline"))
print("preserveAspectRatio none", t.count('preserveAspectRatio="none"'))
print("chart-host count", len(re.findall(r"class=\"chart-host", t)))
print("donut HTML usage", '<div class="donut"' in t)
