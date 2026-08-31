# -*- coding: utf-8 -*-
from pathlib import Path
import re

p = Path("src/FIN031/screen.js")
t = p.read_text(encoding="utf-8")

# Only touch string contents carefully via ordered replacements (longest first)
more = [
    ("Nợ/EBITDA theo từng NH", "Nợ/LN trước lãi thuế KH (EBITDA) theo từng NH"),
    ("TCB lộ trình Nợ/EBITDA:", "TCB lộ trình Nợ/LN KH (EBITDA):"),
    ("thực tế Nợ/EBITDA trước", "thực tế Nợ/LN KH (EBITDA) trước"),
    ("Sàn ICR / DSCR / Nợ/EBITDA theo hợp đồng", "Sàn trả lãi (ICR) / bao phủ nợ (DSCR) / Nợ/LN KH (EBITDA) theo hợp đồng"),
    ("Thực tế Nợ/EBITDA minh họa", "Thực tế Nợ/LN KH (EBITDA) minh họa"),
    ("dư địa · LGD minh họa", "dư địa · tổn thất khi vỡ nợ (LGD) minh họa"),
    ("LGD class D (Basel/desk)", "Tổn thất khi vỡ nợ (LGD) class D (Basel/desk)"),
    ("dư địa + LGD sau khi", "dư địa + tổn thất khi vỡ nợ (LGD) sau khi"),
    ("dư địa DSCR < ngưỡng", "dư địa hệ số bao phủ nợ (DSCR) < ngưỡng"),
    ("ICR tối thiểu · DSCR tối thiểu", "trả lãi tối thiểu (ICR) · bao phủ nợ tối thiểu (DSCR)"),
    ("dư địa DSCR.", "dư địa hệ số bao phủ nợ (DSCR)."),
    ("sàn ICR/DSCR trong hợp đồng", "sàn trả lãi (ICR)/bao phủ nợ (DSCR) trong hợp đồng"),
    ("chỉnh sàn DSCR.", "chỉnh sàn hệ số bao phủ nợ (DSCR)."),
    ("LGD minh họa", "tổn thất khi vỡ nợ (LGD) minh họa"),
]
for a, b in more:
    t = t.replace(a, b)

p.write_text(t, encoding="utf-8", newline="\n")
print("cleaned catalog strings")
