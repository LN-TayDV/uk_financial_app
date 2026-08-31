# -*- coding: utf-8 -*-
from pathlib import Path

p = Path(__file__).resolve().parents[1] / "src" / "FIN030" / "section.html"
t = p.read_text(encoding="utf-8")

start = t.find('<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Kết quả (tự động) theo kỳ</span>')
if start < 0:
    raise SystemExit("start not found")
# end after the broken pair closes (after chart pair)
end_marker = 'id="ech-setcfo01-wacc"'
em = t.find(end_marker, start)
if em < 0:
    raise SystemExit("chart id not found")
# find closing of pair after chart: </div></div> following chart div
# chart line ends with ></div> then </div></div>
rest = t[em:]
# close of chart element
c1 = rest.find("></div>")
# then fd-viz-pair__chart close and pair close
# structure: ...id...></div>\n</div>\n</div>
close_pair = em + c1 + len("></div>")
# skip whitespace and up to two closing divs of chart_col and pair
chunk_after = t[close_pair:]
import re
m = re.match(r"\s*</div>\s*</div>", chunk_after)
if not m:
    raise SystemExit("pair close not found: " + repr(chunk_after[:40]))
end = close_pair + m.end()

replacement = r'''<div class="split fd-viz-pair" data-fd-pair="table-chart">
<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Kết quả (tự động) theo kỳ</span><div class="fd-ig-grid__tools"></div></div><div class="fd-ig-grid__body"><div class="fd-viz-pair__table table-wrap"><table class="data">
<thead>
<tr>
<th>Kết quả</th>
<th>2024-Q3</th>
<th>2024-Q4</th>
<th>2025-Q1</th>
<th>2025-Q2</th>
<th>2025-Q3</th>
<th>2025-Q4</th>
<th>2026-Q1</th>
<th class="col-current">2026-Q2 (hiện tại)</th>
<th class="muted">2026-Q3F</th>
</tr>
</thead>
<tbody>
<tr>
<td>Chi phí vốn chủ sở hữu — chi phí vốn chủ (Re) (%) <span class="badge badge-muted" title="lãi suất phi rủi ro (Rf) + β×(Rm−Rf)">Mô hình định giá tài sản vốn (CAPM)</span></td>
<td class="num">10,80</td>
<td class="num">11,00</td>
<td class="num">11,20</td>
<td class="num">11,50</td>
<td class="num">11,68</td>
<td class="num">12,03</td>
<td class="num">12,39</td>
<td class="num col-current" id="setcfo01-re">12,825</td>
<td class="num muted" style="font-style:italic">≈13,1</td>
</tr>
<tr>
<td>Chi phí vay sau thuế — chi phí vay (Rd) (%) điều chỉnh trần lãi vay</td>
<td class="num">7,20</td>
<td class="num">7,35</td>
<td class="num">7,50</td>
<td class="num">7,60</td>
<td class="num">7,71</td>
<td class="num">7,87</td>
<td class="num">7,95</td>
<td class="num col-current" id="setcfo01-rd-after-tax">8,04</td>
<td class="num muted" style="font-style:italic">≈8,1</td>
</tr>
<tr>
<td>Chi phí vốn bình quân — Chi phí vốn bình quân (WACC) (%)</td>
<td class="num">9,60</td>
<td class="num">9,80</td>
<td class="num">10,00</td>
<td class="num">10,20</td>
<td class="num">10,41</td>
<td class="num">10,66</td>
<td class="num">10,88</td>
<td class="num col-current" id="setcfo01-wacc">11,15</td>
<td class="num muted" style="font-style:italic">≈11,4</td>
</tr>
</tbody>
</table></div></div></div>
<div class="fd-viz-pair__chart">
<p class="toolbar-note" style="margin:0 0 0.35rem">Xu hướng Chi phí vốn bình quân (WACC) / chi phí vốn chủ (Re) / chi phí vay (Rd) sau thuế (8 kỳ)</p>
<div aria-label="Biểu đồ Chi phí vốn bình quân (WACC) 8 kỳ" class="chart-box" id="ech-setcfo01-wacc" role="img" style="min-height:260px;height:260px"></div>
</div>
</div>'''

p.write_text(t[:start] + replacement + t[end:], encoding="utf-8")
print("FIN030 fixed", start, end)
