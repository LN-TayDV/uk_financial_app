# -*- coding: utf-8 -*-
"""
Normalize all 46+ screens in spa.html to RI VN chrome:
- Friendly h1 (no MAIN-/SET- academic prefix as product title)
- ri-meta-row when missing (MAIN/UI core)
- radar-banner when missing (analysis drills)
- Keep existing IDs/JS hooks
"""
from __future__ import annotations
import re
from pathlib import Path

SPA = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\spa.html")

# sid -> (h1, subtitle, banner_html|None, meta_html|None)
# banner/meta None = skip inject (already has or not needed)
SPEC: dict[str, tuple] = {
    "MAIN-GOV-01": (
        "Chốt số kỳ phân tích",
        "Đóng băng KPI + mã CERT — chưa CERT không lên board Pulse/Radar mặc định.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Owner: <strong>KTT</strong></span><span class="sep">·</span>\n'
        '        <span>Quy tắc: số nháp ≠ số board</span><span class="sep">·</span>\n'
        '        <a href="#HOME-00">← Pulse</a><span class="sep">·</span>\n'
        '        <a href="#MAIN-DATA-01">Input Hub</a>\n'
        "      </div>\n",
    ),
    "UI-PERIOD-BAR": (
        "Thanh kỳ chung",
        "Component period spine — mọi màn Core dùng chung periodId / RANGE.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Cross-cutting UI</span><span class="sep">·</span>\n'
        '        <a href="#HOME-00">← Pulse</a><span class="sep">·</span>\n'
        '        <a href="#SET-SYS-05">SET kỳ</a>\n'
        "      </div>\n",
    ),
    "UI-EXPLAIN": (
        "Giải thích chỉ số",
        "Explain-the-number: định nghĩa · nguồn · độ tin · deep-link FORM nếu cần.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Bắt buộc trên mọi đèn Radar</span><span class="sep">·</span>\n'
        '        <a href="#HOME-00">← Pulse</a>\n'
        "      </div>\n",
    ),
    "MAIN-CFO-03": (
        "Thẩm định dự án · DEFER",
        "NPV/IRR — sau khi Pulse/Radar P0 ổn. Không phải cửa vào hàng ngày.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Lớp: DEFER · R8</span><span class="sep">·</span>\n'
        '        <a href="#HOME-00">← Pulse</a><span class="sep">·</span>\n'
        '        <a href="#MAIN-CFO-04">Buồng chỉ huy</a>\n'
        "      </div>\n",
    ),
    "MAIN-CFO-05": (
        "Huy động vốn & room tín dụng · R5",
        "Hạn mức TCTD là dữ liệu quyết định — không gán trần NH làm trần DN.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Họ rủi ro: <strong>R5</strong></span><span class="sep">·</span>\n'
        '        <span>Nguồn: SET-CFO-03 · G5 vay</span><span class="sep">·</span>\n'
        '        <a href="#HOME-00">← Pulse</a><span class="sep">·</span>\n'
        '        <a href="#SET-CFO-03">Danh sách TCTD</a>\n'
        "      </div>\n",
    ),
    "MAIN-CFO-06": (
        "Thẩm định M&A · DEFER",
        "Ngoài journey CFO SME hàng ngày — giữ tham chiếu.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Lớp: DEFER · R8</span><span class="sep">·</span>\n'
        '        <a href="#HOME-00">← Pulse</a>\n'
        "      </div>\n",
    ),
    "MAIN-CFO-07": (
        "Benchmark ngành · DEFER",
        "Chỉ bật khi có peer thật — không bịa median ngành.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Lớp: DEFER · G2</span><span class="sep">·</span>\n'
        '        <a href="#HOME-00">← Pulse</a>\n'
        "      </div>\n",
    ),
    "MAIN-CFO-08": (
        "Hoạch định tăng trưởng · EFN / Plan",
        "Plan vs Actual (G6) + nhu cầu vốn ngoài — neo từ SGR/Pulse.",
        '      <div class="radar-banner r-amber">\n'
        '        <strong>Câu 4 · Đầu tư / giữ / dừng</strong>\n'
        '        <span>DT thực vượt SGR — cần EFN trước khi xin hạn mức (R5).</span>\n'
        '        <a class="btn btn-ghost" href="#MAIN-CFO-01">← Dupont / SGR</a>\n'
        '        <a class="btn btn-ghost" href="#MAIN-CFO-05">R5 room</a>\n'
        '        <a class="btn btn-ghost" href="#HOME-00">Pulse</a>\n'
        "      </div>\n",
        None,  # may already have ri-meta
    ),
    "MAIN-CFO-09": (
        "Cổ tức / mua lại · DEFER",
        "DN niêm yết / giai đoạn sau — không journey SME mặc định.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Lớp: DEFER</span><span class="sep">·</span>\n'
        '        <a href="#HOME-00">← Pulse</a>\n'
        "      </div>\n",
    ),
    "MAIN-CF-02": (
        "Dự báo dòng tiền · R1",
        "Drill từ Radar — tiền đủ tới đâu trong 13 tuần?",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Họ: <strong>R1</strong></span><span class="sep">·</span>\n'
        '        <span>Nguồn: G5 NH + giả định SET-CF-02</span><span class="sep">·</span>\n'
        '        <a href="#HOME-00">← Pulse</a><span class="sep">·</span>\n'
        '        <a href="#MAIN-DATA-03">Làm mới NH</a>\n'
        "      </div>\n",
    ),
    "MAIN-CF-03": (
        "Báo cáo LCTT (B03) · chuỗi",
        "Hỗ trợ Pulse tiền — đa năm, không thay CF-02 forecast.",
        '      <div class="radar-banner r-green">\n'
        '        <strong>Hỗ trợ R1 · chuỗi B03</strong>\n'
        '        <span>Đọc xu hướng OCF/ICF/FCF — drill từ Pulse tiền.</span>\n'
        '        <a class="btn btn-ghost" href="#MAIN-CF-01">CF-01</a>\n'
        '        <a class="btn btn-ghost" href="#HOME-00">← Pulse</a>\n'
        "      </div>\n",
        '      <div class="ri-meta-row">\n'
        '        <span>Nguồn: G4 B03</span><span class="sep">·</span>\n'
        '        <span>CERT kỳ</span><span class="sep">·</span>\n'
        '        <a href="#MAIN-DATA-02">Bộ BCTC</a>\n'
        "      </div>\n",
    ),
    "MAIN-CF-04": (
        "Rủi ro tỷ giá · R6 · DEFER",
        "Họ R6 — sau R1–R4 ổn định.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Lớp: DEFER · R6</span><span class="sep">·</span>\n'
        '        <a href="#HOME-00">← Pulse</a><span class="sep">·</span>\n'
        '        <a href="#SET-CF-03">TCTD phái sinh</a>\n'
        "      </div>\n",
    ),
    "MAIN-APAR-02": (
        "Phải trả & lịch đến hạn · R4/R1",
        "Lịch AP nuôi CCC và thanh khoản — bổ sung APAR-01.",
        '      <div class="radar-banner r-amber">\n'
        '        <strong>Hỗ trợ R4 / R1</strong>\n'
        '        <span>Lịch phải trả ảnh hưởng DPO và gap tiền tuần.</span>\n'
        '        <a class="btn btn-ghost" href="#MAIN-APAR-01">← APAR-01 · R4</a>\n'
        '        <a class="btn btn-ghost" href="#MAIN-CF-02">CF-02</a>\n'
        '        <a class="btn btn-ghost" href="#HOME-00">Pulse</a>\n'
        "      </div>\n",
        '      <div class="ri-meta-row">\n'
        '        <span>Nguồn: G5 AP</span><span class="sep">·</span>\n'
        '        <a href="#MAIN-DATA-04">Công nợ mở</a>\n'
        "      </div>\n",
    ),
    "MAIN-DATA-01": (
        "Input Hub · G0–G6",
        "Kỳ này đủ tín hiệu để tin Pulse/Radar chưa? G0 hạng 1 khi xung đột với G1.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Quy tắc: thiếu G4/G5 Ready → Radar khóa một phần</span><span class="sep">·</span>\n'
        '        <a href="#HOME-00">← Pulse</a><span class="sep">·</span>\n'
        '        <a href="#MAIN-GOV-01">Chốt CERT</a>\n'
        "      </div>\n",
    ),
    "MAIN-DATA-02": (
        "Bộ BCTC · G4",
        "Nền time-series bắt buộc — B01/B02/B03 đa kỳ · periodId.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Gói: <strong>G4</strong></span><span class="sep">·</span>\n'
        '        <span>Nuôi Pulse + R2/R3</span><span class="sep">·</span>\n'
        '        <a href="#MAIN-DATA-01">← Hub</a>\n'
        "      </div>\n",
    ),
    "MAIN-DATA-03": (
        "Tiền mặt & sao kê NH · G5",
        "Nuôi đèn R1 — stale NH = không tin tuyệt đối trên Pulse.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Gói: <strong>G5 NH</strong></span><span class="sep">·</span>\n'
        '        <a href="#MAIN-CF-01">→ CF-01</a><span class="sep">·</span>\n'
        '        <a href="#MAIN-DATA-01">← Hub</a>\n'
        "      </div>\n",
    ),
    "MAIN-DATA-04": (
        "Công nợ mở · G5",
        "AR/AP snapshot nuôi R4 và APAR — không thay sổ kế toán.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>Gói: <strong>G5 AR/AP</strong></span><span class="sep">·</span>\n'
        '        <a href="#MAIN-APAR-01">→ APAR-01</a><span class="sep">·</span>\n'
        '        <a href="#MAIN-DATA-01">← Hub</a>\n'
        "      </div>\n",
    ),
    "MAIN-DATA-06": (
        "Nạp lịch sử đa kỳ · bulk",
        "Time-series first — nạp dải kỳ trước khi tin xu hướng Radar.",
        None,
        '      <div class="ri-meta-row">\n'
        '        <span>G4/G5 bulk</span><span class="sep">·</span>\n'
        '        <a href="#MAIN-GOV-01">Chốt CERT</a><span class="sep">·</span>\n'
        '        <a href="#MAIN-DATA-01">← Hub</a>\n'
        "      </div>\n",
    ),
    "MAIN-SIIF-00": (
        "SIIF · Hub rủi ro đầu tư quốc gia",
        "Explore ngoài 46 — không lẫn Pulse DN nội địa.",
        '      <div class="radar-banner">\n'
        '        <strong>Explore · ngoài MVP nội địa</strong>\n'
        '        <span>Không thay Operating Pulse / Radar R1–R4 của DN Việt Nam.</span>\n'
        '        <a class="btn btn-ghost" href="#HOME-00">← Pulse DN</a>\n'
        "      </div>\n",
        None,
    ),
}

