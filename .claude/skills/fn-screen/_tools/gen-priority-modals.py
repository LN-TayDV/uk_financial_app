# -*- coding: utf-8 -*-
"""Generate Feature+live modal packs from templates (priority MAINs)."""
import os, json

ROOT = r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-screen\src"

# (finModal, parentSpa, parentFin, role, title, domain payload)
SPECS = [
  # Wave 3 APAR
  ("FIN006C", "MAIN-APAR-01", "FIN006", "C", "Số kiểm chứng — aging & hạn mức", {
    "kind": "evidence",
    "asOf": "2026-Q2",
    "source": "B subledger + SET-APAR-01 policy D util 80% / Top5≤50%",
    "rows": [
      ("KH-A · Công ty TNHH Khách hàng A", "92%", "500tr", "80%", "WARN", "61–90"),
      ("KH-VT-A · Demo Vận tải A", "78%", "2,00 tỷ", "80%", "watch", "90+"),
      ("NCC-TMN · Thép Miền Nam", "55%", "1,20 tỷ", "85%", "OK", "0–30"),
    ],
    "feed": "APAR-01 util warn từ SET-APAR-01 · concentration Top5 ≤50%",
  }),
  ("FIN006A", "MAIN-APAR-01", "FIN006", "A", "Kết quả — công nợ khách", {
    "kind": "result",
    "kpis": [("Quá hạn >60đ", "23%", "≤15%"), ("Top5 / PT", "63%", "≤50%"), ("DSO", "37 ngày", "#17")],
    "feed": "Exception-first: Top×bucket trước chase toàn sổ",
  }),
  ("FIN006B", "MAIN-APAR-01", "FIN006", "B", "Mô phỏng — siết thu", {
    "kind": "sim",
    "note": "Simulation draft · không TruthStore CERT",
    "sliders": [("Thu sớm thêm (ngày)", "0", "15"), ("Haircut hạn mức %", "0", "10")],
  }),
  ("FIN007C", "MAIN-APAR-02", "FIN007", "C", "Số kiểm chứng — AP bunching", {
    "kind": "evidence",
    "asOf": "2026-Q2",
    "source": "B AP schedule · SET-APAR-01 NCC limits",
    "rows": [
      ("Tuần đỉnh", "1,45 tỷ", "AP 28ngày", "45%", "WARN bunch", "≤35%"),
      ("Thép Miền Nam", "890tr", "hạn mức 1,20 tỷ", "74%", "OK", "terms 30"),
    ],
    "feed": "Bunching tuần đỉnh / AP 28 ngày — khớp Tiền & thanh khoản trước chi",
  }),
  # Wave 4 CF
  ("FIN002C", "MAIN-CF-01", "FIN002", "C", "Số kiểm chứng — GL↔NH recon", {
    "kind": "evidence",
    "asOf": "2026-07-11",
    "source": "B NH + BCTC · SET-DATA-03 materiality 2%",
    "rows": [
      ("TIEN BCTC", "154,23 tỷ", "—", "—", "ok", "asOf Q2"),
      ("Σ số dư NH", "150,55 tỷ", "Δ 2,4%", "≤2%", "VƯỢT", "DATA-03 gate"),
      ("Unmatched", "12 HĐ", "—", "0", "WATCH", "queue"),
    ],
    "feed": "CF-01 data-fd-recon · Publish chặn khi lệch > materiality SET-DATA-03",
  }),
  ("FIN002B", "MAIN-CF-01", "FIN002", "B", "Mô phỏng — lệch tiền", {
    "kind": "sim",
    "note": "Simulation draft · không TruthStore CERT",
    "sliders": [("Materiality %", "2", "5"), ("Stale NH (ngày)", "2", "7")],
  }),
  ("FIN003B", "MAIN-CF-02", "FIN003", "B", "Mô phỏng — kịch bản 13W", {
    "kind": "sim",
    "note": "E override vs baseline D Miller-Orr 2,31 tỷ · không CERT",
    "sliders": [("Giảm DT %", "0", "30"), ("Trễ thu (ngày)", "0", "30"), ("Ngưỡng TM tỷ", "2,31", "2,0")],
  }),
  ("FIN003C", "MAIN-CF-02", "FIN003", "C", "Số kiểm chứng — TWCF variance", {
    "kind": "evidence",
    "asOf": "2026-Q2",
    "source": "D forecast + B actual · SET-CF-02 floor D 2,31 tỷ",
    "rows": [
      ("Variance W−1", "−12%", "≤10%", "−2đv", "VƯỢT", "collections"),
      ("Driver", "DSO +3 ngày", "~80% lệch", "—", "siết thu", "Top KH"),
      ("Đáy 13W vs floor", "—", "≥2,31 tỷ", "—", "đo khi Apply", "SET-CF-02"),
    ],
    "feed": "data-fd-twcf variance|driver|min-cash · floor từ SET-CF-02",
  }),
  ("FIN005C", "MAIN-CF-04", "FIN005", "C", "Số kiểm chứng — FX exposure", {
    "kind": "evidence",
    "asOf": "2026-Q2",
    "source": "A NHNN mid + D policy SET-CF-03 · open 720k vs limit 500k",
    "rows": [
      ("Unhedged USD", "720.000", "≤500.000", "+220k", "VƯỢT", "SET-CF-03"),
      ("Forward TCB", "+5,38%", "±5% band", "breach", "WARN", "band"),
    ],
    "feed": "data-fd-fx unhedged|band · policy từ SET-CF-03",
  }),
  # Wave 5 CFO
  ("FIN009C", "MAIN-CFO-02", "FIN009", "C", "Số kiểm chứng — covenant headroom", {
    "kind": "evidence",
    "asOf": "2026-Q2",
    "source": "B loan contract + D desk · SET-CFO-02 floor DSCR 1,25 · watch 15%",
    "rows": [
      ("DSCR actual", "1,35×", "floor 1,25×", "headroom 8%", "WATCH", "watch 15%"),
      ("Debt/EBITDA", "2,8×", "cap 3,5× VCB", "OK", "OK", "trajectory"),
      ("LGD", "45%", "Basel D", "—", "baseline", "SET-CFO-02"),
    ],
    "feed": "data-fd-cov dscr-head · watch từ SET-CFO-02",
  }),
  ("FIN009B", "MAIN-CFO-02", "FIN009", "B", "Mô phỏng — headroom", {
    "kind": "sim",
    "note": "Simulation draft · không TruthStore CERT",
    "sliders": [("Watch headroom %", "15", "10"), ("DSCR shock −", "0", "0,2")],
  }),
  ("FIN009A", "MAIN-CFO-02", "FIN009", "A", "Kết quả — cam kết vay", {
    "kind": "result",
    "kpis": [("DSCR headroom", "8%", "watch 15%"), ("Projected breach", "trajectory", "—"), ("Action", "Không xin HM", "gate")],
    "feed": "Exception: headroom < watch → không rút thêm hạn mức",
  }),
]

