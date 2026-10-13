# -*- coding: utf-8 -*-
"""Batch 4c: §4.3 rewrites for screens 21-44."""

import os
SCREENS = {}

# ============================================================
# ACC-002: enhance
# ============================================================
SCREENS['ACC/002'] = (
    '.claude/screens/ACC/002/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — Detail density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Trang chu]  "Chi tiet giao dich"       [Nap tien]  [Rut tien]  [Xuat Excel] │
│ So TK: [1121 - Tien gui VND ▼]                                                      │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                     │
│ [Tong thu vao: 127.5 Ty] [Tong chi ra: 89.0 Ty] [Can doi: 38.5 Ty]     │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Danh sach ▼] | [Phan bo] | [Xu huong]                    ← tab strip      │
│                                                                              │
│ ┌─ TAB: DANH SACH (default) ────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ Z-AUX (filter bar):                                                         │    │
│ │ Ky: [Q3-2026 ▼] [← Q2-2026] [Q4-2026 →]                              │    │
│ │ Dn: [Tat ca ▼]  Trang thai: [Tat ca ▼]  Loai: [Tat ca ▼]             │    │
│ │ Tu ngay: [__]  Den ngay: [__]  [Ap dung]  [Xoa]                     │    │
│ │                                                                              │    │
│ │ ┌─ TRANSACTIONS TABLE (nts-t-grid, scroll ngang) ───────────────────┐  │    │
│ │ │ Ngay    | Ma KT | Nhan VN        | Doi tuong       | Thu   | Chi  | So du | Trang thai   | Chung tu |    │    │
│ │ │─────────┼────────┼─────────────────┼─────────────────┼────────┼────────┼────────┼───────────────┼──────────│    │    │
│ │ │ 30/06/26│ 1121  │ Tien gui ngan hang │ NH Vietcombank│ +50.0M│      │+188.5M│ Da ghi nhan│ GD-001  │    │    │
│ │ │ 28/06/26│ 1121  │ Thanh toan KH    │ Cty TNHH ABC  │       │-10.0M │+138.5M│ Cho duyet │  ⏳    │    │    │
│ │ │ 25/06/26│ 1121  │ Chi tra NCC     │ NCC-X          │       │ -5.0M │+148.5M│ Da ghi nhan│ GD-002  │    │    │
│ │ │ 20/06/26│ 1121  │ Thu hoan BH    │ Bao hiem BHV  │+15.0M │       │+153.5M│ Da ghi nhan│ GD-003  │    │    │
│ │ └─────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │    │
│ │ 🔴 Chi tra = red (money out) · 🟢 Thu vao = green (money in)             │    │    │
│ │ ⏳ Cho duyet = PENDING_APPROVAL · ✅ Da ghi nhan = POSTED               │    │    │
│ │ Click row → open GD-102 (ACC-002A) transaction detail modal                  │    │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: PHAN BO ───────────────────────────────────────────────────────┐    │
│ │ Stacked bar: thu vao / chi ra per category over time                       │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: XU HUONG ───────────────────────────────────────────────────────┐    │
│ │ Line chart: so du over time                                              │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Chi ra (negative) → value red
- 🟢 Thu vao (positive) → value green
- ⏳ Cho duyet = PENDING_APPROVAL → amber row tint
- ✅ Da ghi nhan = POSTED → no tint
- Click row → open GD-102 (ACC-002A) transaction detail modal

"""
)

# ============================================================
# ACC-003: enhance
# ============================================================
SCREENS['ACC/003'] = (
    '.claude/screens/ACC/003/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-G / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Xem truoc]  [Tai xuong]  [In]                                          │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ PREVIEW AREA ────────────────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │                   CHI TIET DONG TIEN - THANG 06/2026                     │    │
│ │                   Cty TNHH ABC                                             │    │
│ │                   So TK: 1121 - Tien gui VND                             │    │
│ │                                                                              │    │
│ │ BCTC PERIOD: 01/06/2026 - 30/06/2026  |  Don vi: VND               │    │
│ │                                                                              │    │
│ │ ┌─ CASH FLOW TABLE ──────────────────────────────────────────────────┐  │    │
│ │ │ Chỉ tiêu              │ Ky nay    │ Cùng ky nam truoc │         │  │    │
│ │ │─────────────────────────┼───────────┼───────────────────┼─────────────│  │    │
│ │ │ I. Tiền đầu kỳ     │ 138.000.000│  125.000.000     │ +10.4%    │  │    │
│ │ │ II. Thu tiền         │  45.500.000│   42.000.000     │  +8.3%    │  │    │
│ │ │ III. Chi tiền        │  12.300.000│   11.500.000     │  +7.0%    │  │    │
│ │ │ IV. Tiền cuối kỳ   │  170.000.000│  155.500.000     │  +9.3% 🔴│  │    │
│ │ └────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ 🔴 = YoY < 0% (dòng tiền giảm so với cùng kỳ năm trước)                │  │    │
│ │ Chi tiết theo tài khoản: 1121 - Chi tiết → xem riêng từng TK              │  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ [Tai xuong PDF] ← download · [In] ← browser print                          │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 YoY < 0% → value red (dòng tiền giảm so với cùng kỳ năm trước)
- 🟢 YoY > 0% → value green (dòng tiền tăng)
- Preview always renders before download
- Export: PDF always → luôn xuất file .pdf

"""
)

# ============================================================
# ACC-005: enhance
# ============================================================
SCREENS['ACC/005'] = (
    '.claude/screens/ACC/005/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / S11 / D2 — Config density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Bao cao luu tien / Danh muc ma mo ta    [Them moi]  [Sua]  [Ngung dung] │
│                                        [Kich hoat lai]  [Xoa bo loc]     │
├─ Z-AUX ───────────────────────────────────────────────────────────────────────┤
│ Tim kiem: [____________________]   Nhom tong hop: [Tat ca ▼]   Trang thai: [Tat ca ▼] │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ Danh muc ma mo ta dung cho Bao cao Luu tien     12 ma · 9 dung · 3 ngung   │
│                                                                              │
│ ┌─ CODE TABLE (nts-t-grid) ──────────────────────────────────────────────┐    │
│ │ Ma  | Ten mo ta            | Nhom    | Trang thai  | Lan cap nhat | Hanh dong │
│ │─────┼──────────────────────┼──────────┼──────────────┼──────────────┼──────────┤    │
│ │ 001 │ Thu tu tien mat    │ LH-1111  │ Hoat dong ✅│ 30/06/2026  │ [Sua]   │    │
│ │ 002 │ Thu tu tien gui    │ LH-1121  │ Hoat dong ✅│ 30/06/2026  │ [Sua]   │    │
│ │ 003 │ Thu tu ban hang    │ LH-5111  │ Hoat dong ✅│ 30/06/2026  │ [Sua]   │    │
│ │ 004 │ Chi tra nha cung cap│ LH-3311  │ Ngung dung ⏳│ 30/06/2026  │ [Sua]   │    │
│ │ 005 │ Chi tra luong     │ LH-6421  │ Hoat dong ✅│ 30/06/2026  │ [Sua]   │    │
│ │ ...                                                                         │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ✅ = Hoat dong (active) · ⏳ = Ngung dung (deactivated)                    │
│                                                                              │
│ ┌─ ADD/EDIT MODAL ───────────────────────────────────────────────────────┐    │
│ │ Ma mo ta *: [_________]   Ten mo ta *: [_____________________]        │    │
│ │ Nhom: [LH-1111 Tien mat ▼]  Trang thai: [Hoat dong ▼]             │    │
│ │ TK ke toan: [1121 - Tien gui VND ▼]                                  │    │
│ │ Mo ta: [________________________________________]                      │    │
│ │                                          [Luu]  [Huy]                  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ Hoat dong = active, can be used in LINT
- ⏳ Ngung dung = deactivated, cannot be used in LINT
- Duplicate ma mo ta → error (BR-ACC-005-04)
- Ngung dung = soft-delete (recoverable via Kich hoat lai)
- Nhom = danh mục tổng hợp (ALGO-LINT-001)

"""
)

# ============================================================
# ACC-101: enhance
# ============================================================
SCREENS['ACC/101'] = (
    '.claude/screens/ACC/101/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 / D1 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Luu]  [Huy]  [Kiem tra ket noi]                                        │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ BANK ACCOUNTS TABLE ──────────────────────────────────────────────────┐    │
│ │ So TK     | Ten TK           | Loai   | TK ke toan | Trang thai     | Lan dong bo cuoi |    │
│ │───────────┼──────────────────┼────────┼─────────────┼──────────────────┼─────────────────│    │
│ │ 1234567890│ TK Chinh VND    │ TK chinh│ 1121       │ HOAT DONG 🟢  | 30/06/2026 10:00│    │
│ │ 0987654321│ TK Phu VND      │ TK phu  │ 1121       │ HOAT DONG 🟢  | 30/06/2026 10:00│    │
│ │ 5678901234│ TK USD          │ TK ngoai│ 1122       │ LOI 🔴       | 28/06/2026 14:23│    │
│ │ 🟢 = HOAT DONG · 🔴 = LOI (connection error) · ⏳ = CHUA KET NOI   │    │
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
│ [Kiem tra ket noi] = test before save (recommended, BR-ACC-101-02)       │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🟢 HOAT DONG = connected successfully
- 🔴 LOI = connection error (show error detail)
- ⏳ CHUA KET NOI = never tested
- So TK unique per DN (BR-ACC-101-03)
- Lan dong bo cuoi = readonly timestamp (last successful sync)
- Bank account connects to ACC-001 cash feed (domain §9)

"""
)

