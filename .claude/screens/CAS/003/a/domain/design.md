# CAS-003 — Domain Design

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | Cash Flow — Cash Flow Statement B03 |
| Sub-domain | Cash Flow & Liquidity Management |
| Sub-domain Type | Core |
| Business Logic Pattern | Transaction Script (VAS 24 standard report) |
| Architecture | Layered |
| Screen mapping | CAS-003 standalone; cross-check with CAS-001 (cash balance reconciliation) |
| Damodaran Refs | BC-14 (Cash Flow Statement); VAS 24 (QĐ 100/2005/QĐ-BTC) standard format |
| Parent screen | 01-phan-he-dong-tien.md |

## 2. Domain Events

| Event | Description |
|---|---|
| `B03Imported` | B03 data was imported into DATA-02/06 |
| `B03CrossChecked` | B03 TienCuoiKy compared against CAS-001 balance; reconciliation result stored |
| `B03Exported` | B03 PDF was exported; logged to audit and GOV-001 |

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| `KyBaoCao` | Report period anchor (quarter or year) for waterfall chart and PDF export | BC-14 |
| `PhuongPhap` | Method: TT (Direct) or GT (Indirect); VAS 24 allows both | BC-14, VAS 24 |
| `CheDoKeToan` | Accounting standard: TT133/2016/TT-BTC or TT200/2014/TT-BTC; from SET-SYS-01 | |
| `DongTienKD` | Operating cash flow (Group I); GT method starts from net income and adjusts for non-cash items | BC-14 |
| `DT` | Investing cash flow (Group II): fixed asset purchase/disposal, financial investments | BC-14 |
| `TC` | Financing cash flow (Group III): borrowing, debt repayment, dividends, capital increase | BC-14 |
| `TienDauKy` | Cash beginning balance (111+112) for the report period; cross-check with B01 | B01, BC-14 |
| `TienCuoiKy` | Cash ending balance (111+112) for the report period; MUST equal CAS-001 balance for same period | CAS-001, B01 |
| `ViewMode` | Display mode: RANGE_5Y (5-year columns) or FILING_2COL (current year | prior year) | |
| `DongTienThuan` | Net cash flow = I + II + III = TienCuoiKy - TienDauKy | BC-14 |
| `MucLoiNhuanKeToan` | Net accounting profit (Năm sau thuế) from B02; starting point for GT method | B02 |

## 4. Value Objects

| VO | Type | Fields / Definition |
|---|---|---|
| `PhuongPhap` | enum | `TT \| GT` |
| `CheDoKeToan` | enum | `TT133 \| TT200` |
| `ViewMode` | enum | `RANGE_5Y \| FILING_2COL` |
| `KyBaoCao` | VO | `periodId: string`, `year: number`, `quarter?: number`, `isYear: boolean` |
| `DongTienThuan` | VO | `value: number`, `groupI: number`, `groupII: number`, `groupIII: number` |
| `B03Row` | VO | `group: 'I' \| 'II' \| 'III'`, `code: string`, `label: string`, `currentYear: number \| null`, `priorYear: number \| null`, `isTotal: boolean` |

## 5. Entity & Aggregate Root

**Aggregate Root: `B03Report`**
- VAS 24 Cash Flow Statement for a given period

| Field | Type | Notes |
|---|---|---|
| `reportId` | string | UUID |
| `organizationId` | string | |
| `periodId` | string | Unique per org |
| `method` | PhuongPhap | TT or GT |
| `accountingStandard` | CheDoKeToan | TT133 or TT200 |
| `year` | number | |
| `quarter` | number \| null | If quarterly |
| `rows` | B03Row[] | Full line items |
| `cashBeginning` | number | TienDauKy |
| `cashEnding` | number | TienCuoiKy |
| `netCashFlow` | number | DongTienThuan |
| `imputedAt` | string | ISO timestamp |
| `source` | string | DATA-02/06 reference |

**Entity: `B03Row`**
- A single line item in the B03 report

| Field | Type | Notes |
|---|---|---|
| `rowId` | string | |
| `reportId` | string | FK to B03Report |
| `group` | 'I' \| 'II' \| 'III' | Cash flow category |
| `code` | string | VAS 24 line code |
| `label` | string | Line description (from VAS 24 template) |
| `currentYear` | number \| null | |
| `priorYear` | number \| null | |
| `isTotal` | boolean | True for group subtotals and grand total |
| `order` | number | Display order |

## 6. Business Rules & Invariants

**VAS 24 — Indirect Method (GT)**

**Operating Cash Flow (Group I) — starts from accounting profit:**
```
Loi nhuan truoc thue (from B02)
± Adjustments for non-cash items:
    + Khau hao TSCĐ (B03 row "Khấu hao")
    ± Lai/lo chenh lech ty gia chua thuc hien
    ± Lai/lo tu hoat dong dau tu
    ± Chi phi lai vay
    ± Thay doi von luu chuyen:
        - Tang(-) / Giam(+) cac khoan phai thu
        - Tang(+) / Giam(-) cac khoan phai tra
        - Tang(+) / Giam(-) hang ton kho
= Dong tien thuan tu HĐKD (I)
```

