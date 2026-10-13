# -*- coding: utf-8 -*-
"""Batch 4b: §4.3 rewrites for screens 10-22."""

SCREENS = {}

# ============================================================
# CFN-003: enhance existing — add full form wireframe
# ============================================================
SCREENS['CFN/003'] = (
    '.claude/screens/CFN/003/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-B / T2 / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Tinh toan]  [Luu du an]  [So sanh du an]  [? Explain]  [Xuat PDF]        │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ FORM LEFT: Thong tin du an ─────────┬─ FORM RIGHT: Ket qua ────────────┐    │
│ │                                       │                                      │    │
│ │ Ten du an *                          │ ┌─ RESULT CARDS ──────────────┐  │    │
│ │ [Du an A ________________]          │ │ NPV:  +3,245 Ty       ✅ │  │    │
│ │                                       │ │ IRR:    22.5%         ✅ │  │    │
│ │ Mo ta (optional)                     │ │ Thoi gian hoan von: 3.2 nam │  │    │
│ │ [Du an dau tu mo rong nha may ______]│ │                                  │  │    │
│ │                                       │ └─────────────────────────────┘  │    │
│ │ Chi phi dau tu ban dau *              │                                      │    │
│ │ [____3,500_____] (ty dong)           │ Khuyen nghi:                        │    │
│ │   CF0 at t=0 (BR-CFN-003-05)       │ ┌─────────────────────────────┐  │    │
│ │                                       │ │ [Nen dau tu]  ← green badge │  │    │
│ │ Thoi gian hoat dong *                 │ │ (NPV > 0 AND IRR > r)      │  │    │
│ │ [____5_____] nam                     │ └─────────────────────────────┘  │    │
│ │   Project duration (1-30 nam)        │                                      │    │
│ │                                       │ NPV > 0 = green (chap nhan)       │    │
│ │ Dong tien nam 1..5 *                 │ NPV < 0 = red (tu choi)         │    │
│ │ ┌───────────────────────────────┐    │ IRR > WACC = green (chap nhan)  │    │
│ │ │ Nam │ Thu     | Chi     | CF net │    │ IRR < WACC = red (tu choi)       │    │
│ │ │─────┼─────────┼─────────┼────────│    │                                      │    │
│ │ │  1  │ +2,500  | -1,200  | +1,300 │    │ WACC = from CFN-101 (GOV-001)     │    │
│ │ │  2  │ +2,800  | -1,350  | +1,450 │    │                                      │    │
│ │ │  3  │ +3,000  | -1,500  | +1,500 │    │                                      │    │
│ │ │  4  │ +3,200  │ -1,600  | +1,600 │    │                                      │    │
│ │ │  5  │ +3,500  │ -1,700  | +1,800 │    │                                      │    │
│ │ └───────────────────────────────┘    │                                      │    │
│ │                                       │                                      │    │
│ │ Lai suat chiet khau *                 │                                      │    │
│ │ [WACC 10.2% ▼] (dropdown + manual)  │                                      │    │
│ │   WACC from CFN-101 · manual allowed │                                      │    │
│ │   Range [1%, 50%] (BR-CFN-003-07)  │                                      │    │
│ │                                       │                                      │    │
│ │ [Tinh toan] ← PRI button            │                                      │    │
│ └───────────────────────────────────────┴──────────────────────────────────────┘    │
│                                                                              │
│ NPV = CF0 + Σ CFt / (1+r)^t for t=1..n                                   │
│ IRR = solve NPV(r) = 0 via Newton-Raphson (BR-CFN-003-04)               │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ NPV > 0 + IRR > WACC → green recommendation badge "Nên đầu tư"
- 🔴 NPV < 0 OR IRR < WACC → red badge "Không nên đầu tư" (BR-CFN-004-02)
- WACC readonly from CFN-101 (GOV-001 certified)
- IRR Newton-Raphson iteration (BR-CFN-003-04)
- CF0 must be > 0 (BR-CFN-003-05)
- Thời gian 1-30 năm (BR-CFN-003-06)

"""
)

# ============================================================
# APA-101: complete rewrite — had text only
# ============================================================
SCREENS['APA/101'] = (
    '.claude/screens/APA/101/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Luu]  [Huy]  [Nhap Master]  [Xuat Master]                               │
│ Ky: [Q2-2026 ▼]   DN: [Cty TNHH ABC ▼]   Mode: [Sua ▼]                  │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ TABS ──────────────────────────────────────────────────────────────┐    │
│ │ [Han muc doi tac ▼] [Chuan Aging] [Co canh bao]                     │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: HAN MUC DOI TAC (default) ────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ ┌─ PARTNER CREDITS TABLE ──────────────────────────────────────────┐  │    │
│ │ │ Loai | Ma doi tac    | Han muc    | Ky han | %CK | Han su dung  │  │    │
│ │ │──────┼────────────────┼────────────┼────────┼────────┼──────────────│  │    │
│ │ │ KH   │ NPP-VNM      │ 2,500 Ty  │  60 ng |  2.0%  │ 30/06/2026 │  │    │
│ │ │ KH   │ NPP-FPT      │ 1,200 Ty  │  45 ng |  2.0%  │ 30/06/2026 │  │    │
│ │ │ NCC  │ NCC-X          │   500 Ty  │  30 ng |  1.5%  │ 30/06/2026 │  │    │
│ │ │ KH   │ NPP-VHM      │ 3,000 Ty  │  90 ng |  2.5%  │ 30/06/2026 │  │    │
│ │ │ KH   │ NPP-HPG      │ 1,800 Ty  │  45 ng |  2.0%  │ 30/06/2026 │  │    │
│ │ └──────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ Loai: KH = Khach hang · NCC = Nha cung cap                                  │  │    │
│ │ 🔴 Han muc ≥ 100% utilization → red highlight (BR-APA-005)                 │  │    │
│ │                                                                              │  │    │
│ │ [+ Them doi tac] ← PRI button top-right of table                           │  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: CHAN AGING ──────────────────────────────────────────────────────┐    │
│ │ Chuan Aging (readonly — dung cho APA-001/002)                             │    │
│ │ ┌─ AGING BUCKET STANDARD TABLE ─────────────────────────────────────┐  │    │
│ │ │ Bucket       │ Mo ta               │ Tu ngay  | Den ngay | % Canh bao │  │    │
│ │ │──────────────┼─────────────────────┼───────────┼──────────┼─────────────│  │    │
│ │ │ CURRENT     │ Trong han            │        0 |        0 |            │  │    │
│ │ │ PD1_30     │ 1-30 ngay           │        1 |       30 |     50%   │  │    │
│ │ │ PD31_60    │ 31-60 ngay           │       31 |       60 |     70%   │  │    │
│ │ │ PD61_90    │ 61-90 ngay           │       61 |       90 |     80%   │  │    │
│ │ │ PD90P      │ Tren 90 ngay         │       91 |        ∞ |    100%   │  │    │
│ │ └──────────────────────────────────────────────────────────────────────┘  │    │
│ │ 🔴 %Canh bao → amber/warning color (BR-APA-007)                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: CO CANH BAO ───────────────────────────────────────────────────┐    │
│ │ Thresholds cho each partner (can override)                                │    │
│ │ ┌─ WARNING THRESHOLD TABLE ──────────────────────────────────────────┐  │    │
│ │ │ Ma doi tac    | Bucket  | % Canh bao | Over-limit action            │  │    │
│ │ │───────────────┼──────────┼─────────────┼────────────────────────────│  │    │
│ │ │ NPP-VNM      | PD31_60  |    70%    | Canh bao + khoa dat hang │  │    │
│ │ │ NPP-FPT      | PD61_90  │    80%    | Canh bao                  │  │    │
│ │ └──────────────────────────────────────────────────────────────────────┘  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Loai: KH = Khach hang (customer) · NCC = Nha cung cap (supplier)
- 🔴 Han muc utilization ≥ 100% → row highlight red (BR-APA-005)
- 🔴 Canh bao = 100% → cell red (BR-APA-007)
- Han su dung = expiry date; expired → 🔴 warning
- Chuan Aging table = readonly (BR-APA-101-09)
- Import Master: bulk import from Excel (BR-APA-102-13)

"""
)