# ============================================================
# ACC-102: enhance
# ============================================================
SCREENS['ACC/102'] = (
    '.claude/screens/ACC/102/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — Detail density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Trang chu]  "Chi tiet giao dich GD-001"     [Nap tien]  [Rut tien]      │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ So TK: 1121 - Tien gui VND   |   Ngay: 30/06/2026   |   So du: 188.5M   │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ TRANSACTION DETAIL ──────────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Ma giao dich: GD-001                                                  │    │
│ │ Ngay: 30/06/2026                                                     │    │
│ │ So tai khoan: 1234567890 (TK Chinh VND)                             │    │
│ │                                                                          │    │
│ │ Loai: [Thu vao ▼]                                                    │    │
│ │ Ma ke toan: 1121                                                   │    │
│ │ Nhan: Tien gui ngan hang                                            │    │
│ │                                                                          │    │
│ │ So tien: +50.000.000 VND                                          │    │
│ │                                                                          │    │
│ │ Ngan hang: Vietcombank                                              │    │
│ │ Ma ngan hang: VCB                                                    │    │
│ │ So chung tu: NH-20260630-001                                        │    │
│ │                                                                          │    │
│ │ Trang thai: Da ghi nhan ✅                                         │    │
│ │                                                                          │    │
│ │ So du truoc: 138.500.000                                            │    │
│ │ So tien: +50.000.000                                                │    │
│ │ So du sau: 188.500.000                                              │    │
│ │                                                                          │    │
│ │ Ghi chu: Thanh toan tu khach hang ABC                                │    │
│ │                                                                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ [Quay lai danh sach] ← back button                                         │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ Da ghi nhan = POSTED (immutable)
- ⏳ Cho duyet = PENDING_APPROVAL (can be edited/cancelled)
- 🔴 Da huy = CANCELLED (struck through)
- So du = So du truoc + So tien (Thu vao + / Chi ra -)
- Read-only for POSTED transactions

"""
)

# ============================================================
# CAS-001: enhance
# ============================================================
SCREENS['CAS/001'] = (
    '.claude/screens/CAS/001/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-B / T2 / D1 — Dashboard density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Trang chu]  "Bang dieu khien Dong tien"     Ky: [Q2-2026 ▼]            │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                     │
│ [Tong thu: +45.5 Ty] [Tong chi: -12.3 Ty] [Can doi: +187.4 Ty]      │
│ [Ngay cham nguong: 25/08/2026] [Thieu hut: -2.3 Ty]                  │
│ 🔴 Thieu hut < 0 = red (cash shortfall below threshold)                    │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Tom tat ▼] | [Dong tien 13 tuan] | [Chi tiet]          ← tab strip   │
│                                                                              │
│ ┌─ TAB: TOM TAT (default) ──────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ ┌─ KPI SUMMARY CARDS ──────────────────────────────────────────────────┐  │    │
│ │ │ [Tong thu: +45.5 Ty] [Tong chi: -12.3 Ty] [Can doi: +187.4 Ty]  │  │    │
│ │ └─────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ ┌─ CASH FLOW WATERFALL CHART ───────────────────────────────────────────┐  │    │
│ │ │ Opening balance → +inflows → -outflows → Closing balance             │  │    │
│ │ │ X: components · Y: VND                                                │  │    │
│ │ └─────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ ┌─ DETAILED BREAKDOWN TABLE ─────────────────────────────────────────────┐  │    │
│ │ │ Loai           | Ky nay    | Cung ky NT  | YoY      |               │  │    │
│ │ │────────────────┼───────────┼──────────────┼──────────┼──────────────│  │    │
│ │ │ I. Tien dau ky │ 154.2 Ty │  138.0 Ty  │ +11.7%  │ ✅          │  │    │
│ │ │ II. Thu tien   │  45.5 Ty │   42.0 Ty  │  +8.3%  │ ✅          │  │    │
│ │ │ III. Chi tien  │  12.3 Ty │   11.5 Ty  │  +7.0%  │ 🟡        │  │    │
│ │ │ IV. Tien cuoi ky│ 187.4 Ty │  168.5 Ty │ +11.2%  │ ✅          │  │    │
│ │ │ 🔴 YoY < 0% · 🟡 YoY 0-5% · ✅ YoY > 5%                        │  │    │
│ │ └───────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ [→ Xem chi tiet B03 (CAS-003)]  [→ Du bao (CAS-002)]                     │  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: DONG TIEN 13 TUAN ──────────────────────────────────────────────┐    │
│ │ CAS-002 embedded view (same grain: 13-week rolling forecast)                 │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: CHI TIET ──────────────────────────────────────────────────────┐    │
│ │ Drill into ACC-001 account detail with period filter                        │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 YoY < 0% → value red
- 🟡 YoY 0-5% → amber
- ✅ YoY > 5% → green
- 🔴 Thieu hut < 0 → red (shortfall below NgưỡngAnToàn from CAS-102)
- Closing balance matches CAS-003 B03 cash_end (cross-check BR-CAS-003-08)

"""
)