# SET screens: strip academic prefix only
SET_TITLES = {
    "SET-CFO-01": ("WACC & CAPM", "Tham số chi phí vốn — NĐ132 đúng phạm vi · Hamada có disclaimer SME."),
    "SET-CFO-02": ("Covenant", "Ngưỡng cam kết vay — nuôi đèn R2."),
    "SET-CFO-03": ("TCTD & hạn mức", "Dữ liệu cho CFO-05 · R5 — không phải trần DN."),
    "SET-CFO-04": ("Ngưỡng tập trung VB-15", "Nuôi R4 / M&A khi bật — xác nhận ngành trước CERT."),
    "SET-CF-01": ("Nguồn dữ liệu CF", "Cấu hình feed dòng tiền."),
    "SET-CF-02": ("Kịch bản dự báo CF", "Base / thận trọng / stress — dùng ở CF-02."),
    "SET-CF-03": ("TCTD phái sinh FX", "DEFER cùng CF-04 · R6."),
    "SET-APAR-01": ("Hạn mức khách hàng", "Ngưỡng bán chịu — nuôi R4."),
    "SET-DATA-01": ("Kết nối nguồn", "Provider / lịch nạp — lớp Setting."),
    "SET-DATA-02": ("Ánh xạ chỉ tiêu", "Mapping & validate — secondary."),
    "SET-DATA-03": ("Ngưỡng stale", "Cảnh báo dữ liệu cũ — khóa tin trên board."),
    "SET-FORM-01": ("Biến hệ thống · tham chiếu", "FORM không định vị sản phẩm."),
    "SET-FORM-02": ("Môi trường test CT · tham chiếu", "Admin/analyst advanced."),
    "SET-SYS-01": ("DN & chế độ BCTC", "Hồ sơ DN · TT BCTC."),
    "SET-SYS-02": ("Thuế suất mô hình", "TNDN / GTGT tham chiếu mô hình."),
    "SET-SYS-03": ("Tài khoản ngân hàng", "Danh mục TK nuôi thanh khoản."),
    "SET-SYS-04": ("Phân quyền màn hình", "Ai thấy Pulse / ai CERT."),
    "SET-SYS-05": ("Kỳ phân tích", "periodId spine — đổi kỳ toàn app."),
    "SET-SYS-07": ("Ngôn ngữ & định dạng", "Locale · định dạng số VN."),
    "MAIN-FORM-01": ("Thư viện công thức · tham chiếu", "Deep-link từ Explain — không cửa vào SP."),
    "MAIN-FORM-02": ("Soạn thảo công thức · tham chiếu", "Admin/analyst — không journey CFO."),
}