# ============================================================
# ACC-001: enhance — already has ASCII, add annotations
# ============================================================
SCREENS['ACC/001'] = (
    '.claude/screens/ACC/001/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — Master-detail density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Trang chu]  "Chi tiet tai khoan"       [Nap tien]  [Rut tien]  [Xuat Excel] │
│ So TK: [1121 - Tien gui VND ▼]                                                      │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                     │
│ [Tong thu vao: 127.5 Ty] [Tong chi ra: 89.0 Ty] [Can doi: 38.5 Ty] [Nguong AT: 120 Ty] │
│ 🔴 Can doi < Nguong → red badge (BR-ACC-001-09)                              │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Danh sach ▼] | [Phan bo] | [Xu huong]                    ← tab strip      │
│                                                                              │
│ ┌─ TAB: DANH SACH (default) ────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ Z-AUX (filter bar inside Z-WORK):                                         │    │
│ │ Ky: [Q3-2026 ▼] [← Q2-2026] [Q4-2026 →]   Dn: [Tat ca ▼]  [Trang thai: Tat ca ▼]  [Loai: Tat ca ▼]  [Tu ngay] [Den ngay]  [Ap dung] [Xoa] │    │
│ │                                                                              │    │
│ │ ┌─ TRANSACTIONS TABLE (nts-t-grid, scroll ngang) ───────────────────┐  │    │
│ │ │ Ngay    | Ma KT | Nhan VN        | Doi tuong       | Thu   | Chi  | So du | Trang thai   | Chung tu |    │    │
│ │ │─────────┼────────┼─────────────────┼─────────────────┼────────┼────────┼────────┼───────────────┼──────────│    │    │
│ │ │ 30/06/26│ 1121  │ Tien gui ngan hang │ NH Vietcombank│ +50.0M│      │+188.5M│ Da ghi nhan│ GD-001  │    │    │
│ │ │ 28/06/26│ 1121  │ Thanh toan KH    │ Cty TNHH ABC  │       │-10.0M │+138.5M│ Da ghi nhan│ GD-002  │    │    │
│ │ │ 25/06/26│ 1121  │ Chi tra nha cung │ NCC-X          │       │ -5.0M │+148.5M│ Cho duyet │  ⏳    │    │    │
│ │ │ 20/06/26│ 1121  │ Thu hoan BH      │ Bao hiem BHV  │+15.0M │       │+153.5M│ Da ghi nhan│ GD-003  │    │    │
│ │ └─────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │    │
│ │ 🔴 Chi tra = red (money out) · 🟢 Thu vao = green (money in)             │    │    │
│ │ ⏳ Cho duyet = pending approval (amber) · ✅ Da ghi nhan = posted          │    │    │
│ │ Click row → open GD-102 detail modal (ACC-002A)                             │    │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: PHAN BO ───────────────────────────────────────────────────────┐    │
│ │ Stacked bar: thu vao / chi ra per category over time                       │    │
│ │ X-axis: months · Y-axis: Tỷ dong · Color: thu (green) / chi (red)       │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: XU HUONG ───────────────────────────────────────────────────────┐    │
│ │ Line chart: so du over time + threshold line (Nguong an toan)              │    │
│ │ 🔴 below threshold → red zone                                               │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Chi ra (negative) → value red
- 🟢 Thu vao (positive) → value green
- ⏳ Cho duyet = PENDING_APPROVAL → amber row tint
- ✅ Da ghi nhan = POSTED → no tint
- 🔴 Can doi < Nguong an toan → red badge + 🔴 threshold line in chart
- Click row → open GD-102 (ACC-002A) transaction detail modal
- Sort by Ngay descending (newest first)