# ============================================================
# CFN-101: enhance
# ============================================================
SCREENS['CFN/101'] = (
    '.claude/screens/CFN/101/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Luu]  [Huy]  [Kiem tra ket noi]                                        │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ WACC INPUT FORM ─────────────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Rf (Risk-free rate) *                                                   │    │
│ │ [____8.5____] %                                                          │    │
│ │ ℹ️ Fetched from SET-MKT (P1) · Range: 0-30% · manual override allowed │    │
│ │                                                                          │    │
│ │ Equity premium (Rm - Rf) *                                              │    │
│ │ [____5.5____] %                                                          │    │
│ │ ℹ️ Historical spread · Range: 0-20%                                     │    │
│ │                                                                          │    │
│ │ Beta (levered) *                                                         │    │
│ │ [____1.24____]                                                           │    │
│ │ ℹ️ Range: 0-5 · ⚠ > 3 = high volatility (BR-CFN-101-08b.1)         │    │
│ │                                                                          │    │
│ │ Debt ratio (D/V) *                                                       │    │
│ │ [____45____] %                                                           │    │
│ │ ℹ️ Range: 0-80%                                                         │    │
│ │                                                                          │    │
│ │ Pre-tax cost of debt (Rd) *                                             │    │
│ │ [____10.0____] %                                                         │    │
│ │ ℹ️ Range: 0-30%                                                         │    │
│ │                                                                          │    │
│ │ Tax rate (readonly)                                                      │    │
│ │ [____20.0____] % ← from SYS-102 (SET-SYS-02)                          │    │
│ │                                                                          │    │
│ │────────────────────────────────────────────────────────────────────────────│    │
│ │                                                                          │    │
│ │ COMPUTED RESULTS (auto-compute on input change):                         │    │
│ │                                                                          │    │
│ │ Re (Cost of equity) = Rf + Beta × (Rm - Rf)                           │    │
│ │ Re = 8.5% + 1.24 × 5.5% = 15.32% ✅                                 │    │
│ │                                                                          │    │
│ │ WACC = E/V × Re + D/V × Rd × (1 - T)                                  │    │
│ │ WACC = 55% × 15.32% + 45% × 10.0% × 80% = 12.05% ✅               │    │
│ │                                                                          │    │
│ │ (1 - T) = 0.80                                                         │    │
│ │                                                                          │    │
│ │ ⚠ Beta > 3 = high volatility warning (BR-CFN-101-08b.1)               │    │
│ │                                                                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ paramHash: sha256(WACC_config) ← for GOV-001 certification audit trail  │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ green = within acceptable range
- ⚠ amber = approaching limit (Beta > 3)
- 🔴 red = out of range
- Re = Rf + Beta × (Rm - Rf) — auto-computed
- WACC = E/V × Re + D/V × Rd × (1-T) — auto-computed
- Tax rate readonly from SYS-102
- paramHash = SHA-256 for GOV-001 certification audit trail

"""
)

# ============================================================
# DAT-002: enhance
# ============================================================
SCREENS['DAT/002'] = (
    '.claude/screens/DAT/002/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Tab: [Bo chi tieu phang ▼] [B01 CDKT] [B02 KQHD] [B03 LCTT] [Lich su version] │
│ Ky: [Q2-2026 ▼]  Che do: TT99   [Import JSON/Excel]  [Xem truoc]  │
│ [So voi ky truoc]  [Publish nhap BCTC]                                   │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ BCTC ITEM GRID (nts-t-grid) ──────────────────────────────────────────┐    │
│ │ Ma | Nhan VN         | Gia tri           | Don vi | Bat buoc | Nguon cot | Loi   │
│ │────┼──────────────────┼───────────────────┼────────┼────────────┼────────────┼──────│    │
│ │ DT | Doanh thu thuan  | 180.000.000.000  | VND   │ Dupont,DSO│ col_DT    │       │    │
│ │ LN | Loi nhuan sau thue|  25.000.000.000  | VND   │ Dupont    │ col_LNST  │       │    │
│ │ TS | Tong tai san      | 500.000.000.000  | VND   │ B01       │ col_TS    │       │    │
│ │ NQ | No phai tra       | 150.000.000.000  | VND   │ B01       │ col_NQ    │ 🔴   │    │
│ │   │                    │                   │        │           │           │       │    │
│ │ 🔴 = validation error (required field missing or value out of range)         │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ So luong: 12 items · Loi: 1 · Trang thai: Nhap (draft)                    │
│ [Publish nhap BCTC] ← disabled if errors > 0 (BR-DAT-002-09)             │
│                                                                              │
│ VALIDATION RULES (BR-DAT-002):                                               │
│ • TS = NQ + VCSH (B01 check)                                              │
│ • DT > 0 · LN can be negative (loss)                                      │
│ • All required pack items must be present                                    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 = validation error (required field missing or out of range)
- ✅ = valid item
- Publish nhap BCTC disabled if any 🔴 errors
- Trang thai: Nhap (draft) · Da publish (certified)
- B01/CDKT = Balance Sheet · B02/KQHD = Income Statement · B03/LCTT = Cash Flow

"""
)

# ============================================================
# DAT-004: enhance
# ============================================================
SCREENS['DAT/004'] = (
    '.claude/screens/DAT/004/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Tab: [Phai thu ▼] [Phai tra]   asOf: [30/06/2026 ▼]                      │
│ [Import]  [Xem truoc]  [Publish nhap AR/AP]  [Xuat loi]                  │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ Tom tat: Tong mo: 12.5 Ty  |  So dong: 847  |  Loi validate: 3           │
│ 🔴 = 3 errors → Publish disabled                                            │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ OPEN ITEMS GRID (nts-t-grid) ────────────────────────────────────────┐    │
│ │ Ma HD  | Doi tuong     | Ngay PH  | Han TT  | Goc     | Con no   | Qua han | dpd | Bucket   │
│ │────────┼───────────────┼──────────┼─────────┼──────────┼───────────┼─────────┼─────┼──────────┤    │
│ │ INV-001│ Cty TNHH ABC  │ 01/05/26│ 31/05/26│ 500.0M │ 500.0M  │    0   │  0  │ CURRENT │    │
│ │ INV-002│ Cty XYZ       │ 15/04/26│ 15/05/26│ 300.0M │ 300.0M  │  46.0M │  46 │ PD31_60 │    │
│ │ INV-003│ NCC-123       │ 28/02/26│ 30/04/26│ 800.0M │ 800.0M  │ 800.0M │  91 │ PD90P    │    │
│ │        │               │          │          │         │           │         │     │          │    │
│ │ 🔴 = row has validation error                                             │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Bucket: CURRENT = trong han · PD1_30 = 1-30d · PD31_60 = 31-60d ·         │
│         PD61_90 = 61-90d · PD90P = ≥ 91d                                   │
│                                                                              │
│ [Mo APAR insight →] ← enabled when AR/AP data complete (BR-DAT-004-07)   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 = validation error → row red tint
- dpd = days past due (asOf - due_date); negative = trong han
- Bucket = aging bucket per APA-101 aging standard
- Publish disabled if any 🔴 errors
- [Mo APAR insight →] = navigate to APA-001 (AR) or APA-002 (AP)

"""
)

# ============================================================
# DAT-005: enhance
# ============================================================
SCREENS['DAT/005'] = (
    '.claude/screens/DAT/005/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Import]  [Xem truoc]  [Save assumptions]  [Publish]  [Xuat loi]       │
│ Ky: [Q2-2026 ▼]   Che do: TT99                                         │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ ASSUMPTIONS GRID (nts-t-grid) ────────────────────────────────────────┐    │
│ │ Ma  | Nhan VN       | Gia tri           | Don vi | Nguon      | Loi      │
│ │─────┼────────────────┼───────────────────┼────────┼─────────────┼──────────┤    │
│ │ DSO | So ngay thu   | [____45____]      | ngay   │ Estimated  │          │    │
│ │ DPO | So ngay chi   | [____30____]      | ngay   │ Estimated  │          │    │
│ │ DIO | So ngay ton   | [____60____]      | ngay   │ Manual     │          │    │
│ │ CCC | Chu ky tien   | 135 ngay (auto)   | ngay   │ Computed   │          │    │
│ │     │ (= DSO+DPO+DIO)|                   │        │            │          │    │
│ │ 🔴 = value out of expected range (BR-DAT-005-03)                        │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ CCC = DSO + DPO + DIO (auto-computed, readonly)                           │
│                                                                              │
│ Reference values from prior period: DSO=42 · DPO=28 · DIO=55              │
│ → Suggested values auto-populated from prior period                          │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 = value out of expected range (BR-DAT-005-03)
- CCC = DSO + DPO + DIO (auto-computed, readonly display)
- Suggested values auto-populated from prior period
- Manual override allowed (DIO only; DSO/DPO from historical)
- Publish requires all 🔴 resolved

"""
)