def replace_page_title(body: str, h1: str, sub: str) -> str:
    """Replace first page-title block's h1 and p if present; else first h1."""
    def repl_pt(m: re.Match) -> str:
        block = m.group(0)
        block = re.sub(r"<h1[^>]*>.*?</h1>", f"<h1>{h1}</h1>", block, count=1, flags=re.S)
        # replace first <p> inside page-title after h1 area
        if re.search(r"<p[\s>]", block):
            block = re.sub(r"<p([^>]*)>.*?</p>", f"<p\\1>{sub}</p>", block, count=1, flags=re.S)
        else:
            block = re.sub(
                r"(</h1>)",
                rf"\1\n          <p>{sub}</p>",
                block,
                count=1,
            )
        return block

    new_body, n = re.subn(
        r'<div class="page-title">.*?</div>\s*(?=<div class="(?:tabs|period-bar|radar-banner|ri-meta|btn-row|toolbar|banner|card|grid|ri-hero|home)|<div id=|<div class="tabs"|<div class="radar|<div class="ri-meta|<div class="period|<div class="banner|<div class="card|<div class="grid|<div class="btn|<div class="toolbar|<div class="import|<div class="dropzone|<div class="kpis"|<div class="split"|<!--)',
        repl_pt,
        body,
        count=1,
        flags=re.S,
    )
    if n:
        return new_body
    # fallback: first h1 only
    new_body, n = re.subn(r"<h1[^>]*>.*?</h1>", f"<h1>{h1}</h1>", body, count=1, flags=re.S)
    if n:
        # try update following p
        new_body = re.sub(
            r"(<h1>[^<]+</h1>\s*)<p([^>]*)>.*?</p>",
            rf"\1<p\2>{sub}</p>",
            new_body,
            count=1,
            flags=re.S,
        )
    return new_body