**Reconciliation identity:**
```
TienCuoiKy = TienDauKy + I + II + III
DongTienThuan = I + II + III
TienCuoiKy(B03) MUST = SoDuHienTai(CAS-001, same period)
```

**Cross-check rule:**
- If `|TienCuoiKy(B03) - SoDuHienTai(CAS-001)| > threshold` → red reconciliation alert

**5-Year Range selection:**
- RANGE_5Y: 5 years ending at year of KyBaoCao anchor (e.g., KyBaoCao=2026-Q2 → years: 2022, 2023, 2024, 2025, 2026)
- Missing year B03 → display empty cell + "Thieu" badge + deep-link to DATA-02/06

**PDF Export always renders FILING_2COL** regardless of current screen ViewMode

## 7. Domain State (LOCKED scenario)

| State | Description |
|---|---|
| `INITIAL` | Screen loaded, no data fetched |
| `LOADING` | Fetching B03 data from DATA-02/06 |
| `LOADED` | B03 table and charts displayed |
| `EMPTY` | No B03 data for selected period/year |
| `EXPORTING` | PDF generation in progress |
| `VALIDATING` | Cross-check against CAS-001 running |
| `ERROR` | Import or generation failed |

## 8. Domain Service

```typescript
// CAS-003 — B03ReportService + ReconciliationService

interface B03ReportService {
  // ALGO-CAS-009: Get B03 for filing (2-column current/prior)
  getFiling(params: B03Query): Promise<B03FilingDTO>

  // ALGO-CAS-010: Get B03 matrix across 5-year range
  getRange(params: B03RangeQuery): Promise<B03RangeDTO>

  // ALGO-CAS-011: Generate indirect method from B02/B01 data
  generateIndirect(params: B03GenerateCommand): Promise<B03FilingDTO>

  // ALGO-CAS-012: Validate B03 against CAS-001 (reconciliation)
  validateReconciliation(params: ReconQuery): Promise<ReconciliationResult>

  // Export B03 as PDF (always FILING_2COL)
  exportPDF(params: B03ExportQuery): Promise<Blob>
}

interface ReconciliationService {
  // Compare B03 TienCuoiKy with CAS-001 bank balance
  crossCheck(params: { periodId: string }): Promise<ReconciliationResult>
}

interface B03FilingDTO {
  periodId: string
  method: 'TT' | 'GT'
  accountingStandard: string
  header: { companyName: string; taxId: string; address: string }
  rows: B03RowDTO[]
  cashBeginning: number
  cashEnding: number
  priorYear: {
    periodId: string
    rows: B03RowDTO[]
    cashEnding: number
  }
}

interface B03RowDTO {
  group: 'I' | 'II' | 'III'
  code: string
  label: string
  currentYear: number | null
  priorYear: number | null
  isTotal: boolean
}

interface ReconciliationResult {
  periodId: string
  b03CashEnding: number
  cas001CashBalance: number
  delta: number
  deltaPercent: number
  isReconciled: boolean
  threshold: number
  alertLevel: 'OK' | 'WARNING' | 'ERROR'
}
```

## 9. Data Lineage

### §6.1 Screen Item Traceability

| Screen Item | Data Source | Field / API | ALGO |
|---|---|---|
| Page title "Bao cao Luu chuyen Tien te B03" | Static | I18N: `cas_003_title` |
| Period selector: year dropdown | UI state | Year selection for KyBaoCao anchor |
| Period selector: quarter tabs (Q1-Q4/Y) | UI state | KyBaoCao quarter/year toggle |
| ViewMode toggle: RANGE_5Y | UI state | `ViewMode.RANGE_5Y` |
| ViewMode toggle: FILING_2COL | UI state | `ViewMode.FILING_2COL` |
| Method toggle: Trực tiếp (TT) | UI state | `PhuongPhap.TT` |
| Method toggle: Gián tiếp (GT) | UI state | `PhuongPhap.GT` |
| B03 table: 5-year range (RANGE_5Y) | CAS-003 DATA-02/06 | B03 rows × 5 year columns |
| B03 table: Group I rows | CAS-003 | DongTienKD line items |
| B03 table: Group II rows | CAS-003 | DT line items |
| B03 table: Group III rows | CAS-003 | TC line items |
| B03 table: TienDauKy row | CAS-003 | `cashBeginning` |
| B03 table: TienCuoiKy row | CAS-003 | `cashEnding` |
| B03 table: DongTienThuan row | CAS-003 | `netCashFlow = I + II + III` |
| B03 table: Missing year badge "Thieu" | CAS-003 | Year with null B03 → DATA-02/06 deep-link |
| Line chart: TienCuoiKy 5 nam | CAS-003 | X: year, Y: `cashEnding` series |
| Waterfall chart: 5-year delta | CAS-003 | Year-over-year change decomposition |
| Reconciliation alert (red) | CAS-003 + CAS-001 | `|TienCuoiKy(B03) - SoDuHienTai(CAS-001)| > threshold` |
| Reconciliation alert: delta amount | CAS-003 | `ReconciliationResult.delta` |
| Reconciliation alert: delta % | CAS-003 | `ReconciliationResult.deltaPercent` |
| Button: Doi chieu CF-01 | CAS-003 | POST validation trigger |
| Button: Xuat PDF | CAS-003 | GET `/cf/b03/export/pdf` |
| PDF: Company header (name/MST/address) | SET-SYS-01 | Company settings |
| PDF: 2-column current/prior year | CAS-003 | Always FILING_2COL regardless of screen mode |
| Cross-check icon: reconciled | CAS-003 | `alertLevel: OK` → green |
| Cross-check icon: warning | CAS-003 | `alertLevel: WARNING` → yellow |
| Cross-check icon: error | CAS-003 | `alertLevel: ERROR` → red |