# ============================================================
# DAT-006: enhance
# ============================================================
SCREENS['DAT/006'] = (
    '.claude/screens/DAT/006/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Import bulk]  [Xem truoc]  [Save & Certify]  [Xuat loi]               │
│ DN: [Cty TNHH ABC ▼]   Che do: TT99                                     │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ BULK IMPORT PREVIEW TABLE ──────────────────────────────────────────┐    │
│ │ Ky       | Trang thai     | Rows   | Loi   | Actions                     │
│ │──────────┼────────────────┼────────┼───────┼─────────────────────────────│    │
│ │ 2024-Q1  | ✅ Certified  │  234   │   0   │ [Re-import]               │    │
│ │ 2024-Q2  | ✅ Certified  │  234   │   0   │ [Re-import]               │    │
│ │ 2024-Q3  | ⏳ Draft      │  230   │   4   │ [Review loi] [Import]    │    │
│ │ 2024-Q4  | 🔴 Failed     │    0   │ 234   │ [View errors]            │    │
│ │ 2025-Q1  | ⏳ Draft      │    0   │   0   │ [Import]                 │    │
│ │ ✅ = Certified (GOV-001) · ⏳ = Draft (pending cert) · 🔴 = Failed          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Tien do: 4/6 ky da nap  ·  Loi: 4 rows (Q3-2024)                          │
│                                                                              │
│ ┌─ ERROR DETAIL (click "View errors" or "Review loi") ─────────────────┐    │
│ │ Row | Field    | Error message                                         │    │
│ │─────┼──────────┼─────────────────────────────────────────────────────│    │
│ │  47 │ DT       │ Value must be > 0                                    │    │
│ │  89 │ LNST     │ Negative value not allowed for this metric            │    │
│ │ 112 │ TS       │ Balance check failed: TS ≠ NQ + VCSH                 │    │
│ │ 201 │ DSO      │ Value out of expected range (0-365 days)             │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Bulk import = zip of JSON files per period (BR-DAT-006-02)                 │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ Certified = GOV-001 certified (green)
- ⏳ Draft = pending (amber)
- 🔴 Failed = validation failed (red)
- Re-import available for certified periods (creates new draft)
- Bulk = zip of JSON per period (BR-DAT-006-02)

"""
)

# ============================================================
# DAT-101: enhance
# ============================================================
SCREENS['DAT/101'] = (
    '.claude/screens/DAT/101/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Ket noi nguon & lich nap"     [Luu]  [Huy]              │
│ [Kiem tra ket noi]                                                           │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ CONNECTION STATUS CARD ──────────────────────────────────────────────┐    │
│ │ [HOAT DONG 🟢]  Last sync: 30/06/2026 10:00  |  Rows: 150  |  Errors: 0 │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 1: KENH NAP ────────────────────────────────────────────────┐    │
│ │ Kenh nap *: [Ngan hang VCB ▼]  (BankConnectionConfig)                 │    │
│ │ Lich nhac (cron): [0 8 * * 1-5] ← 8:00 AM weekdays                 │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 2: OWNER & ALERTS ────────────────────────────────────────┐    │
│ │ Owner KTT *: [Nguyen Van A ▼]                                          │    │
│ │ Email alerts: [____________] (comma-separated)                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 3: HE THONG NGUON ────────────────────────────────────────┐    │
│ │ Allowed source systems: [□ ACC] [☑ BCTC] [□ ARAP] [□ WACC]           │    │
│ │                             [□ Inventory] [□ Manual]                     │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ LOAD HISTORY TABLE ──────────────────────────────────────────────────┐    │
│ │ Ngay           | Status   | Rows | Errors | Actions                       │
│ │────────────────┼──────────┼──────┼────────┼─────────────────────────────│    │
│ │ 30/06/2026 10:00 | ✅ OK |  150 |      0 | [Xem chi tiet]           │    │
│ │ 29/06/2026 08:05 | ✅ OK |  148 |      0 | [Xem chi tiet]           │    │
│ │ 28/06/2026 08:00 | 🔴 Fail |    0 |    12 | [Xem loi]               │    │
│ │ ✅ = success · 🔴 = failed (errors shown)                                   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🟢 HOAT DONG = connected · 🔴 Failed = error occurred
- ✅ OK = load successful · 🔴 Fail = load failed
- Last sync = readonly timestamp
- Cron expression visible to user (not hidden)
- Allowed source systems = multi-select checkboxes

"""
)

# ============================================================
# DAT-102: enhance
# ============================================================
SCREENS['DAT/102'] = (
    '.claude/screens/DAT/102/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Luu]  [Huy]  [Nhap mapping]  [Xuat mapping]                            │
├─ Z-AUX ───────────────────────────────────────────────────────────────────────┤
│ Tim kiem: [____________]   Loai: [Tat ca ▼]   Trang thai: [Tat ca ▼]     │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ MAPPING GRID (nts-t-grid) ──────────────────────────────────────────┐    │
│ │ Ma cot   | Nhan cot         | Domain item       | Loai  | Trang thai |    │
│ │──────────┼──────────────────┼───────────────────┼────────┼─────────────│    │
│ │ col_DT   | Doanh thu thuan  | DoanhThuThuan    │ Input │ Hoat dong ✅│    │
│ │ col_LNST | Loi nhuan ST     | LNST             │ Input │ Hoat dong ✅│    │
│ │ col_DSO  | So ngay thu     | DSO              │ Input │ Ngung dung ⏳│    │
│ │ col_CF   | Dong tien        | CashFlowNet      │ Output│ Hoat dong ✅│    │
│ │ 🔴 = validation error → Publish blocked                                 │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ ADD/MAP ITEM FORM ──────────────────────────────────────────────────┐    │
│ │ Ma cot *: [_________]   Nhan cot *: [_____________________]         │    │
│ │ Domain item *: [DoanhThuThuan ▼]   Loai: [Input ▼]                  │    │
│ │ Validation rule: [_________________________]                          │    │
│ │                                                 [Luu]  [Huy]          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ✅ = Hoat dong (active) · ⏳ = Ngung dung (inactive) · 🔴 = error        │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ = Hoat dong (active, used in import)
- ⏳ = Ngung dung (inactive, ignored in import)
- 🔴 = validation error → prevents publish
- Domain item must exist in Formula Catalog (FRM-001)
- Duplicate col code → error (BR-DAT-102-04)

"""
)

# ============================================================
# DAT-103: enhance
# ============================================================
SCREENS['DAT/103'] = (
    '.claude/screens/DAT/103/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Nguong stale & canh bao"   [Luu]  [Huy]  [Kiem tra]   │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ SECTION 1: NGUONG STALE ─────────────────────────────────────────────┐    │
│ │ Nguong stale BCTC (ngay) *   [____30____]   Mặc định: 30 quý / 7 tháng│    │
│ │ Nguong stale NH (ngay) *     [_____2_____]   Mặc định: 2 ngày         │    │
│ │ Nguong stale AR/AP (ngay) * [_____3_____]   Mặc định: 3 ngày         │    │
│ │                                                                          │    │
│ │ 🔴 = value out of allowed range                                          │    │
│ │ Stale = data not refreshed within threshold days (BR-DAT-103-02)        │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 2: NGUONG LECH & CANH BAO ─────────────────────────────────┐    │
│ │ lech BCTC-NH (%) *  [_____5.0_____]   (threshold for BCTC-NH mismatch) │    │
│ │                                                                          │    │
│ │ Email canh bao *  [nguyenvana@company.com, b @company.com]            │    │
│ │     (comma-separated, validated as email format)                          │    │
│ │                                                                          │    │
│ │ Kenh canh bao *  [☑ Email]  [☑ In-app]  [□ SMS]                     │    │
│ │     (multi-select)                                                       │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Stale → yellow badge on DATA-001 dashboard                                   │
│ lech → warning on DATA-001 when BCTC ≠ NH bank statement                    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 = out of allowed range
- Stale BCTC default: 30 quý / 7 tháng (BR-DAT-103-02)
- Stale NH default: 2 ngày (daily sync)
- Stale AR/AP default: 3 ngày (weekly cycle)
- Email = comma-separated, validated format
- Kenh: multi-select Email / In-app / SMS

"""
)