def inject_after_page_title(body: str, html: str, needle: str) -> str:
    if not html or needle in body:
        return body
    # after page-title closing, or after first h1 block
    m = re.search(r'<div class="page-title">.*?</div>', body, re.S)
    if m:
        # find end of page-title — may include btn-row sibling inside? usually one div
        # Our regex is non-greedy first div — might cut early if nested. Use balanced-ish:
        pass
    # Insert after </div> that closes page-title: look for pattern page-title ... </div>\n
    idx = body.find('class="page-title"')
    if idx < 0:
        # after DEFER banner if present, after main content start chrome
        for mark in ("DEFER · ngoài journey", "Tham chiếu · không định vị", '<main class="content">'):
            j = body.find(mark)
            if j >= 0:
                # find end of that banner div or after main
                if mark.startswith("<main"):
                    insert_at = j + len(mark)
                else:
                    # find closing </div> of radar-banner
                    k = body.find("</div>", j)
                    insert_at = k + len("</div>") if k > 0 else j
                return body[:insert_at] + "\n" + html + body[insert_at:]
        return body

    # walk from page-title to matching close — simple depth for divs
    start = body.rfind("<div", 0, idx)
    i = start
    depth = 0
    while i < len(body):
        if body.startswith("<div", i):
            depth += 1
            i = body.find(">", i) + 1
            continue
        if body.startswith("</div>", i):
            depth -= 1
            i += len("</div>")
            if depth == 0:
                return body[:i] + "\n" + html + body[i:]
            continue
        i += 1
    return body


def process_section(sid: str, body: str) -> str:
    if sid in SPEC:
        h1, sub, banner, meta = SPEC[sid]
        body = replace_page_title(body, h1, sub)
        if banner:
            body = inject_after_page_title(body, banner, "radar-banner")
        if meta:
            body = inject_after_page_title(body, meta, "ri-meta-row")
    elif sid in SET_TITLES:
        h1, sub = SET_TITLES[sid]
        body = replace_page_title(body, h1, sub)
        if "ri-meta-row" not in body and sid.startswith("SET-"):
            meta = (
                '      <div class="ri-meta-row">\n'
                '        <span>Lớp: Setting</span><span class="sep">·</span>\n'
                '        <a href="#HOME-00">← Pulse</a><span class="sep">·</span>\n'
                '        <a href="#MAIN-DATA-01">Input Hub</a>\n'
                "      </div>\n"
            )
            body = inject_after_page_title(body, meta, "ri-meta-row")
    return body


def main() -> None:
    text = SPA.read_text(encoding="utf-8")
    pattern = re.compile(
        r'(<section class="screen-section" id=")([^"]+)(">)(.*?)(</section>)',
        re.S,
    )
    changed = []

    def repl(m: re.Match) -> str:
        sid = m.group(2)
        body = m.group(4)
        new_body = process_section(sid, body)
        if new_body != body:
            changed.append(sid)
        return m.group(1) + sid + m.group(3) + new_body + m.group(5)

    new_text = pattern.sub(repl, text)
    SPA.write_text(new_text, encoding="utf-8")
    report = Path(__file__).with_name("normalize_46_report.txt")
    report.write_text("changed=" + ",".join(changed) + f"\ncount={len(changed)}\n", encoding="utf-8")
    print(f"changed={len(changed)}")


if __name__ == "__main__":
    main()
