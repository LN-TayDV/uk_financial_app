# -*- coding: utf-8 -*-
"""
Rút gọn cột Chi tiết pipeline N1–N6 + fd-sec-ctx dài trên màn Setting.
Giữ 1 câu ngắn + nút Chi tiết; nội dung gốc → data-fd-chi-tiet-json (gạch đầu dòng).
Bỏ qua màn đã có btn-chi-tiet (FIN031).
"""
from __future__ import annotations

import html as html_lib
import json
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
SKIP = {"FIN031"}  # already hand-crafted

SPLIT = re.compile(r"\s*[·•—→;|]\s*")


def plain(s: str) -> str:
    s = re.sub(r"<[^>]+>", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def ideas(text: str) -> list[str]:
    parts = [p.strip() for p in SPLIT.split(plain(text)) if p.strip()]
    out = []
    for p in parts:
        if len(p) < 3:
            continue
        if not p.endswith("."):
            p = p + "."
        out.append(p)
    return out or [plain(text)[:120] + ("." if not plain(text).endswith(".") else "")]


def short_sum(text: str, max_len: int = 52) -> str:
    t = plain(text)
    if len(t) <= max_len:
        return t
    # first idea
    first = SPLIT.split(t)[0].strip()
    if len(first) <= max_len:
        return first
    return first[: max_len - 1].rstrip() + "…"


def make_cell(key: str, original_inner: str, title: str) -> str:
    items = ideas(original_inner)
    # keep live spans in short sum if present (asOf etc.) — strip tags for sum, keep simple
    sum_txt = short_sum(original_inner)
    # preserve asOf span if in original
    asof = re.search(r'(<span[^>]*data-fd-asof[^>]*>.*?</span>)', original_inner, re.I | re.S)
    if asof and "ngày" not in sum_txt.lower() and "tham chiếu" not in sum_txt.lower():
        sum_html = html_lib.escape(sum_txt) + " · " + asof.group(1)
    else:
        # if original had id spans for live values, prefer plain short
        sum_html = original_inner if len(plain(original_inner)) <= 52 and "<button" not in original_inner else html_lib.escape(sum_txt)
        # re-inject asof span into sum if we escaped it away
        if asof and "data-fd-asof" not in sum_html:
            sum_html = html_lib.escape(sum_txt)

    payload = {
        "title": title,
        "groups": [
            {"heading": "Nguồn số liệu", "items": items[:4]},
            {
                "heading": "Cách tính / ngưỡng",
                "items": items[4:8] or ["Xem các ý ở nhóm nguồn — đối chiếu số trên form/bảng cùng màn."],
            },
            {
                "heading": "Ảnh hưởng",
                "items": ["Đang nuôi quyết định / cảnh báo trên màn liên kết cùng chuỗi N1–N6."],
            },
            {
                "heading": "Việc nên làm",
                "items": ["Đối chiếu số trên bảng chính.", "Lưu nháp khi chỉnh xong · không nhầm với đã chốt sổ."],
            },
        ],
    }
    # trim empty
    payload["groups"] = [g for g in payload["groups"] if g.get("items")]
    js = html_lib.escape(json.dumps(payload, ensure_ascii=False), quote=True)
    return (
        f'<td class="fd-chi-tiet-cell">'
        f'<span class="fd-chi-tiet-sum">{sum_html}</span>'
        f'<button type="button" class="btn btn-chi-tiet" data-fd-chi-tiet="{key}" '
        f'data-fd-chi-tiet-json="{js}">Chi tiết</button></td>'
    )


def patch_pipeline_table(html: str, fin: str) -> str:
    # find pipeline table with Chi tiết header
    def repl_table(m: re.Match) -> str:
        block = m.group(0)
        if "btn-chi-tiet" in block and block.count("btn-chi-tiet") >= 3:
            return block  # already converted

        def repl_row(rm: re.Match) -> str:
            full = rm.group(0)
            # last td before </tr>
            tds = list(re.finditer(r"<td\b[^>]*>(.*?)</td>", full, re.I | re.S))
            if len(tds) < 3:
                return full
            last = tds[-1]
            inner = last.group(1)
            if "btn-chi-tiet" in inner:
                return full
            if len(plain(inner)) < 55 and len(ideas(inner)) < 3:
                return full
            # step name from first td
            step = plain(tds[0].group(1))[:40] or "Bước"
            key = re.sub(r"[^a-z0-9]+", "-", step.lower()).strip("-")[:24] or "step"
            new_td = make_cell(key, inner, step)
            return full[: last.start()] + new_td + full[last.end() :]

        return re.sub(r"<tr\b[^>]*>.*?</tr>", repl_row, block, flags=re.I | re.S)

    html = re.sub(
        r'<div class="table-wrap"[^>]*data-fd-pipeline[^>]*>.*?</div>',
        repl_table,
        html,
        flags=re.I | re.S,
    )
    return html


def patch_fd_sec_ctx(html: str) -> str:
    def repl(m: re.Match) -> str:
        full = m.group(0)
        if "btn-chi-tiet" in full:
            return full
        inner = m.group(1)
        if len(plain(inner)) < 90:
            return full
        payload = {
            "title": "Bối cảnh nuôi quyết định",
            "groups": [
                {"heading": "Nguồn số liệu", "items": ideas(inner)[:5]},
                {
                    "heading": "Ảnh hưởng",
                    "items": ["Tham số trên màn này nuôi các màn quyết định liên kết."],
                },
                {
                    "heading": "Việc nên làm",
                    "items": ["Chỉnh số trên form/bảng chính.", "Lưu nháp khi xong."],
                },
            ],
        }
        js = html_lib.escape(json.dumps(payload, ensure_ascii=False), quote=True)
        sum_txt = short_sum(inner, 72)
        return (
            f'<p class="fd-sec-ctx fd-chi-tiet-cell">'
            f'<span class="fd-chi-tiet-sum">{html_lib.escape(sum_txt)}</span>'
            f'<button type="button" class="btn btn-chi-tiet" data-fd-chi-tiet="ctx" '
            f'data-fd-chi-tiet-json="{js}">Chi tiết</button></p>'
        )

    return re.sub(
        r'<p class="fd-sec-ctx">(.*?)</p>',
        repl,
        html,
        count=1,
        flags=re.I | re.S,
    )


def patch_long_toolbar_notes(html: str) -> str:
    def repl(m: re.Match) -> str:
        full = m.group(0)
        if "btn-chi-tiet" in full or "data-fd-preview" in full:
            return full
        attrs = m.group(1) or ""
        inner = m.group(2)
        if len(plain(inner)) < 100:
            return full
        if "<code>" in inner and len(plain(inner)) < 140:
            # API path notes — still long: convert
            pass
        payload = {
            "title": "Ghi chú",
            "groups": [
                {"heading": "Nguồn số liệu / cách hiểu", "items": ideas(inner)},
                {
                    "heading": "Việc nên làm",
                    "items": ["Đối chiếu số trên bảng/form phía trên."],
                },
            ],
        }
        js = html_lib.escape(json.dumps(payload, ensure_ascii=False), quote=True)
        return (
            f'<p class="toolbar-note fd-chi-tiet-cell"{attrs}>'
            f'<span class="fd-chi-tiet-sum">{html_lib.escape(short_sum(inner, 64))}</span>'
            f'<button type="button" class="btn btn-chi-tiet" data-fd-chi-tiet="note" '
            f'data-fd-chi-tiet-json="{js}">Chi tiết</button></p>'
        )

    return re.sub(
        r'<p class="toolbar-note"([^>]*)>(.*?)</p>',
        repl,
        html,
        flags=re.I | re.S,
    )


def ensure_js_bind(fin_dir: str) -> None:
    js_path = os.path.join(fin_dir, "screen.js")
    if not os.path.isfile(js_path):
        return
    js = open(js_path, encoding="utf-8").read()
    if "FdChiTiet.bind" in js:
        return
    # find section id from html
    html_path = os.path.join(fin_dir, "section.html")
    sid = None
    if os.path.isfile(html_path):
        hm = re.search(r'<section[^>]*\bid="([^"]+)"', open(html_path, encoding="utf-8").read())
        if hm:
            sid = hm.group(1)
    if not sid:
        return
    hook = f"""
(function(){{
  function bindChiTiet(){{
    if (!window.FdChiTiet) return;
    var root = document.getElementById({json.dumps(sid)});
    if (!root) return;
    window.FdChiTiet.bind(root, {{}});
  }}
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindChiTiet);
  else bindChiTiet();
}})();
"""
    open(js_path, "a", encoding="utf-8", newline="\n").write(hook)
    print("  +js bind", os.path.basename(fin_dir))


def main() -> None:
    n_html = 0
    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN") or name in SKIP:
            continue
        d = os.path.join(ROOT, name)
        html_path = os.path.join(d, "section.html")
        if not os.path.isfile(html_path):
            continue
        html = open(html_path, encoding="utf-8").read()
        if 'data-dd-role="setting"' not in html and "data-dd-role='setting'" not in html:
            continue
        orig = html
        html = patch_pipeline_table(html, name)
        html = patch_fd_sec_ctx(html)
        html = patch_long_toolbar_notes(html)
        if html != orig:
            open(html_path, "w", encoding="utf-8", newline="\n").write(html)
            n_html += 1
            print("patched", name)
            ensure_js_bind(d)
        elif "btn-chi-tiet" in html:
            ensure_js_bind(d)
    print("files", n_html)


if __name__ == "__main__":
    main()
