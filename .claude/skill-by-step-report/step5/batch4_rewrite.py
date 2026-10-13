# -*- coding: utf-8 -*-
"""Batch 4: rewrite §4.3 Wireframe for all screens — standardized fake layout."""

import os, re

# ============================================================
# Screen definitions: (path, new_43_content)
# ============================================================

SCREENS = {}

# ============================================================
# APA-001: enhance existing (add bucket stack, chart legend, more annotations)
# ============================================================
SCREENS['APA/001'] = (
    '.claude/screens/APA/001/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Xuất Excel]  [Lọc quá hạn]  [? DSO]  [Mở DATA-04]  [→ CF-02 thu]        │
├─ Z-WORK L0 ────────────────────────────────────────────────────────────────┤
│ asOf: [30/06/2026 ▼]   Mode: [RANGE 24M ▼]   Dải DSO: [24 tháng ▼]       │
│         [Stale ▲]  ← red badge: dữ liệu cũ > 30 ngày (BR-APA-001-11)     │
│                                                                              │
│ KPI: [Tổng PT: 1.234 Tỷ] [Tỷ lệ quá hạn: 23%] [DSO: 45 ngày] [CCC: 67] │
│      └─ Stacked bucket %: [████████████████████░░░░] 77% trong hạn          │
│                                                                              │
│ Chips: [Tất cả 128] [Trong hạn 98] [1–30 18] [31–60 8] [61–90 3] [>90 1] │
│        ↑ active chip = blue/bold highlight                                      │
├─ Z-WORK L1 ────────────────────────────────────────────────────────────────┤
│ Aging Grid (Primary — scroll ngang nếu > 20 cột)                               │
│ ┌─ TABLE ────────────────────────────────────────────────────────────────┐    │
│ │ KH       │ HĐ     │ Ngày PH  │ Hạn    │ Còn nợ    │ dpd │ Bucket  │ %HM│
│ │──────────┼────────┼──────────┼─────────┼────────────┼─────┼─────────┼────┤
│ │ Cty A    │ INV-001│ 01/05/26 │ 31/05/26│ 500.000.000│  30 │ PD1_30  │ 45%│
│ │ Cty B    │ INV-002│ 15/04/26 │ 15/05/26│ 300.000.000│  46 │ PD31_60  │120%│ 🔴
│ │ Cty C    │ INV-003│ 28/02/26 │ 30/04/26│ 800.000.000│  91 │ PD90P    │250%│ 🔴
│ │ Cty D    │ INV-004│ 10/05/26 │ 10/06/26│ 200.000.000│   0 │ CURRENT │ 22%│
│ └───────────────────────────────────────────────────────────────────────────┘    │
│ 🔴 = %HM ≥ 100% → row highlight red (BR-APA-006)                              │
│ Bucket dạng chip: CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P              │
│ dpd = daysPastDue (số ngày quá hạn tính từ due_date)                       │
├─ Z-WORK L2 ────────────────────────────────────────────────────────────────┤
│ ┌─ DSO 24M Table ─────────────────┐  ┌─ Stacked 5-Bucket Aging Chart ──┐    │
│ │ Kỳ      │ DSO │ ΔQoQ │ YoY │CERT│  │ █ Current █ PD1_30           │    │
│ │─────────┼─────┼──────┼─────┼────│  │ █ PD31_60 █ PD61_90 █ PD90P │    │
│ │ 2025-Q2 │  45 │  +2  │ -1  │ ✅ │  │                               │    │
│ │ 2025-Q3 │  47 │  +2  │  0  │ ✅ │  │ - - - DSO line (red) - - - - │    │
│ │ 2025-Q4 │  52 │  +5  │ +2  │ ⏳ │  │                               │    │
│ └──────────────────────────────↑───┘  └───────────────────────────────────┘    │
│ ⏳ = draft (chưa CERT) · ✅ = CERT OK · table có ΔQoQ% + ΔYoY% + CERT col   │
│ Chart: stacked bar 5 bucket % + DSO line overlay. Click row → drill filter.    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 row = `%HM ≥ 100%` (over-limit, BR-APA-006) — highlight entire row red
- 🔴 KPI = value > threshold (so hạn cao)
- ✅ badge = CERT OK period (GOV-001 certified)
- ⏳ badge = draft period (chưa CERT, amber)
- Stale ▲ badge = dữ liệu cũ > staleDays threshold (BR-APA-001-11)
- Chip active = blue/bold; count in chip = số invoice
- Bucket dạng: CURRENT ≤ 0d, PD1_30 1–30d, PD31_60 31–60d, PD61_90 61–90d, PD90P ≥ 91d
- Grid dpd = daysPastDue = (asOf date − invoice due_date); negative = trong hạn

"""
)

# ============================================================
# CFN-001: complete rewrite — had only text, no sample data
# ============================================================
SCREENS['CFN/001'] = (
    '.claude/screens/CFN/001/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-B / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [→ TS Hub]  [Xuất Excel]  [? Explain]  [→ BCTC kỳ]                        │
│ [Dupont ROE ▼] [ROIC/Kinh tế]  ·  Ky: [2025-Q1 → 2026-Q2 ▼]  [Chỉ CERT ☑] │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ ROE kỳ cuối │ ΔQoQ      │ ΔYoY      │ CAGR 3Y   │ WACC    │ Economic Spread │
│    18.5%    │   +2.3%   │   +1.8%   │   12.4%   │  10.2%  │    +8.3%      │
│    ↑ bold   │ 🟡 nếu │ ✅/🔴 │ ✅/🔴 │ readonly │ ✅ > 0  │
│              │   < 0%   │  so với   │  so với   │ (CFN-101)│ (= ROIC−WACC)│
│              │           │  cùng Q    │  3Y trước │          │               │
│              │           │  năm trước │            │          │               │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ Tab1: Dupont ROE  │ Tab2: ROIC/Kinh tế                                       │
│                                                                              │
│ ┌─ Dupont Tree (Tab1) ──────────────────────────────────────────────────┐    │
│ │  ROE = 18.5%                                                            │    │
│ │  ├── Biên LN ròng (NPM)  = 12.3%  ← ┬── #22 (Doanh thu thuần)      │    │
│ │  │                              │      └── #23–25 (LNST)              │    │
│ │  ├── Vòng quay TS (AT)       = 1.50x ← #26 (Tổng TS bình quân)      │    │
│ │  └── Đòn bẩy (EM)            = 1.00x ← #29 (Vốn CSH)                │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ BẢNG đa kỳ (Tab1) ────────────────────────────────────────────────────┐    │
│ │ Chỉ tiêu      │ 25-Q1  │ 25-Q2  │ 25-Q3  │ 25-Q4  │ 26-Q1  │ 26-Q2 │ CERT│
│ │───────────────┼─────────┼─────────┼─────────┼─────────┼─────────┼──────┼─────┤
│ │ ROE           │  15.2%  │  16.8%  │  17.5%  │  18.1%  │  18.3%  │ 18.5%│  ✅ │
│ │ ΔQoQ          │   —     │  +1.6%  │  +0.7%  │  +0.6%  │  +0.2%  │ +2.3%│     │
│ │ ΔYoY          │   —     │   —     │  +1.8%  │  +2.4%  │  +3.1%  │ +3.3%│     │
│ │ Bien LN ròng  │  11.5%  │  12.0%  │  12.2%  │  12.3%  │  12.3%  │ 12.3%│     │
│ │ Vòng quay TS  │  1.32x  │  1.40x  │  1.43x  │  1.48x  │  1.49x  │ 1.50x│     │
│ │ Đòn bẩy       │  1.00x  │  1.00x  │  1.00x  │  1.00x  │  1.00x  │ 1.00x│     │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ 🔴 ΔQoQ/ΔYoY < 0% · 🟡 Δ% 0–2% · ✅ Δ% > 2% · ⏳ = draft (chưa CERT)     │
│ CERT col: ✅/⏳ per cell (GOV-001) · Δ col = tô màu heatmap                │
│                                                                              │
│ ┌─ CHART (inline Tab1) ──────────────────────────────────────────────────┐    │
│ │ Line: ROE + 3 nhân tố (NPM · AT · EM) over 8Q · right Y = %         │    │
│ │ Click row trong bảng → highlight series tương ứng trong chart           │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB2: ROIC / Kinh tế ────────────────────────────────────────────────┐    │
│ │ ROIC #234 │ Spread (ROIC−WACC) #233 │ EVA #141 │ WACC #88 (CFN-101)    │    │
│ │   22.7%    │         +12.5%            │ +8.2 Tỷ  │     10.2%           │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 ΔQoQ/ΔYoY < 0% → cell/tick red (BR-CFN-001-06)
- 🟡 Δ% 0–2% → cell/tick amber/yellow
- ✅ Δ% > 2% → cell/tick green
- ⏳ = draft period chưa CERT → ⏳ badge (amber)
- ✅ = CERT OK → ✅ badge (green checkmark)
- Economic Spread = ROIC − WACC; ✅ nếu > 0, 🔴 nếu < 0
- Chart brush: chọn range trong chart → bảng filter theo kỳ đó
- Tab2 ROIC/Kinh tế: ROIC = #234, Spread = #233, EVA = #141, WACC = #88

"""
)

