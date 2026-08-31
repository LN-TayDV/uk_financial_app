# -*- coding: utf-8 -*-
"""U2 wave: E02 modal pair structure + E02 table class + E03 fd-l1-board."""
from __future__ import annotations

import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")

MODAL_E02 = [
    "FIN005D",
    "FIN008A", "FIN008B", "FIN008C", "FIN008D",
    "FIN009A", "FIN009B", "FIN009C",
    "FIN010A", "FIN010B", "FIN010C", "FIN010D",
    "FIN011A", "FIN011B", "FIN011C", "FIN011D",
    "FIN012A", "FIN012B", "FIN012D",
    "FIN013A", "FIN013B", "FIN013C", "FIN013D",
]

L1_E02 = ["FIN010", "FIN013"]

OLD_MODAL_PAIR = (
    '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Bảng dữ liệu</span>'
    '<div class="fd-ig-grid__tools"></div></div><div class="fd-ig-grid__body">'
    '<div class="fd-viz-pair__table table-wrap">\n<table class="data'
)

NEW_MODAL_PAIR = (
    '<div class="fd-viz-pair__table">\n<div class="fd-ig-grid">'
    '<div class="fd-ig-grid__caption"><span>Bảng dữ liệu</span>'
    '<div class="fd-ig-grid__tools"></div></div><div class="fd-ig-grid__body">'
    '<div class="table-wrap">\n<table class="data fd-viz-pair__table'
)

OLD_MODAL_PAIR_ID = (
    '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Bảng dữ liệu</span>'
    '<div class="fd-ig-grid__tools"></div></div><div class="fd-ig-grid__body">'
    '<div class="fd-viz-pair__table table-wrap">\n<table class="data" id='
)

NEW_MODAL_PAIR_ID = (
    '<div class="fd-viz-pair__table">\n<div class="fd-ig-grid">'
    '<div class="fd-ig-grid__caption"><span>Bảng dữ liệu</span>'
    '<div class="fd-ig-grid__tools"></div></div><div class="fd-ig-grid__body">'
    '<div class="table-wrap">\n<table class="data fd-viz-pair__table" id='
)

OLD_MODAL_PAIR_SNAP = (
    '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Snapshot nguồn</span>'
    '<div class="fd-ig-grid__tools"></div></div><div class="fd-ig-grid__body">'
    '<div class="fd-viz-pair__table table-wrap">\n<table class="data'
)

NEW_MODAL_PAIR_SNAP = (
    '<div class="fd-viz-pair__table">\n<div class="fd-ig-grid">'
    '<div class="fd-ig-grid__caption"><span>Snapshot nguồn</span>'
    '<div class="fd-ig-grid__tools"></div></div><div class="fd-ig-grid__body">'
    '<div class="table-wrap">\n<table class="data fd-viz-pair__table'
)


def fix_modal_e02(html: str) -> str:
    for old, new in (
        (OLD_MODAL_PAIR_ID, NEW_MODAL_PAIR_ID),
        (OLD_MODAL_PAIR, NEW_MODAL_PAIR),
        (OLD_MODAL_PAIR_SNAP, NEW_MODAL_PAIR_SNAP),
    ):
        if old in html:
            html = html.replace(old, new)
    close_old = "</div></div></div>\n<div class=\"fd-viz-pair__chart\">"
    close_new = "</div></div></div>\n</div>\n<div class=\"fd-viz-pair__chart\">"
    if close_old in html and "fd-viz-pair__table\">\n<div class=\"fd-ig-grid\">" in html:
        html = html.replace(close_old, close_new, 1)
    return html


def fix_l1_e02_table_class(html: str) -> str:
    return re.sub(
        r'(<div class="split fd-viz-pair"[^>]*>.*?<table\s+class="data)(?! fd-viz-pair__table)',
        r"\1 fd-viz-pair__table",
        html,
        count=1,
        flags=re.S,
    )


def add_board_after(pattern_before: str, section_open: str, html: str) -> str:
    if "fd-l1-board" in html:
        return html
    if pattern_before not in html:
        return html
    return html.replace(pattern_before, section_open + pattern_before, 1)


def fix_fin001(html: str) -> str:
    if "fd-l1-board" in html:
        return html
    old = '<div class="home-rail">\n<h3>Kế hoạch so với thực tế'
    new = (
        '<section aria-label="Kế hoạch so với thực tế" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Kế hoạch so với thực tế · neo chiến lược</h2>\n'
        '<div class="home-rail">\n<h3>Kế hoạch so với thực tế'
    )
    if old not in html:
        return html
    html = html.replace(old, new, 1)
    # close section before second home-rail (hub)
    html = html.replace(
        '</div>\n<div class="home-rail">\n<h3>Input Hub',
        '</div>\n</section>\n<div class="home-rail">\n<h3>Input Hub',
        1,
    )
    return html


