# -*- coding: utf-8 -*-
"""Apply dictionary labels to display text in section.html / screen.js (idempotent)."""
from __future__ import annotations

import json
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
DICT = os.path.normpath(
    os.path.join(os.path.dirname(__file__), "..", "..", "rules", "05-experience", "thuat-ngu", "dictionary.json")
)

# Longest-first manual map (display). Symbols kept in parentheses per dictionary.
REPL = [
    ("PublishedDraft", "nháp đã phát hành"),
    ("TruthStore", "kho số đã chốt"),
    ("ParamOps", "tham số nuôi quyết định"),
    ("sourceClass", "phân loại nguồn"),
    ("Map OK", "Ánh xạ đạt"),
    ("as-of", "ngày tham chiếu"),
    ("asOf", "ngày tham chiếu"),
    ("Accounts Receivable", "Phải thu khách hàng"),
    ("Accounts Payable", "Phải trả người bán"),
    ("Cash Flow Statement", "Báo cáo lưu chuyển tiền tệ"),
    ("Income Statement", "Báo cáo kết quả hoạt động kinh doanh"),
    ("Balance Sheet", "Bảng cân đối kế toán"),
    ("Z-Score", "Điểm Z Altman (Z-Score)"),
    ("ZScore", "Điểm Z Altman (Z-Score)"),
    ("headroom", "dư địa"),
    ("Headroom", "Dư địa"),
    ("covenant", "cam kết vay"),
    ("Covenant", "Cam kết vay"),
    ("covenants", "cam kết vay"),
    ("baseline", "số theo nguồn"),
    ("Baseline", "Số theo nguồn"),
    ("override", "số điều chỉnh"),
    ("Override", "Số điều chỉnh"),
    ("materiality", "ngưỡng trọng yếu"),
    ("unmatched", "chưa khớp"),
    ("Unmatched", "Chưa khớp"),
    ("utilization", "tỷ lệ sử dụng hạn mức"),
    ("Facility", "Hạn mức tín dụng"),
    ("facility", "hạn mức tín dụng"),
    ("Aging", "Phân tích công nợ theo tuổi nợ"),
    ("aging", "phân tích công nợ theo tuổi nợ"),
    ("breach", "vượt ngưỡng"),
    ("Breach", "Vượt ngưỡng"),
    ("pipeline", "chuỗi xử lý"),
    ("Pipeline", "Chuỗi xử lý"),
    ("schema", "ánh xạ trường"),
    ("Sandbox", "Môi trường thử"),
    ("sandbox", "môi trường thử"),
    ("fixture", "bộ số minh họa"),
    ("Fixture", "Bộ số minh họa"),
    ("Publish", "Phát hành nháp"),
    ("publish", "phát hành nháp"),
    ("Import", "Nạp dữ liệu"),
    ("Export", "Xuất dữ liệu"),
    ("Sync", "Đồng bộ"),
    ("Draft", "Nháp"),
    ("Watch", "Theo dõi"),
    ("WATCH", "Theo dõi"),
    ("preview", "xem trước"),
    ("Preview", "Xem trước"),
    ("queue", "hàng đợi việc"),
    ("Queue", "Hàng đợi việc"),
    ("recon", "đối chiếu"),
    ("stale", "chưa cập nhật"),
    ("Stale", "Chưa cập nhật"),
    ("Position", "Vị thế số"),
    ("Decision", "Quyết định"),
    ("EBITDA", "Lợi nhuận trước lãi vay, thuế và khấu hao (EBITDA)"),
    ("EBIT", "Lợi nhuận trước lãi vay và thuế (EBIT)"),
    ("WACC", "Chi phí vốn bình quân (WACC)"),
    ("CAPM", "Mô hình định giá tài sản vốn (CAPM)"),
    ("DSCR", "Hệ số bao phủ nợ (DSCR)"),
    ("DSO", "Số ngày thu tiền bình quân (DSO)"),
    ("DPO", "Số ngày trả tiền bình quân (DPO)"),
    ("DIO", "Số ngày tồn kho bình quân (DIO)"),
    ("CCC", "Chu kỳ chuyển đổi tiền mặt (CCC)"),
    ("NPV", "Giá trị hiện tại ròng (NPV)"),
    ("IRR", "Tỷ suất hoàn vốn nội bộ (IRR)"),
    ("ROE", "Tỷ suất sinh lời trên vốn chủ (ROE)"),
    ("ROA", "Tỷ suất sinh lời trên tài sản (ROA)"),
    ("NWC", "Vốn lưu động ròng (NWC)"),
    ("EVA", "Giá trị kinh tế gia tăng (EVA)"),
    ("ICR", "Hệ số khả năng trả lãi vay (ICR)"),
    ("LGD", "Tỷ lệ tổn thất khi vỡ nợ (LGD)"),
    ("CERT", "Đã chốt số"),
    ("Beta", "Hệ số beta (β)"),
    ("D/V", "tỷ lệ nợ trên tổng vốn (D/V)"),
    ("D/E", "tỷ lệ nợ trên vốn chủ (D/E)"),
    ("E/V", "tỷ lệ vốn chủ trên tổng vốn (E/V)"),
    ("VB-11", "tỷ trọng dư nợ theo TCTD (VB-11)"),
    ("VB11", "tỷ trọng dư nợ theo TCTD (VB-11)"),
]