# ============================================================
# FRM-101: enhance
# ============================================================
SCREENS['FRM/101'] = (
    '.claude/screens/FRM/101/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV ←]  "Quan ly Bien so He thong"   [Them bien]  [Nhap tu Excel]     │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ Loai: [Tat ca ▼]   Nguon: [Tat ca ▼]   Tim kiem: [______________]     │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ VARIABLES GRID (nts-t-grid) ──────────────────────────────────────────┐    │
│ │ Ma bien | Ten hien thi     | Loai  | Nguon | Don vi | Gia tri HT | Ky HT | Actions │
│ │─────────┼─────────────────┼────────┼────────┼────────┼─────────────┼────────┼─────────│    │
│ │ {DoanhThu}| Doanh thu     | So    │ BCTC  │ VND   │ 1,000.000  │ 2025  │[Sua][Xoa]│    │
│ │ {LNST}   | Loi nhuan ST   | Tien  │ BCTC  │ VND   │ 200.000.000 │ 2025  │[Sua][Xoa]│    │
│ │ {CA}     | Tai san ngan han| So    │ BCTC  │ VND   │ 500.000.000 │ 2025  │[Sua][Xoa]│    │
│ │ {DSO}    │ So ngay thu   │ So    │ Manual │ ngay  │      45     │ 2025  │[Sua][Xoa]│    │
│ │ ● = active in formula (used by FRM-001) · ○ = available               │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ ADD/EDIT VARIABLE FORM (slide-in panel) ──────────────────────────────┐    │
│ │ Ma bien *: [__]  (e.g. {DoanhThu})                                     │    │
│ │ Ten hien thi *: [____________________]                                  │    │
│ │ Loai *: [So ▼] [Tien ▼] [Phan tram ▼]                                │    │
│ │ Nguon *: [BCTC ▼] [Manual ▼] [WACC ▼]                                 │    │
│ │ Don vi *: [VND ▼] [Ty dong ▼] [ngay ▼] [% ▼]                         │    │
│ │ Gia tri hien tai: [______________]  Ky: [2025 ▼]                     │    │
│ │                                                  [Luu]  [Huy]          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ● = used in active formula → [Xoa] disabled (BR-FRM-101-05)              │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ● = used by active formula (FRM-001) → cannot delete
- ○ = available (not used) → can delete
- Manual = user-entered · BCTC = from financial statements
- Gia tri HT = current period value · Ky HT = current period

"""
)

# ============================================================
# FRM-102: enhance
# ============================================================
SCREENS['FRM/102'] = (
    '.claude/screens/FRM/102/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV ←]  "Moi truong Kiem thu Cong thuc"   [Them UC]  [Xuat ket qua]   │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ FORMULA SELECTOR ────────────────────────────────────────────────────┐    │
│ │ Cong thuc: [#30 ROE ▼]  ← dropdown search from FRM-001 catalog           │    │
│ │ Version: v1.0 · Status: Hoat dong ✅                                    │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TEST CASES TABLE ─────────────────────────────────────────────────────┐    │
│ │ #   | Ky         | Input values                    | Ket qua   | Status |    │
│ │──────┼────────────┼─────────────────────────────────┼────────────┼────────│    │
│ │  1  | 2025-Q2  │ NetIncome=1.234T, Equity=6.678T │   18.48%  │ ✅    │    │
│ │  2  | 2024-Q4  │ NetIncome=1.100T, Equity=6.000T │   18.33%  │ ✅    │    │
│ │  3  | 2024-Q2  │ NetIncome=  950T, Equity=5.500T │   17.27%  │ ✅    │    │
│ │  4  | 2023-Q4  │ NetIncome=  800T, Equity=5.200T │   15.38%  │ ✅    │    │
│ │  5  | 2025-Q3  │ NetIncome=1.300T, Equity=7.000T │   18.57%  │ ⏳    │    │
│ │  6  | 2023-Q2  │ NetIncome=  750T, Equity=5.000T │   15.00%  │ 🔴    │    │
│ │ ✅ = PASS (within expected range) · ⏳ = PENDING · 🔴 = FAIL (out of range)│    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ RUN RESULT ──────────────────────────────────────────────────────────┐    │
│ │ Ket qua: ROE = 1,234 / 6,678 = 18.48%                               │    │
│ │ Expected: 18.0% - 19.0%  → ✅ PASS                                    │    │
│ │                                                                          │    │
│ │ [Chay tat ca UC] ← execute all test cases for selected formula         │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Status: ✅ = all pass · ⏳ = some pending · 🔴 = any fail                   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ PASS = result within expected range
- ⏳ PENDING = test case not yet run
- 🔴 FAIL = result outside expected range
- [Chay tat ca UC] → POST /formulas/{id}/evaluate-batch
- Restore UC-FRM-102 = test case DTO (FRM-102 domain)

"""
)

