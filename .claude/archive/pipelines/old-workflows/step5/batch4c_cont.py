# -*- coding: utf-8 -*-
"""Batch 4c continuation: remaining files after interrupt."""

import os

REMAINDER = {}

REMAINDER['SEC/002B'] = (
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
│ │ Volume bars (bottom 20%):                                               │    │
│ │ • Green = up day · Red = down day                                     │    │
│ │                                                                          │    │
│ │ Crosshair on hover: Date | O | H | L | C | Vol                      │    │
│ │   O=85.000  H=85.500  L=84.200  C=85.000  Vol=2.5M                │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ CHART CONTROLS ─────────────────────────────────────────────────────┐    │
│ │ [Chu K ▼] [Hinh nen ▼]  ☑ Volume  ☐ Moving avg  ☐ Bollinger      │    │
│ │ Chu K: Line / Candlestick / Area                                         │    │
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

REMAINDER['SYS/102'] = (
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

REMAINDER['TAX/001'] = (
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
│ │                                                                          │    │
│ │ ┌─ TAX LOTS TABLE (nts-t-grid) ───────────────────────────────────────┐  │    │
│ │ │ Ma CK  | SL     | Gia mua  | GT TT     | Lai/Lo   | Ky han  | Wash? |  │    │
│ │ │────────┼────────┼──────────┼───────────┼──────────┼─────────┼────────│  │    │
│ │ │ VNM   |  1,000 |  82.000  │  82.000.000 │  +3.000.000 | Q2-25 |  No  │  │    │
│ │ │ FPT   |    500 | 110.000  │  55.000.000 │  +5.000.000 | Q2-25 |  No  │  │    │
│ │ │ HPG   |  2,000 |  38.500  │  77.000.000 │  -5.000.000 | Q1-25 | 🔴  │  │    │
│ │ │ 🔴 Wash Sale detected (FIFO violation, BR-TAX-001-05)                   │  │    │
│ │ └────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                          │    │
│ │ Tax Lots = (proceeds × 0.1%) per TT 111/2013/TT-BTC (Dieu 10/11)     │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: WASH SALES ──────────────────────────────────────────────────────┐    │
│ │ 🔴 = Wash sale detected (sold at loss, repurchased within 30 days)       │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: THU HOACH ───────────────────────────────────────────────────────┐    │
│ │ Tax loss harvesting: sell positions at loss to offset capital gains          │    │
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

REMAINDER['TAX/002'] = (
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
│ │                                                                          │    │
│ │                    BAO CAO QUYET TOAN THUE THU NHAP DOANH NGHIEP          │    │
│ │                         Ky Q2-2026 (01/04 - 30/06/2026)                   │    │
│ │                         Cty TNHH ABC — MST: 0123456789                    │    │
│ │                                                                          │    │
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
│ │                                                                          │    │
│ │ ┌─ PART B: TAX WITHHOLDING ────────────────────────────────────────┐  │    │
│ │ │ TNCN da khau tru:          |   2.000.000.000 VND                │  │    │
│ │ │ TNCN da nop:               |  (1.500.000.000) VND               │  │    │
│ │ │ Con phai nap:               |     500.000.000 VND                │  │    │
│ │ └────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                          │    │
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

REMAINDER['TSX/101'] = (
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

REMAINDER['TSX/102'] = (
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

REMAINDER['UID/001'] = (
    '.claude/screens/UID/001/a/SPEC.md',
    """### 4.3 ASCII wireframe

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ "Giai thich KPI"                                              [✕ Dong]       │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ KPI IDENTITY ──────────────────────────────────────────────────────┐    │
│ │ ROE — Ty suat loi nhuan tren von chu so huu                            │    │
│ │ Category: Ty suat sinh loi                                             │    │
│ │ Formula: #30 = NetIncome / ShareholdersEquity                         │    │
│ │ Value: 18.5%                                                          │    │
│ │ Source: CFN-001 Dupont analysis  |  Updated: Q2-2026                  │    │
│ │ Certification: CERT-2025-Q2-001  [✓ Da chung thuc]                   │    │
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
│                                                                              │
│ Panel: 560px (desktop), 100% (mobile), max-height 90vh, backdrop rgba(0,0,0,0.4) │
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

REMAINDER['UID/002'] = (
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
│ │            ↑ selected = blue/bold                                           │    │
│ │ Click ←/→ to navigate previous/next period                               │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ PRESETS ROW ────────────────────────────────────────────────────────┐    │
│ │ [Q nay] [Q cuoi] [6Q] [12Q] [20Q]  ← period range presets           │    │
│ │     ↑ active = blue bg                                                   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ COMPARE ROW (optional — shown when mode = COMPARE_2) ──────────────┐    │
│ │ So sanh voi: [Q1-2025 ▼]   ← base period selector                   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Period bar emits: Grain, fromPeriodId, toPeriodId, comparePeriodId          │
│ Child component receives: onPeriodChange(periodQuery)                        │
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

for key, (path, new_43) in REMAINDER.items():
    if not os.path.exists(path):
        print(f'SKIP: {key} (no SPEC.md)')
        continue
    with open(path, 'rb') as f:
        raw = f.read()
    # Find section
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

print('\nBatch 4c continuation DONE')
