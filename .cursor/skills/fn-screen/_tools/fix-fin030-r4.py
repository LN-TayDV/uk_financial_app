# -*- coding: utf-8 -*-
from pathlib import Path
from bs4 import BeautifulSoup

p = Path(__file__).resolve().parents[1] / "src" / "FIN030" / "section.html"
soup = BeautifulSoup(p.read_text(encoding="utf-8"), "html.parser")

# Remove mirror junk pair if present
for mirror in soup.select("#setcfo01-result-mirror"):
    pair = mirror.find_parent(class_="fd-viz-pair")
    if pair:
        # keep chart host
        chart = pair.select_one("#ech-setcfo01-wacc")
        chart_col = pair.select_one(".fd-viz-pair__chart")
        pair.decompose()
        # will rebuild below

# Find results grid (caption contains Kết quả)
results_grid = None
for g in soup.select(".fd-ig-grid"):
    cap = g.select_one(".fd-ig-grid__caption span")
    if cap and "Kết quả" in cap.get_text():
        results_grid = g
        break

chart = soup.select_one("#ech-setcfo01-wacc")
if not results_grid or not chart:
    raise SystemExit("missing pieces")

# If chart already in pair with results, ok
pair_now = chart.find_parent(class_="fd-viz-pair")
if pair_now and results_grid.find_parent(class_="fd-viz-pair") is pair_now:
    print("already paired")
else:
    # unwrap chart from broken structures
    chart_col = chart.find_parent(class_="fd-viz-pair__chart")
    if pair_now:
        # extract chart_col then destroy empty pair
        if chart_col:
            chart_col.extract()
        pair_now.decompose()
    elif chart_col:
        chart_col.extract()
    else:
        # wrap chart in chart col
        chart_col = soup.new_tag("div", attrs={"class": "fd-viz-pair__chart"})
        note = soup.new_tag("p", attrs={"class": "toolbar-note", "style": "margin:0 0 0.35rem"})
        note.string = "Xu hướng Chi phí vốn bình quân (WACC) / chi phí vốn chủ (Re) / chi phí vay (Rd) sau thuế (8 kỳ)"
        chart_col.append(note)
        chart.wrap(chart_col) if False else None
        parent = chart.parent
        chart.extract()
        chart_col.append(chart)

    if not chart_col:
        chart_col = soup.new_tag("div", attrs={"class": "fd-viz-pair__chart"})
        note = soup.new_tag("p", attrs={"class": "toolbar-note", "style": "margin:0 0 0.35rem"})
        note.string = "Xu hướng Chi phí vốn bình quân (WACC) / chi phí vốn chủ (Re) / chi phí vay (Rd) sau thuế (8 kỳ)"
        chart_col.append(note)
        chart.extract()
        chart_col.append(chart)

    # ensure table wrap class
    tw = results_grid.select_one(".table-wrap")
    if tw and "fd-viz-pair__table" not in (tw.get("class") or []):
        tw["class"] = list(tw.get("class") or []) + ["fd-viz-pair__table"]

    pair = soup.new_tag(
        "div",
        attrs={"class": "split fd-viz-pair", "data-fd-pair": "table-chart"},
    )
    results_grid.insert_before(pair)
    pair.append(results_grid.extract())
    pair.append(chart_col)

p.write_text(str(soup), encoding="utf-8")
print("FIN030 paired")