# ============================================================
# GOV-001: enhance
# ============================================================
SCREENS['GOV/001'] = (
    '.claude/screens/GOV/001/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Tab: [Chot mot ky ▼] [Wizard dai ky]        [Export bao cao]             │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ Ky chips: [Q1-24] [Q2-24] [Q3-24] [Q4-24] [Q1-25] [Q2-25 ✓]     │
│                                                           ↑ selected (amber)  │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ READINESS CHECKLIST ────────────────────────────────────────────────┐    │
│ │ 1. BCTC Q2-2025 (B01/B02/B03): ✅ Present · ⏳ Draft · 🔴 Missing   │    │
│ │ 2. BCTC chua CERT ky khac: ⏳ 1 ky (Q1-25) pending                     │    │
│ │ 3. Nguong stale: ✅ OK · 🔴 STALE (DATA-103)                          │    │
│ │ 4. Nguon du lieu: ✅ OK · 🔴 disconnected (DAT-101)                    │    │
│ │ 5. WACC (CFN-101): ✅ 12.05% certified · 🔴 uncertified                │    │
│ │ 6. Ty gia: ✅ 1 USD = 24,500 VND · 🔴 missing                         │    │
│ │                                                                              │    │
│ │ ✅ = OK · ⏳ = Warning · 🔴 = Blocker (cannot certify)                  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ CERTIFICATION PANEL (PRIMARY anchor) ────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Certification ID: CERT-2025-Q2-001                                     │    │
│ │ Period: Q2-2025                                                        │    │
│ │ DN: Cty TNHH ABC                                                       │    │
│ │ Che do: TT 99/2025                                                     │    │
│ │                                                                          │    │
│ │ Certified at: 30/06/2026 14:23:00                                    │    │
│ │ Certified by: Nguyen Van A (KTT)                                       │    │
│ │                                                                          │    │
│ │ paramHash: sha256(cert_config) ← locked at cert time                  │    │
│ │                                                                          │    │
│ │ Status: [DA CERT ✅] ← green badge                                     │    │
│ │                                                                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ [Chot ky] ← PRI · disabled if any 🔴 blockers                              │
│ [Mo lai ky] ← SEC · enabled for certified periods                          │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ = OK (ready)
- ⏳ = Warning (can still certify)
- 🔴 = Blocker (cannot certify until resolved)
- Chot ky disabled if any 🔴 blockers
- paramHash locked at certification time (GOV-001)
- Mo lai ky = reopen a certified period (creates new draft)

"""
)

# ============================================================
# ORD-002: enhance
# ============================================================
SCREENS['ORD/002'] = (
    '.claude/screens/ORD/002/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — Detail density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Quay lai]  "Chi tiet lenh GD-001"           [Sua]  [Huy lenh]  [Xuat]  │
│ Trang thai: [Da khớp ✅] ← badge                                    │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ So TK: 1234567890 (TK Chinh VND)  |  So du: 188.5M  |  Han muc: 500M  │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ ORDER DETAIL ─────────────────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Ma lenh: GD-001                                                        │    │
│ │ Ngay tao: 18/09/2026 10:23:00                                         │    │
│ │                                                                          │    │
│ │ Loai: [Mua ▼]                                                          │    │
│ │ Ma chung khoan: [VNM ▼]  Vinamilk                                     │    │
│ │                                                                          │    │
│ │ So luong: [____100____]                                                │    │
│ │ Gia: [__85.000__] VND  →  Thanh tien: 8.500.000 VND               │    │
│ │                                                                          │    │
│ │ Loai lenh: [Gia thi truong ▼]  (LO, MOK, MTL, ATO, PT)             │    │
│ │                                                                          │    │
│ │ Trang thai: Da khớp ✅                                                 │    │
│ │ Gia khớp: 85.000 VND (avg)                                           │    │
│ │ So luong khớp: 100 / 100                                              │    │
│ │                                                                          │    │
│ │ Thanh tien: 8.500.000 VND                                             │    │
│ │ Phí giao dich: 8.500 VND (0.1%)                                       │    │
│ │                                                                          │    │
│ │ ✅ = Da khớp · ⏳ = Cho khớp · 🔴 = Da huy                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ [Sua] ← enabled iff status = PENDING/PARTIAL (BR-ORD-002-03)              │
│ [Huy lenh] ← enabled iff status = PENDING/PARTIAL (BR-ORD-002-04)        │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ = Da khớp (FILLED) — read-only
- ⏳ = Cho khớp (PENDING/PARTIAL) — editable/cancellable
- 🔴 = Da huy (CANCELLED) — read-only, struck through
- Sua disabled if status ≠ PENDING/PARTIAL
- Huy lenh disabled if status = FILLED/CANCELLED

"""
)

# ============================================================
# PFL-002B: enhance (CREATE/MODIFY modal)
# ============================================================
SCREENS['PFL/002B'] = (
    '.claude/screens/PFL/002B/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-G / Modal / D2 — Form density)
┌─ Z-DLG ───────────────────────────────────────────────────────────────────────┐
│ [✕ Dong]  "Tao / Sua danh muc"                                              │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ PORTFOLIO FORM ──────────────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Ten danh muc *: [Danh muc chinh ________________________________]      │    │
│ │                                                                          │    │
│ │ Loai: [Co phieu ▼]  [Trai phieu ▼]  [Mix ▼]                          │    │
│ │                                                                          │    │
│ │ Mo ta: [_________________________________________________________]     │    │
│ │                                                                          │    │
│ │ Tai khoan ngan hang: [TK Chinh VND 1234567890 ▼]                     │    │
│ │   → So du hien co: 10.234.000.000 VND                                  │    │
│ │                                                                          │    │
│ │ Muc tieu dau tu:                                                        │    │
│ │   [Danh muc chinh]  [Danh muc con]                                     │    │
│ │     (parent can hold child portfolios)                                  │    │
│ │                                                                          │    │
│ │ Chi so co so:                                                           │    │
│ │   [VN-Index ▼] (benchmark)                                            │    │
│ │                                                                          │    │
│ │────────────────────────────────────────────────────────────────────────────│    │
│ │                                                                          │    │
│ │                  [Luu danh muc]  [Huy]                                 │    │
│ │                    ↑ PRI         ↑ SEC                                  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Validation: Ten danh muc unique per user (BR-PFL-002B-03)                   │
│ Success: "Tao danh muc thanh cong" → close modal + refresh PFL-001 table   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Success: modal auto-dismiss + PFL-001 refreshes
- Error: "Tao that bai" → modal stays open, error banner
- Ten unique per user (BR-PFL-002B-03)
- So du shown from BankAccountVO balance

"""
)

# ============================================================
# SEC-002B: enhance (lazy-loaded chart tab)
# ============================================================
SCREENS['SEC/002B'] = (
    '.claude/screens/SEC/002B/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D1 — Detail density, lazy-loaded tab)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Quay lai]  "VNM — Vinamilk — Gia"                                      │
│ [HOSE] [FMCG] [Co phieu]  [☆ Watchlist]                                 │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ Time range: [1D] [1W] [1M ▼] [3M] [6M] [1Y] [All]    ← radio chips   │
│                          ↑ active = blue background                           │
│                                                                              │
│ ┌─ PRICE CHART (70% viewport height) ──────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Candlestick chart:                                                       │    │
│ │ • Green candle = close > open (gia tang)                                │    │
│ │ • Red candle = close < open (gia giam)                                 │    │
│ │                                                                          │    │
│ │ Volume bars (bottom 20% of chart):                                      │    │
│ │ • Green = up day volume                                                 │    │
│ │ • Red = down day volume                                                 │    │
│ │                                                                          │    │
│ │ Crosshair on hover: Date | O | H | L | C | Vol                        │    │
│ │   O=85.000  H=85.500  L=84.200  C=85.000  Vol=2.5M                   │    │
│ │                                                                          │    │
│ │ Tooltip: price at crosshair position                                    │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ CHART CONTROLS ─────────────────────────────────────────────────────┐    │
│ │ [Chu K ▼] [Hinh nen ▼]  ☑ Volume  ☐ Moving avg  ☐ Bollinger          │    │
│ │ Chu K: Line / Candlestick / Area                                         │    │
│ │ Moving avg: MA(5) · MA(20) · MA(60) toggleable overlays                  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ LAZY LOADED: chart tab mounted only when user clicks "Bieu do" tab        │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Green candle = close > open (price up)
- Red candle = close < open (price down)
- Volume bars: green = up day, red = down day
- MA overlays: toggleable moving averages (5/20/60 day)
- Chart tab = lazy-loaded (not on parent SEC-002 mount)

"""
)

