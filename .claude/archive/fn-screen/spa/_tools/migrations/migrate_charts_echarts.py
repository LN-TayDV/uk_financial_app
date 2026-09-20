#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Replace hand-drawn SVG charts in spa.html with Apache ECharts hosts."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPA = ROOT / "spa.html"

BRAND = "#0a5c45"
BLUE = "#2563eb"
WARN = "#b54708"
DANGER = "#b42318"
PURPLE = "#7c3aed"
MUTED = "#3a4352"
INK = "#0f1216"

COLOR_MAP = {
    "#0a5c45": BRAND,
    "#0d7a5a": BRAND,
    "#2563eb": BLUE,
    "#b54708": WARN,
    "#f79009": WARN,
    "#b42318": DANGER,
    "#f04438": DANGER,
    "#7c3aed": PURPLE,
}


def parse_points(s: str) -> list[tuple[float, float]]:
    pts = []
    for pair in s.strip().split():
        if "," not in pair:
            continue
        x, y = pair.split(",", 1)
        try:
            pts.append((float(x), float(y)))
        except ValueError:
            continue
    return pts


def stroke_of(tag: str) -> str:
    m = re.search(r'stroke="([^"]+)"', tag)
    if m:
        c = m.group(1).lower()
        return COLOR_MAP.get(c, c)
    return BRAND


def is_dashed(tag: str) -> bool:
    return "stroke-dasharray" in tag


def extract_series_from_svg(svg: str) -> tuple[str, list[dict]]:
    """Return (kind, series) where kind is line|bar|combo."""
    series: list[dict] = []
    # polylines with stroke = lines
    for m in re.finditer(r"<polyline\b[^>]*>", svg, re.I):
        tag = m.group(0)
        pm = re.search(r'points="([^"]+)"', tag)
        if not pm:
            continue
        pts = parse_points(pm.group(1))
        if len(pts) < 2:
            continue
        # skip pure fill areas (stroke=none)
        if re.search(r'stroke="none"', tag, re.I):
            continue
        ys = [p[1] for p in pts]
        # SVG y grows downward — invert for chart values
        ymax = max(ys)
        ymin = min(ys)
        # normalize to relative values that preserve shape
        data = [round(ymax - y + ymin, 2) for y in ys]
        series.append(
            {
                "type": "line",
                "data": data,
                "color": stroke_of(tag),
                "dashed": is_dashed(tag),
            }
        )

    # bars from rects (heuristic: height attribute, exclude tiny)
    bars = []
    for m in re.finditer(r"<rect\b[^>]*>", svg, re.I):
        tag = m.group(0)
        hm = re.search(r'\bheight="([\d.]+)"', tag)
        xm = re.search(r'\bx="([\d.]+)"', tag)
        if not hm:
            continue
        h = float(hm.group(1))
        if h < 5:
            continue
        fill = "#0a5c45"
        fm = re.search(r'fill="([^"]+)"', tag)
        if fm:
            fill = COLOR_MAP.get(fm.group(1).lower(), fm.group(1))
        bars.append((float(xm.group(1)) if xm else len(bars), h, fill))
    if bars and not series:
        bars.sort(key=lambda b: b[0])
        series.append(
            {
                "type": "bar",
                "data": [round(b[1], 2) for b in bars],
                "color": bars[0][2],
                "dashed": False,
            }
        )
        return "bar", series

    if not series:
        # fallback demo line
        series.append(
            {
                "type": "line",
                "data": [12, 14, 13, 16, 18, 17, 19, 22],
                "color": BRAND,
                "dashed": False,
            }
        )
    return "line", series


def height_from_box(box_open: str) -> int:
    m = re.search(r'height:(\d+)px', box_open)
    if m:
        return max(int(m.group(1)), 120)
    return 180


def build_option(kind: str, series: list[dict], title: str | None = None) -> dict:
    cats = [f"T{i+1}" for i in range(max(len(s["data"]) for s in series))]
    echarts_series = []
    colors = []
    for i, s in enumerate(series):
        colors.append(s["color"])
        item: dict = {
            "type": s["type"],
            "data": s["data"],
            "name": f"Chuỗi {i+1}",
            "smooth": s["type"] == "line",
            "showSymbol": False,
            "lineStyle": {"width": 2.5},
            "areaStyle": {"opacity": 0.08} if s["type"] == "line" and i == 0 else None,
        }
        if s.get("dashed"):
            item["lineStyle"] = {"width": 2.5, "type": "dashed"}
            item["areaStyle"] = None
        # drop None areaStyle
        if item.get("areaStyle") is None:
            item.pop("areaStyle", None)
        echarts_series.append(item)

    opt = {
        "color": colors,
        "animation": False,
        "grid": {"left": 44, "right": 16, "top": 28, "bottom": 28},
        "tooltip": {"trigger": "axis"},
        "xAxis": {
            "type": "category",
            "data": cats,
            "axisLabel": {"color": INK, "fontSize": 11, "fontWeight": 500},
            "axisLine": {"lineStyle": {"color": "#d8dde5"}},
        },
        "yAxis": {
            "type": "value",
            "scale": True,
            "axisLabel": {"color": INK, "fontSize": 11, "fontWeight": 500},
            "splitLine": {"lineStyle": {"color": "#eef0f3"}},
        },
        "series": echarts_series,
    }
    if len(series) > 1:
        opt["legend"] = {
            "bottom": 0,
            "textStyle": {"color": INK, "fontSize": 11, "fontWeight": 600},
        }
        opt["grid"]["bottom"] = 36
    return opt


