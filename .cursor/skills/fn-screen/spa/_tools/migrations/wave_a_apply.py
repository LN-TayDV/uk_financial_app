#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Apply Wave A fragments into spa.html with UTF-8 (no BOM)."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
SPA = ROOT / "spa.html"
FRAG = Path(__file__).resolve().parent / "fragments"

def read(p: Path) -> str:
    return p.read_text(encoding="utf-8")

def write(p: Path, text: str) -> None:
    p.write_text(text, encoding="utf-8", newline="\n")

text = read(SPA)

# 1) Inject CSS before </style>
css = read(FRAG / "wave-a.css").rstrip() + "\n"
if "/* Wave A — Risk Intelligence" not in text:
    text = text.replace("</style>", css + "</style>", 1)
else:
    print("CSS already present — skip")

# 2) Replace sidebar inner (logo through sidebar-footer)
nav = read(FRAG / "nav.html").rstrip() + "\n"
nav_pat = re.compile(
    r'(<aside class="sidebar">\s*)(.*?)(\s*</aside>)',
    re.DOTALL,
)
m = nav_pat.search(text)
if not m:
    raise SystemExit("sidebar not found")
text = nav_pat.sub(r"\1" + nav + r"\3", text, count=1)
print("Nav replaced")

# 3) Replace HOME-00 section
home = read(FRAG / "home-00.html").rstrip() + "\n"
home_pat = re.compile(
    r'<section class="screen-section" id="HOME-00">.*?</section>\s*(?=<section class="screen-section" id="MAIN-GOV-01">)',
    re.DOTALL,
)
if not home_pat.search(text):
    raise SystemExit("HOME-00 section not found")
text = home_pat.sub(home, text, count=1)
print("HOME-00 replaced")

# 4) Replace DATA-01
data = read(FRAG / "data-01.html").rstrip() + "\n"
data_pat = re.compile(
    r'<section class="screen-section" id="MAIN-DATA-01">.*?</section>\s*(?=<section class="screen-section" id="MAIN-DATA-02">)',
    re.DOTALL,
)
if not data_pat.search(text):
    raise SystemExit("DATA-01 section not found")
text = data_pat.sub(data, text, count=1)
print("DATA-01 replaced")

# 5) Insert radar banners after page-title in CF-02 / APAR-01 / CFO-02
banners = {
    "MAIN-CF-02": '''      <div class="radar-banner r-amber">
        <span class="badge badge-ok">R1 · Thanh khoản</span>
        <strong>Đèn xanh trên Pulse</strong>
        <span>— Dự báo 13 tuần không thủng ngưỡng · vẫn làm mới NH stale. Chuỗi + giả định → Explain.</span>
        <a class="btn" href="#UI-EXPLAIN">? Explain CF</a>
        <a class="btn" href="#HOME-00">← Radar</a>
      </div>
''',
    "MAIN-APAR-01": '''      <div class="radar-banner r-red">
        <span class="badge" style="background:var(--danger-soft);color:var(--danger)">R4 · WC / tập trung</span>
        <strong>Đèn đỏ trên Pulse</strong>
        <span>— 45% AR quá hạn · tập trung top KH. Aging + DSO 24M là bằng chứng chuỗi.</span>
        <a class="btn" href="#UI-EXPLAIN">? Explain DSO</a>
        <a class="btn" href="#HOME-00">← Radar</a>
      </div>
''',
    "MAIN-CFO-02": '''      <div class="radar-banner r-amber">
        <span class="badge badge-warn">R2 · Đòn bẩy</span>
        <span class="badge badge-ok">R3 · Distress</span>
        <strong>Covenant sát ngưỡng · Z″ SME</strong>
        <span>— DSCR headroom 8%. Z″ dùng #256 book-value — không nhầm phá sản &gt;3 tháng.</span>
        <a class="btn" href="#UI-EXPLAIN">? Explain</a>
        <a class="btn" href="#SET-CFO-02">Ngưỡng covenant</a>
        <a class="btn" href="#HOME-00">← Radar</a>
      </div>
''',
}

for sid, banner in banners.items():
    if f'id="{sid}"' in text and "radar-banner" in text[text.find(f'id="{sid}"'):text.find(f'id="{sid}"')+2500]:
        print(f"Banner already in {sid} — skip")
        continue
    # Find section then page-title block end
    sec_m = re.search(rf'(<section class="screen-section" id="{sid}">)(.*?)(</section>)', text, re.DOTALL)
    if not sec_m:
        raise SystemExit(f"section {sid} missing")
    body = sec_m.group(2)
    if "radar-banner" in body[:3500]:
        print(f"Banner already in {sid} body — skip")
        continue
    pt = re.search(r'(<div class="page-title">.*?</div>\s*</div>)', body, re.DOTALL)
    if not pt:
        # try simpler: after first </div></div> following h1
        pt = re.search(r'(<div class="page-title">[\s\S]*?</div>\s*</div>)', body)
    if not pt:
        raise SystemExit(f"page-title not found in {sid}")
    new_body = body[:pt.end()] + "\n" + banner + body[pt.end():]
    text = text[:sec_m.start()] + sec_m.group(1) + new_body + sec_m.group(3) + text[sec_m.end():]
    print(f"Banner inserted in {sid}")

# 6) Topbar note
text = re.sub(
    r'(<div class="bundle-topbar">[\s\S]*?<span>)[^<]*(</span>)',
    r'\1Wave A · Risk Intelligence VN · Pulse / Radar / Input Hub G0–G6 · FORM ở nhóm Tham chiếu\2',
    text,
    count=1,
)

write(SPA, text)
print(f"Wrote {SPA} ({SPA.stat().st_size // 1024} KB)")
# sanity
checks = [
    "Operating Pulse",
    "Risk Radar R1",
    "G0 · Chính sách chỉ huy",
    "Input Hub — sẵn sàng gói tín hiệu G0",
    "navgroup-form",
    "R4 · WC / tập trung",
    "Tham chiếu",
]
for c in checks:
    ok = c in text
    print(f"  [{'OK' if ok else 'FAIL'}] {c}")
