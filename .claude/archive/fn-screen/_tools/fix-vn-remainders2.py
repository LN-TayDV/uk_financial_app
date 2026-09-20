# -*- coding: utf-8 -*-
"""Fix remaining display EN missed by surface extractor (data labels, flash, buttons)."""
from __future__ import annotations

import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")


def sub_file(rel: str, repls: list[tuple[str, str]]) -> None:
    p = os.path.join(ROOT, rel)
    t = open(p, encoding="utf-8").read()
    orig = t
    for a, b in repls:
        if a not in t:
            print("MISS", rel, repr(a[:70]))
        else:
            t = t.replace(a, b)
    if t != orig:
        open(p, "w", encoding="utf-8", newline="\n").write(t)
        print("OK", rel)


sub_file(
    "FIN034/screen.js",
    [
        ("Giảm util</button>", "Giảm tỷ lệ sử dụng</button>"),
        ('badge-ok">draft-ok</span>', 'badge-ok">Nháp đạt</span>'),
        ("name: 'util %'", "name: 'tỷ lệ sử dụng %'"),
        ("name: \"util %\"", "name: \"tỷ lệ sử dụng %\""),
    ],
)

sub_file(
    "FIN027/screen.js",
    [
        ('badge-ok">draft-ok</span>', 'badge-ok">Nháp đạt</span>'),
    ],
)

sub_file(
    "FIN037/screen.js",
    [
        ('feed: "BCTC stale (ngày)"', 'feed: "BCTC chưa cập nhật (ngày)"'),
        ('feed: "NH stale (ngày)"', 'feed: "NH chưa cập nhật (ngày)"'),
        ('feed: "APAR stale (ngày)"', 'feed: "APAR chưa cập nhật (ngày)"'),
        ('feed: "Tồn kho stale (ngày)"', 'feed: "Tồn kho chưa cập nhật (ngày)"'),
        ('feed: "Thuế GTGT stale (ngày)"', 'feed: "Thuế GTGT chưa cập nhật (ngày)"'),
        ('feed: "Budget variance (%)"', 'feed: "Chênh lệch ngân sách (%)"'),
        ('feed: "Payroll stale (ngày)"', 'feed: "Lương chưa cập nhật (ngày)"'),
        ('detail: "Payroll stale 4 ngày > 3"', 'detail: "Lương chưa cập nhật 4 ngày > 3"'),
        ('gate: "Drivers warn"', 'gate: "Cảnh báo driver"'),
        (
            '" · unmatched 12 · BIDV stale — cổng "',
            '" · chưa khớp 12 · BIDV chưa cập nhật — cổng "',
        ),
    ],
)

sub_file(
    "FIN036/screen.js",
    [
        (
            'detail: "col_tien_mat ≠ col_tien baseline"',
            'detail: "col_tien_mat ≠ col_tien số theo nguồn"',
        ),
    ],
)

sub_file(
    "FIN031/screen.js",
    [
        (
            "') + '× · actual 1,35× → headroom ' + HEADROOM_ACTUAL +",
            "') + '× · thực tế 1,35× → dư địa ' + HEADROOM_ACTUAL +",
        ),
        (
            "flash('✓ nháp đã phát hành (mock PUT /cfo/covenant-floors) — Cam kết vay đọc floor/Tỷ lệ tổn thất khi vỡ nợ (LGD) · không Đã chốt số');",
            "flash('✓ nháp đã phát hành (minh họa PUT /cfo/covenant-floors) — Cam kết vay đọc sàn/Tỷ lệ tổn thất khi vỡ nợ (LGD) · không Đã chốt số');",
        ),
    ],
)

sub_file(
    "FIN029/screen.js",
    [
        (
            "var breachPart = over > 0 ? 'breach +' + fmtUsd(over) : 'headroom ' + fmtUsd(-over);",
            "var breachPart = over > 0 ? 'vượt ngưỡng +' + fmtUsd(over) : 'dư địa ' + fmtUsd(-over);",
        ),
        (
            "flash('✓ nháp đã phát hành (mock PUT /cf/fx-policy)'",
            "flash('✓ nháp đã phát hành (minh họa PUT /cf/fx-policy)'",
        ),
    ],
)

sub_file(
    "FIN028/screen.js",
    [
        (
            "flash('Đã nạp kịch bản \"' + row.getAttribute('data-name') + '\" (E override so baseline D)');",
            "flash('Đã nạp kịch bản \"' + row.getAttribute('data-name') + '\" (E số điều chỉnh so với số theo nguồn D)');",
        ),
        (
            "flash('✓ nháp đã phát hành scenario (mock POST /cf/scenarios) — CF-02 đọc scenarioId+baselineRef · không Đã chốt số');",
            "flash('✓ nháp đã phát hành kịch bản (minh họa POST /cf/scenarios) — CF-02 đọc mã kịch bản + số theo nguồn · không Đã chốt số');",
        ),
    ],
)

sub_file(
    "FIN043/screen.js",
    [
        (
            "flash('✓ nháp đã phát hành (mock PUT /sys/locale) — format HOME/GOV · không Đã chốt số');",
            "flash('✓ nháp đã phát hành (minh họa PUT /sys/locale) — định dạng HOME/GOV · không Đã chốt số');",
        ),
    ],
)

# Broad: remaining flash mock → minh họa when user-visible
for dirpath, _, files in os.walk(ROOT):
    for fn in files:
        if fn != "screen.js":
            continue
        p = os.path.join(dirpath, fn)
        t = open(p, encoding="utf-8").read()
        n = t
        n = re.sub(r"(flash\([^)]*)\bmock\b", r"\1minh họa", n)
        n = n.replace('badge-ok">draft-ok</span>', 'badge-ok">Nháp đạt</span>')
        if n != t:
            open(p, "w", encoding="utf-8", newline="\n").write(n)
            print("broad", os.path.relpath(p, ROOT))

print("done")