REMAINING_SPECS = [
  # MAIN-CF-01
  ("FIN002A", "MAIN-CF-01", "FIN002", "A", "Kết quả — tiền & thanh khoản", {
    "kind": "result",
    "kpis": [("Tiền khả dụng", "154,2 tỷ", "—"), ("Lệch GL↔NH", "2,4%", "≤2% DATA-03"), ("Runway 13W", "13 tuần", "≥9 tuần")],
    "feed": "Buffer đủ nhưng recon vượt materiality SET-DATA-03 2%",
  }),
  ("FIN002D", "MAIN-CF-01", "FIN002", "D", "Hướng dẫn — tiền & thanh khoản", {
    "kind": "guide",
    "asOf": "2026-Q2",
    "source": "L1 MAIN-CF-01 · SET-DATA-03 materiality 2% · B NH+BCTC",
    "steps": [
      "Đọc Position: tiền khả dụng 154,2 tỷ và lệch GL↔NH 2,4% (ngưỡng ≤2%).",
      "Mở Số kiểm chứng (FIN002C) — lọc dòng VƯỢT/WATCH trước khi tin số.",
      "Nếu lệch > materiality: làm mới NH (BIDV stale) tại Nguồn dữ liệu CF.",
      "Thử Sim lệch tiền (FIN002B) — nháp only, không TruthStore.",
      "Đóng modal → Position L1 giữ data-fd-recon; chỉ Publish khi Δ ≤2%.",
    ],
    "feed": "Treasury desk: tin tiền khi recon ≤ SET-DATA-03 và không TK stale",
  }),
  # MAIN-CF-02
  ("FIN003A", "MAIN-CF-02", "FIN003", "A", "Kết quả — dự báo 13W", {
    "kind": "result",
    "kpis": [("Variance W−1", "−12%", "≤10%"), ("Driver", "DSO +3 ngày", "~80% lệch"), ("Floor TM", "2,31 tỷ", "SET-CF-02")],
    "feed": "Siết thu Top KH trước vay/chi — đáy 13W ≥ floor 2,31 tỷ",
  }),
  ("FIN003D", "MAIN-CF-02", "FIN003", "D", "Hướng dẫn — dự báo 13W", {
    "kind": "guide",
    "asOf": "2026-Q2",
    "source": "L1 MAIN-CF-02 · SET-CF-02 floor D 2,31 tỷ · TWCF desk",
    "steps": [
      "Đọc Position: variance −12% và driver DSO +3 ngày (~80% lệch thu).",
      "Kiểm Số kiểm chứng TWCF (FIN003C) — lọc VƯỢT trước khi quyết.",
      "Mở Sim kịch bản (FIN003B) — thử giảm DT / trễ thu vs floor 2,31 tỷ.",
      "Chỉ vay/chi lớn khi variance ≤10% và đáy ≥ ngưỡng TM.",
      "Đóng modal → L1 giữ data-fd-twcf variance|driver|min-cash.",
    ],
    "feed": "Rolling forecast: actual → variance → driver — không dừng ở % lệch",
  }),
  # MAIN-CF-03 SCF
  ("FIN004A", "MAIN-CF-03", "FIN004", "A", "Kết quả — LCTT bridge", {
    "kind": "result",
    "kpis": [("OCF 2025", "16,45 tỷ", "CAGR +18,8%"), ("FCF", "10,95 tỷ", "OCF−Capex"), ("FCF/OCF", "66,6%", "≥70%")],
    "feed": "FCF≠Δ tiền — OCF khỏe nhưng ICF/CFF rút thêm (Δ=6,64 tỷ)",
  }),
  ("FIN004B", "MAIN-CF-03", "FIN004", "B", "Mô phỏng — OCF/Capex", {
    "kind": "sim",
    "note": "Simulation draft · FCF≠Δ tiền · không TruthStore CERT",
    "sliders": [("Giảm OCF %", "0", "15"), ("Capex shock +", "0", "1,0 tỷ")],
  }),
  ("FIN004C", "MAIN-CF-03", "FIN004", "C", "Số kiểm chứng — OCF/FCF bridge", {
    "kind": "evidence",
    "asOf": "2026-Q2",
    "source": "B BCTC B03 · data-fd-scf ocf|fcf|conv|delta",
    "rows": [
      ("OCF HĐKD 2025", "16,45 tỷ", "—", "CAGR +18,8%", "OK", "#4"),
      ("FCF = OCF − Capex", "10,95 tỷ", "Capex 5,50", "conv 66,6%", "WATCH", "#10"),
      ("Δ tiền = OCF+ICF+CFF", "6,64 tỷ", "≠ FCF", "CAGR +8,3%", "WARN", "bridge"),
      ("ICF HĐĐT", "−5,21 tỷ", "—", "Capex", "OK", "HĐĐT"),
    ],
    "feed": "data-fd-scf ocf|fcf|conv|delta · FCF≠Δ tiền thuần",
  }),
  ("FIN004D", "MAIN-CF-03", "FIN004", "D", "Hướng dẫn — LCTT bridge", {
    "kind": "guide",
    "asOf": "2026-Q2",
    "source": "L1 MAIN-CF-03 · BCTC B03 · Ross #4/#10",
    "steps": [
      "Đọc Position: OCF 16,45 · FCF 10,95 · conversion 66,6% < 70%.",
      "Nhớ FCF ≠ Δ tiền: Δ=6,64 tỷ vì ICF (−5,21) và CFF (−4,6) tách khỏi FCF.",
      "Mở Số kiểm chứng (FIN004C) — lọc bridge WARN trước khi kết luận.",
      "Thử Sim OCF/Capex (FIN004B) — nháp, không ghi TruthStore.",
      "Đóng modal → L1 giữ data-fd-scf markers trên Position.",
    ],
    "feed": "SCF desk: OCF → FCF → Δ tiền — đừng nhầm FCF với lưu chuyển thuần",
  }),
  # MAIN-CF-04 FX
  ("FIN005A", "MAIN-CF-04", "FIN005", "A", "Kết quả — FX exposure", {
    "kind": "result",
    "kpis": [("Open unhedged", "720k USD", "≤500k SET-CF-03"), ("Hedge ratio", "70%", "≥60%"), ("Band breach", "TCB +5,38%", "±5%")],
    "feed": "Open 720k > limit 500k — hedge thêm hoặc siết HĐ vượt band",
  }),
  ("FIN005B", "MAIN-CF-04", "FIN005", "B", "Mô phỏng — hedge/band", {
    "kind": "sim",
    "note": "Simulation draft · SET-CF-03 limit 500k · không CERT",
    "sliders": [("Hedge thêm USD k", "0", "300"), ("Band tolerance %", "5", "6")],
  }),
  ("FIN005D", "MAIN-CF-04", "FIN005", "D", "Hướng dẫn — FX policy", {
    "kind": "guide",
    "asOf": "2026-Q2",
    "source": "L1 MAIN-CF-04 · SET-CF-03 limit 500k · open 720k",
    "steps": [
      "Đọc Position: open unhedged 720k vs limit 500k và hedge ratio 70%.",
      "Rà HĐ vượt ±5% (TCB +5,38%) và TCTD chưa xác minh.",
      "Mở Số kiểm chứng FX (FIN005C) — lọc VƯỢT/WARN.",
      "Thử Sim hedge (FIN005B) — preview open vs limit, không TruthStore.",
      "Đóng modal → L1 giữ data-fd-fx unhedged|band.",
    ],
    "feed": "FX desk: open exposure + band + TCTD — không chỉ hedge ratio",
  }),
  # APAR
  ("FIN006D", "MAIN-APAR-01", "FIN006", "D", "Hướng dẫn — công nợ khách", {
    "kind": "guide",
    "asOf": "2026-Q2",
    "source": "L1 MAIN-APAR-01 · SET-APAR-01 util 80% · Top5≤50%",
    "steps": [
      "Đọc Position: quá hạn 45%, Top5 63%, bucket >60 = 23%.",
      "Ưu tiên Top×bucket dollar×age — không chase cũ nhất toàn sổ.",
      "Mở Số kiểm chứng aging (FIN006C) — lọc util warn 80%.",
      "Thử Sim siết thu (FIN006B) — nháp only.",
      "Đóng modal → L1 giữ data-fd-ar=concentration và data-fd-aging.",
    ],
    "feed": "Collections desk: concentration + aging trước chase toàn sổ",
  }),
  ("FIN007A", "MAIN-APAR-02", "FIN007", "A", "Kết quả — lịch phải trả", {
    "kind": "result",
    "kpis": [("Bunching 28d", "45%", "≤35%"), ("Đến hạn 7 ngày", "890tr", "khớp CF"), ("DPO", "42 ngày", "#19")],
    "feed": "Bunching 45% — khớp 890tr/7 ngày với tiền trước khi chi",
  }),
  ("FIN007B", "MAIN-APAR-02", "FIN007", "B", "Mô phỏng — kéo lịch trả", {
    "kind": "sim",
    "note": "Simulation draft · AP calendar · không TruthStore CERT",
    "sliders": [("Kéo trả sớm (ngày)", "0", "14"), ("Tuần đỉnh %", "45", "35")],
  }),
  ("FIN007D", "MAIN-APAR-02", "FIN007", "D", "Hướng dẫn — AP calendar", {
    "kind": "guide",
    "asOf": "2026-Q2",
    "source": "L1 MAIN-APAR-02 · data-fd-ap=bunch · đỉnh 1,45 tỷ",
    "steps": [
      "Đọc Position: bunching 45% và 890tr đến hạn 7 ngày.",
      "Khớp chi với MAIN-CF-01 tiền khả dụng trước khi trả.",
      "Mở Số kiểm chứng bunching (FIN007C) — lọc WARN.",
      "Thử Sim kéo trả (FIN007B) — xem tuần đỉnh, không TruthStore.",
      "Đóng modal → L1 giữ data-fd-ap=bunch.",
    ],
    "feed": "AP desk: lịch theo HĐ — tránh kéo sớm làm nặng tuần đỉnh",
  }),
  # CFO guide
  ("FIN009D", "MAIN-CFO-02", "FIN009", "D", "Hướng dẫn — cam kết vay", {
    "kind": "guide",
    "asOf": "2026-Q2",
    "source": "L1 MAIN-CFO-02 · SET-CFO-02 watch 15% · floor DSCR 1,25×",
    "steps": [
      "Đọc Position: DSCR headroom 8% < watch 15%.",
      "Không xin hạn mức thêm khi headroom dưới watch.",
      "Mở Số kiểm chứng covenant (FIN009C) — lọc WATCH.",
      "Thử Sim headroom (FIN009B) — shock DSCR, nháp only.",
      "Đóng modal → L1 giữ data-fd-cov dscr-head.",
    ],
    "feed": "Covenant desk: headroom vs watch 15% — gate rút vốn",
  }),
  # HOME
  ("FIN001A", "HOME-00", "FIN001", "A", "Kết quả — tình hình DN", {
    "kind": "result",
    "kpis": [("Tiền khả dụng", "154 tỷ", "≥100 tỷ"), ("Quá hạn PT", "45%", "≤30%"), ("DSCR head", "8%", "watch 15%")],
    "feed": "Quá hạn 45% + DSCR 8% — siết thu trước, chưa xin HM",
  }),
  ("FIN001C", "HOME-00", "FIN001", "C", "Số kiểm chứng — KPI Home", {
    "kind": "evidence",
    "asOf": "2026-Q2",
    "source": "Synced HOME-00 · MAIN-CFO-02 DSCR · MAIN-APAR-01 AR",
    "rows": [
      ("Tiền khả dụng", "154 tỷ", "≥100 tỷ", "+54 tỷ", "OK", "CF-01 feed"),
      ("Quá hạn PT", "45%", "≤30%", "+15 đv", "WARN", "APAR-01"),
      ("DSCR headroom", "8%", "watch 15%", "−7 đv", "WATCH", "CFO-02 sync"),
      ("CCC", "68 ngày", "≤60 ngày", "+8 ngày", "WARN", "#97"),
    ],
    "feed": "HOME Position sync · data-fd-home=dscr-head từ MAIN-CFO-02",
  }),
  ("FIN001D", "HOME-00", "FIN001", "D", "Hướng dẫn — đọc Home", {
    "kind": "guide",
    "asOf": "2026-Q2",
    "source": "L1 HOME-00 · sealed KPIs · cross-feed CF/APAR/CFO",
    "steps": [
      "Đọc Position: tiền ổn nhưng quá hạn 45% và DSCR head 8%.",
      "Focus: siết thu Top khách (APAR-01) trước xin hạn mức (CFO-02).",
      "Mở Số kiểm chứng Home (FIN001C) — lọc WARN/WATCH.",
      "Nhảy MAIN qua menu sau khi đóng modal — không link chéo trong modal.",
      "Đóng modal → Home giữ data-fd-home=dscr-head và focus row.",
    ],
    "feed": "Home board: exception-first — ưu tiên việc làm trên Focus",
  }),
]