def wrap_viz_pair_board(html: str, aria: str, title: str, pair_marker: str) -> str:
    if "fd-l1-board" in html:
        # may already have some boards — still wrap orphan pair if marker not in board
        idx = html.find(pair_marker)
        if idx < 0:
            return html
        before = html[:idx]
        if "fd-l1-board" in before[before.rfind("<section", 0, idx):]:
            return html
    idx = html.find(pair_marker)
    if idx < 0:
        return html
    # find start of div.split fd-viz-pair
    start = html.rfind('<div class="split fd-viz-pair"', 0, idx)
    if start < 0:
        start = html.rfind('<div class="split fd-viz-pair"', 0, idx + 200)
    if start < 0:
        return html
    # find matching close — count div depth
    depth = 0
    pos = start
    end = len(html)
    while pos < len(html):
        if html.startswith("<div", pos):
            depth += 1
            pos = html.find(">", pos) + 1
        elif html.startswith("</div>", pos):
            depth -= 1
            pos += 6
            if depth == 0:
                end = pos
                break
        else:
            pos += 1
    chunk = html[start:end]
    if "fd-l1-board" in html[max(0, start - 400):start]:
        return html
    wrapped = (
        f'<section aria-label="{aria}" class="dd-section fd-l1-board">\n'
        f'<h2 class="dd-section__title">{title}</h2>\n'
        f"{chunk}\n</section>"
    )
    return html[:start] + wrapped + html[end:]


def fix_intake_pair_structure(html: str) -> str:
    """Fix fd-viz-pair with fd-ig-grid as direct child (intake screens)."""
    pat = re.compile(
        r'(<div class="split fd-viz-pair"[^>]*>)\s*'
        r'(<div class="fd-ig-grid">.*?<div class="fd-viz-pair__table table-wrap">)\s*'
        r'(<table[^>]*>)',
        re.S,
    )

    def repl(m: re.Match) -> str:
        pair_open = m.group(1)
        grid = m.group(2)
        table = m.group(3)
        grid = grid.replace('<div class="fd-viz-pair__table table-wrap">', '<div class="table-wrap">')
        if "fd-viz-pair__table" not in table:
            table = table.replace('class="data"', 'class="data fd-viz-pair__table"', 1)
            if "fd-viz-pair__table" not in table:
                table = re.sub(r'(<table\s+class="[^"]*)', r'\1 fd-viz-pair__table', table, count=1)
        return f'{pair_open}\n<div class="fd-viz-pair__table">\n{grid}\n{table}'

    html2 = pat.sub(repl, html)
    # close __table div before __chart
    html2 = re.sub(
        r'(</table>\s*</div></div></div>)\s*(<div class="fd-viz-pair__chart">)',
        r'\1\n</div>\n\2',
        html2,
    )
    return html2


def close_viz_pair_div(html: str, start: int) -> int:
    depth = 0
    pos = start
    while pos < len(html):
        if html.startswith("<div", pos):
            depth += 1
            pos = html.find(">", pos) + 1
        elif html.startswith("</div>", pos):
            depth -= 1
            pos += 6
            if depth == 0:
                return pos
        else:
            pos += 1
    return len(html)


def wrap_intake_main_board(html: str, title: str, queue_marker: str | None = None) -> str:
    html = fix_intake_pair_structure(html)
    if "fd-l1-board" in html:
        return html
    marker = '<div class="split fd-viz-pair"'
    idx = html.find(marker)
    if idx < 0:
        return html
    end = close_viz_pair_div(html, idx)
    chunk = html[idx:end]
    qm = queue_marker or '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Hàng đợi'
    qidx = html.find(qm, end)
    mid = html[end:qidx] if qidx > end else ""
    tail = html[qidx:] if qidx > end else html[end:]
    board = (
        f'<section aria-label="{title}" class="dd-section fd-l1-board">\n'
        f'<h2 class="dd-section__title">{title}</h2>\n'
        f"{chunk}\n</section>"
    )
    if qidx > end:
        tail = (
            f'<section aria-label="Hàng đợi" class="dd-section fd-l1-board">\n'
            f'<h2 class="dd-section__title">Hàng đợi việc</h2>\n'
            + tail
        )
        # close queue board before modals or tabs
        for close_at in (
            '<div class="fd-panel-host"',
            '<div class="tabs"',
            '</main>',
        ):
            c = tail.find(close_at)
            if c > 0:
                tail = tail[:c] + "</section>\n" + tail[c:]
                break
    return html[:idx] + board + mid + tail


