# -*- coding: utf-8 -*-
from pathlib import Path

reps = [
    ("Lộ trình TCB — Nợ/EBITDA", "Lộ trình TCB — Nợ/LN trước lãi thuế KH (EBITDA)"),
    ("Xem trước dư địa DSCR", "Xem trước dư địa hệ số bao phủ nợ (DSCR)"),
    ("đọc sàn/LGD", "đọc sàn/tỷ lệ tổn thất khi vỡ nợ (LGD)"),
    ("DSCR dư địa theo NH", "Hệ số bao phủ nợ (DSCR) dư địa theo NH"),
    ("D · LGD desk", "D · desk tổn thất khi vỡ nợ (LGD)"),
    ("LGD 45–50%", "Tổn thất khi vỡ nợ (LGD) 45–50%"),
    (">ICR tối thiểu<", ">Trả lãi tối thiểu (ICR)<"),
    (">Nợ/EBITDA tối đa<", ">Nợ/LN KH tối đa (EBITDA)<"),
    (">DSCR tối thiểu<", ">Bao phủ nợ tối thiểu (DSCR)<"),
    (">LGD nguồn (D)<", ">Tổn thất vỡ nợ nguồn (LGD)<"),
    (
        "LGD class D · số điều chỉnh E chỉ ghi Δ so với nguồn",
        "Tổn thất vỡ nợ (LGD) class D · số điều chỉnh E chỉ ghi Δ so nguồn",
    ),
    ("Lộ trình siết Nợ/EBITDA — TCB (N5)", "Lộ trình siết Nợ/LN KH (EBITDA) — TCB (N5)"),
    ("Nợ/EBITDA tối đa", "Nợ/LN KH tối đa (EBITDA)"),
    ("EBITDA ≈ LNTT + lãi vay + khấu hao", "LN trước lãi thuế KH (EBITDA) ≈ LNTT + lãi vay + khấu hao"),
    ("LGD số theo nguồn (D)", "Tổn thất vỡ nợ theo nguồn (LGD)"),
    ("LGD hiệu lực (E nếu cần)", "Tổn thất vỡ nợ hiệu lực (LGD)"),
    ('metric: "DSCR dư địa"', 'metric: "Dư địa hệ số bao phủ nợ (DSCR)"'),
    ("LGD nguồn (D):", "Tổn thất vỡ nợ nguồn (LGD):"),
    ("LGD hiệu lực:", "Tổn thất vỡ nợ hiệu lực (LGD):"),
    ("DSCR tối thiểu:", "Bao phủ nợ tối thiểu (DSCR):"),
    ("ICR tối thiểu:", "Trả lãi tối thiểu (ICR):"),
    ("Nợ/EBITDA tối đa:", "Nợ/LN KH tối đa (EBITDA):"),
    ("Dư địa DSCR", "Dư địa hệ số bao phủ nợ (DSCR)"),
    ("Sàn DSCR", "Sàn hệ số bao phủ nợ (DSCR)"),
    ("DSCR thực tế", "Hệ số bao phủ nợ (DSCR) thực tế"),
    ("LGD nguồn", "Tổn thất vỡ nợ nguồn (LGD)"),
    ("LGD hiệu lực", "Tổn thất vỡ nợ hiệu lực (LGD)"),
    ("LGD desk", "desk tổn thất khi vỡ nợ (LGD)"),
    ("siết Nợ/EBITDA", "siết Nợ/LN KH (EBITDA)"),
    ("Điều kiện vay — ", "Điều kiện vay — "),
]

for rel in ["src/FIN031/section.html", "src/FIN031/screen.js"]:
    p = Path(rel)
    t = p.read_text(encoding="utf-8")
    o = t
    for a, b in reps:
        t = t.replace(a, b)
    t = t.replace("Nợ/LN KH tối đa (EBITDA) (EBITDA)", "Nợ/LN KH tối đa (EBITDA)")
    t = t.replace("Tổn thất vỡ nợ nguồn (LGD) (LGD)", "Tổn thất vỡ nợ nguồn (LGD)")
    t = t.replace("Tổn thất vỡ nợ hiệu lực (LGD) (LGD)", "Tổn thất vỡ nợ hiệu lực (LGD)")
    t = t.replace("Tổn thất khi vỡ nợ (LGD) 45–50%", "Tổn thất khi vỡ nợ (LGD) 45–50%")
    if t != o:
        p.write_text(t, encoding="utf-8", newline="\n")
        print("fixed", rel)
    else:
        print("nochange", rel)

# re-check remaining bare
import re

for rel in ["src/FIN031/section.html", "src/FIN031/screen.js"]:
    t = Path(rel).read_text(encoding="utf-8")
    for term in ("LGD", "EBITDA", "DSCR", "ICR"):
        for m in re.finditer(r"(?<![A-Za-z(])" + term + r"(?![A-Za-z)])", t):
            # allow inside (TERM)
            before = t[max(0, m.start() - 1) : m.start()]
            if before == "(":
                continue
            # show context
            ctx = t[max(0, m.start() - 30) : m.end() + 30].replace("\n", " ")
            print("BARE", rel, term, ctx)