def evidence_html(fin, parent, role, title, p):
  rows = "".join(
    "<tr data-status=\"%s\"><td>%s</td><td class=\"num\">%s</td><td class=\"num\">%s</td><td class=\"num\">%s</td><td><span class=\"badge badge-%s\">%s</span></td><td>%s</td></tr>" % (
      r[4].lower(), r[0], r[1], r[2], r[3],
      "warn" if r[4] in ("WARN", "VƯỢT", "WATCH", "watch") else "ok",
      r[4], r[5]
    ) for r in p["rows"]
  )
  return """<div class="fd-screen-detail fd-screen-detail--modal" data-fin="%s" data-surface="modal" data-parent-fin="%s" data-parent-spa="%s" data-modal-role="%s" data-fd-feature="modal-live">
  <header class="fd-screen-detail__head">
    <p class="fd-screen-detail__kicker">%s · %s</p>
    <h2 class="fd-screen-detail__title">%s</h2>
  </header>
  <div class="fd-mflow__live fd-screen-detail__body" data-fd-modal-body>
    <p class="toolbar-note"><span class="badge badge-source" data-fd-source-chip>%s</span> · asOf <span data-fd-asof>%s</span> · Lưu nháp/Sim ≠ CERT</p>
    <div class="btn-row" style="margin-bottom:0.5rem">
      <label>Lọc trạng thái <select id="%s-filter"><option value="all">Tất cả</option><option value="warn">Cảnh báo</option><option value="ok">OK</option></select></label>
      <span id="%s-status" class="badge badge-muted" style="display:none"></span>
    </div>
    <div class="table-wrap">
      <table class="data" id="%s-table">
        <thead><tr><th>Chỉ tiêu / Đối tượng</th><th>Giá trị</th><th>Ngưỡng / Ref</th><th>Δ / util</th><th>Status</th><th>Ghi chú</th></tr></thead>
        <tbody>%s</tbody>
      </table>
    </div>
    <p class="toolbar-note" id="%s-feed-preview" data-fd-feed="modal"><strong>Main sẽ đọc:</strong> %s</p>
  </div>
</div>
""" % (fin, parent, p.get("parent_spa", ""), role, fin, title, title, p["source"], p["asOf"], fin.lower(), fin.lower(), fin.lower(), rows, fin.lower(), p["feed"])