### §6.2 Domain Traceability Summary

| Direction | BC / Screen | Data Flow |
|---|---|---|
| **Produces for** | HOM-001 | Cash flow KPI (cash ending per year) |
| **Consumes from** | B02 | MucLoiNhuanKeToan (GT method starting point) |
| **Consumes from** | B01 | TienDauKy, TienCuoiKy, liquidity ratios |
| **Consumes from** | DATA-02/06 | B03 row data import |
| **Produces for** | GOV-001 | B03Export event for certification source |
| **Cross-checks with** | CAS-001 | TienCuoiKy(B03) vs SoDuHienTai(CAS-001) |
| **Traces to** | fn-formula.md §1 | BC-14 cash flow statement (VAS 24) |

## §36B Canonical Checklist

- [x] **Bounded Context** — Cash Flow — Cash Flow Statement B03 (PASS)
- [x] **Sub-domain** — Cash Flow & Liquidity Management, Core (PASS)
- [x] **Business Logic Pattern** — Transaction Script (VAS 24 standard report) (PASS)
- [x] **Entity & Aggregate Root** — B03Report (AR), B03Row (PASS)
- [x] **Value Objects** — PhuongPhap, CheDoKeToan, ViewMode, KyBaoCao, DongTienThuan, B03Row (PASS)
- [x] **Domain Services** — B03ReportService (getFiling, getRange, generateIndirect, validateReconciliation) (PASS)
- [x] **Domain Events** — 3 events (B03Imported, B03CrossChecked, B03Exported) (PASS)
- [x] **Business Rules** — VAS 24 GT method, Reconciliation identity, 5-Year Range selection (PASS)
- [x] **Domain State** — State machine (INITIAL/LOADING/LOADED/EMPTY/EXPORTING/VALIDATING/ERROR) (PASS)
- [x] **Data Lineage** — consumes B02, B01, DATA-02/06; produces HOM-001, GOV-001; cross-checks CAS-001 (PASS)
- [x] **Screen Traceability** — §6.1 with 28 items (PASS)
- [x] **Algorithm Index** — §10 with ALGO-CAS-009 through ALGO-CAS-012 (PASS)
- [x] **I18N** — §6.3 numeric registry `CAS003_N`, vi+en parity (29 keys), HTML wired via getText (PASS)

### §6.3 I18N Key Coverage

**Convention (verified):** flat numeric registry `CAS003_N` in `i18n/vi.json` + `i18n/en.json` — NOT `xxx_000_` snake_case, NOT legacy semantic (`fields`/`messages`), NOT shared `common_*`/`cf_*`/`b01_*` prefixes (singleton prefix rule). HTML wireframe embeds identical vi+en blocks; all labels render via `i18n.getText('CAS003_N')`.

| Prefix | Keys | Count |
|---|---|---|
| `CAS003_` | CAS003_1..CAS003_29 (anchor/filing period, method, accounting regime, 5-year range + 2-column anchor view tabs, current/prior year, export PDF / create report / reconcile CashFlow-01 actions, cash flow statement + B03 table titles, Group I/II/III sections, opening/closing cash, direct/indirect method tabs, 5-year closing cash line + anchor waterfall charts, no-B03 empty state, missing-year error state, CashFlow-01 variance alert, item column header, unit label, loading / retry / close) | 29 |

**29 keys** total — `CAS003_1` … `CAS003_29`.

**Traceability:** `CAS003_13/14/15` → B03Row group sections (VAS 24); `CAS003_16/17` → TienDauKy/TienCuoiKy VOs (B01 cross-check); `CAS003_18/19` → PhuongPhap VO (direct/indirect); `CAS003_24` → B03CrossChecked reconciliation rule; `CAS003_4/5` → ViewMode VO (RANGE_5Y / FILING_2COL).

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | Status |
|---|---|---|---|---|
| ALGO-CAS-009 | getB03Filing | `B03Query` | `B03FilingDTO` | PASS |
| ALGO-CAS-010 | getB03Range | `B03RangeQuery` | `B03RangeDTO` | PASS |
| ALGO-CAS-011 | generateIndirectMethod | `B03GenerateCommand` | `B03FilingDTO` | PASS |
| ALGO-CAS-012 | validateReconciliation | `ReconQuery` | `ReconciliationResult` | PASS |
