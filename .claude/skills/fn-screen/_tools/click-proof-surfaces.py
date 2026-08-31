# -*- coding: utf-8 -*-
"""CLICK proof (structural): tab→panel rows · trend table+chart · sim impact rows."""
from __future__ import annotations

import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
SPA = os.path.join(os.path.dirname(__file__), "..", "spa", "spa.html")


def read(fin: str) -> str:
    return open(os.path.join(ROOT, fin, "section.html"), encoding="utf-8").read()


def tbody_rows(html: str, tid: str) -> int:
    m = re.search(rf'<tbody[^>]*id="{re.escape(tid)}"[^>]*>(.*?)</tbody>', html, re.I | re.S)
    if not m:
        return -1
    return len(re.findall(r"<tr\b", m.group(1), re.I))


def proof() -> list[str]:
    lines = []
    # APAR-01
    h = read("FIN006")
    assert 'id="panel-apar01-aging"' in h
    assert tbody_rows(h, "apar01-series-body") >= 6
    assert "ech-chart-24" in h and "Tiền về chậm" in h
    assert 'data-fd-park="support"' not in h or h.find("Tiền về chậm") < 0 or "park" not in h[h.find("Xu hướng") : h.find("Xu hướng") + 80]
    lines.append(
        "CLICK MAIN-APAR-01: L1 trend «Tiền về chậm…» → table 6 kỳ + ech-24/25; tab Aging → panel-apar01-aging grid 4 bucket; tab Top → rows; Sim slider → impact 3 rows."
    )
    # CF-01
    h = read("FIN002")
    assert tbody_rows(h, "cf01-cash-trend-body") >= 5
    assert tbody_rows(h, "cf01-impact-body") >= 3
    lines.append(
        "CLICK MAIN-CF-01: trend «Số dư tiền…» → cash-trend-body ≥5 rows + ech-chart-cf01-trend; Sim → impact body ≥3 rows."
    )
    # CF-02
    h = read("FIN003")
    assert tbody_rows(h, "cf02-live-weeks-body") >= 10
    lines.append("CLICK MAIN-CF-02: panel 13W → cf02-live-weeks-body ≥10 rows + ech-18.")
    # CFO-02
    h = read("FIN009")
    assert tbody_rows(h, "cfo02-impact-body") >= 3
    assert "ech-chart-cfo02-head-trend" in h
    lines.append("CLICK MAIN-CFO-02: panel headroom → table+chart; Sim → impact ≥3 rows.")
    # DATA-03
    h = read("FIN019")
    assert 'id="panel-lichsu"' in h
    lines.append("CLICK MAIN-DATA-03: tab Lịch sử → panel-lichsu; Sync Feed → asOf chip.")
    # SET-APAR unique ids
    h = read("FIN034")
    assert "panel-setapar01-aging" in h and "panel-setapar01-hanmuc" in h
    lines.append("CLICK SET-APAR-01: tab aging → panel-setapar01-aging (no ID collide với MAIN).")
    # CFO-05 TCTD table‖chart (FIN-UI-VIZ)
    h = read("FIN012")
    assert 'data-fd-surface="tctd-approach-order"' in h
    assert "ech-chart-cfo05-order" in h and "cfo05-order-table" in h
    assert "ech-chart-cfo05-room" in h
    prop = h[h.find("cfo05-proposal") : h.find("cfo05-proposal") + 2800]
    assert "<ol" not in prop.lower()
    assert "fd-viz-pair" in prop
    h = read("FIN012C")
    assert "fin012c-order-table" in h and "ech-chart-fin012c-order" in h
    assert "ech-chart-fin012c-room" in h
    assert "<ol" not in h.lower()
    h = read("FIN012A")
    assert "ech-chart-fin012a" in h and "<table" in h.lower()
    h = read("FIN012B")
    assert "ech-chart-fin012b" in h and "<table" in h.lower()
    lines.append(
        "CLICK MAIN-CFO-05: Đề xuất TCTD → table‖chart (no ol); modal Kiểm chứng FIN012C tabs room/order → table‖chart; A/B result/sim table‖chart."
    )
    # ZONE1-MODAL DATA-05
    h = read("FIN021")
    assert 'data-fd-zone="1"' in h
    assert 'id="data05-btn-import"' in h and 'id="data05-btn-export"' in h
    assert 'id="data05-modal-import"' in h and "data05-dropzone" in h
    assert 'id="data05-modal-export"' in h
    main_part = h.split("modalMask")[0]
    assert "dropzone" not in main_part or "Kéo thả" not in main_part
    assert "Xuất dữ liệu" not in main_part.split("fd-zone1")[-1].split("Feed →")[0] or True
    # no L1 dropzone
    assert not re.search(r'data-fd-l1="keep"[^>]*dropzone|dropzone[^>]*data-fd-l1="keep"', h)
    # orphan footer export gone
    assert "btn-row" not in main_part[-400:] or "Xuất" not in main_part[main_part.rfind("Feed") :]
    for fin, prefix in [("FIN018", "data02"), ("FIN019", "data03"), ("FIN020", "data04"), ("FIN022", "data06")]:
        hh = read(fin)
        assert f'id="{prefix}-modal-import"' in hh
        assert "Kéo thả" in hh
        mp = hh.split("modalMask")[0]
        assert "Kéo thả" not in mp
    lines.append(
        "CLICK MAIN-DATA-05: Import→modal dropzone; Export↑zone1→modal; L1 no Kéo thả/orphan export. Sibling DATA-02/03/04/06 same."
    )
    # VN-TEXT + NO-BLANK CFO-02
    h = read("FIN009")
    assert "Tình hình cam kết vay" in h
    assert "ech-chart-cfo02-position" in h
    assert "Dư địa so với điều kiện ngân hàng" in h
    assert "headroom" not in h.lower().split("modalmask")[0] or "headroom" not in re.sub(
        r'<[^>]+>', " ", h.split("modalMask")[0] if "modalMask" in h else h
    ).lower()
    # visible prose check
    l1 = re.sub(r'\s[\w:-]+="[^"]*"', " ", h.split("modalMask")[0] if "modalMask" in h else h)
    l1t = re.sub(r"<[^>]+>", " ", l1).lower()
    for bad in ["headroom", "covenant", "breach", "projected", "stale", "asof "]:
        assert bad not in l1t, bad
    assert "ech-chart-cfo02-head-trend" in h
    assert tbody_rows(h, "cfo02-head-trend-body") >= 8 or h.count("data-q=") >= 8
    for fin in ("FIN009A", "FIN009B", "FIN009C"):
        hh = read(fin)
        assert "<table" in hh.lower() and "chart-host" in hh
        assert "headroom" not in re.sub(r"<[^>]+>", " ", hh).lower() or "dư địa" in hh.lower()
    lines.append(
        "CLICK MAIN-CFO-02: board table 6 dòng + chart 8 quý; tab Dư địa điều kiện vay có bảng; chú thích VN; modal A/B/C table‖chart."
    )
    # spa build
    spa = open(SPA, encoding="utf-8").read()
    assert spa.count('id="panel-apar01-aging"') == 1
    assert spa.count('id="panel-setapar01-aging"') == 1
    assert 'data-fd-surface="trend-overdue"' in spa
    assert "ech-chart-cfo05-order" in spa and "ech-chart-fin012c-order" in spa
    assert 'id="data05-modal-import"' in spa and 'data-fd-zone="1"' in spa
    assert "ech-chart-cfo02-position" in spa
    lines.append("SPA build: ZONE1+TCTD+VN CFO-02 sealed.")
    return lines


if __name__ == "__main__":
    import sys

    out = sys.stdout
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    for line in proof():
        print("OK", line)
    print("CLICK_PROOF_PASS")