def result_html(fin, parent, role, title, p):
  kpis = "".join(
    '<div class="kpi"><div class="lbl">%s</div><div class="val">%s</div><div class="delta">ngưỡng %s</div></div>' % k
    for k in p["kpis"]
  )
  return """<div class="fd-screen-detail fd-screen-detail--modal" data-fin="%s" data-surface="modal" data-parent-fin="%s" data-parent-spa="%s" data-modal-role="%s" data-fd-feature="modal-live">
  <header class="fd-screen-detail__head">
    <p class="fd-screen-detail__kicker">%s · Kết quả</p>
    <h2 class="fd-screen-detail__title">%s</h2>
  </header>
  <div class="fd-mflow__live fd-screen-detail__body" data-fd-modal-body>
    <div class="kpis">%s</div>
    <p class="toolbar-note" id="%s-feed-preview"><strong>Trả lời câu hỏi L1:</strong> %s</p>
    <p class="toolbar-note">Minh họa · đóng modal → Position/Focus Main giữ số trên.</p>
    <span id="%s-status" class="badge badge-muted" style="display:none"></span>
  </div>
</div>
""" % (fin, parent, p.get("parent_spa", ""), role, fin, title, kpis, fin.lower(), p["feed"], fin.lower())

def sim_html(fin, parent, role, title, p):
  sliders = "".join(
    '<div class="field"><label>%s</label><input type="range" min="0" max="100" value="40" data-sim-key="%s" id="%s-s%d" /><span class="val" data-sim-out>%s → %s</span></div>' % (
      s[0], s[0], fin.lower(), i, s[1], s[2]
    ) for i, s in enumerate(p["sliders"])
  )
  return """<div class="fd-screen-detail fd-screen-detail--modal" data-fin="%s" data-surface="modal" data-parent-fin="%s" data-parent-spa="%s" data-modal-role="%s" data-fd-feature="modal-live">
  <header class="fd-screen-detail__head">
    <p class="fd-screen-detail__kicker">%s · Sim</p>
    <h2 class="fd-screen-detail__title">%s</h2>
  </header>
  <div class="fd-mflow__live fd-screen-detail__body" data-fd-modal-body>
    <p class="banner-warn">%s</p>
    <div class="form-grid" id="%s-sim-form">%s</div>
    <p class="toolbar-note" id="%s-feed-preview"><strong>Preview impact:</strong> kéo thanh → cập nhật live (không ghi TruthStore).</p>
    <div class="btn-row"><button type="button" class="btn btn-primary" id="%s-sim-apply">Áp dụng nháp Sim</button>
    <span id="%s-status" class="badge badge-muted" style="display:none"></span></div>
  </div>
</div>
""" % (fin, parent, p.get("parent_spa", ""), role, fin, title, p["note"], fin.lower(), sliders, fin.lower(), fin.lower(), fin.lower())