"""
)

# ============================================================
# SEC-001: enhance — already has ASCII, add annotations
# ============================================================
SCREENS['SEC/001'] = (
    '.claude/screens/SEC/001/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D1 — List density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV Tim kiem chung khoan]                                                 │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ [____________________________________]  [PRI Tim kiem]                      │
│ San: [Tat ca ▼]   Nganh: [Tat ca ▼]   Loai: [Tat ca ▼]   [SEC Lam moi] │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ [Tat ca] [Watchlist ★] [Xuat] [Cot ▼]                      ← toolbar chips │
│                                                                              │
│ ┌─ MASTER LIST TABLE (nts-t-grid, scroll ngang) ──────────────────────┐    │
│ │ Ma  | Ten              | San  | Gia      | Thay doi | KLGD    | ★ |    │
│ │─────┼──────────────────┼──────┼───────────┼──────────┼──────────┼────┤    │
│ │ VNM │ Vinamilk         │ HOSE │  85.000  │  +0.59%  │  2.5M   │ ☆ │    │
│ │ FPT │ FPT Corp         │ HOSE │ 120.000  │  -1.20%  │  1.8M   │ ★ │    │
│ │ HPG │ Hoa Phat         │ HOSE │  28.500  │  +0.35%  │  3.2M   │ ☆ │    │
│ │ VCB │ Vietcombank       │ HOSE │  95.000  │  +0.21%  │  4.1M   │ ☆ │    │
│ │ VHM │ Vinhomes         │ HOSE │  35.000  │  -2.10%  │  5.8M   │ ☆ │    │
│ │     │                  │      │          │           │          │    │    │
│ │ Gia: green = up · red = down · Thay doi = (Gia hien tai - Gia cu) / Gia cu × 100 │    │
│ │ ★ = in watchlist · ☆ = not in watchlist                                     │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ [◄ 1] [2] [3] [4] [5] [►]   ← paginator · 20 rows/page · Tổng: 847 CK  │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Gia green = tăng so với phiên trước
- Gia red = giảm so với phiên trước
- Thay doi positive = 🟢 (+X%) · Thay doi negative = 🔴 (-X%)
- ★ = in user's watchlist · ☆ = not in watchlist
- Click ★/☆ → toggle watchlist membership (async)
- Click row → navigate to SEC-002 detail
- Filter: San/Nganh/Loai → dropdown filter (Z-SUB)

"""
)

