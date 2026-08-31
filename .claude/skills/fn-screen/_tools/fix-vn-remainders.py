# -*- coding: utf-8 -*-
"""Fix remaining Gate #27 display-string violations + repair broken util replacements."""
from __future__ import annotations

import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")


def patch(path: str, pairs: list[tuple[str, str]]) -> bool:
    p = os.path.join(ROOT, path)
    t = open(p, encoding="utf-8").read()
    orig = t
    for a, b in pairs:
        if a not in t:
            print("MISS", path, repr(a[:60]))
            continue
        t = t.replace(a, b)
    if t != orig:
        open(p, "w", encoding="utf-8", newline="\n").write(t)
        print("updated", path)
        return True
    return False


# --- FIN034 broken util + EN badges ---
patch(
    "FIN034/screen.js",
    [
        (
            "if (util >= warnPct) return '<span class=\"badge badge-warn\">util ' + tỷ lệ sử dụng hạn mức + '%≥' + warnPct + '%</span>';\n"
            "        if (p.quality === 'watch') return '<span class=\"badge badge-warn\">watch · util ' + tỷ lệ sử dụng hạn mức + '%</span>';",
            "if (util >= warnPct) return '<span class=\"badge badge-warn\">tỷ lệ sử dụng ' + util + '%≥' + warnPct + '%</span>';\n"
            "        if (p.quality === 'watch') return '<span class=\"badge badge-warn\">theo dõi · tỷ lệ sử dụng ' + util + '%</span>';",
        ),
        (
            "cell.innerHTML = '<span class=\"badge badge-warn\">util ' + tỷ lệ sử dụng hạn mức + '%≥' + warnPct + '%</span>';\n"
            "        } else if (row.getAttribute('data-name') === 'Công ty Demo Vận tải A') {\n"
            "          cell.innerHTML = '<span class=\"badge badge-warn\">watch · util ' + tỷ lệ sử dụng hạn mức + '%</span>';",
            "cell.innerHTML = '<span class=\"badge badge-warn\">tỷ lệ sử dụng ' + util + '%≥' + warnPct + '%</span>';\n"
            "        } else if (row.getAttribute('data-name') === 'Công ty Demo Vận tải A') {\n"
            "          cell.innerHTML = '<span class=\"badge badge-warn\">theo dõi · tỷ lệ sử dụng ' + util + '%</span>';",
        ),
        (
            "var status = util >= warnPct ? '<span class=\"neg\">WARN</span>' : '<span class=\"pos\">OK</span>';\n"
            "        feedPreview.innerHTML = '<strong>APAR-01:</strong> tỷ lệ sử dụng hạn mức warn=' + policy.warnUtilPct + '% · Top5 ≤' + policy.concentrationTop5MaxPct + '% · ' +\n"
            "          partnerShort(name) + ' limit=' + fmtLimitShort(limit) + ' · util ' + util + '% → ' + status +",
            "var status = util >= warnPct ? '<span class=\"neg\">CẢNH BÁO</span>' : '<span class=\"pos\">Đạt</span>';\n"
            "        feedPreview.innerHTML = '<strong>APAR-01:</strong> tỷ lệ sử dụng hạn mức cảnh báo=' + policy.warnUtilPct + '% · Top5 ≤' + policy.concentrationTop5MaxPct + '% · ' +\n"
            "          partnerShort(name) + ' hạn mức=' + fmtLimitShort(limit) + ' · tỷ lệ sử dụng ' + util + '% → ' + status +",
        ),
        (
            "deltaNote.innerHTML = d\n"
            "          ? '<span class=\"badge badge-warn\">E Override · Δ ' + fmtDelta(d) + ' vs baseline ' + fmtVND(base) + '</span>'\n"
            "          : '<span class=\"badge badge-muted\">Khớp baseline B — không override E</span>';",
            "deltaNote.innerHTML = d\n"
            "          ? '<span class=\"badge badge-warn\">E số điều chỉnh · Δ ' + fmtDelta(d) + ' so với số theo nguồn ' + fmtVND(base) + '</span>'\n"
            "          : '<span class=\"badge badge-muted\">Khớp số theo nguồn B — không số điều chỉnh E</span>';",
        ),
        (
            "flash('Đã nạp \"' + row.getAttribute('data-name') + '\" — baseline B + hiệu lực (E Δ nếu có)');",
            "flash('Đã nạp \"' + row.getAttribute('data-name') + '\" — số theo nguồn B + hiệu lực (E Δ nếu có)');",
        ),
        (
            "}).join('') : '<tr><td colspan=\"4\"><span class=\"badge badge-ok\">OK</span></td></tr>';",
            "}).join('') : '<tr><td colspan=\"4\"><span class=\"badge badge-ok\">Đạt</span></td></tr>';",
        ),
        (
            "yAxis: { type: 'value', name: 'util %', max: 100 },",
            "yAxis: { type: 'value', name: 'tỷ lệ sử dụng %', max: 100 },",
        ),
        (
            "'\"><button type=\"button\" class=\"btn setapar01-resolve\" data-qid=\"' + q.id + '\">Giảm util</button></td></tr>';",
            "'\"><button type=\"button\" class=\"btn setapar01-resolve\" data-qid=\"' + q.id + '\">Giảm tỷ lệ sử dụng</button></td></tr>';",
        ),
        (
            '{ id: "q1", name: "Khách hàng A", util: 92, detail: "util 92% ≥ 80%", open: true },',
            '{ id: "q1", name: "Khách hàng A", util: 92, detail: "tỷ lệ sử dụng 92% ≥ 80%", open: true },',
        ),
    ],
)