def js_evidence(fin):
  id_ = fin.lower()
  return """/* %s — modal evidence live filter */
(function () {
  "use strict";
  var root = document.querySelector('[data-fin="%s"]');
  if (!root) return;
  var filter = document.getElementById("%s-filter");
  var status = document.getElementById("%s-status");
  var table = document.getElementById("%s-table");
  function flash(m) {
    if (!status) return;
    status.textContent = m; status.style.display = "inline-block";
    clearTimeout(flash._t); flash._t = setTimeout(function () { status.style.display = "none"; }, 2500);
  }
  function apply() {
    if (!table || !filter) return;
    var v = filter.value;
    table.querySelectorAll("tbody tr").forEach(function (tr) {
      var st = (tr.getAttribute("data-status") || "").toLowerCase();
      var warn = /warn|vượt|watch/.test(st);
      var show = v === "all" || (v === "warn" && warn) || (v === "ok" && !warn);
      tr.style.display = show ? "" : "none";
      tr.classList.toggle("dd-row--focus", show && warn && v === "warn");
    });
    flash("Lọc evidence: " + v);
  }
  if (filter) filter.addEventListener("change", apply);
})();
""" % (fin, fin, id_, id_, id_)

def js_sim(fin):
  id_ = fin.lower()
  return """/* %s — modal sim live preview · no TruthStore */
(function () {
  "use strict";
  var root = document.querySelector('[data-fin="%s"]');
  if (!root) return;
  var preview = document.getElementById("%s-feed-preview");
  var status = document.getElementById("%s-status");
  var applyBtn = document.getElementById("%s-sim-apply");
  function flash(m) {
    if (!status) return;
    status.textContent = m; status.style.display = "inline-block";
    clearTimeout(flash._t); flash._t = setTimeout(function () { status.style.display = "none"; }, 2500);
  }
  function update() {
    var bits = [];
    root.querySelectorAll("[data-sim-key]").forEach(function (el) {
      bits.push(el.getAttribute("data-sim-key") + "=" + el.value);
    });
    if (preview) preview.innerHTML = "<strong>Preview impact (draft):</strong> " + bits.join(" · ") + " — không CERT.";
  }
  root.querySelectorAll("[data-sim-key]").forEach(function (el) {
    el.addEventListener("input", update);
  });
  if (applyBtn) applyBtn.addEventListener("click", function () {
    update();
    flash("✓ Sim nháp áp dụng minh họa — không TruthStore");
  });
  update();
})();
""" % (fin, fin, id_, id_, id_)