# ============================================================
# SEC-002: enhance — already has ASCII, add annotations
# ============================================================
SCREENS['SEC/002'] = (
    '.claude/screens/SEC/002/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 / D1 — Detail density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Quay lai]  "VNM — Vinamilk"        [HOSE] [FMCG] [Co phieu]  [☆ Watchlist] │
│   ↑ badges · ★ = in watchlist · ☆ = not in watchlist                          │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                     │
│ [Gia: 85.000] [Thay doi: +0.59% 🟢] [KLGD: 2.5M] [Von hoa: 45.2T]      │
│ Bid 84.900 / Ask 85.100  ·  Beta 0.95  ·  52W: 72.000–98.500  ·  Co tuc 4.2% │
│ 🟢 = positive change · 🔴 = negative change                                    │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Tong quan ▼] | [Bieu do] | [Thong ke] | [Su kien DN]    ← tab strip      │
│                                                                              │
│ ┌─ TAB: TONG QUAN (default) ──────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ Key Statistics Grid:                                                          │    │
│ │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │    │
│ │ │ Mo cua       │ │ Cao nhat     │ │ Thap nhat   │ │ Gia cua     │     │    │
│ │ │  84.500     │ │  85.500     │ │  84.200     │ │  84.450     │     │    │
│ │ └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘     │    │
│ │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │    │
│ │ │ KLGD         │ │ KLGD TB      │ │ Von hoa     │ │ P/E         │     │    │
│ │ │  2.5M       │ │  3.1M       │ │  45.2T     │ │  18.5x     │     │    │
│ │ └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘     │    │
│ │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │    │
│ │ │ P/B          │ │ P/S          │ │ EV/EBITDA   │ │ EPS         │     │    │
│ │ │   3.2x      │ │   2.1x      │ │  12.4x     │ │  4.594     │     │    │
│ │ └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘     │    │
│ │                                                                              │    │
│ │ Gioi thieu: Vinamilk la cong ty sua lon nhat Viet Nam...                      │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: BIEU DO ──────────────────────────────────────────────────────────┐    │
│ │ SEC-002b (lazy-loaded) → see SEC-002B SPEC                             │    │
│ │ Price chart: candlestick / line · time range: 1D/1W/1M/3M/6M/1Y/All │    │
│ │ Chart tab loaded on demand (not on parent mount)                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: THONG KE ────────────────────────────────────────────────────────┐    │
│ │ Valuation: P/E · P/B · P/S · EV/EBITDA                                   │    │
│ │ Profitability: Bien LN rong · ROE · ROA · ROIC                           │    │
│ │ Financial Health: No/Von · He so thanh toan                                │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: SU KIEN DN ──────────────────────────────────────────────────────┐    │
│ │ [Cot tuc ▼] [Tach CP] [Quyen mua] [Sap nhap] [Tach DN]                │    │
│ │ CorporateActionType filter chips                                           │    │
│ │ List: Ngay | Loai | Chi tiet | Ma thuc hien | Gia tri                   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🟢 Thay doi positive → green
- 🔴 Thay doi negative → red
- ★ = in watchlist · ☆ = not in watchlist → toggle on click
- Bid/Ask spread = visible always
- 52W = high/low over 52 weeks
- P/E, P/B, P/S = market multiples (BC-6)
- Chart tab = SEC-002B (lazy loaded, separate SPEC)

