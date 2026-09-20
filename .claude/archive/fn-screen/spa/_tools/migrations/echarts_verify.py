from pathlib import Path
import re
t = Path(__file__).resolve().parents[1].joinpath("spa.html").read_text(encoding="utf-8")
svgs = re.findall(r"<svg\b[^>]*>.*?</svg>", t, re.I | re.S)
lines = [
    f"echarts_cdn={'echarts.min.js' in t}",
    f"chart_host={t.count('chart-host')}",
    f"ech_ids={t.count('id=\"ech-chart-')}",
    f"svg_left={len(svgs)}",
    f"polyline_left={len(re.findall(r'<polyline\\b', t))}",
    f"preserve_none={t.count('preserveAspectRatio=\"none\"')}",
    f"init_script={'DEFS' in t and 'echarts.init' in t}",
]
# classify remaining svgs
in_chart_box = 0
for s in svgs:
    # crude: check nearby - skip
    pass
Path(__file__).with_name("echarts-verify.txt").write_text("\n".join(lines), encoding="utf-8")
# sample remaining svg contexts (first 200 chars of parent)
contexts = []
for m in re.finditer(r".{0,80}<svg\b", t, re.I | re.S):
    contexts.append(re.sub(r"\s+", " ", m.group(0))[-80:])
Path(__file__).with_name("echarts-svg-left.txt").write_text("\n".join(contexts[:25]), encoding="utf-8")
print("ok")
