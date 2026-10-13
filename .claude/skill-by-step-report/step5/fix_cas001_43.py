# -*- coding: utf-8 -*-
with open('.claude/screens/CAS/001/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('### 4.3 Wireframe')
rest = content[idx+3:]
next_idx = rest.index('### 4.4')

old_section = content[idx:idx+3+next_idx]

new_section = """### 4.3 ASCII Wireframe (SDL glyphs)

```
FULL SCREEN (SDL-B / T2 -- cash position dashboard, D1 density)
Domain grain: CashPosition (Aggregate Root) -- per bank account per snapshot
BC: Cash Flow (BC-7) -- Cash Dashboard sub-domain
VPs: TaiKhoanNH, TongSoDuKhaDung, DongTienThuanLuyKe, HeSoThanhToanNhanh, HeSoTienMat, NguonSo
NO CCC/DSO/DIO/DPO here -- these belong to CAS-003 (CCC analysis)

Z-CMD:
  Bank account tabs: [VCB 1234567890] [TCB 9876543210] [+Thêm]
  [+Thêm] = [SEC] nav to CAS-101 (bank account configuration)
  Bank tab click = switch CashPosition snapshot to that account

Z-SUB: KPI strip (4 KPIs in 1 row)
  ┌─ KPI STRIP ─────────────────────────────────────────────────────────────┐
  │  TongSoDuKhaDung     DongTienThuanLuyKe       HeSoThanhToanNhanh   HeSoTienMat  │
  │  154.230 tỷ đ         LK 30 ngày: +12.5 tỷ      1.42 lần           0.68 lần   │
  └─────────────────────────────────────────────────────────────────────────┘
  TongSoDuKhaDung = sum(availableBalance) across linked bank accounts (domain \xa7 2)
    availableBalance = account balance - pending items (bank liquidity, NOT GL 112)
  DongTienThuanLuyKe = sum(inflow) - sum(outflow) in [TuNgay, DenNgay] (domain \xa7 2)
    default range: today - 30 days to today
  HeSoThanhToanNhanh = (TS_luong_dong - Hang_ton_kho) / No_ngan_han (domain \xa7 2)
    = (B01 row 112 - B01 row 152) / B01 row 311
  HeSoTienMat = (Tien_mat + Tien_gui_NH) / No_ngan_han (domain \xa7 2)
    = (B01 row 111 + B01 row 112) / B01 row 311
  B01 row refs per domain design \xa7 6 (BC-3 inputs):
    row 111 = Tien_mat, row 112 = Tien_gui, row 152 = Hang_ton_kho, row 311 = No_ngan_han

Z-WORK:
  L1 -- Charts row
  ┌─ Donut: Phan bo theo NH ───────┬─ Cột: Thu / Chi theo tuần ────────────┐
  │                                  │                                       │
  │     [donut chart]              │   [stacked bar: inflow vs outflow]  │
  │                                  │                                       │
  │  VCB: 45%  TCB: 35%  Cash: 20%│   [4 tuần × inflow/outflow bars]    │
  └──────────────────────────────────┴───────────────────────────────────────┘
  Donut: TyLePhanBo by bank account (domain \xa7 2)
  Bar chart: weekly inflow/outflow for last 4 weeks (ALGO-CF-002)

  L2 -- Filters + Transaction Grid
  Bo loc: [Loai tiền ▼]  [Tu ngay ▼]  [Den ngay ▼]  [Lam moi]  [Xuat Excel]
  TuNgay default = today - 30 days; DenNgay default = today (domain BR-001)

  TRANSACTION GRID (nts-t-grid, full-width, paginated 20 rows/page):
  | Ngay GD | Noi dung          | Thu        | Chi        | So du       | Doi chieu | Thao tac |
  | 05/07   | Chuyen khoan den | 500.000.000| --        | 1.234.567.890| OK       | [Chi tiet]|
  | 04/07   | Thanh toan NCC   | --         | 150.000.000| 734.567.890 | OK       | [Chi tiet]|
  | 04/07   | Thanh toan NVL  | --         | 230.000.000| 884.567.890| RECONCILING| [Chi tiet]|
  | Ngay GD: date of bank transaction                                             |
  | Noi dung: transaction description                                             |
  | Thu / Chi: inflow (+) / outflow (-) amounts                                 |
  | So du: running balance after transaction                                      |
  | Doi chieu: reconciliation status (OK | RECONCILING | ERROR) per BR-003   |
  | Thao tac: [Chi tiet] nav to CAS-102 or transaction detail                   |

  RECONCILIATION ALERT (below grid):
  ┌─ CANH BAO DOI CHIEU ───────────────────────────────────────────────────┐
  │ Chenh lech: TienCuoiKy(B03) = 150 tỷ ≠ SoDuHienTai(CF-01) = 154 tỷ  │
  │   Δ = +4 tỷ (CF-01 cao hon B03).  [Doi chieu]  [Chi tiet]         │
  └─────────────────────────────────────────────────────────────────────────┘
  Per domain BR-003: if |TienCuoiKy(B03) - SoDuHienTai| > threshold -> yellow banner
  This is the CAS-001 vs CAS-003 cross-check per domain \xa7 5

  STALE BADGE: if asOf > 48 hours -> stale badge on bank account tab (domain BR-004)
  FEED_ERROR STATE: feed sync error -> yellow banner + error detail (domain BR-005)
```

### Domain alignment notes (\xa7 4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Bank tabs | BankAccount entity | One tab per linked bank account |
| TongSoDuKhaDung KPI | TongSoDuKhaDung | sum(availableBalance) across linked accounts -- bank liquidity only |
| availableBalance | CashPosition.availableBalance | account balance minus pending items; NOT GL 112 |
| DongTienThuanLuyKe KPI | DongTienThuanLuyKe | sum(inflow) - sum(outflow) in [TuNgay, DenNgay] |
| HeSoThanhToanNhanh KPI | HeSoThanhToanNhanh | (TS_luong_dong - Hang_ton_kho) / No_ngan_han = (row112-row152)/row311 |
| HeSoTienMat KPI | HeSoTienMat | (Tien_mat + Tien_gui) / No_ngan_han = (row111+row112)/row311 |
| Donut chart | TyLePhanBo | allocation by bank account per CashPosition |
| Bar chart (weekly) | BankTransactionDTO aggregation | ALGO-CF-002: weekly inflow/outflow |
| Reconciliation alert | Reconciliation delta | |TienCuoiKy(B03) - SoDuHienTai| vs threshold |
| Reconciliation status | BankTransactionDTO.reconciliationStatus | OK | RECONCILING | ERROR per domain BR-003 |
| Stale badge | asOf > 48h | domain BR-004: bank balance older than 48 hours |
| Feed error | NguonSo = FEED + error | domain BR-005: yellow banner + error detail |
| [+Thêm] -> CAS-101 | BankAccount AR | nav to CAS-101 (bank account config) |
| CCC / DSO / DIO / DPO | -- | NOT in CAS-001 -- belong to CAS-003 (Cash Conversion Cycle) |
| Quick Ratio row refs | BC-3 B01 rows | row 111/112/152/311 per domain \xa7 6 -- SPEC uses #12/#13 labels, same numbers |

### \xa7 4.3 --> \xa7 5 field mapping:
| \xa7 4.3 Zone | \xa7 5 Field | Domain Source |
|---|---|---|
| Bank account tabs | TaiKhoanNH | BankAccount entity |
| TongSoDuKhaDung | TongSoDuKhaDung | CashSummaryDTO.totalAvailable |
| DongTienThuanLuyKe | DongTienThuanLuyKe | CashSummaryDTO.netCashFlow (date range) |
| HeSoThanhToanNhanh | HeSoThanhToanNhanh | CashSummaryDTO.quickRatio (#12) |
| HeSoTienMat | HeSoTienMat | CashSummaryDTO.cashRatio (#13) |
| Donut allocation | TyLePhanBo | CashPositionResponse[] |
| Bar chart weekly | BankTransactionDTO[] | ALGO-CF-002 aggregation |
| Bo loc Loai tien | BoLocTienTe | BoLocTienTe VO (enum) |
| Bo loc TuNgay / DenNgay | TuNgay / DenNgay | default: today-30d to today |
| Transaction grid | BankTransactionDTO[] | ALGO-CF-002 |
| Reconciliation | NguonSo | FEED | IMPORT per BankAccount.nhaCungTienTe |
"""

new_content = content[:idx] + new_section + content[idx+3+next_idx:]
with open('.claude/screens/CAS/001/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(new_content)
print("CAS-001 \xa7 4.3 redesign DONE")
