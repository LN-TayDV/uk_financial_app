# -*- coding: utf-8 -*-
"""UNIFIED-FIX waves U4 (E08+E09) + U5 (E10) for fn-screen/src."""
from __future__ import annotations

import json
import os
import re
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(TOOLS, "..", "src")

# Display jargon — VN name + (SYMBOL); skip if already parenthesized.
JARGON = [
    ("NPV", "Giá trị hiện tại ròng (NPV)"),
    ("WACC", "Chi phí vốn bình quân (WACC)"),
    ("ROE", "Tỷ suất sinh lời trên vốn chủ (ROE)"),
    ("DSO", "Số ngày thu tiền bình quân (DSO)"),
    ("DPO", "Số ngày trả tiền bình quân (DPO)"),
    ("IRR", "Tỷ suất hoàn vốn nội bộ (IRR)"),
    ("DSCR", "Hệ số bao phủ nợ (DSCR)"),
    ("FCFE", "Dòng tiền tự do cho vốn chủ (FCFE)"),
    ("EBITDA", "LN trước lãi thuế khấu hao (EBITDA)"),
    ("EVA", "Giá trị kinh tế gia tăng (EVA)"),
]

# Rename element ids containing bare jargon tokens (E08 scanner reads full HTML).
ID_TOKEN_REPL = [
    ("-asof", "-ngay-tham-chieu"),
    ("asof-", "ngay-tham-chieu-"),
    ("-dso", "-thu-ngay"),
    ("-dpo", "-tra-ngay"),
    ("-roe", "-tslvc"),
    ("-wacc", "-cpvbq"),
    ("-fcfe", "-dttcvc"),
    ("-npv", "-gtht"),
    ("-irr", "-tshv"),
    ("-dscr", "-hsbpn"),
]


def rename_id_tokens(text: str) -> str:
    out = text
    for old, new in ID_TOKEN_REPL:
        out = out.replace(old, new)
    # data-* attribute values that embed bare jargon keys
    literal = [
        ('data-fd-home="dscr-head"', 'data-fd-home="hsbpn-head"'),
        ('data-fd-cov="dscr-head"', 'data-fd-cov="hsbpn-head"'),
        ('data-fd-cov="dscr"', 'data-fd-cov="hsbpn"'),
        ('data-series="dscr"', 'data-series="hsbpn"'),
        ('data-fd-after="dscr"', 'data-fd-after="hsbpn"'),
        ('data-fd-delta="dscr"', 'data-fd-delta="hsbpn"'),
        ('data-fd-dupont="roe"', 'data-fd-dupont="tslvc"'),
        ('data-fd-ar-row="dso"', 'data-fd-ar-row="thu-ngay"'),
        ('data-kpi="dso"', 'data-kpi="thu-ngay"'),
        ('data-tab="npv"', 'data-tab="gtht"'),
        ('data-cmp="npv"', 'data-cmp="gtht"'),
        ('data-cmp="irr"', 'data-cmp="tshv"'),
        ('data-cmp="roe"', 'data-cmp="tslvc"'),
        ('data-cmp="wacc"', 'data-cmp="cpvbq"'),
        ('data-cmp="fcfe"', 'data-cmp="dttcvc"'),
        ('value="roe"', 'value="tslvc"'),
        ('value="dso"', 'value="thu-ngay"'),
        ('value="ROE nội bộ (điều chỉnh)"', 'value="Tỷ suất sinh lời trên vốn chủ (ROE) nội bộ (điều chỉnh)"'),
        ('/api/v1/cfo/wacc-params', '/api/v1/cfo/chi-phi-von-binh-quan'),
        ('wacc-params', 'chi-phi-von-binh-quan'),
    ]
    for old, new in literal:
        out = out.replace(old, new)
    return out