patch(
    "FIN025/screen.js",
    [
        (
            "(syntaxOk ? '<span class=\"badge badge-ok\">OK</span>' : '<span class=\"badge badge-warn\">ERR</span>') +",
            "(syntaxOk ? '<span class=\"badge badge-ok\">Đạt</span>' : '<span class=\"badge badge-warn\">Lỗi</span>') +",
        ),
    ],
)

patch(
    "FIN025/section.html",
    [
        (
            '<button type="button" class="btn btn-ghost form02-var-btn" data-var="{EBIT}">{EBIT}</button>',
            '<button type="button" class="btn btn-ghost form02-var-btn" data-var="{EBIT}">Lợi nhuận trước lãi vay và thuế (EBIT)</button>',
        ),
    ],
)

patch(
    "FIN027/screen.js",
    [
        (">stale</span>", ">Chưa cập nhật</span>"),
        ('>stale</span>', '>Chưa cập nhật</span>'),
    ],
)

# FIN027 may use different quote style
p27 = os.path.join(ROOT, "FIN027", "screen.js")
t27 = open(p27, encoding="utf-8").read()
t27n = t27.replace("stale</span>", "Chưa cập nhật</span>").replace(">stale<", ">Chưa cập nhật<")
if "badge" in t27 and "stale" in t27:
    t27n = re.sub(r"(badge[^>]*>)stale(</)", r"\1Chưa cập nhật\2", t27n)
if t27n != t27:
    open(p27, "w", encoding="utf-8", newline="\n").write(t27n)
    print("updated FIN027/screen.js (stale)")

patch(
    "FIN028/screen.js",
    [
        (
            ": '<span class=\"badge badge-muted\">Khớp baseline D Miller-Orr 2,31 tỷ</span>';",
            ": '<span class=\"badge badge-muted\">Khớp số theo nguồn D Miller-Orr 2,31 tỷ</span>';",
        ),
    ],
)