"""
)

# ============================================================
# FRM-002: enhance — already has ASCII, add detail
# ============================================================
SCREENS['FRM/002'] = (
    '.claude/screens/FRM/002/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Thu vien]  "Soan thao Cong thuc"   [Kiem tra]  [Luu]  [Huy]           │
│ Formula: [#30 ROE ▼]  ← dropdown search from FRM-001 catalog               │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ FORM LEFT: Formula definition ──┬─ FORM RIGHT: Test case ───────────┐    │
│ │                                     │                                      │    │
│ │ Ten (VN) *                         │ Vi du (test case):                  │    │
│ │ [ROE — Ty suat loi nhuan tren von] │                                     │    │
│ │                                     │ Nam: [2025 ▼]  Ky: [Q2 ▼]         │    │
│ │ Nhom (Ross) *                      │                                     │    │
│ │ [BCTC & Ross ▼]                    │ ┌─ INPUT VALUES ─────────────────┐ │    │
│ │                                     │ │ NetIncome: 1,234 Ty         │ │    │
│ │ LaTeX:                             │ │ ShareholdersEquity: 6,678 Ty │ │    │
│ │ [ROE = {NetIncome \\over          │ └────────────────────────────────┘ │    │
│ │  ShareholdersEquity}]              │                                     │    │
│ │   rendered inline preview          │ Ket qua:                             │    │
│ │                                     │ ┌─ RESULT ──────────────────────┐ │    │
│ │ Bien dau vao:                      │ │ ROE = 1,234 / 6,678        │ │    │
│ │ • NetIncome (#31)                  │ │     = 18.48%              ✅ │ │    │
│ │ • ShareholdersEquity (#50)          │ │                             │ │    │
│ │                                     │ │ ✅ PASS (18.48% in expected) │ │    │
│ │ Phu thuoc:                         │ └─────────────────────────────┘ │    │
│ │ • #31 (NetIncome)                  │                                     │    │
│ │ • #50 (ShareholdersEquity)         │ [Kiem tra] ← execute formula       │    │
│ │                                     │ (POST /formulas/{id}/evaluate)     │    │
│ │ Bieu thuc logic:                   │                                     │    │
│ │ [NetIncome / ShareholdersEquity]   │ Status: ✅ PASS / 🔴 FAIL          │    │
│ │                                     │ 🔴 = result outside expected range │    │
│ │                                     │                                     │    │
│ └─────────────────────────────────────┴──────────────────────────────────────┘    │
│                                                                              │
│ [LaTeX preview]: rendered math inline (no image)                             │
│ [Dependency graph]: expandable tree of upstream formulas                       │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ PASS = test case result within expected range
- 🔴 FAIL = test case result outside expected range
- [Kiem tra] → execute POST /formulas/{id}/evaluate
- LaTeX preview = inline rendered math (KaTeX or MathJax)
- Dependency graph = fn-formula.md §dependency tree
- Catalog SSOT = fn-formula.md Python FormulaCatalog (#1-521)

"""
)