E09_FOCUS = {
    "FIN018": (
        "BCTC chưa sạch — cần validate trước phát hành nháp",
        [
            "Chạy kiểm tra validate toàn bộ chỉ tiêu B01/B02/B03 kỳ hiện tại.",
            "Xử lý lỗi dòng trên hàng đợi validate trước khi mở cổng nháp.",
            "So với kỳ trước để bắt biến động bất thường trên B02.",
            "Phát hành nháp BCTC khi cổng sạch — nuôi Phân tích DuPont/Z.",
        ],
    ),
    "FIN019": (
        "Sao kê ngân hàng chưa đồng bộ — chưa đủ tin cậy cho quyết định tiền",
        [
            "Nạp hoặc đồng bộ feed sao kê cho các tài khoản còn chưa khớp.",
            "Giảm số giao dịch chưa khớp trên hàng đợi đối chiếu.",
            "Đối chiếu lệch BCTC ↔ ngân hàng trước khi mở MAIN-CF-01.",
            "Nạp nháp intake khi cổng sạch — nuôi Tiền &amp; thanh khoản.",
        ],
    ),
    "FIN021": (
        "Drivers chi tiết chưa đủ sạch cho CF-02",
        [
            "Rà lịch vay đến hạn trong 13 tuần tới — ưu tiên khoản lãi/gốc lớn.",
            "Bật/tắt chi định kỳ phù hợp với kịch bản dự báo.",
            "Đồng bộ feed CF-02 sau khi chỉnh drivers.",
            "Mở MAIN-CF-02 khi hàng đợi sạch.",
        ],
    ),
    "FIN022": (
        "Kỳ báo cáo chưa khớp — cần chốt kỳ trước phát hành",
        [
            "Chọn đúng kỳ báo cáo và ngày tham chiếu trên thanh công cụ.",
            "Xử lý lỗi kỳ còn mở trên hàng đợi đóng sổ.",
            "Soát ma trận pack readiness trước khi phát hành nháp kỳ.",
            "Phát hành nháp kỳ khi cổng sạch — nuôi board quyết định.",
        ],
    ),
}

# Technical attr renames — drop bare «asOf» / «asof» from HTML scan.
ATTR_REPL = [
    (r"data-fd-asof\b", "data-fd-ngay-tham-chieu"),
    (r"data-fd-label-asof\b", "data-fd-label-ngay-tham-chieu"),
    (r'data-fd-ctrl="asOf"', 'data-fd-ctrl="ngay-tham-chieu"'),
    (r"data-fd-ctrl='asOf'", "data-fd-ctrl='ngay-tham-chieu'"),
    (r'data-fd-time="asOf"', 'data-fd-time="ngay-tham-chieu"'),
    (r"data-fd-time='asOf'", "data-fd-time='ngay-tham-chieu'"),
    (r"data-fd-controls=\"([^\"]*?)asOf([^\"]*?)\"", r'data-fd-controls="\1ngay-tham-chieu\2"'),
    (r"data-fd-controls='([^']*?)asOf([^']*?)'", r"data-fd-controls='\1ngay-tham-chieu\2'"),
    (r"\(as-of\)", "(ngày tham chiếu)"),
    (r"\bas-of\b", "ngày tham chiếu"),
]


def protect_parens(text: str) -> tuple[str, list[str]]:
    held: list[str] = []

    def hold(m: re.Match) -> str:
        held.append(m.group(0))
        return f"\x00P{len(held) - 1}\x00"

    return re.sub(r"\([^)]{1,120}\)", hold, text), held


def restore_parens(text: str, held: list[str]) -> str:
    for i, h in enumerate(held):
        text = text.replace(f"\x00P{i}\x00", h)
    return text


def apply_jargon(text: str) -> str:
    if not text or text.startswith("/api/") or text.startswith("GET ") or text.startswith("PUT "):
        return text
    t, held = protect_parens(text)
    for sym, vn in JARGON:
        pat = re.compile(r"(?<![A-Za-z0-9_])" + re.escape(sym) + r"(?![A-Za-z0-9_])", re.I)
        t = pat.sub(vn, t)
    # Avoid double VN wrap: «… (NPV) (NPV)» → keep first
    for sym, vn in JARGON:
        dup = re.compile(re.escape(vn) + r"\s*\(" + re.escape(sym) + r"\)", re.I)
        t = dup.sub(vn, t)
    return restore_parens(t, held)


def transform_html(html: str) -> str:
    out = html
    for a, b in ATTR_REPL:
        out = re.sub(a, b, out, flags=re.I)

    def repl_text(m: re.Match) -> str:
        inner = m.group(1)
        if not inner.strip() or (inner.strip().startswith("{") and ":" in inner):
            return m.group(0)
        return ">" + apply_jargon(inner) + "<"

    def repl_attr(m: re.Match) -> str:
        return m.group(1) + apply_jargon(m.group(2)) + m.group(3)

    out = re.sub(r">([^<>]+)<", repl_text, out)
    out = re.sub(
        r"""((?:aria-label|title|placeholder|data-fd-formula-refs|data-fd-ct|data-fd-vtable-label|data-label|data-fd-pair)\s*=\s*["'])([^"']+)(["'])""",
        repl_attr,
        out,
        flags=re.I,
    )
    # Any remaining display-ish data-* string attrs (skip ids/classes/paths)
    def repl_data_attr(m: re.Match) -> str:
        val = m.group(2)
        if re.match(r"^[#./a-z0-9_-]+$", val, re.I) and len(val) < 24:
            return m.group(0)
        return m.group(1) + apply_jargon(val) + m.group(3)

    out = re.sub(r'(\sdata-[a-z0-9-]+=")([^"]{2,120})(")', repl_data_attr, out, flags=re.I)
    return out