# ============================================================
# CFN-004: complete rewrite — text only → ASCII
# ============================================================
SCREENS['CFN/004'] = (
    '.claude/screens/CFN/004/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-B / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [WC what-if ▼] [Cơ cấu vốn / APV]  ·  [Chạy]  [Lưu kế hoạch]  [So sánh]  │
│                                              [? FORM #n]  [Xuất PDF]          │
├─ Z-WORK Tab1: WC What-If ────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ KPI RESULT ─────────────────────────────────────────────────────────┐       │
│ │ ROE           │ Economic Spread │ WACC (CFN-101) │ FCFE yield  │ NPV    │    │
│ │   18.5%       │     +8.3%      │     10.2%       │   +5.2%    │+125 Tỷ│    │
│ │ (auto-compute) │  (ROIC−WACC)   │   (readonly)    │             │ ✅ > 0 │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SLIDER PANEL (left) ─────────────┐  ┌─ FCFE CHART (right) ────────────┐    │
│ │ DSO: [────●───────────] +15 ngày │  │ Line: FCFE over horizon        │    │
│ │     baseline 45 → sim 60 ngày     │  │ Dashed: baseline              │    │
│ │ DPO: [───────●────────]  +5 ngày │  │ Solid:  scenario             │    │
│ │     baseline 30 → sim 35 ngày     │  │                               │    │
│ │ Leverage: [────────●────]   0.45   │  │ X: Year 1..5  Y: Tỷ VND      │    │
│ │     range [0, 0.80] (quy tắc 8b.1)│  │                               │    │
│ │                                    │  │                               │    │
│ │ Revenue growth: [─────●─────]  -5% │  │                               │    │
│ │     range [-0.50, 0] (BR-CFN-004) │  │                               │    │
│ └────────────────────────────────────┘  └───────────────────────────────┘    │
│                                                                              │
│ ┌─ SENSITIVITY HEATMAP ──────────────────────────────────────────────────┐    │
│ │         │  DSO −15  │ DSO 0  │ DSO +15  │ DSO +30 │                  │    │
│ │ DPO −15 │  +180 Tỷ │ +145 Tỷ│  +110 Tỷ │  +75 Tỷ│                  │    │
│ │ DPO 0   │  +155 Tỷ │ +125 Tỷ│   +95 Tỷ │  +65 Tỷ│ 🔴 < 0          │    │
│ │ DPO +15 │  +130 Tỷ │ +105 Tỷ│   +80 Tỷ  │  +55 Tỷ│                  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│ 🔴 NPV < 0 → cell red (reject project per BR-CFN-004-02)                    │
│ Click heatmap cell → sliders snap to that combination                      │
│                                                                              │
│ Gợi ý VN bullet list:                                                       │
│ • Tăng DPO thêm 15 ngày → cải thiện FCFE +95 Tỷ                          │
│ • Kết hợp DSO −15 + DPO +15 → FCFE tối ưu +180 Tỷ                        │
│                                                                              │
├─ Z-WORK Tab2: Cơ cấu vốn / APV ─────────────────────────────────────────────┤
│                                                                              │
│ ┌─ SCENARIO INPUT ────────────────────┐  ┌─ DEBT PATH CHART ──────────────┐    │
│ │ EBIT stress: [______] %            │  │ Line: Debt balance over 5Y    │    │
│ │ (range: −50% to 0%, BR-CFN-004-03)│  │ Stacked: Senior / Sub / KTV  │    │
│ │ Scenario: [Cơ sở ▼]               │  │                               │    │
│ │   [Cơ sở] [Kịch bản 1] [Kịch bản 2]│ │                               │    │
│ └────────────────────────────────────┘  └───────────────────────────────┘    │
│                                                                              │
│ ┌─ COMPARISON TABLE ────────────────────────────────────────────────────┐    │
│ │ Chỉ tiêu      │ Cơ sở  │ Kịch bản 1 │ Kịch bản 2 │ Đã lưu      │    │
│ │────────────────┼─────────┼─────────────┼─────────────┼─────────────┤    │
│ │ NPV            │ +125 Tỷ │  +95 Tỷ    │  +55 Tỷ    │   —         │    │
│ │ IRR            │  18.5%  │   15.2%    │   12.1%    │   —         │    │
│ │ Max APV #493  │  +200 Tỷ│  +155 Tỷ   │  +110 Tỷ   │   —         │    │
│ │ Debt/Equity    │   0.45  │    0.60    │    0.80    │   —         │    │
│ │ WACC           │  10.2%  │   11.5%    │   12.8%    │   —         │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│ ⏳ row = saved version chưa chạy lại · ✅ row = active run               │
│ NPV > 0 = ✅ green (chấp nhận dự án) · NPV < 0 = 🔴 red (BR-CFN-004-02) │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 NPV < 0 → heatmap cell / NPV row red (reject per BR-CFN-004-02)
- ✅ NPV > 0 → green (accept project)
- ⏳ = draft/saved version chưa active
- Slider snap: click heatmap → sliders animate to that DSO/DPO combination
- WACC readonly from CFN-101 (GOV-001 certified)
- IRR solved by Newton-Raphson iteration (BR-CFN-004-04)

"""
)

# ============================================================
# PFL-002: enhance — already has ASCII, add performance tab detail
# ============================================================
SCREENS['PFL/002'] = (
    '.claude/screens/PFL/002/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Về danh sách]  "Danh mục chính"           [Sửa]  [Xóa]  [Xuất Excel]  │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ [Tổng NAV: 10.234 Tỷ] [Lãi/Lỗ: +1.823 Tỷ] [Tổng lợi nhuận: +18.5%]      │
│ NAV = Σ(qty × currentPrice) · P&L = NAV − CostBasis                         │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ [Tổng quan ▼] │ [Vị thế] │ [Giao dịch] │ [Phân bổ]        ← tab bar       │
│                                                                              │
│ ┌─ TAB: TỔNG QUAN (default) ────────────────────────────────────────────┐    │
│ │                                                                              │
│ │ KPI strip: [Total Return +18.5%] [YTD +8.2%] [1Y +15.3%] [3Y CAGR 12.4%]│    │
│ │            [Alpha +2.35%] [Beta 1.24] [Sharpe 1.45] [Max DD -12.5%]    │    │
│ │                                                                              │
│ │ Period: [1W] [1M] [3M] [6M] [1Y ▼] [3Y] [All]  ← radio chips            │    │
│ │         ↑ active = blue · benchmark VN-Index                              │    │
│ │                                                                              │
│ │ ┌─ LINE CHART (60% height) ──────────────────────────────────────────┐  │    │
│ │ │ Portfolio value (solid blue) vs VN-Index (dashed gray) normalized   │  │    │
│ │ │ X: Date range  Y: Normalized (base=100)                            │  │    │
│ │ │ Tooltip on hover: Date │ Portfolio │ Benchmark │ Alpha             │  │    │
│ │ └─────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │
│ │ Recent Activity (last 5):                                                  │    │
│ │ │ Ngày       │ Loại  │ Mã    │ SL    │ Giá       │ Giá trị   │ Trạng thái│
│ │ │ 19/09/2026 │ Mua   │ VNM   │  100  │  85.000   │  8.5M     │ Đã khớp   ││
│ │ │ 18/09/2026 │ Bán   │ FPT   │   50  │ 120.000   │  6.0M     │ Đã khớp   ││
│ │ │ [Xem tất cả →]                                                        │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: VỊ THẾ (→ PFL-002c) ────────────────────────────────────────────┐    │
│ │ [Tổng quan ▼] │ [Vị thế ✓] │ [Giao dịch] │ [Phân bổ]                │    │
│ │                                                                              │
│ │ Positions table:                                                           │    │
│ │ │ Mã │ Tên      │ KL    │ Giá TB │ Giá hiện tại │ Giá trị │ Lãi/Lỗ │%│    │
│ │ │────┼──────────┼───────┼─────────┼──────────────┼─────────┼─────────┼──│    │
│ │ │VNM │ Vinamilk │ 1.000 │ 82.000  │      85.000  │ 85.0M   │ +3.0M  │+3.7%│    │
│ │ │FPT │ FPT Corp │   500 │110.000   │     120.000  │ 60.0M   │ +5.0M  │+9.1%│🔴│    │
│ │ │VHM │ Vinhomes │ 2.000 │ 38.000   │      35.000  │ 70.0M   │ -6.0M  │-7.9%│🔴│    │
│ │ 🔴 = P&L < −5% (vị thế thua lỗ nặng)                                    │    │
│ │ [+] Thêm Position  ← PRI button top-right of table                        │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: GIAO DỊCH (→ PFL-002d) ──────────────────────────────────────────┐    │
│ │ [Tất cả ▼] filter chips: [All] [Mua] [Bán] [Cổ tức] [Phí]              │    │
│ │ Transactions table: date, type, symbol, qty, price, value, status        │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: PHÂN BỔ ───────────────────────────────────────────────────────┐    │
│ │ [Pie ▼] [Bar] chart toggle  · Sector / Asset Class / Security          │    │
│ │                                                                              │
│ │ Allocation table:                                                          │    │
│ │ │ Category    │ Current% │ Target% │ Drift │ Giá trị │ Count │           │    │
│ │ │─────────────┼──────────┼─────────┼───────┼──────────┼───────┤           │    │
│ │ │ Financial   │   25.3%  │  20.0%  │ +5.3% │  2.53B   │    5  │ 🟡     │    │
│ │ │ Real Estate │   15.0%  │  20.0%  │ -5.0% │  1.50B   │    3  │         │    │
│ │ │ Consumer    │   20.0%  │  20.0%  │  0.0% │  2.00B   │    4  │ ✅     │    │
│ │ 🟡 Drift > threshold (ANL-002 → Rebalance trigger)                        │    │
│ │ [↺ Rebalance → ANL-002]  ← shown when Σ|drift| > 10%                  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 P&L < −5% → value column red
- 🟡 Drift > threshold → row amber (ANL-002 rebalance alert per drift formula)
- ✅ Drift within ±threshold → green
- NAV = Σ(qty × currentPrice) · CostBasis = Σ(qty × avgCost)
- Period chips: active = blue background
- Chart: hover tooltip → date + Portfolio + Benchmark + Alpha per BC-15
- PFL-002a inline for Tổng quan; child screens PFL-002c/d for Vị thế/Giao dịch

"""
)

# ============================================================
# ORD-001: enhance — add status badges, order type color
# ============================================================
SCREENS['ORD/001'] = (
    '.claude/screens/ORD/001/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D1 — List density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Quay lại]  "Lệnh"              [Mua]  [Bán]  [+ Lệnh mới]                 │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ Trạng thái [Tất cả ▼]   Từ ngày [__]   Đến ngày [__]   [Tìm kiếm]       │
│ Filter: Mã CK [________]                                                  │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ ┌─ ORDERS TABLE ───────────────────────────────────────────────────────────┐    │
│ │ Ngày        │ Mã CK │ Tên       │ Loại │ SL    │ Giá      │ Thành tiền  │Trạng thái│ Hành động│
│ │─────────────┼───────┼────────────┼──────┼───────┼──────────┼─────────────┼───────────┼──────────┤
│ │ 19/09/2026 │ VNM   │ Vinamilk   │ Mua  │  100  │  85.000  │   8.500.000 │ Đã khớp  │           │
│ │ 18/09/2026 │ FPT   │ FPT Corp   │ Bán  │   50  │ 120.000  │   6.000.000 │ Đã khớp  │           │
│ │ 18/09/2026 │ VHM   │ Vinhomes   │ Mua  │  200  │  38.000  │   7.600.000 │ Chờ khớp │[Hủy lệnh]│⏳│
│ │ 17/09/2026 │ VCB   │ Vietcombank│ Mua  │   30  │  95.000  │   2.850.000 │ Hủy lệnh │           │🔴│
│ │ 17/09/2026 │ VNM   │ Vinamilk   │ Mua  │   50  │  84.500  │   4.225.000 │ Khớp 1 phần│         │⚠│
│ └───────────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ 🔴 = Hủy lệnh (rejected/cancelled)                                         │
│ ⏳ = Chờ khớp (pending/open) → [Hủy lệnh] visible; click → ORD-002        │
│ ⚠ = Khớp 1 phần (partial fill) → qty khớp < qty đặt                       │
│ ✅ = Đã khớp (filled) → no row action                                       │
│                                                                              │
│ [◄ 1] [2] [3] [►]   ← pagination · 20 rows/page · Tổng: 47 lệnh          │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 = Hủy lệnh / Rejected / Cancelled (OrderStatus REJECTED/CANCELLED)
- ⏳ = Chờ khớp (pending/open) → [Hủy lệnh] button visible
- ⚠ = Khớp 1 phần (partial fill) → show qty filled vs ordered
- ✅ = Đã khớp (FILLED) → no action button
- Màu row: 🔴 row = red background tint · ⏳ row = amber tint
- Click row → navigate to ORD-002 detail
- Notional = price × quantity; must ≤ Available cash balance (BR-ORD-001-04)
- Available balance shown in Z-SUB filter bar (PortfolioAvailableCashVO)

"""
)

# ============================================================
# TSX-002: enhance — already has ASCII, add CERT detail, drill behavior
# ============================================================
SCREENS['TSX/002'] = (
    '.claude/screens/TSX/002/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-B / D1 — Analysis density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Pack: [Sinh lời ▼]  ·  Grain: [Quý ▼]  ·  Dải: [2021-Q1 → 2026-Q2 ▼]      │
│ ☑ Heatmap Δ%  [Xuất Excel]  [Lưu preset → TSX-101]                          │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ HEATMAP TABLE (scroll ngang, max 60 cột = TSX-102 horizon) ──────────┐    │
│ │              │ 21Q1  │ 21Q2  │ 21Q3  │ ... │ 26Q1  │ 26Q2  │ CERT       │    │
│ │──────────────┼────────┼────────┼────────┼───────┼────────┼─────────┼─────────┤    │
│ │ ROE         │  15.2% │  16.8% │  17.5% │       │  18.3% │  18.5%  │ ✅✅    │    │
│ │ ΔQoQ (row)  │   —    │  +1.6% │  +0.7% │       │  +0.2% │  +2.3%  │         │    │
│ │ Biên LN ròng│  11.5% │  12.0% │  12.2% │       │  12.3% │  12.3%  │ ✅✅    │    │
│ │ Vòng quay TS│  1.32x │  1.40x │  1.43x │       │  1.49x │  1.50x  │ ✅      │    │
│ │ DSO         │     42  │     40  │     38  │       │     39  │     38  │ ✅      │    │
│ │ CCC         │     —   │     35  │     33  │       │     32  │     30  │ ⏳      │    │
│ │             │        │        │        │       │        │        │          │    │
│ │             │  red   │ yellow │ green  │ gray  │ green  │  green  │          │    │
│ │             │  < 0%  │ 0–5%   │ > 5%   │ gap   │ > 5%   │  > 5%   │          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ 🔴 cell = ΔQoQ < 0%  ·  🟡 cell = 0–5%  ·  ✅ cell = > 5%  ·  ⬜ cell = gap│    │
│ — = thiếu dữ liệu (period not in DAT spine, TSX-102 rule)                    │
│ CERT col: ✅ = all certified · ⏳ = some draft · 🔴 = majority draft           │
│ Heatmap Δ% = (current − prev) / |prev| × 100 per BC-5                        │
│                                                                              │
│ ┌─ LEGEND ──────────────────────────────────────────────────────────────┐    │
│ │ Δ% color:  [███ red] < 0%   [███ yellow] 0–5%   [███ green] > 5%        │    │
│ │ Intensity: màu đậm hơn = |Δ%| lớn hơn (BR-TSX-002)                     │    │
│ │ Row click → drill to TSX-001 chart (ANL-001 time series)                  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ⏳ = draft period chưa CERT (GOV-001)                                        │
│ Scroll ngang: tất cả periods trong TSX-102 horizon · sticky: first 2 cols    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 ΔQoQ < 0% → cell red
- 🟡 ΔQoQ 0–5% → cell yellow
- ✅ ΔQoQ > 5% → cell green
- ⬜ = gap (period not on spine) → gray/hatched cell, click → TSX-003
- — = missing value (DIO N/A if no inventory data)
- CERT col: ✅ all periods CERT · ⏳ some draft · 🔴 majority draft
- Row click → opens TSX-001 chart for that metric (ANL-001 drill-down)
- Heatmap is client-side overlay only — does not modify source data

"""
)

# ============================================================
# CAS-002: complete rewrite — text → ASCII
# ============================================================
SCREENS['CAS/002'] = (
    '.claude/screens/CAS/002/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-B / T2 / D1 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Chạy dự báo]  [Lưu phiên bản]  [Khóa]  [Mở khóa]  [So sánh]  [Xuất]  │
│ Ky: [Q3-2026 ▼]   Kịch bản: [Cơ sở ▼]   [So sánh ▼]                    │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                    │
│ │ So du dau ky │ Tong thu  │ Tong chi   │ So du cuoi ky │ Ngày cham nguong│ Tien thieu hut│
│ │   154.230 Tỷ│ +45.500 Tỷ│ -12.300 Tỷ │   187.430 Tỷ│   25/08/2026   │   -2.3 Tỷ   ││
│ │              │            │             │              │ ⏳ cham ngưỡng  │ 🔴 shortfall  ││
│ └──────────────────────────────────────────────────────────────────────────────┘    │
│ Ngưỡng an toàn: 50.000 Tỷ ← từ CAS-102 KichBan                             │
│                                                                              │
│ ⚠ ALERT BANNER (nếu cham nguong):                                            │
│ "Chạm ngưỡng: 25/08/2026 — thiếu hụt 2.3 Tỷ dong. Đóng tiền mặt thấp hơn   │
│  ngưỡng an toàn 50.000 Tỷ tại tuần 4."                                      │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Bang 13 tuan ▼] │ [Thuc te 12 thang] │ [Tom tat]          ← tab strip       │
│                                                                              │
│ ┌─ TAB: BẢNG 13 TUẦN (default) ────────────────────────────────────────┐    │
│ │ [Tat ca] [Co breach ▼] [Trong han] [Qua han]   ← filter chips            │    │
│ │                                                                              │    │
│ │ ┌─ 13-WEEK TABLE (nts-t-grid, full width) ──────────────────────────┐  │    │
│ │ │ Tuan │ Tu ngay  │ Den ngay  │   Thu    │   Chi    │ So du cuoi │ Trang thai │  │    │
│ │ │──────┼──────────┼───────────┼──────────┼──────────┼────────────┼────────────┤  │    │
│ │ │  W1  │ 01/07/26 │ 07/07/26 │ +45.500  │ -12.300  │  +187.430  │ Hoan thanh │  │    │
│ │ │  W2  │ 08/07/26 │ 14/07/26 │ +38.000  │ -15.000  │  +210.430  │ Hoan thanh │  │    │
│ │ │  W3  │ 15/07/26 │ 21/07/26 │ +50.000  │ -20.000  │  +240.430  │ 🔴 Breach │  │    │
│ │ │  W4  │ 22/07/26 │ 28/07/26 │ +42.000  │ -25.000  │  +257.430  │ 🔴 Breach │  │    │
│ │ │  W5  │ 29/07/26 │ 04/08/26 │ +40.000  │ -18.000  │  +279.430  │ Hoan thanh │  │    │
│ │ │ ...  │          │          │          │          │            │            │  │    │
│ │ └────────────────────────────────────────────────────────────────────────┘  │    │
│ │ 🔴 Breach = So du cuoi < Ngưỡng an toàn (50.000 Tỷ) per CAS-102 KichBan    │  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ 13-WEEK FORECAST CHART ──────────────────────────────────────────────┐    │
│ │ Line: So du cuoi ky (weekly closing balance)                             │    │
│ │ Line: Ngưỡng an toàn (horizontal reference, red dashed)                 │    │
│ │ Shaded red zone: breach area (below Ngưỡng an toàn)                     │    │
│ │ X-axis: Tuan 1..13  Y-axis: Tỷ đồng                                    │    │
│ │ Warning marker ● on breached weeks (W3, W4)                              │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Formula: ClosingBalance(w) = OpeningBalance(w) + Σ inflows(w) − Σ outflows(w) │
│ OpeningBalance(w=0) = SoDuDauKy (from CAS-001 opening balance)             │
│                                                                              │
│ ┌─ TAB: THỰC TẾ 12 THÁNG ──────────────────────────────────────────────┐    │
│ │ Read-only actual cash flow (from CAS-001 bank feed)                       │    │
│ │ Table: Month │ inflows │ outflows │ closing balance │ vs forecast delta     │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: TÓM TẮT ────────────────────────────────────────────────────────┐    │
│ │ KPI summary: Total inflows · Total outflows · Net cash · Avg weekly balance│    │
│ │ Mini chart: weekly cash flow bar + cumulative line                        │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Breach = ClosingBalance < NgưỡngAnToàn (from CAS-102 KichBan)
- ⏳ cham ngưỡng = ClosingBalance approaches NgưỡngAnToàn (within 10%)
- Alert banner = breach detected (CAS-002 NgàyChạmNgưỡng event)
- Filter chips: "Co breach" = rows where ClosingBalance < NgưỡngAnToàn
- Lock/Unlock: visible based on LockStatus (DA_KHOA vs DA_LUU per CAS-002 state)
- ForecastRun = immutable snapshot per execution (BR-CAS-002-01)

"""
)

# ============================================================
# CAS-003: enhance — already has ASCII, add more detail
# ============================================================
SCREENS['CAS/003'] = (
    '.claude/screens/CAS/003/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-B / T2 / D1 — Analysis density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Ky: [2021-Y ▼] → [2025-Y ▼]   Phuong phap: [TT ▼] [GT]   [RANGE 5Y ▼]  │
│ Che do KT: TT 99/2025 (readonly ← SET-SYS-01)                            │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ ViewMode: [RANGE 5Y ▼]  [2 cot]   ← toggle: RANGE_5Y / FILING_2COL       │
│                                                                              │
│ ┌─ RANGE_5Y VIEW ────────────────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ ┌─ B03 TABLE (rows × years) ────────────────────────────────────────┐  │    │
│ │ │ Chỉ tiêu           │ 2021  │ 2022  │ 2023  │ 2024  │ 2025  │ YoY │  │    │
│ │ │─────────────────────┼───────┼───────┼───────┼───────┼───────┼──────┤  │    │
│ │ │ I. Tiền đầu kỳ    │  120  │  145  │  138  │  152  │  165  │ +8.5%│  │    │
│ │ │ II. Thu tiền       │  580  │  620  │  650  │  690  │  720  │ +4.3%│  │    │
│ │ │ III. Chi tiền      │ -555  │ -627  │ -646  │ -680  │ -715  │ +5.1%│  │    │
│ │ │ IV. Tiền cuối kỳ  │  145  │  138  │  152  │  165  │  170  │ +3.0%│✅ │    │
│ │ │                     │       │       │       │       │       │       │  │    │
│ │ │ [⚠ 2022: missing half-year data — click to fill DATA-02/06]      │  │    │
│ │ └────────────────────────────────────────────────────────────────────────┘  │    │
│ │ ✅ = B03 ending cash matches CAS-001 closing balance (cross-check OK)     │  │    │
│ │ 🔴 YoY < 0% → red · 🟡 YoY 0–5% → amber · ✅ YoY > 5% → green          │  │    │
│ │                                                                              │  │    │
│ │ ┌─ LINE CHART: cf.b03.cash_end over 5Y ──────────────────────────────┐  │    │
│ │ │  Y: Tỷ đồng · X: Year · Tooltip: Year + cash_end + YoY%         │  │    │
│ │ └────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ ┌─ WATERFALL CHART (FILING_2COL only) ───────────────────────────────┐  │    │
│ │ │ Beginning → +inflows → -outflows → Ending                          │  │    │
│ │ └────────────────────────────────────────────────────────────────────────┘  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ FILING_2COL VIEW (toggle) ─────────────────────────────────────────────┐    │
│ │ Bảng B03 × 2 cot: Năm nay (2025) | Năm trước (2024) | Δ%               │    │
│ │ Same row structure as RANGE_5Y but horizontal comparison layout          │    │
│ │ Luôn render 2 cột + Δ% · PDF export always uses this view (BR-CAS-003)   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ [Tạo báo cáo]  [Xuất PDF]  [Đối chiếu CF-01]   ← Z-CMD action buttons   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 YoY < 0% → value red
- 🟡 YoY 0–5% → value amber
- ✅ YoY > 5% → value green
- ⚠ missing year badge = gap in 5Y range → click → DATA-02/06 (TSX-003)
- ✅ = B03 cash_end matches CAS-001 closing balance (cross-check BR-CAS-003-08)
- PDF always renders FILING_2COL regardless of UI ViewMode (BR-CAS-003-04)
- Che do KT label readonly từ SYS-101 (SET-SYS-01)
- TT = Tăng thuần / GT = Giảm tiến (PhuongPhap enum)

"""
)

# ============================================================
# FRM-001: enhance existing
# ============================================================
SCREENS['FRM/001'] = (
    '.claude/screens/FRM/001/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D1 — List density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Quay lai]  "Thu vien Cong thuc"          [Nhan ban]  [Dong bang]        │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ [Danh muc ▼] [BCTC & Ross] [Rui ro & von] [Tang truong] [Lo trinh]  ←tabs│
│ Tim kiem: [____________]   Trang thai: [Tat ca ▼]                           │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ ┌─ CATALOG GRID ───────────────────────────────────────────────────────────┐    │
│ │ #   │ Ten (VN)        │ Nhom      │ Trang thai   │ Phien ban │ [Xem] [Tinh] │    │
│ │─────┼─────────────────┼───────────┼──────────────┼───────────┼────────────┤    │
│ │ #30 │ ROE             │ BCTC & Ross│ Hoat dong   │  v1.0    │ [  ] [  ]     │    │
│ │ #45 │ D/E             │ BCTC & Ross│ Hoat dong   │  v1.0    │ [  ] [  ]     │    │
│ │ #22 │ Bien LN rong    │ BCTC & Ross│ Hoat dong   │  v1.2    │ [  ] [  ]     │ ✅ │    │
│ │ #88 │ WACC            │ Rui ro & von│ Dong bang   │  v1.0    │ [  ] [  ]     │ ⏳ │    │
│ │ #17 │ EBITDA margin   │ BCTC & Ross│ Hoat dong   │  v1.0    │ [  ] [  ]     │    │    │
│ └───────────────────────────────────────────────────────────────────────────────┘    │
│ ✅ = formula used by active screen (GOV-001 dependency)                         │
│ ⏳ = draft / deprecated (BR-FRM-001-05)                                       │
│                                                                              │
│ ┌─ DETAIL PANEL (click row to expand) ────────────────────────────────────┐    │
│ │ ROE (#30) · v1.0 · Nhom: BCTC & Ross                                    │    │
│ │────────────────────────────────────────────────────────────────────────────│    │
│ │ LaTeX: ROE = {NetIncome \\over ShareholdersEquity}                      │    │
│ │                                                                              │    │
│ │ Bien dong dau vao:                                                        │    │
│ │   • NetIncome (#31) — from BCTC B02 KQHĐKD                                │    │
│ │   • ShareholdersEquity (#50) — from BCTC B01 CDKT                         │    │
│ │                                                                              │    │
│ │ Vi du: NetIncome = 1.234 Tỷ / Equity = 6.678 Tỷ → ROE = 18.5%            │    │
│ │                                                                              │    │
│ │ Phu thuoc: #31 (NetIncome), #50 (Equity)                                  │    │
│ │ [Xem lo trinh →] [Tinh thu nghiem → FRM-002]                             │    │
│ └───────────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Catalog SSOT = fn-formula.md Python FormulaCatalog (#1-521)                   │
│ Status: ACTIVE = Hoat dong · DRAFT = Nhap · DEPRECATED = Dong bang (⏳)      │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ = formula used by ≥1 active screen (GOV-001 dependency graph)
- ⏳ = DRAFT / DEPRECATED → row amber tint
- 🔴 = formula has validation error → row red tint
- Click row → expand detail panel (inline accordion)
- [Xem] → open FRM-101 version history
- [Tính] → navigate to FRM-002 test environment
- LaTeX rendered inline (no image)
- Catalog SSOT: fn-formula.md Python FormulaCatalog

"""
)

# ============================================================
# Apply all §4.3 rewrites
# ============================================================
for key, (path, new_43) in SCREENS.items():
    with open(path, 'rb') as f:
        raw = f.read()

    # Find old §4.3 section
    for pat in [b'### 4.3 Wire', b'### 4.3 ASCII', b'### 4.3 wire']:
        idx43 = raw.find(pat)
        if idx43 >= 0:
            break

    if idx43 < 0:
        print(f'ERROR: no §4.3 in {key}')
        continue

    # Find end of §4.3 (next ## heading)
    next_heading = raw.find(b'\n## ', idx43 + 10)
    if next_heading < 0:
        next_heading = raw.find(b'\n### ', idx43 + 10)
    if next_heading < 0:
        next_heading = len(raw)

    # Replace
    new_section = new_43.encode('utf-8')
    raw = raw[:idx43] + new_section + raw[next_heading:]

    with open(path, 'wb') as f:
        f.write(raw)
    print(f'OK: {key}')

print('\nBatch 4 §4.3 rewrites DONE')