def js_result(fin):
  id_ = fin.lower()
  return """/* %s — modal result KPI highlight */
(function () {
  "use strict";
  var root = document.querySelector('[data-fin="%s"]');
  if (!root) return;
  var status = document.getElementById("%s-status");
  function flash(m) {
    if (!status) return;
    status.textContent = m; status.style.display = "inline-block";
    clearTimeout(flash._t); flash._t = setTimeout(function () { status.style.display = "none"; }, 2500);
  }
  root.querySelectorAll(".kpi").forEach(function (kpi) {
    kpi.style.cursor = "pointer";
    kpi.addEventListener("click", function () {
      root.querySelectorAll(".kpi").forEach(function (k) { k.classList.remove("dd-row--focus"); });
      kpi.classList.add("dd-row--focus");
      var lbl = (kpi.querySelector(".lbl") || {}).textContent || "KPI";
      flash("Đọc KPI: " + lbl);
    });
  });
})();
""" % (fin, fin, id_)

def guide_html(fin, parent, role, title, p):
  steps = "".join(
    '<li class="fd-guide-step" data-step="%d"><strong>Bước %d.</strong> %s</li>' % (i + 1, i + 1, s)
    for i, s in enumerate(p["steps"])
  )
  return """<div class="fd-screen-detail fd-screen-detail--modal" data-fin="%s" data-surface="modal" data-parent-fin="%s" data-parent-spa="%s" data-modal-role="%s" data-fd-feature="modal-live">
  <header class="fd-screen-detail__head">
    <p class="fd-screen-detail__kicker">%s · Hướng dẫn · Nguồn</p>
    <h2 class="fd-screen-detail__title">%s</h2>
  </header>
  <div class="fd-mflow__live fd-screen-detail__body" data-fd-modal-body>
    <p class="toolbar-note"><span class="badge badge-source" data-fd-source-chip>%s</span> · asOf <span data-fd-asof>%s</span> · Lưu nháp/Sim ≠ CERT</p>
    <ol class="fd-guide-steps" id="%s-steps">%s</ol>
    <p class="toolbar-note" id="%s-feed-preview"><strong>Đọc L1:</strong> %s</p>
    <div class="btn-row"><span id="%s-status" class="badge badge-muted" style="display:none"></span></div>
  </div>
</div>
""" % (fin, parent, p.get("parent_spa", ""), role, fin, title, p["source"], p["asOf"], fin.lower(), steps, fin.lower(), p["feed"], fin.lower())