# ============================================================
# ANL-001: enhance — add annotations for performance/risk metrics
# ============================================================
SCREENS['ANL/001'] = (
    '.claude/screens/ANL/001/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-B / S2 / D1 — Dashboard density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV Portfolio ▼]  [Refresh]  [Export]  [+ Rebalance]  Ky: [Q3-2026 ▼]      │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                     │
│ [Alpha: +2.35%] [Beta: 1.24] [Total Return: +18.5%] [YTD: +8.2%]      │
│ 🔴 Alpha < 0 = red · 🟡 Alpha 0-1% = amber · ✅ Alpha > 1% = green       │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Hieu suat ▼] | [Phan bo] | [Rui ro] | [Can bang lai]  ← tab strip      │
│                                                                              │
│ ┌─ TAB: HIEU SUAT (default) ────────────────────────────────────────────┐    │
│ │ Period: [1W] [1M] [3M] [6M] [1Y ▼] [3Y] [All]   ← radio chips        │    │
│ │         ↑ active = blue background · benchmark = VN-Index                   │    │
│ │                                                                              │    │
│ │ ┌─ LINE CHART (60% height) ──────────────────────────────────────────┐  │    │
│ │ │ Portfolio (solid blue) vs VN-Index (dashed gray) normalized to 100     │  │    │
│ │ │ X: Date range · Y: Normalized value                                   │  │    │
│ │ │ Tooltip: Date │ Portfolio │ Benchmark │ Alpha                          │  │    │
│ │ └───────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ ┌─ HOLDINGS TABLE ──────────────────────────────────────────────────────┐  │    │
│ │ │ Ma  | Ten       | %Weight | Gia tri   | Lai/Lo   | %     | Trend      │  │    │
│ │ │─────┼───────────┼──────────┼────────────┼───────────┼────────┼─────────────│  │    │
│ │ │ VNM │ Vinamilk  │   15.2%  │  1.52 Ty   │ +230 M   │ +3.7%  │ ↗      │  │    │
│ │ │ FPT │ FPT Corp  │   10.5%  │  1.05 Ty   │ +105 M   │ +9.1%  │ ↗      │  │    │
│ │ │ VHM │ Vinhomes  │   12.0%  │  1.20 Ty   │  -60 M   │ -7.9%  │ ↘ 🔴  │  │    │
│ │ │ VCB │ Vietcombank│   8.0%   │  0.80 Ty   │  +32 M   │ +4.0%  │ ↗      │  │    │
│ │ 🔴 = P&L < -5% (vi the that lỗ)                                             │  │    │
│ │ Trend: ↗ positive day · ↘ negative day · → flat (|Δ| < 0.1%)               │  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: PHAN BO ───────────────────────────────────────────────────────┐    │
│ │ [Pie ▼] [Bar] chart toggle · Sector / Asset Class / Security              │    │
│ │ ┌─ BREAKDOWN TABLE ─────────────────────────────────────────────────┐  │    │
│ │ │ Category    │ Current% │ Target% │ Drift │ Gia tri  │ Count │           │  │    │
│ │ │─────────────┼──────────┼─────────┼───────┼──────────┼───────┤           │  │    │
│ │ │ Financial   │   25.3%  │  20.0%  │ +5.3% │  2.53 Ty │    5  │ 🟡    │  │    │
│ │ │ Consumer   │   20.0%  │  20.0%  │  0.0% │  2.00 Ty │    4  │ ✅    │  │    │
│ │ │ Real Estate│   15.0%  │  20.0%  │ -5.0% │  1.50 Ty │    3  │ 🟡    │  │    │
│ │ 🟡 = Drift > threshold (ANL-002 rebalance trigger)                          │  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: RUI RO ────────────────────────────────────────────────────────┐    │
│ │ ┌─ METRICS GRID ──────────────────────────────────────────────────────┐  │    │
│ │ │ [Volatility 18.2%] [VaR 95% -2.1%] [Sharpe 1.45]                  │  │    │
│ │ │ [Max DD -12.5%] [Sortino 1.82] [Tracking Error 4.2%]              │  │    │
│ │ │ [CVaR 95% -3.1%] [Info Ratio 0.56] [Beta 1.24]                   │  │    │
│ │ 🔴 Max DD < -20% = red (significant drawdown)                            │  │    │
│ │ 🟡 VaR / CVaR approaching limit = amber                                 │  │    │
│ │                                                                              │  │    │
│ │ ┌─ DISTRIBUTION CHART ───────────────────────────────────────────────┐  │    │
│ │ │ Histogram: Portfolio returns vs Benchmark (VN-Index)                   │  │    │
│ │ └───────────────────────────────────────────────────────────────────────────┘  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: CAN BANG LAI ─────────────────────────────────────────────────┐    │
│ │ Summary: Total drift 8.7% | 3 positions exceed threshold                 │    │
│ │ [↺ Rebalance → ANL-002]  ← shown when Σ|drift| > 10% (ANL-002)       │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 P&L < -5% → value red · Alpha < 0 → Alpha KPI red
- 🟡 Alpha 0-1% · VaR approaching limit · Drift > threshold → amber
- ✅ Alpha > 1% · Drift within threshold → green
- ↗ = positive day · ↘ = negative day · → = flat
- [↺ Rebalance → ANL-002] shown when Σ|drift| > 10% (ANL-002)
- NAV = Σ(qty × currentPrice) · P&L = NAV − CostBasis

