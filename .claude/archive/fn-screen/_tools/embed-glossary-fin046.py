# -*- coding: utf-8 -*-
"""Embed dictionary glossary into FIN046 (UI-EXPLAIN) as product lookup."""
from __future__ import annotations

import json
import os
import re

DICT = os.path.normpath(
    os.path.join(
        os.path.dirname(__file__),
        "..",
        "..",
        "rules",
        "05-experience",
        "thuat-ngu",
        "dictionary.json",
    )
)
HTML = os.path.join(os.path.dirname(__file__), "..", "src", "FIN046", "section.html")

data = json.load(open(DICT, encoding="utf-8"))
rows = []
for t in data["terms"]:
    if "tra cứu" not in (t.get("where") or []) and t.get("symbol") is None and t["id"] not in (
        "wacc",
        "roe",
        "dso",
        "dscr",
        "covenant",
        "asof",
        "baseline",
        "npl",
    ):
        # still include core finance symbols + all with tra cứu
        if t["id"] not in (
            "wacc",
            "roe",
            "roa",
            "npv",
            "irr",
            "dscr",
            "dso",
            "dpo",
            "ccc",
            "ebitda",
            "ebit",
            "capm",
            "lgd",
            "icr",
            "npl",
            "covenant",
            "asof",
            "baseline",
            "override",
            "headroom",
            "dupont",
            "zscore",
            "ar",
            "ap",
            "cert",
            "ok_status",
            "util",
            "stale",
            "breach",
            "mock",
            "sandbox",
        ):
            continue
    sym = t.get("symbol") or "—"
    src = "; ".join(t.get("sources") or [])[:120]
    label = t["label_vi"]
    if t.get("symbol"):
        label = f"{t['label_vi']} ({t['symbol']})"
    rows.append(
        f"<tr><td><strong>{label}</strong></td><td>{t['definition']}</td><td style=\"font-size:0.75rem;color:var(--muted)\">{src}</td></tr>"
    )

# Prefer terms marked tra cứu; if empty fallback already handled
if len(rows) < 20:
    rows = []
    for t in data["terms"]:
        if "tra cứu" not in (t.get("where") or []) and not t.get("symbol"):
            continue
        src = "; ".join(t.get("sources") or [])[:120]
        label = t["label_vi"]
        if t.get("symbol"):
            label = f"{t['label_vi']} ({t['symbol']})"
        rows.append(
            f"<tr><td><strong>{label}</strong></td><td>{t['definition']}</td><td style=\"font-size:0.75rem;color:var(--muted)\">{src}</td></tr>"
        )

block = f"""
      <div class="card" style="margin-top:0.85rem" data-fd-glossary="thuat-ngu" data-fd-ssot="skills/rules/05-experience/thuat-ngu/dictionary.json">
        <div class="card-h">Từ điển thuật ngữ nghiệp vụ <span class="badge badge-muted">{len(rows)} mục · SSOT</span></div>
        <div class="card-b">
          <p style="font-size:0.82rem;color:var(--muted);margin:0 0 0.65rem">Tên hiển thị lấy từ từ điển dùng chung. Ký hiệu quốc tế chỉ kèm trong ngoặc. Nguồn: văn bản/sản phẩm Việt (TT200, NHNN, MISA/ERP, HĐTD…).</p>
          <div class="table-wrap">
            <table class="data" id="explain-glossary">
              <thead><tr><th>Thuật ngữ</th><th>Định nghĩa</th><th>Nguồn</th></tr></thead>
              <tbody>
                {chr(10).join(rows)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
"""

html = open(HTML, encoding="utf-8").read()
# strip old glossary if re-run
html = re.sub(
    r'\s*<div class="card"[^>]*data-fd-glossary="thuat-ngu".*?</div>\s*</div>\s*(?=</main>)',
    "\n",
    html,
    count=1,
    flags=re.S,
)
# also fix EN remnants on this screen
html = html.replace("Market / Assumption", "Thị trường / giả định")
html = html.replace("importedAt ", "ngày nhập ")
html = html.replace("+2,1đ% QoQ", "+2,1 điểm % so với quý trước")
html = html.replace("(Không áp dụng cho ROE #30)", "(Không áp dụng cho tỷ suất sinh lời trên vốn chủ (ROE) #30)")

if 'data-fd-glossary="thuat-ngu"' in html:
    html = re.sub(
        r'<div class="card"[^>]*data-fd-glossary="thuat-ngu".*?</div>\s*</div>',
        block.strip(),
        html,
        count=1,
        flags=re.S,
    )
else:
    html = html.replace("      </div>\n    </main>", block + "\n      </div>\n    </main>")
    # backdrop-demo closes before main — insert before closing backdrop
    if block.strip() not in html:
        html = html.replace(
            "        </div>\n      </div>\n    </main>",
            "        </div>\n" + block + "      </div>\n    </main>",
        )

open(HTML, "w", encoding="utf-8", newline="\n").write(html)
print("glossary rows", len(rows), "→ FIN046")