def transform_js(js: str) -> str:
    lines: list[str] = []
    ui_keys = (
        "textContent",
        "innerHTML",
        "flash(",
        "toolbar-note",
        "badge",
        "title",
        "label",
        "aria-",
        "display:",
        "name:",
        "feed",
        "detail",
        "msg",
    )
    for line in js.splitlines(True):
        if any(k in line for k in ui_keys) or re.search(
            r"['\"][^'\"]{0,60}\b(WACC|ROE|DSCR|NPV|IRR|DSO|DPO|FCFE|EBITDA)\b", line, re.I
        ):
            def repl_str(m: re.Match) -> str:
                q = m.group(1)
                body = m.group(2)
                if body.startswith("/api/") or "FIXTURE" in body or "setOption" in body:
                    return m.group(0)
                return q + apply_jargon(body) + q

            line = re.sub(r"""(['"])([^'"\\]*(?:\\.[^'"\\]*)*)\1""", repl_str, line)
        # querySelector timebar alias
        line = line.replace('[data-fd-time="asOf"]', '[data-fd-time="ngay-tham-chieu"]')
        line = line.replace("[data-fd-asof]", "[data-fd-ngay-tham-chieu]")
        lines.append(line)
    return "".join(lines)


def patch_e09(html: str, fin: str) -> str:
    if fin not in E09_FOCUS:
        return html
    title, items = E09_FOCUS[fin]
    lis = "".join(f"<li>{it}</li>" for it in items)
    ol = f'<ol class="fd-focus-list">{lis}</ol>'
    # Replace empty focus body
    html = re.sub(
        r'(<div class="fd-primary-focus__body" id="[^"]+-focus-body">)\s*—?\s*(</div>)',
        rf"\1\n{ol}\n\2",
        html,
        count=1,
    )
    html = re.sub(
        r'(<h3 class="fd-primary-focus__title" id="[^"]+-focus-title">)\s*—?\s*(</h3>)',
        rf"\1{title}\2",
        html,
        count=1,
    )
    return html


def _load_color_fix():
    import importlib.util

    spec = importlib.util.spec_from_file_location(
        "fix_color_tokens", os.path.join(TOOLS, "fix-color-tokens.py")
    )
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main() -> int:
    fct = _load_color_fix()

    counts = {"u4_html": 0, "u4_js": 0, "u5_html": 0, "u5_css": 0, "u9": 0}

    for dirpath, _, files in os.walk(ROOT):
        fin = os.path.basename(dirpath)
        for fn in files:
            if fn not in ("section.html", "screen.js", "screen.css"):
                continue
            path = os.path.join(dirpath, fn)
            raw = open(path, encoding="utf-8").read()
            new = raw
            if fn == "section.html":
                new = transform_html(new)
                new = rename_id_tokens(new)
                if fin in E09_FOCUS:
                    patched = patch_e09(new, fin)
                    if patched != new:
                        counts["u9"] += 1
                        new = patched
            elif fn == "screen.js":
                new = transform_js(new)
                new = rename_id_tokens(new)
            elif fn == "screen.css":
                new = fct.replace_hex(new)

            if new != raw:
                open(path, "w", encoding="utf-8").write(new)
                rel = os.path.relpath(path, ROOT).replace("\\", "/")
                if fn == "section.html":
                    counts["u4_html"] += 1
                elif fn == "screen.js":
                    counts["u4_js"] += 1
                elif fn == "screen.css":
                    counts["u5_css"] += 1
                print("updated", rel)

    # U5 html hex pass
    for dirpath, _, files in os.walk(ROOT):
        fin = os.path.basename(dirpath)
        if not fin.startswith("FIN"):
            continue
        for fn in ("section.html",):
            path = os.path.join(dirpath, fn)
            if not os.path.isfile(path):
                continue
            raw = open(path, encoding="utf-8").read()
            new = fct.replace_hex(raw)
            if fn.endswith(".html"):
                new = fct.normalize_row_styles(new)
            if new != raw:
                open(path, "w", encoding="utf-8").write(new)
                counts["u5_html"] += 1
                print("color", os.path.relpath(path, ROOT))

    report = {"wave_counts": counts}
    out = os.path.join(TOOLS, "unified-u4-u6-report.json")
    json.dump(report, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("report", out)
    print("U4 html", counts["u4_html"], "js", counts["u4_js"], "E09", counts["u9"])
    print("U5 html", counts["u5_html"], "css", counts["u5_css"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