"""
)

# ============================================================
# PFL-001: enhance — already has ASCII, add annotations
# ============================================================
SCREENS['PFL/001'] = (
    '.claude/screens/PFL/001/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — List density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Trang chu]  "Danh muc dau tu"          [+ Tao danh muc]  [Export]        │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ PORTFOLIOS TABLE (nts-t-grid) ────────────────────────────────────────┐    │
│ │ Ten          | NAV         | Lai/Lo    | % | Lenh choi | Cap phan thinh |    │
│ │──────────────┼─────────────┼────────────┼────┼────────────┼──────────────────│    │
│ │ Danh muc A  |  10.234 Ty  | +1.823 Ty  |+18.5%│   3     │  52.3%        │    │
│ │ Danh muc B  |   5.678 Ty  │  -456 Ty   │ -7.9%│   1     │  38.2% 🔴     │    │
│ │ Danh muc C  |   3.210 Ty  │  +320 Ty   │+10.1%│   0     │  45.0%        │    │
│ │ 🔴 = Cap phan thinh < 40% (BR-PFL-001-05)                                  │    │
│ │ 🔴 P&L negative = value red                                                 │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ KPI strip: [Tong NAV: 19.122 Ty] [Tong P&L: +1.687 Ty] [Tong drift: +3.2%]   │
│                                                                              │
│ Click row → navigate to PFL-002 detail                                         │
│ [+] Tao danh muc → open PFL-002B modal                                        │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 P&L negative → value red
- 🔴 Cap phan thinh < 40% → red (BR-PFL-001-05)
- 🟢 P&L positive → value green
- Lenh choi = count of pending orders (from ORD-001)
- Cap phan thinh = equity % of total NAV

"""
)

# ============================================================
# CAS-101: enhance — already has ASCII
# ============================================================
SCREENS['CAS/101'] = (
    '.claude/screens/CAS/101/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Luu]  [Huy]  [Kiem tra ket noi]                                          │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ BANK ACCOUNTS TABLE ──────────────────────────────────────────────────┐    │
│ │ So TK     | Ten TK           | Loai   | TK ke toan | Trang thai     | Lan dong bo cuoi |    │
│ │───────────┼──────────────────┼────────┼─────────────┼──────────────────┼─────────────────│    │
│ │ 1234567890│ TK Chinh VND    │ TK chinh│ 1121       │ HOAT DONG 🟢  | 30/06/2026 10:00│    │
│ │ 0987654321│ TK Phu VND      │ TK phu  │ 1121       │ HOAT DONG 🟢  | 30/06/2026 10:00│    │
│ │ 5678901234│ TK USD          │ TK ngoai| 1122       │ LOI 🔴       | 28/06/2026 14:23│    │
│ │ 🟢 = HOAT DONG (connected) · 🔴 = LOI (connection error) · ⏳ = CHUA KET NOI   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ [+ Them tai khoan] ← PRI button                                              │
│                                                                              │
│ ┌─ ADD/EDIT BANK ACCOUNT FORM ────────────────────────────────────────────┐    │
│ │ So tai khoan *: [_______________]  (10-20 digits · unique per DN)      │    │
│ │ Ten tai khoan *: [____________________]                                │    │
│ │ Loai: [TK chinh ▼] [TK phu] [TK ngoai te]                             │    │
│ │ TK ke toan anh xa *: [Chon ▼]                                          │    │
│ │   → 1111 = Tien mat VND · 1121 = Tien gui VND · 1122 = Tien gui USD   │    │
│ │                                                                              │    │
│ │ Trang thai ket noi: [Kiem tra ket noi] → result shown inline              │    │
│ │ HOAT DONG = connected · LOI = error · CHUA KET NOI = never tested        │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ [Kiem tra ket noi] = test before save (recommended, BR-CAS-101-02)           │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🟢 HOAT DONG = connected successfully
- 🔴 LOI = connection error (show error detail)
- ⏳ CHUA KET NOI = never tested
- So TK unique per DN (BR-CAS-101-03)
- Lan dong bo cuoi = readonly timestamp (last successful sync)
- Bank account connects to CAS-001 cash feed (domain §9)

"""
)

# ============================================================
# CFN-102: enhance — add scenario table detail
# ============================================================
SCREENS['CFN/102'] = (
    '.claude/screens/CFN/102/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-B / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Luu]  [Huy]  [Them kich ban]  [Xoa kich ban]                            │
│ DN: [Cty TNHH ABC ▼]   Ky: [2025-Q2 ▼]                                    │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ SCENARIO MATRIX ──────────────────────────────────────────────────────┐    │
│ │ KPI/Metric      | Co so   | Kich ban 1 | Kich ban 2 | Chenh lech       │    │
│ │─────────────────┼─────────┼────────────┼─────────────┼───────────────────│    │
│ │ ROE             |  18.5%  │   15.2%   │   12.1%   │    -6.4% (Ban1)│    │
│ │ NPM             |  12.3%  │   10.5%   │    8.2%   │    -4.1% (Ban1)│    │
│ │ Vong quay TS    |   1.50x  │    1.40x  │    1.30x  │    -0.20x (Ban1│    │
│ │ Dong bay         |   1.00x  │    1.10x  │    1.20x  │    +0.20x (Ban2│    │
│ │ WACC (CFN-101)  |  10.2%  │   11.5%   │   12.8%   │    +2.6% (Ban2)│    │
│ │ Economic Spread  |   +8.3%  │    +3.7%  │    -0.7%  │    -9.0% (Ban2│    │
│ │                                                                              │    │
│ │ 🔴 Economic Spread < 0 → red (EBIT < WACC × capital)                       │    │
│ │ 🟡 Economic Spread 0-2% → amber (marginal)                                  │    │
│ │ ✅ Economic Spread > 2% → green (value creation)                            │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ KPI rows = MatrixRowVO[] · Scenario columns = ScenarioVO[]                      │
│ Economic Spread = ROIC − WACC (BC-3)                                         │
│ Click row → drill to CFN-001 time series chart                               │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Economic Spread < 0 → row/cell red
- 🟡 Economic Spread 0-2% → amber
- ✅ Economic Spread > 2% → green
- WACC from CFN-101 (GOV-001 certified, locked at cert time)
- Chenh lech = diff from Co so scenario

"""
)