# ============================================================
# SYS-102: enhance
# ============================================================
SCREENS['SYS/102'] = (
    '.claude/screens/SYS/102/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Thue suat cho mo hinh phan tich"     Chi phi von BQ = (E/V)×Re + (D/V)×Rd×(1−T) │
│                                                   [Luu]  [Huy]               │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ TAX RATE FORM ───────────────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Thue suat mo hinh (%) *                                                 │    │
│ │ [____20____] %  ← editable · range: 0-50%                             │    │
│ │                                                                          │    │
│ │ He so sau thue: (1 - T) = 0.80 ← ALGO-SYS102-003                      │    │
│ │     (auto-computed, readonly display)                                    │    │
│ │                                                                          │    │
│ │────────────────────────────────────────────────────────────────────────────│    │
│ │                                                                          │    │
│ │ PP VAT (tham chieu):                                                    │    │
│ │ [Truc tiep ▼]                                                          │    │
│ │   → Phuong phap truc tiep: tinh thue tren gia tri gia tang               │    │
│ │                                                                          │    │
│ │ Ky ke khai VAT (tham chieu):                                            │    │
│ │ [Hang thang ▼]                                                         │    │
│ │   → Ky ke khai thue GTGT                                               │    │
│ │                                                                          │    │
│ │ ℹ️ Cai dat nay chi anh huong mo hinh Chi phi von BQ va NPV              │    │
│ │                                                                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Default: 20% if not saved (BR-SYS102-02)                                    │
│ Out of range: "Thuế suất phải từ 0 đến 50%" (BR-SYS102-01)               │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Thue suat: editable, range 0-50%
- (1-T) = auto-computed readonly
- PP VAT = VAT method reference (not editable here)
- Ky VAT = VAT declaration period (reference)
- ℹ️ = general-info tooltip explaining impact
- Saved → WACC on CFN-001 recomputed (BR-SYS102-03)

"""
)

# ============================================================
# TAX-001: enhance
# ============================================================
SCREENS['TAX/001'] = (
    '.claude/screens/TAX/001/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Quan ly thue"   [Tao bao cao]  [Thu hoach]  [Xuat CSV]               │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI Summary (TT 111/2013/TT-BTC — Dieu 11.b.2 basis):                    │
│ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐    │
│ │ Thue phai nap│ │ Da thuc hien  │ │ Chu thuc hien │ │ Thue da nap   │    │
│ │  50.000.000  │ │  35.000.000  │ │  15.000.000  │ │  35.000.000  │    │
│ │    VND      │ │    VND      │ │    VND      │ │    VND      │    │
│ └───────────────┘ └───────────────┘ └───────────────┘ └───────────────┘    │
│ 🔴 Chu thuc hien > 0 → red warning (tax liability not covered)                │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Tax Lots ▼] | [Wash Sales] | [Thu hoach] | [Bao cao]    ← tab strip  │
│                                                                              │
│ ┌─ TAB: TAX LOTS (default) ──────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ ┌─ TAX LOTS TABLE (nts-t-grid) ───────────────────────────────────────┐  │    │
│ │ │ Ma CK  | SL     | Gia mua  | GT TT     | Lai/Lo   | Ky han  | Wash? |  │    │
│ │ │────────┼────────┼──────────┼───────────┼──────────┼─────────┼────────│  │    │
│ │ │ VNM   |  1,000 |  82.000  |  82.000.000 |  +3.000.000 | Q2-25 |  No  │  │    │
│ │ │ FPT   |    500 | 110.000  |  55.000.000 |  +5.000.000 | Q2-25 |  No  │  │    │
│ │ │ HPG   |  2,000 |  38.500  │  77.000.000 |  -5.000.000 | Q1-25 | 🔴  │  │    │
│ │ │ 🔴 Wash Sale detected (FIFO violation, BR-TAX-001-05)                 │  │    │
│ │ └────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ Tax Lots = (proceeds × 0.1%) per TT 111/2013/TT-BTC (Dieu 10/11)     │  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: WASH SALES ──────────────────────────────────────────────────────┐    │
│ │ 🔴 = Wash sale detected (sold at loss, repurchased within 30 days)       │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: THU HOACH ───────────────────────────────────────────────────────┐    │
│ │ Tax loss harvesting: sell positions at loss to offset capital gains      │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Chu thuc hien > 0 → KPI red (uncovered tax liability)
- 🔴 Wash Sale = FIFO violation (sold at loss, repurchased within 30 days)
- Tax rate: 0.1% of proceeds (TT 111/2013/TT-BTC Dieu 10/11)
- Wash Sale → disallowed loss deduction (BR-TAX-001-05)

"""
)

# ============================================================
# TAX-002: enhance
# ============================================================
SCREENS['TAX/002'] = (
    '.claude/screens/TAX/002/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Bao cao thue"   [Tai]  [In]  [Xuat PDF]                                │
│ Ky: [Q2-2026 ▼]   DN: [Cty TNHH ABC ▼]                                  │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ TAX REPORT PREVIEW ──────────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │                    BAO CAO QUYET TOAN THUE THU NHAP DOANH NGHIEP          │    │
│ │                         Ky Q2-2026 (01/04 - 30/06/2026)                   │    │
│ │                         Cty TNHH ABC — MST: 0123456789                    │    │
│ │                                                                              │    │
│ │ ┌─ PART A: TAX LIABILITY ─────────────────────────────────────────────┐  │    │
│ │ │ Tong doanh thu:              |  500.000.000.000 VND                 │  │    │
│ │ │ Tong chi phi:               | (350.000.000.000) VND                │  │    │
│ │ │ Loi nhuan truoc thue:       |  150.000.000.000 VND                │  │    │
│ │ │ Thue suat (%):             |       20%                            │  │    │
│ │ │───────────────────────────────────────────────────────────────────│  │    │
│ │ │ Thue TNDN phai nap:        |   30.000.000.000 VND                │  │    │
│ │ │ Da nop:                   |  (25.000.000.000) VND                │  │    │
│ │ │───────────────────────────────────────────────────────────────────│  │    │
│ │ │ Con phai nap:               |    5.000.000.000 VND 🔴             │  │    │
│ │ │ 🔴 = con phai nap > 0 (must pay additional tax)                   │  │    │
│ │ └────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ ┌─ PART B: TAX WITHHOLDING ────────────────────────────────────────┐  │    │
│ │ │ TNCN da khau tru:          |   2.000.000.000 VND                │  │    │
│ │ │ TNCN da nop:               |  (1.500.000.000) VND               │  │    │
│ │ │ Con phai nap:               |     500.000.000 VND                │  │    │
│ │ └────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ 🔴 = con phai nap > 0 (additional tax due)                                  │
│ ✅ = da nop > thue phai nap (overpaid, refund possible)                     │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Con phai nap > 0 = additional tax due
- ✅ Da nop > Thue phai nap = overpaid, refund possible
- Part A = TNDN · Part B = TNCN withholding
- Thue TNDN = (Doanh thu - Chi phi) × 20% (or model rate from SYS-102)

"""
)

# ============================================================
# TSX-101: enhance
# ============================================================
SCREENS['TSX/101'] = (
    '.claude/screens/TSX/101/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Bo metric yeu thich & dai ky mac dinh"    [Luu]  [Huy]  [Dat lai mac dinh] │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ SECTION 1: MAC DINH WORKSPACE ────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Grain mac dinh: [Quy ▼]   Dải ky lui: [12 Quy ▼]   Mode mo: [Dai ▼]  │    │
│ │                                                                          │    │
│ │ Chi tieu yeu thich:                                                       │    │
│ │ [ROE ×] [DSO ×] [ROA ×] [+ Them]  ← chip selector (max 20)           │    │
│ │  ↑ selected (blue) ·  🔴 = at limit (20)                                │    │
│ │                                                                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 2: PRESET PACKS ─────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ ┌─ PRESET PACKS TABLE ──────────────────────────────────────────────┐  │    │
│ │ │ Ten goi       | Chi tieu (comma-separated)              | Mac dinh |  │    │
│ │ │───────────────┼─────────────────────────────────────────┼──────────│  │    │
│ │ │ Sinh loi     │ ROE, ROA, EPS, NPM, P/E, P/B           |    [✓]   │  │    │
│ │ │ Thanh khoan  │ DSO, DPO, CCC, Current Ratio, Quick     |    [ ]   │  │    │
│ │ │ Rui ro       │ Beta, VaR, Sharpe, Max DD, Sortino      |    [ ]   │  │    │
│ │ │ Lich su      │ Rev Growth, SGR, CAGR, YoY               |    [ ]   │  │    │
│ │ │ ✅ = default active preset · [✓] = checkbox to set as default        │  │    │
│ │ └───────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                          │    │
│ │ [+ Tao goi moi] ← add new preset pack                                    │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Dirty state: [Luu] enabled · Success: "Luu thanh cong"                        │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Chi tieu = at limit (20 metrics max)
- ✅ = default active preset (only one can be default)
- Grain: Quy / Thang / Nam
- Dải kỳ lùi: 4Q / 8Q / 12Q / 16Q / 20Q
- Mode mo: Dai / Don ky / So sanh 2 ky

"""
)