def fix_fin007(html: str) -> str:
    if "fd-l1-board" in html:
        return html
    old = '<section aria-label="Chi tiết phải trả" class="dd-section" data-fd-evidence="">'
    new = '<section aria-label="Chi tiết phải trả" class="dd-section fd-l1-board" data-fd-evidence="">'
    return html.replace(old, new, 1)


def fix_fin008(html: str) -> str:
    if "fd-l1-board" in html:
        return html
    old = '<div class="split fd-viz-pair" data-fd-board="table-charts"'
    new = (
        '<section aria-label="Chuỗi Phân tích DuPont" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Chuỗi đa kỳ Tỷ suất sinh lời trên vốn chủ (ROE)</h2>\n'
        + old
    )
    if old not in html:
        return html
    html = html.replace(old, new, 1)
    # close after dupont pair (before panel-roic)
    html = html.replace(
        '</div>\n</div>\n<div class="panel" id="panel-roic">',
        '</div>\n</div>\n</section>\n<div class="panel" id="panel-roic">',
        1,
    )
    # ROIC tab board
    html = html.replace(
        '<div class="panel" id="panel-roic">\n<div class="fd-ig-grid">',
        '<div class="panel" id="panel-roic">\n<section aria-label="ROIC" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">ROIC / Kinh tế</h2>\n<div class="fd-ig-grid">',
        1,
    )
    html = html.replace(
        '</div></div></div>\n</div>\n<div class="panel" id="panel-eva">',
        '</div></div></div>\n</section>\n</div>\n<div class="panel" id="panel-eva">',
        1,
    )
    # EVA tab board
    html = html.replace(
        '<div class="panel" id="panel-eva">\n<div class="fd-ig-grid">',
        '<div class="panel" id="panel-eva">\n<section aria-label="EVA" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Giá trị kinh tế gia tăng (EVA)</h2>\n<div class="fd-ig-grid">',
        1,
    )
    html = html.replace(
        '</div>\n</div>\n<div class="btn-row" style="margin-top:0.85rem">',
        '</div>\n</section>\n</div>\n<div class="btn-row" style="margin-top:0.85rem">',
        1,
    )
    return html


def fix_fin010(html: str) -> str:
    html = fix_l1_e02_table_class(html)
    return html


def fix_fin011(html: str) -> str:
    if "fd-l1-board" in html:
        return html
    old = '<div class="panel show" data-fd-sim-cta='
    new = (
        '<section aria-label="Bàn thử giả định" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Bàn thử giả định thu–trả–nợ</h2>\n'
        + old
    )
    if old not in html:
        return html
    html = html.replace(old, new, 1)
    html = html.replace(
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Danh sách kế hoạch đã lưu</span>',
        '</section>\n<section aria-label="Kế hoạch đã lưu" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Danh sách kế hoạch đã lưu</h2>\n'
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Danh sách kế hoạch đã lưu</span>',
        1,
    )
    html = html.replace(
        '</table></div></div></div>\n</div>\n<div class="panel" id="panel-apv">',
        '</table></div></div></div>\n</section>\n</div>\n<div class="panel" id="panel-apv">',
        1,
    )
    return html


def fix_fin013(html: str) -> str:
    return fix_l1_e02_table_class(html)


def fix_fin015(html: str) -> str:
    if "fd-l1-board" in html:
        return html
    html = html.replace(
        '<div class="panel show" id="panel-efn">',
        '<div class="panel show" id="panel-efn">\n<section aria-label="EFN Pro forma" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">EFN &amp; Pro forma</h2>',
        1,
    )
    html = html.replace(
        '<div class="panel" id="panel-dupont">',
        '</section>\n<div class="panel" id="panel-dupont">',
        1,
    )
    html = html.replace(
        '<div class="split fd-viz-pair" data-fd-board="table-charts"',
        '<section aria-label="Dự phóng DuPont" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Dự phóng Tỷ suất sinh lời trên vốn chủ (ROE)</h2>\n'
        '<div class="split fd-viz-pair" data-fd-board="table-charts"',
        1,
    )
    html = html.replace(
        '<div class="btn-row" style="margin-top:0.85rem">\n<button class="btn">Xuất Excel</button>\n'
        '<button class="btn" data-fd-open-explain="" type="button">? Giải thích Tỷ suất sinh lời trên vốn chủ (ROE) dự kiến</button>',
        '</section>\n<div class="btn-row" style="margin-top:0.85rem">\n<button class="btn">Xuất Excel</button>\n'
        '<button class="btn" data-fd-open-explain="" type="button">? Giải thích Tỷ suất sinh lời trên vốn chủ (ROE) dự kiến</button>',
        1,
    )
    return html