def js_guide(fin):
  id_ = fin.lower()
  return """/* %s — modal guide step highlight */
(function () {
  "use strict";
  var root = document.querySelector('[data-fin="%s"]');
  if (!root) return;
  var status = document.getElementById("%s-status");
  function flash(m) {
    if (!status) return;
    status.textContent = m; status.style.display = "inline-block";
    clearTimeout(flash._t); flash._t = setTimeout(function () { status.style.display = "none"; }, 2500);
  }
  root.querySelectorAll(".fd-guide-step").forEach(function (li) {
    li.style.cursor = "pointer";
    li.addEventListener("click", function () {
      root.querySelectorAll(".fd-guide-step").forEach(function (x) { x.classList.remove("dd-row--focus"); });
      li.classList.add("dd-row--focus");
      flash("Bước " + (li.getAttribute("data-step") || "?") + " — đóng modal → thao tác trên L1");
    });
  });
})();
""" % (fin, fin, id_)

def doc_append(fin, parent_spa, role, title, kind):
  path = os.path.join(ROOT, fin, fin + "-doc.md")
  block = """

## DATA_FLOW
role: modal · parent_main: %s · kind: %s  
inputs: Main Position fields + SET feed thresholds · transforms: filter/sort evidence · outputs: answers L1 question / sim draft

## FEATURE_DETAIL
- **role:** modal · **parent_main:** %s
- **name:** %s
- **representation:** table|kpi|sim-controls
- **live_effect:** filter rows / sim slider → preview (no TruthStore)
- **interaction_loop:** 1) Open modal 2) Filter or drag 3) Preview updates 4) Close → Main consistent
- **source_fixture:** paired SET/MAIN numbers (asOf stamped)
""" % (parent_spa, kind, parent_spa, title)
  if os.path.exists(path):
    t = open(path, encoding="utf-8").read()
    if "FEATURE_DETAIL" not in t:
      open(path, "w", encoding="utf-8").write(t + block)