def protect_parens(text: str) -> tuple[str, list[str]]:
    held = []

    def hold(m):
        held.append(m.group(0))
        return f"\x00P{len(held)-1}\x00"

    return re.sub(r"\([^)]{1,80}\)", hold, text), held


def restore_parens(text: str, held: list[str]) -> str:
    for i, h in enumerate(held):
        text = text.replace(f"\x00P{i}\x00", h)
    return text


def apply_text(text: str) -> str:
    # skip if mostly code path
    if text.startswith("/api/") or text.startswith("GET ") or text.startswith("PUT "):
        return text
    t, held = protect_parens(text)
    for old, new in REPL:
        if old in ("OK",):
            continue
        # word-ish replace
        if re.fullmatch(r"[A-Za-z][A-Za-z0-9_+/-]*", old):
            t = re.sub(r"(?<![A-Za-z0-9_])" + re.escape(old) + r"(?![A-Za-z0-9_])", new, t)
        else:
            t = t.replace(old, new)
    # OK as standalone status token
    t = re.sub(r"(?<![A-Za-z0-9_])OK(?![A-Za-z0-9_])", "Đạt", t)
    # live as status word (not in CSS)
    t = re.sub(r"(?<![A-Za-z0-9_])live(?![A-Za-z0-9_])", "trực tiếp", t)
    t = re.sub(r"(?<![A-Za-z0-9_])Live(?![A-Za-z0-9_])", "Trực tiếp", t)
    # util
    t = re.sub(r"(?<![A-Za-z0-9_])util(?![A-Za-z0-9_])", "tỷ lệ sử dụng hạn mức", t)
    t = re.sub(r"(?<![A-Za-z0-9_])Util(?![A-Za-z0-9_])", "Tỷ lệ sử dụng hạn mức", t)
    # bare AR/AP whole word
    t = re.sub(r"(?<![A-Za-z0-9_])AR(?![A-Za-z0-9_])", "phải thu khách hàng", t)
    t = re.sub(r"(?<![A-Za-z0-9_])AP(?![A-Za-z0-9_])", "phải trả người bán", t)
    # Rf Rd Re — only as whole tokens
    t = re.sub(r"(?<![A-Za-z0-9_])Rf(?![A-Za-z0-9_])", "lãi suất phi rủi ro (Rf)", t)
    t = re.sub(r"(?<![A-Za-z0-9_])Rd(?![A-Za-z0-9_])", "chi phí vay (Rd)", t)
    t = re.sub(r"(?<![A-Za-z0-9_])Re(?![A-Za-z0-9_])", "chi phí vốn chủ (Re)", t)
    # DuPont — tránh nhân đôi «Phân tích»
    t = re.sub(r"(?<!Phân tích )(?<!phân tích )\bDuPont\b", "Phân tích DuPont", t)
    t = re.sub(r"(?<!Phân tích )(?<!phân tích )\bDupont\b", "Phân tích DuPont", t)
    return restore_parens(t, held)


def transform_html(html: str) -> str:
    def repl_text(m):
        inner = m.group(1)
        if not inner.strip() or inner.strip().startswith("{"):
            return m.group(0)
        return ">" + apply_text(inner) + "<"

    def repl_attr(m):
        return m.group(1) + apply_text(m.group(2)) + m.group(3)

    out = re.sub(r">([^<>]+)<", repl_text, html)
    out = re.sub(
        r"""((?:aria-label|title|placeholder)\s*=\s*["'])([^"']+)(["'])""",
        repl_attr,
        out,
        flags=re.I,
    )
    return out


def transform_js(js: str) -> str:
    def repl_str(m):
        q = m.group(1)
        body = m.group(2)
        # only touch likely UI
        return q + apply_text(body) + q

    # naive string replace in quotes on lines with UI sinks
    lines = []
    for line in js.splitlines(True):
        if any(
            k in line
            for k in (
                "textContent",
                "innerHTML",
                "flash(",
                "toolbar-note",
                "badge",
                "title",
                "label",
                "aria-",
            )
        ) or re.search(r"['\"][^'\"]{0,40}\b(WACC|ROE|DSCR|asOf|CERT|OK)\b", line):
            line = re.sub(r"(['\"])([^'\"\\]*(?:\\.[^'\"\\]*)*)\1", repl_str, line)
        lines.append(line)
    return "".join(lines)


def main() -> None:
    n_files = 0
    for dirpath, _, files in os.walk(ROOT):
        for fn in files:
            if fn not in ("section.html", "screen.js"):
                continue
            path = os.path.join(dirpath, fn)
            raw = open(path, encoding="utf-8").read()
            new = transform_html(raw) if fn.endswith(".html") else transform_js(raw)
            if new != raw:
                open(path, "w", encoding="utf-8").write(new)
                n_files += 1
                print("updated", os.path.relpath(path, ROOT))
    print("files_changed", n_files)


if __name__ == "__main__":
    main()