def fix_fin016(html: str) -> str:
    if "fd-l1-board" in html:
        return html
    html = html.replace(
        '<div class="panel show" id="panel-dividend">',
        '<div class="panel show" id="panel-dividend">\n<section aria-label="Cổ tức theo kỳ" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Payout &amp; Lợi nhuận giữ lại</h2>',
        1,
    )
    html = html.replace(
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Phân tích cổ tức phần dư</span>',
        '</section>\n<section aria-label="Cổ tức phần dư" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Phân tích cổ tức phần dư</h2>\n'
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Phân tích cổ tức phần dư</span>',
        1,
    )
    html = html.replace(
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>So sánh: Mua lại cổ phần',
        '</section>\n<section aria-label="Mua lại vs cổ tức" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Mua lại cổ phần vs Cổ tức tiền mặt</h2>\n'
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>So sánh: Mua lại cổ phần',
        1,
    )
    html = html.replace(
        '<div class="panel" id="panel-issuance">',
        '</section>\n<div class="panel" id="panel-issuance">',
        1,
    )
    return html


def fix_fin023(html: str) -> str:
    if "fd-l1-board" in html:
        return html
    html = html.replace(
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Sổ trạng thái kỳ (live) · biểu đồ chốt</span>',
        '<section aria-label="Sổ trạng thái kỳ" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Sổ trạng thái kỳ</h2>\n'
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Sổ trạng thái kỳ (live) · biểu đồ chốt</span>',
        1,
    )
    html = html.replace(
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Hàng đợi ngoại lệ trước chốt</span>',
        '</section>\n<section aria-label="Hàng đợi chốt" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Hàng đợi ngoại lệ trước chốt</h2>\n'
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Hàng đợi ngoại lệ trước chốt</span>',
        1,
    )
    html = html.replace(
        '<div class="tabs" role="tablist">',
        '</section>\n<div class="tabs" role="tablist">',
        1,
    )
    return html


def fix_fin024(html: str) -> str:
    if "fd-l1-board" in html:
        return html
    html = html.replace(
        '<div class="panel show" id="panel-danhmuc">',
        '<div class="panel show" id="panel-danhmuc">\n<section aria-label="Danh mục công thức" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Danh mục công thức</h2>',
        1,
    )
    html = html.replace(
        '<div class="panel" id="panel-p1">',
        '</section>\n<div class="panel" id="panel-p1">',
        1,
    )
    return html


def fix_fin029(html: str) -> str:
    if "fd-l1-board" in html:
        return html
    html = html.replace(
        '<section aria-label="Số theo nguồn từ nguồn" class="dd-section" data-fd-prov="baseline">',
        '<section aria-label="Số theo nguồn từ nguồn" class="dd-section fd-l1-board" data-fd-prov="baseline">',
        1,
    )
    html = html.replace(
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Danh sách TCTD được cấp phép (N2)</span>',
        '<section aria-label="Danh sách TCTD" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Danh sách TCTD được cấp phép</h2>\n'
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Danh sách TCTD được cấp phép (N2)</span>',
        1,
    )
    html = html.replace(
        '<div class="card" data-fd-prov="params"',
        '</section>\n<div class="card" data-fd-prov="params"',
        1,
    )
    return html


def fix_fin034(html: str) -> str:
    if "fd-l1-board" in html:
        return html
    html = html.replace(
        '<div class="panel show" id="panel-setapar01-hanmuc">',
        '<div class="panel show" id="panel-setapar01-hanmuc">\n'
        '<section aria-label="Hạn mức đối tác" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Hạn mức đối tác ‖ tỷ lệ sử dụng</h2>',
        1,
    )
    # convert fd-panel-grid to fd-viz-pair
    html = html.replace(
        '<div class="fd-panel-grid" style="display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,0.8fr);gap:var(--ig-block-gap,0.75rem);align-items:start">',
        '<div class="split fd-viz-pair" data-fd-pair="table-chart">',
        1,
    )
    html = html.replace(
        '<div class="fd-ig-grid">',
        '<div class="fd-viz-pair__table">\n        <div class="fd-ig-grid">',
        1,
    )
    html = html.replace(
        '<div class="fd-panel" style="border:1px solid var(--line);border-radius:4px;background:var(--panel);padding:0.5rem 0.65rem">',
        '<div class="fd-viz-pair__chart">',
        1,
    )
    html = html.replace(
        '<div id="setapar01-chart" style="height:200px" aria-label="Biểu đồ tỷ lệ sử dụng hạn mức"></div>',
        '<div class="chart-box" style="height:200px"><div class="chart-host md" id="setapar01-chart" role="img" style="height:200px" aria-label="Biểu đồ tỷ lệ sử dụng hạn mức"></div></div>',
        1,
    )
    html = html.replace(
        '<div class="fd-ig-grid" style="margin-top:var(--ig-block-gap,0.75rem)">',
        '</div>\n</section>\n<section aria-label="Hàng đợi hạn mức" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Hàng đợi tỷ lệ sử dụng vượt ngưỡng</h2>\n'
        '<div class="fd-ig-grid" style="margin-top:var(--ig-block-gap,0.75rem)">',
        1,
    )
    html = html.replace(
        '<div class="panel" id="panel-setapar01-aging">',
        '</section>\n<div class="panel" id="panel-setapar01-aging">',
        1,
    )
    return html