def main() -> None:
    text = SPA.read_text(encoding="utf-8")

    # Ensure ECharts CDN
    if "echarts.min.js" not in text:
        text = text.replace(
            "</title>",
            '</title>\n<script src="https://cdn.jsdelivr.net/npm/echarts@5.5.1/dist/echarts.min.js"></script>',
            1,
        )

    # Chart host CSS
    if ".chart-host" not in text:
        css = """
.chart-host { width:100%; min-height:120px; height:180px; }
.chart-host.sm { height:140px; }
.chart-host.md { height:160px; }
.chart-host.lg { height:220px; }
.chart-box .chart-host { height:100%; min-height:120px; }
.chart-box { position:relative; }
"""
        text = text.replace("</style>", css + "</style>", 1)

    chart_defs: list[dict] = []
    counter = [0]

    def repl_chart_box(m: re.Match) -> str:
        open_tag = m.group(1)
        inner = m.group(2)
        if "<svg" not in inner.lower():
            return m.group(0)
        # keep legend outside — this pattern only matches through first closing of chart-box
        svg_m = re.search(r"<svg\b.*?</svg>", inner, re.I | re.S)
        if not svg_m:
            return m.group(0)
        svg = svg_m.group(0)
        kind, series = extract_series_from_svg(svg)
        h = height_from_box(open_tag)
        counter[0] += 1
        cid = f"ech-chart-{counter[0]}"
        opt = build_option(kind, series)
        chart_defs.append({"id": cid, "option": opt, "height": h})
        # height class
        hclass = "lg" if h >= 200 else ("md" if h >= 160 else ("sm" if h <= 140 else ""))
        host = f'<div class="chart-host {hclass}" id="{cid}" role="img" aria-label="Biểu đồ" style="height:{h}px"></div>'
        new_inner = inner[: svg_m.start()] + host + inner[svg_m.end() :]
        return open_tag + new_inner + "</div>"

    # Replace chart-box blocks that contain svg
    pattern = re.compile(
        r'(<div class="chart-box"[^>]*>)(.*?)(</div>)',
        re.I | re.S,
    )

    # Careful: nested divs — chart-box usually has only svg inside
    # Use non-greedy but stop at first </div> — OK if structure is chart-box > svg only
    def repl_safe(m: re.Match) -> str:
        open_tag, inner, close = m.group(1), m.group(2), m.group(3)
        if "<svg" not in inner.lower():
            return m.group(0)
        if inner.count("<div") > 0:
            # complex — replace only svg
            svg_m = re.search(r"<svg\b.*?</svg>", inner, re.I | re.S)
            if not svg_m:
                return m.group(0)
            svg = svg_m.group(0)
            kind, series = extract_series_from_svg(svg)
            h = height_from_box(open_tag)
            counter[0] += 1
            cid = f"ech-chart-{counter[0]}"
            chart_defs.append({"id": cid, "option": build_option(kind, series), "height": h})
            host = f'<div class="chart-host" id="{cid}" role="img" aria-label="Biểu đồ" style="height:{h}px"></div>'
            return open_tag + inner[: svg_m.start()] + host + inner[svg_m.end() :] + close
        return repl_chart_box(m)

    text2, n = pattern.subn(repl_safe, text)
    text = text2

    # Also replace standalone big SVGs not in chart-box? (rare)
    # Replace empty CSS spark::after fake charts with mini echarts if .spark alone
    # Skip HOME pulse for now (no svg)

    # Inject init script before last </script> or before </body>
    init = f"""
<script>
(function(){{
  if (typeof echarts === 'undefined') {{ console.error('ECharts CDN missing'); return; }}
  var DEFS = {json.dumps(chart_defs, ensure_ascii=False)};
  var map = {{}};
  function mount(d) {{
    var el = document.getElementById(d.id);
    if (!el) return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el, null, {{ renderer: 'canvas' }});
    c.setOption(d.option, true);
    map[d.id] = c;
  }}
  function mountAll() {{ DEFS.forEach(mount); }}
  function resizeAll() {{
    Object.keys(map).forEach(function(k){{ try {{ map[k].resize(); }} catch(e){{}} }});
  }}
  document.addEventListener('DOMContentLoaded', function(){{
    mountAll();
    // remount/resize when SPA screen changes
    var _show = window.showScreen;
    if (typeof _show === 'function') {{
      window.showScreen = function(id) {{
        _show(id);
        requestAnimationFrame(function(){{ resizeAll(); setTimeout(resizeAll, 40); }});
      }};
    }}
    window.addEventListener('resize', resizeAll);
    // hash route may already have run
    setTimeout(resizeAll, 80);
  }});
}})();
</script>
"""

    # Remove previous echarts auto-init if re-run
    text = re.sub(
        r"<script>\s*\(function\(\)\{\s*if \(typeof echarts === 'undefined'[\s\S]*?</script>\s*(?=</body>)",
        "",
        text,
        count=1,
    )
    if "</body>" in text:
        text = text.replace("</body>", init + "</body>", 1)
    else:
        text += init

    SPA.write_text(text, encoding="utf-8", newline="\n")
    report = ROOT / "_tools" / "echarts-migrate-report.txt"
    report.write_text(
        f"replaced_chart_hosts={counter[0]}\nchart_defs={len(chart_defs)}\n",
        encoding="utf-8",
    )
    print(f"OK hosts={counter[0]} defs={len(chart_defs)}")


if __name__ == "__main__":
    main()