# ============================================================
# TSX-102: enhance
# ============================================================
SCREENS['TSX/102'] = (
    '.claude/screens/TSX/102/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Ky phan tich & Bao cao"   [Luu]  [Huy]  [Kiem tra trung lap]          │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ PERIOD SPINE SETTINGS ─────────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Grain: [Quy ▼]  (Quarterly — most common for financial analysis)        │    │
│ │                                                                          │    │
│ │ Dải ky:                                                                 │    │
│ │ Bat dau: [Q1-2020 ▼]                                                    │    │
│ │ Ket thuc: [Q2-2026 ▼]                                                   │    │
│ │                                                                          │    │
│ │ → 26 quarters (2020-Q1 through 2026-Q2)                                 │    │
│ │                                                                          │    │
│ │────────────────────────────────────────────────────────────────────────────│    │
│ │                                                                          │    │
│ │ Ky thuoc (horizon): [12 Quy ▼]  → 3 năm ahead projection              │    │
│ │                                                                          │    │
│ │ Ky he thong:                                                             │    │
│ │ • 26 ky lich su (Q1-2020 → Q2-2026) ← solid in spine                 │    │
│ │ • 12 ky du bao (Q3-2026 → Q2-2029) ← dashed / projection            │    │
│ │                                                                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ PERIOD VISUAL TIMELINE ──────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ |░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░|─────────|-----------|           │    │
│ │ Q1-20                                    Q2-26      Q3-26  Q2-29    │    │
│ │ ██ = lich su (solid)  ─── = du bao (dashed)                           │    │
│ │ 🔴 = CERT missing (gap in certification)                                │    │
│ │ ✅ = CERT OK (GOV-001)                                                 │    │
│ │                                                                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Grain affects all analytics screens (TSX-001/002/003) + TSX-101 presets   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 = CERT missing (no GOV-001 cert for that period)
- ✅ = CERT OK (GOV-001 certified)
- ─── dashed = projection/future period
- ███ solid = historical/actual data
- Grain = Quy / Thang / Nam (affects all TSX screens)
- Horizon = 12Q default (3-year forward projection)

"""
)

# ============================================================
# UID-001: enhance
# ============================================================
SCREENS['UID/001'] = (
    '.claude/screens/UID/001/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-G / Drawer / D2 — Side-drawer overlay)
┌─ Z-DRAWER (560px width, 90vh max, backdrop click-to-close) ───────────────┐
│ "Giai thich KPI"                                    [✕ Dong]              │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ KPI IDENTITY ──────────────────────────────────────────────────────┐    │
│ │ ROE — Tong hop ROE (Ty suat loi nhuan tren von chu so huu)           │    │
│ │ Category: Ty suat sinh loi                                             │    │
│ │ Formula: #30 = NetIncome / ShareholdersEquity                         │    │
│ │ Value: 18.5%                                                          │    │
│ │ Source: CFN-001 Dupont analysis  |  Updated: Q2-2026                │    │
│ │ Certification: CERT-2025-Q2-001  [✓ Da chung thuc]                 │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ INPUT BREAKDOWN (PRIMARY DATA) ─────────────────────────────────────┐    │
│ │ Component      | Value        | Source        | Period   | Formula       │    │
│ │────────────────┼──────────────┼───────────────┼──────────┼───────────────│    │
│ │ NetIncome      |  1.234 Tỷ  | B02 KQHDKD   | Q2-2026  | #31           │    │
│ │ ShareholdersEq |  6.678 Tỷ  | B01 CDKT     | Q2-2026  | #50           │    │
│ │                                                                          │    │
│ │ Click row → drill to source screen (B02 → DAT-002, B01 → DAT-002)      │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ CALCULATION LINEAGE (PRIMARY LOGIC) ────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Step 1: Lay NetIncome                                                 │    │
│ │   = #31 (B02 KQHDKD row)                                              │    │
│ │   = 1,234,000,000                                                     │    │
│ │   ─────────────────────────────────────────────────────────────────────   │    │
│ │ Step 2: Lay ShareholdersEquity                                         │    │
│ │   = #50 (B01 CDKT row)                                                │    │
│ │   = 6,678,000,000                                                     │    │
│ │   ─────────────────────────────────────────────────────────────────────   │    │
│ │ Step 3: Tinh ROE = NetIncome / ShareholdersEquity                   │    │
│ │   = 1,234,000,000 / 6,678,000,000                                     │    │
│ │   = 18.48%                                                            │    │
│ │   ─────────────────────────────────────────────────────────────────────   │    │
│ │ Step 4: Lam tron 18.5%                                                │    │
│ │                                                                          │    │
│ │ [Sao chep cong thuc] ← copy LaTeX to clipboard                         │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Panel: 560px (desktop), 100% (mobile), max-height 90vh
- Backdrop: rgba(0,0,0,0.4) click-to-close
- Close: ✕ button or Escape key
- [Sao chep cong thuc] → copy LaTeX formula to clipboard
- Click input row → drill to source (DAT-002 B01/B02)
- [✓ Da chung thuc] = GOV-001 certified badge

"""
)

# ============================================================
# UID-002: enhance (period selector bar)
# ============================================================
SCREENS['UID/002'] = (
    '.claude/screens/UID/002/a/SPEC.md',
    """### 4.3 Wireframe

```
FULL SCREEN (SDL-A / S2 / D1 — Analytics density, embedded component)
┌─ Z-WORK ───────────────────────────────────────────────────────────────────────┐
│                                                                              │
│ ┌─ GRAIN ROW ──────────────────────────────────────────────────────────┐    │
│ │ [Quy]  [Thang]  [Nam]  ← grain toggle (radio)                        │    │
│ │   ↑ active = blue underline · default = Quy                              │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ PERIOD NAV ROW ─────────────────────────────────────────────────────┐    │
│ │ [← Q1-2025]  [Q2-2025]  [Q3-2025]  [Q4-2025]  [Q1-2026]  [→ Q2-2026] │    │
│ │            ↑ selected = blue/bold                                         │    │
│ │ Click ←/→ to navigate previous/next period                               │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ PRESETS ROW ────────────────────────────────────────────────────────┐    │
│ │ [Q nay] [Q cuoi] [6Q] [12Q] [20Q]  ← period range presets           │    │
│ │     ↑ active = blue bg                                                   │    │
│ │ Click → sets from/to on Period Range selector                            │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ COMPARE ROW (optional — shown when mode = COMPARE_2) ──────────────┐    │
│ │ So sanh voi: [Q1-2025 ▼]   ← base period selector                   │    │
│ │ [Tat ca ky ▼] [Q1-2025] [Q2-2024] [Q3-2024] [Q4-2024]            │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Period bar emits: Grain, fromPeriodId, toPeriodId, comparePeriodId      │
│ Child component receives: onPeriodChange(periodQuery)                      │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Grain = Quy / Thang / Nam (affects all downstream analytics)
- Period nav = ←/→ arrows move one period at a time
- Presets = Q nay / Q cuoi / 6Q / 12Q / 20Q (quick range selection)
- Compare = optional COMPARE_2 mode (shown conditionally)
- Emits: Grain, fromPeriodId, toPeriodId, comparePeriodId

"""
)

# ============================================================
# Apply all
# ============================================================
for key, (path, new_43) in SCREENS.items():
    if not os.path.exists(path):
        print(f'SKIP: {key} (no SPEC.md)')
        continue
    with open(path, 'rb') as f:
        raw = f.read()
    for pat in [b'### 4.3 Wire', b'### 4.3 ASCII', b'### 4.3 wire']:
        idx43 = raw.find(pat)
        if idx43 >= 0:
            break
    if idx43 < 0:
        for pat in [b'## 4.3 Wire', b'## 4.3 ASCII']:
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

print('\nBatch 4c DONE')