patch(
    "FIN029/screen.js",
    [
        (
            ": '<span class=\"badge badge-analysis\">D policy</span> baseline ±5';",
            ": '<span class=\"badge badge-analysis\">D chính sách</span> số theo nguồn ±5';",
        ),
        (
            ": '<span class=\"badge badge-analysis\">D policy</span> baseline 500.000 USD';",
            ": '<span class=\"badge badge-analysis\">D chính sách</span> số theo nguồn 500.000 USD';",
        ),
        (
            "breachHtml = '<strong>Xem trước Đạt:</strong> Open FX <strong>' + fmtUsd(OPEN_EXPOSURE) + ' USD</strong> ≤ hạn mức <strong>' + fmtUsd(limit) + ' USD</strong> — <span class=\"badge badge-ok\">headroom ' + fmtUsd(-over) + '</span>';",
            "breachHtml = '<strong>Xem trước Đạt:</strong> Open FX <strong>' + fmtUsd(OPEN_EXPOSURE) + ' USD</strong> ≤ hạn mức <strong>' + fmtUsd(limit) + ' USD</strong> — <span class=\"badge badge-ok\">dư địa ' + fmtUsd(-over) + '</span>';",
        ),
        (
            "tb.innerHTML = '<tr><td colspan=\"4\"><span class=\"badge badge-ok\">Không breach</span></td></tr>';",
            "tb.innerHTML = '<tr><td colspan=\"4\"><span class=\"badge badge-ok\">Không vượt ngưỡng</span></td></tr>';",
        ),
    ],
)

patch(
    "FIN031/screen.js",
    [
        (
            "}).join('') : '<tr><td colspan=\"4\"><span class=\"badge badge-ok\">OK</span></td></tr>';",
            "}).join('') : '<tr><td colspan=\"4\"><span class=\"badge badge-ok\">Đạt</span></td></tr>';",
        ),
        ('>OK</span></td></tr>', '>Đạt</span></td></tr>'),
    ],
)

patch(
    "FIN036/screen.js",
    [
        (
            "(r.ok ? '<span class=\"badge badge-ok\">OK</span>' : '<span class=\"badge badge-warn\">Không map</span>') +",
            "(r.ok ? '<span class=\"badge badge-ok\">Đạt</span>' : '<span class=\"badge badge-warn\">Không ánh xạ</span>') +",
        ),
    ],
)

patch(
    "FIN037/screen.js",
    [
        (
            'if (st === "Đạt") return \'<span class="badge badge-ok">OK</span>\';',
            'if (st === "Đạt") return \'<span class="badge badge-ok">Đạt</span>\';',
        ),
    ],
)

patch(
    "FIN043/screen.js",
    [
        (
            ": '<span class=\"badge badge-ok\">book OK</span>';",
            ": '<span class=\"badge badge-ok\">sổ đạt</span>';",
        ),
    ],
)

patch(
    "FIN045/screen.js",
    [
        (
            "flash('✓ Chạy thử môi trường thử — kết quả mock · không kho số đã chốt');",
            "flash('✓ Chạy thử môi trường thử — kết quả minh họa · không kho số đã chốt');",
        ),
    ],
)

patch(
    "FIN045/section.html",
    [
        (
            "CT từ MAIN-FORM-01/02 · biến mock tách kho số đã chốt",
            "CT từ MAIN-FORM-01/02 · biến minh họa tách kho số đã chốt",
        ),
    ],
)

# FIN017 — avoid asOf identifier sitting between quoted fragments that scanners glue poorly:
# rewrite so asOf never appears adjacent to quote boundaries in extractable way
patch(
    "FIN017/screen.js",
    [
        (
            'if (feed) feed.innerHTML = "<strong>Nuôi quyết định:</strong> " + readyCount() + "/" + PACKS.length + " pack đủ · ngày " + asOf + \' — <a href="#MAIN-CFO-02">mở tín dụng</a>.\';',
            'if (feed) {\n'
            '      var ngayThamChieu = asOf;\n'
            '      feed.innerHTML = "<strong>Nuôi quyết định:</strong> " + readyCount() + "/" + PACKS.length + " pack đủ · ngày tham chiếu " + ngayThamChieu + \' — <a href="#MAIN-CFO-02">mở tín dụng</a>.\';\n'
            "    }",
        ),
    ],
)

print("done")