def fix_fin021(html: str) -> str:
    if "fd-l1-board" in html:
        return html
    html = html.replace(
        '<div class="panel show" id="panel-lichvay">',
        '<div class="panel show" id="panel-lichvay">\n<section aria-label="Lịch vay" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Lịch trả nợ vay</h2>',
        1,
    )
    html = html.replace(
        '<div class="panel" id="panel-chidinhky">',
        '</section>\n<div class="panel" id="panel-chidinhky">\n<section aria-label="Chi định kỳ" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Chi định kỳ</h2>',
        1,
    )
    html = html.replace(
        '<div class="panel" id="panel-feed">',
        '</section>\n<div class="panel" id="panel-feed">\n<section aria-label="Feed CF-02" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Feed chi chắc 13 tuần</h2>',
        1,
    )
    html = html.replace(
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Hàng đợi lỗi drivers</span>',
        '</section>\n<section aria-label="Hàng đợi drivers" class="dd-section fd-l1-board">\n'
        '<h2 class="dd-section__title">Hàng đợi lỗi drivers</h2>\n'
        '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Hàng đợi lỗi drivers</span>',
        1,
    )
    html = html.replace(
        '<div class="fd-panel-host" data-fd-size="lg" data-fd-title="Nạp drivers"',
        '</section>\n<div class="fd-panel-host" data-fd-size="lg" data-fd-title="Nạp drivers"',
        1,
    )
    # fix feed tab pair if present
    html = fix_intake_pair_structure(html)
    return html


L1_FIXERS = {
    "FIN001": fix_fin001,
    "FIN007": fix_fin007,
    "FIN008": fix_fin008,
    "FIN010": fix_fin010,
    "FIN011": fix_fin011,
    "FIN013": fix_fin013,
    "FIN015": fix_fin015,
    "FIN016": fix_fin016,
    "FIN017": lambda h: wrap_intake_main_board(h, "Ma trận pack sẵn sàng"),
    "FIN018": lambda h: wrap_intake_main_board(
        h, "Bộ phẳng BCTC ‖ biểu đồ B02", '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Hàng đợi lỗi validate'
    ),
    "FIN019": lambda h: wrap_intake_main_board(h, "Số dư NH ‖ biểu đồ tài khoản"),
    "FIN020": lambda h: wrap_intake_main_board(h, "Công nợ mở ‖ biểu đồ đối tác", '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Hàng đợi</span>'),
    "FIN021": fix_fin021,
    "FIN022": lambda h: wrap_intake_main_board(
        h, "Spine đa kỳ ‖ biểu đồ nạp", '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Hàng đợi lỗ kỳ'
    ),
    "FIN023": fix_fin023,
    "FIN024": fix_fin024,
    "FIN029": fix_fin029,
    "FIN034": fix_fin034,
}


def main() -> None:
    touched: list[str] = []

    for fin in MODAL_E02:
        path = os.path.join(ROOT, fin, "section.html")
        if not os.path.isfile(path):
            continue
        html = open(path, encoding="utf-8").read()
        new = fix_modal_e02(html)
        if new != html:
            open(path, "w", encoding="utf-8", newline="\n").write(new)
            touched.append(fin)

    for fin, fixer in L1_FIXERS.items():
        path = os.path.join(ROOT, fin, "section.html")
        if not os.path.isfile(path):
            continue
        html = open(path, encoding="utf-8").read()
        new = fixer(html)
        if new != html:
            open(path, "w", encoding="utf-8", newline="\n").write(new)
            touched.append(fin)

    print("Touched:", ", ".join(touched))


if __name__ == "__main__":
    main()