# ============================================================
# TSX-003: enhance — add period comparison table detail
# ============================================================
SCREENS['TSX/003'] = (
    '.claude/screens/TSX/003/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-B / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Xuat Excel]  [Luu preset]                                                  │
│ Pack: [Sinh loi ▼]   Ky: [2026-Q2 ▼] vs [2025-Q2 ▼]   [QoQ ▼]          │
│        ↑ base period       ↑ compare period       ↑ mode: QoQ / YoY / CAGR    │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ COMPARISON TABLE (scroll ngang) ──────────────────────────────────────┐    │
│ │ Chỉ tiêu        │ 25-Q2    │ 26-Q2    │ QoQ    │ YoY    │ CAGR 3Y │    │
│ │──────────────────┼───────────┼───────────┼────────┼─────────┼───────────│    │
│ │ ROE             │   18.5%  │   17.2%  │  -1.3% │  -1.3%  │  +0.8%  │    │
│ │                  │           │           │ 🔴      │ 🔴       │  ✅      │    │
│ │ DSO             │     45    │     42    │   -3   │   -3    │   +1.2  │    │
│ │                  │           │           │ ✅      │ ✅       │  ✅      │    │
│ │ NPM             │   12.3%  │   12.1%  │  -0.2% │  -0.2%  │  +0.3%  │    │
│ │                  │           │           │ 🟡      │ 🟡       │  ✅      │    │
│ │ Bien LN rong    │   11.5%  │   11.0%  │  -0.5% │  -0.5%  │  +0.2%  │    │
│ │                  │           │           │ 🟡      │ 🟡       │  ✅      │    │
│ │ Vong quay TS    │   1.50x  │   1.52x  │  +0.02 │  +0.02  │  +0.05  │    │
│ │                  │           │           │ ✅      │ ✅       │  ✅      │    │
│ │ 🔴 = decline · 🟡 = marginal change · ✅ = improvement                   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ CAGR 3Y = ((26-Q2 / 23-Q2)^(1/3) - 1) × 100                                │
│ QoQ = (current - prev quarter) / |prev| × 100                                 │
│ YoY = (current - same quarter prior year) / |prior year| × 100              │
│                                                                              │
│ Click row → drill to TSX-001 chart for that metric                            │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 = decline (negative delta)
- 🟡 = marginal change (0-2% delta)
- ✅ = improvement (positive delta > 2%)
- — = not applicable (first period, no comparison)
- CERT badge per period: ✅ CERT OK · ⏳ draft
- Period spine from TSX-102

"""
)

# ============================================================
# Apply all
# ============================================================
for key, (path, new_43) in SCREENS.items():
    with open(path, 'rb') as f:
        raw = f.read()
    for pat in [b'### 4.3 Wire', b'### 4.3 ASCII', b'### 4.3 wire']:
        idx43 = raw.find(pat)
        if idx43 >= 0:
            break
    if idx43 < 0:
        print(f'ERROR: no section in {key}')
        continue
    next_heading = raw.find(b'\n## ', idx43 + 10)
    if next_heading < 0:
        next_heading = raw.find(b'\n### ', idx43 + 10)
    if next_heading < 0:
        next_heading = len(raw)
    raw = raw[:idx43] + new_43.encode('utf-8') + raw[next_heading:]
    with open(path, 'wb') as f:
        f.write(raw)
    print(f'OK: {key}')

print('\nBatch 4b DONE')
