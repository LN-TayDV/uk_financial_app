# -*- coding: utf-8 -*-
from pathlib import Path

p = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\spa.html")
t = p.read_text(encoding="utf-8")

defer_banner = """
      <div class="radar-banner r-amber">
        <strong>DEFER · ngoài journey CFO hàng ngày</strong>
        <span>Màn này giữ trong SPA để tham chiếu / giai đoạn sau — không phải lối vào Pulse/Radar P0.</span>
        <a class="btn btn-ghost" href="#HOME-00">← Pulse &amp; Radar</a>
      </div>
"""

form_banner = """
      <div class="radar-banner">
        <strong>Tham chiếu · không định vị sản phẩm</strong>
        <span>FORM/CT dùng deep-link từ Explain — không phải cửa vào Risk Intelligence.</span>
        <a class="btn btn-ghost" href="#HOME-00">← Pulse &amp; Radar</a>
        <a class="btn btn-ghost" href="#UI-EXPLAIN">Explain</a>
      </div>
"""

def inject_after_main(html: str, sid: str, banner: str, needle: str) -> str:
    marker = f'<section class="screen-section" id="{sid}">'
    i = html.find(marker)
    if i < 0:
        print("missing", sid)
        return html
    j = html.find('<main class="content">', i)
    if j < 0:
        print("no main", sid)
        return html
    insert_at = j + len('<main class="content">')
    window = html[insert_at : insert_at + 450]
    if needle in window:
        print("skip", sid)
        return html
    print("injected", sid)
    return html[:insert_at] + banner + html[insert_at:]

for sid in ["MAIN-CFO-03", "MAIN-CFO-06", "MAIN-CFO-07", "MAIN-CFO-09", "MAIN-CF-04"]:
    t = inject_after_main(t, sid, defer_banner, "DEFER · ngoài journey")

for sid in ["MAIN-FORM-01", "MAIN-FORM-02", "SET-FORM-01", "SET-FORM-02"]:
    t = inject_after_main(t, sid, form_banner, "Tham chiếu · không định vị")

t = t.replace(
    "<span>Thư viện công thức</span>",
    "<span>Thư viện CT · không định vị SP</span>",
    1,
)

p.write_text(t, encoding="utf-8")
print("OK")