def write_specs(specs):
  for fin, parent_spa, parent_fin, role, title, payload in specs:
    payload = dict(payload)
    payload["parent_spa"] = parent_spa
    d = os.path.join(ROOT, fin)
    os.makedirs(d, exist_ok=True)
    kind = payload["kind"]
    if kind == "evidence":
      html = evidence_html(fin, parent_fin, role, title, payload)
      js = js_evidence(fin)
    elif kind == "sim":
      html = sim_html(fin, parent_fin, role, title, payload)
      js = js_sim(fin)
    elif kind == "guide":
      html = guide_html(fin, parent_fin, role, title, payload)
      js = js_guide(fin)
    else:
      html = result_html(fin, parent_fin, role, title, payload)
      js = js_result(fin)
    open(os.path.join(d, "section.html"), "w", encoding="utf-8").write(html)
    open(os.path.join(d, "screen.js"), "w", encoding="utf-8").write(js)
    doc_append(fin, parent_spa, role, title, kind)
    print("wrote", fin, kind)

def main():
  import sys
  mode = (sys.argv[1] if len(sys.argv) > 1 else "remaining").lower()
  if mode == "all":
    specs = SPECS + REMAINING_SPECS
  elif mode == "priority":
    specs = SPECS
  else:
    specs = REMAINING_SPECS
  write_specs(specs)
  print("done", len(specs))

if __name__ == "__main__":
  main()
