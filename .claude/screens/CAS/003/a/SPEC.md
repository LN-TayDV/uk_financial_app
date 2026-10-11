# CAS-003 — Báo cáo Lưu chuyển Tiền tệ (B03)

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Main                                                     |
| **Phân hệ**       | CF                                                       |
| **Parent**        | [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md) |
| **Menu**          | Dòng tiền → Báo cáo LCTT                                 |
| **Persona chính** | CFO, KTT                                                 |
| **Priority MVP**  | P1                                                       |
| **Độ chín**       | A                                                        |

---

## §1. Mục đích

Lập/xem B03 theo VAS 24 (QĐ 100/2005/QĐ-BTC); **dual view**: nộp 2 cột + insight **RANGE 5 năm** (bảng × năm + line tiền cuối kỳ).

> ⚠️ CORRECTION 2026-10-06: Previous "VAS 03 (TT200/99)" was WRONG.
> - VAS 03 = Tài sản cố định hữu hình (QĐ 149/2001) — WRONG standard
> - TT200/99 does not exist (no such circular)
> - Cash flow statement standard = VAS 24 (QĐ 100/2005/QĐ-BTC)
> - Accounting guidance: TT 133/2016/TT-BTC (active) or TT 200/2014/TT-BTC (superseded)

## §2. User story

> Là **KTT/CFO**, tôi muốn **xem B03 5 năm cạnh nhau và xuất PDF 2 cột chuẩn**, để **phân tích xu hướng LCTT và nộp/nội
bộ đúng mẫu**.

## §3. Điều kiện vào / Deep-link

| Từ              | Điều kiện                     | Đến tiếp                  |
|-----------------|-------------------------------|---------------------------|
| Menu CF         | —                             | CF-03 `ViewMode=RANGE_5Y` |
| DATA-02 tab B03 | —                             | CF-03 prefill             |
| Deep-link       | `?view=FILING_2COL&periodId=` | Chế độ nộp                |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-B / T2 — Báo cáo LCTT: filter (UI-PERIOD-BAR grain Y + phương pháp TT/GT + ViewMode) + multi result (bảng B03 + line 5Y + waterfall) + action (Tạo báo cáo, Xuất PDF, Đối chiếu CF-01). Phù hợp vì task = lọc kỳ/phương pháp + nhiều dạng kết quả + hành động xuất; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | UI-PERIOD-BAR (grain Y) + [Phương pháp TT\|GT] + ViewMode [RANGE 5Y ▼\|2 cột] | R06 |
| Z-WORK | Center | Bảng dòng B03 × năm + Line `cf.b03.cash_end` + Waterfall kỳ neo | R09, R18 |

### 4.3 Wireframe

```
┌─ Z-CMD ─────────────────────────────────────────────────────────────┐
│ UI-PERIOD-BAR (grain Y) + [Phương pháp TT|GT] + ViewMode [RANGE 5Y ▼|2 cột] │
│ Chế độ KT: TT 99/2025 (readonly)                                    │
├─ Z-WORK ────────────────────────────────────────────────────────────┤
│ RANGE_5Y: bảng dòng B03 × 5 cột năm | Line cf.b03.cash_end | Waterfall kỳ neo │
│ FILING_2COL: bảng dòng × (Năm nay | Năm trước) — layout mẫu B03   │
├─ Z-CMD (actions) ───────────────────────────────────────────────────┤
│ [Tạo báo cáo] [Xuất PDF → luôn FILING_2COL của KyBaoCao] [Đối chiếu CF-01] │
└─────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| periodBar | Z-CMD | UI-PERIOD-BAR | ✓ | L | grain Y + preset 5Y |
| methodRadio | Z-CMD | [TT\|GT] radio | ✓ | M | default TT |
| accountingModeLabel | Z-CMD | label | — | S | readonly (SET-SYS-01) |
| viewModeToggle | Z-CMD | [▼] enum | ✓ | M | RANGE_5Y default |
| b03Table | Z-WORK | table | — | L | RANGE_5Y: 5 cột năm; FILING_2COL: 2 cột |
| lineChart5Y | Z-WORK | chart line | — | L | series `cf.b03.cash_end`, RANGE_5Y only |
| waterfallChart | Z-WORK | chart waterfall | — | M | kỳ neo `KyBaoCao` |
| createReportBtn | Z-CMD | [PRI] | — | M | KTT, CFO |
| exportPdfBtn | Z-CMD | [SEC] | — | M | KTT, CFO; luôn render FILING_2COL |
| crossCheckBtn | Z-CMD | [SEC] | — | M | CFO, KTT → CF-01 |
| missingYearBadge | Z-WORK | badge | — | S | khi thiếu năm trong dải 5Y |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| periodBar | change | reload | — | LOADING → LOADED | CAS003_1 |
| methodRadio | change | reload | — | LOADING → LOADED | CAS003_18/19 |
| viewModeToggle | change | switch view (giữ KyBaoCao) | — | LOADED | CAS003_4/5 |
| createReportBtn | click | generate | POST /cf/b03/generate | GENERATING → LOADED | CAS003_9 |
| exportPdfBtn | click | export | GET /cf/b03/export/pdf | EXPORTING | CAS003_8 |
| crossCheckBtn | click | cross-check | B03 ending vs CF-01 | CROSS_CHECKING | CAS003_10 |
| missingYearBadge | click | deep-link | — | → DATA-02/06 | CAS003_23 |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| No data returned | Empty dataset or API returns null | Show empty state with guidance message | Prompt user to configure data source or retry |
| Network error / timeout | API unreachable or slow response | Toast error; screen may show stale cached data | Retry button; fallback to cached data if available |
| Permission denied | User lacks role/privilege for this screen | Screen locked or shows access-denied message | Redirect to accessible screen; prompt admin |
### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| b03Table (RANGE_5Y) | — | `B03RangeDTO.rows[]` × `years[]` |
| b03Table (FILING_2COL) | — | `B03FilingDTO.rows[]` |
| lineChart5Y | — | `B03RangeDTO.rows[].currentYear` per year |
| waterfallChart | — | `B03FilingDTO.cashBeginning / cashEnding` |
| cashBeginning / cashEnding | — | `B03FilingDTO.cashBeginning / cashEnding` |
| missingYearBadge | — | `B03RangeDTO.years[]` gap check |

## §5. Trường & control

| Mã                         | Nhãn VN         | Kiểu   | BB | Nguồn / Ghi chú                                 |
|----------------------------|-----------------|--------|:--:|-------------------------------------------------|
| `KyBaoCao`                 | Kỳ neo / kỳ nộp | Period | ✓  | Quý hoặc Năm — neo waterfall + PDF              |
| `PhuongPhap`               | Phương pháp     | Radio  | ✓  | TT / Gián tiếp                                  |
| `CheDoKeToan`              | Chế độ KT       | Label  |    | SET-SYS-01                                      |
| `DongTienKD` / `DT` / `TC` | Nhóm I–III      | Nhóm   |    | Mã B03                                          |
| `TienDauKy` / `TienCuoiKy` | Tiền đầu/cuối   | Tiền   |    | 111+112                                         |
| `ViewMode`                 | Hiển thị        | Enum   | ✓  | **`RANGE_5Y`** (default mở) · **`FILING_2COL`** |

### 5.1 Chốt G4 — Dual view (không bỏ 5Y, không chỉ 2 cột)

| ViewMode      | Dùng khi                   | Cột bảng                                                          | Chart                                        |
|---------------|----------------------------|-------------------------------------------------------------------|----------------------------------------------|
| `RANGE_5Y`    | Insight Decision (default) | Đúng **5** năm `Y` kết thúc tại năm của `KyBaoCao` (vd 2022…2026) | Line `cf.b03.cash_end` 5Y + waterfall kỳ neo |
| `FILING_2COL` | Đọc mẫu nộp / trước PDF    | Năm nay \| Năm trước (cùng grain kỳ)                              | Waterfall kỳ neo only                        |

**PDF / Xuất:** luôn render `FILING_2COL` cho `KyBaoCao` đang chọn — kể cả UI đang ở `RANGE_5Y`.

**Thiếu năm trong dải 5Y:** cột trống + badge *Thiếu* → deep-link DATA-02/06.

### 5.2 Table · Chart · Đa kỳ

|                       | Giá trị                                 |
|-----------------------|-----------------------------------------|
| AnalysisMode mặc định | RANGE (5Y)                              |
| Grain · Horizon       | **Y · 5 năm** (khóa claim)              |
| Bảng                  | Dòng B03 × năm (5) hoặc 2 cột filing    |
| Chart                 | Line tiền cuối kỳ 5Y + waterfall kỳ neo |
| series_id             | `cf.b03.cash_end`                       |
| TC-01…05              | Có trên RANGE_5Y                        |
| Period bar            | UI-PERIOD-BAR grain `Y` + preset `5Y`   |

### 5.3 Quy tắc & validation

1. Tiền cuối kỳ B03 (kỳ neo) = tổng CF-01 cùng kỳ; lệch → cảnh báo đỏ.
2. Nguồn ưu tiên: B03 import DATA-02; bulk DATA-06 cho đủ 5Y.
3. Header DN từ SET-SYS-01.
4. `RANGE_5Y` luôn 5 cột năm (không rút thành 2 cột rồi gọi là 5Y).

## §6. Hành động

| Nút                   | Kết quả                         | Quyền    |
|-----------------------|---------------------------------|----------|
| **Tạo / tải báo cáo** | Từ DATA B03 hoặc tính GT        | KTT, CFO |
| **Xuất PDF**          | Mẫu B03 FILING_2COL + header DN | KTT, CFO |
| **Đổi ViewMode**      | Không mất `KyBaoCao`            | Xem      |
| **Đối chiếu CF-01**   | Deep-link                       | CFO, KTT |

## §7. API / Dữ liệu (DTO definitions)
### 7.1 Request DTO

> **Traceability:** DTOs trace to `domain/design.md` §7 Domain Service and §8 Domain Service API Endpoints.

### 7.1 Query DTO

```typescript
// GET /cf/b03?periodId=&method=
interface B03Query {
    periodId: string;       // e.g. '2026-Q3'
    method: B03Method;      // 'DIRECT' | 'INDIRECT'
}

// GET /cf/b03/range?toYear=&years=5&method=
interface B03RangeQuery {
    toYear: number;
    years?: number;         // default 5
    method: B03Method;
}

// GET /cf/b03/export/pdf?periodId=
interface B03ExportQuery {
    periodId: string;
}

type B03Method = 'DIRECT' | 'INDIRECT';
```

### 7.2 Result DTO

```typescript
// B03RowDTO — one line item in the B03 filing
interface B03RowDTO {
    group: B03Group;        // 'OPERATING' | 'INVESTING' | 'FINANCING'
    code: string;            // e.g. '01', '02'
    label: string;           // Vietnamese label
    currentYear: Money | null;
    priorYear: Money | null;
    isTotal: boolean;
}

type B03Group = 'OPERATING' | 'INVESTING' | 'FINANCING';

// B03FilingDTO — single period filing (2-column)
interface B03FilingDTO {
    periodId: string;
    method: B03Method;
    accountingStandard: string; // 'VAS' | 'IFRS'
    header: {
        companyName: string;
        taxId: string;
        periodLabel: string;
    };
    rows: B03RowDTO[];
    cashBeginning: Money;    // Tiền đầu kỳ
    cashEnding: Money;      // Tiền cuối kỳ
    priorYear: Money;        // Tiền cuối kỳ prior year
}

// B03RangeDTO — 5-year matrix view
interface B03RangeDTO {
    anchorYear: number;
    years: number[];        // e.g. [2022, 2023, 2024, 2025, 2026]
    rows: B03RowDTO[];
}

// B03GenerateResult — result of GT method computation
interface B03GenerateResult {
    rows: B03RowDTO[];
    cashBeginning: Money;
    cashEnding: Money;
}

// CrossCheckResult — reconciliation vs CF-01
interface CrossCheckResult {
    b03Ending: Money;
    cf01Ending: Money;
    delta: Money;
    status: 'MATCH' | 'MISMATCH';
}
```

### 7b.3 Command DTO

```typescript
// POST /cf/b03/generate
interface B03GenerateCommand {
    periodId: string;
    method: B03Method;
}

// POST /cf/b03/import
interface B03ImportCommand {
    periodId: string;
    rows: B03RowDTO[];
    source: string;   // 'DATA-02' | 'MANUAL'
}
```

## §8. Empty / Error states

| State              | Copy VN                                               |
|--------------------|-------------------------------------------------------|
| Chưa B03           | *"Chưa có B03 — import BCTC hoặc tạo gián tiếp."*     |
| Thiếu năm trong 5Y | *"Thiếu B03 năm {yyyy} — [Nạp DATA-06]."*             |
| Lệch CF-01         | *"Tiền cuối kỳ lệch số dư ngân hàng {x} — kiểm tra."* |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /cf/b03 OK)──► LOADED (RANGE_5Y default)
LOADED ──(ViewMode = FILING_2COL)──► LOADED (FILING_2COL view)
LOADED ──(Tạo báo cáo)──► GENERATING ──(OK)──► LOADED
LOADED ──(Xuất PDF)──► EXPORTING ──(OK)──► LOADED (file download)
LOADED ──(Đối chiếu CF-01)──► CROSS_CHECKING ──(MATCH)──► LOADED
                                                      └─(MISMATCH)──► MISMATCH (cảnh báo đỏ)
LOADED ──(thiếu năm trong dải 5Y)──► MISSING_YEARS (badge Thiếu + deep-link DATA-02/06)
LOADING / GENERATING / EXPORTING ──(lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton table + chart |
| `LOADING` | GET /cf/b03 in-flight | Skeleton |
| `LOADED` | B03FilingDTO / B03RangeDTO received | Bảng B03 + chart theo ViewMode |
| `GENERATING` | POST /cf/b03/generate | Spinner on [Tạo báo cáo] |
| `EXPORTING` | GET /cf/b03/export/pdf | Progress indicator (luôn FILING_2COL) |
| `CROSS_CHECKING` | Đối chiếu CF-01 | Spinner on [Đối chiếu] |
| `MISMATCH` | Tiền cuối kỳ B03 ≠ CF-01 | Cảnh báo đỏ + chi tiết lệch |
| `MISSING_YEARS` | Thiếu năm trong dải 5Y | Cột trống + badge *Thiếu* |
| `ERROR` | API/network failure | Error banner + Retry |

## §36A Domain Traceability

> **Canonical traceability table** sourced from `domain/design.md` §6.1.

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | B03 report title | — | — | — | LOADED |
| 2 | periodBar | period bar | Anchor period | `B03Query.periodId` | — | UC-CF-03 | LOADED |
| 3 | methodRadio | radio | Direct/Indirect method | `B03Query.method` | — | UC-CF-03 | LOADED |
| 4 | accountingModeLabel | label | Accounting regime | — | — | — | LOADED |
| 5 | viewModeToggle | dropdown enum | Display mode | `ViewMode` | — | UC-CF-03 | LOADED |
| 6 | b03Table | table | B03 line items | `B03FilingDTO.rows[] / B03RangeDTO.rows[]` | ALGO-CAS-009 | UC-CF-03 | LOADED |
| 7 | b03Row | row | Single B03 line | `B03RowDTO` | ALGO-CAS-009 | — | LOADED |
| 8 | groupHeader | group row | Nhóm I–III | `B03RowDTO.group` | ALGO-CAS-009 | — | LOADED |
| 9 | yearColumns | column group | 5-year range | `B03RangeDTO.years[]` | ALGO-CAS-010 | UC-CF-03 | LOADED (RANGE_5Y) |
| 10 | filingColumns | column group | Current/prior year | `B03RowDTO.currentYear / priorYear` | ALGO-CAS-009 | — | LOADED (FILING_2COL) |
| 11 | cashBeginning | money | Tiền đầu kỳ | `B03FilingDTO.cashBeginning` | ALGO-CAS-009 | UC-CF-03 | LOADED |
| 12 | cashEnding | money | Tiền cuối kỳ | `B03FilingDTO.cashEnding` | ALGO-CAS-009 | UC-CF-03 | LOADED |
| 13 | lineChart5Y | chart line | Cash end 5Y trend | `B03RangeDTO.rows[]` | ALGO-CAS-010 | UC-CF-03 | LOADED (RANGE_5Y) |
| 14 | waterfallChart | chart waterfall | Anchor period waterfall | `B03FilingDTO` | ALGO-CAS-009 | UC-CF-03 | LOADED |
| 15 | createReportBtn | button [PRI] | Generate report | — | ALGO-CAS-011 | UC-CF-03 | GENERATING |
| 16 | exportPdfBtn | button [SEC] | Export PDF (2 cột) | — | ALGO-CAS-009 | UC-CF-03 | EXPORTING |
| 17 | crossCheckBtn | button [SEC] | Reconcile vs CF-01 | — | ALGO-CAS-012 | UC-CF-03 | CROSS_CHECKING |
| 18 | missingYearBadge | badge | Missing year in range | — | ALGO-CAS-010 | — | MISSING_YEARS |
| 19 | mismatchWarning | banner | B03 vs CF-01 delta | `CrossCheckResult.delta` | ALGO-CAS-012 | — | MISMATCH |
| 20 | emptyState | empty state | No B03 data | — | — | — | EMPTY |
| 21 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 21 items. Status: PASS (≥10).**

## §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 21 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-CF-03 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 24 keys `CAS003_N` |
| 13 | §14 Liên kết (back links) | PASS | §14 |
| 14 | §36B checklist itself present | PASS | This section |

---

## §12. Damodaran BC Mapping
---

## §12. Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-14 | CAS-003A domain concepts | CAS-003A UI items | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-14). Traceability per §10 §36A.

## §13. I18N keys

| Key | Label |
|---|---|
| CAS003_1 | Kỳ neo / kỳ nộp |
| CAS003_2 | Phương pháp |
| CAS003_3 | Chế độ KT |
| CAS003_4 | Dải 5 năm |
| CAS003_5 | 2 cột kỳ neo |
| CAS003_6 | Năm nay |
| CAS003_7 | Năm trước |
| CAS003_8 | Xuất PDF |
| CAS003_9 | Tạo báo cáo |
|CAS003_10|Đối chiếu Dòng tiền-01|
| CAS003_11 | Báo cáo LCTT |
| CAS003_12 | Bảng dòng B03 |
| CAS003_13 | Nhóm I |
| CAS003_14 | Nhóm II |
| CAS003_15 | Nhóm III |
| CAS003_16 | Tiền đầu kỳ |
| CAS003_17 | Tiền cuối kỳ |
| CAS003_18 | Phương pháp trực tiếp |
| CAS003_19 | Phương pháp gián tiếp |
|CAS003_20|Line tiền cuối kỳ 5 năm|
| CAS003_21 | Waterfall kỳ neo |
| CAS003_22 | Chưa có B03 |
| CAS003_23 | Thiếu năm |
|CAS003_24|Lệch Dòng tiền-01|

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của CAS-003A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `CAS003_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md)
- Period bar: [UI-PERIOD-BAR](../UI-PERIOD-BAR/)
- DATA-02 / 06: [MAIN-DATA-02](../MAIN-DATA-02/) · [MAIN-DATA-06](../MAIN-DATA-06/)

### 14.1 UAT tối thiểu

| ID          | Given             | When        | Then                      |
|-------------|-------------------|-------------|---------------------------|
| UAT-CF03-01 | B03 import Q2     | Tải FILING  | Đủ nhóm I–III 2 cột       |
| UAT-CF03-02 | Tiền cuối ≠ CF-01 | Hiển thị    | Cảnh báo đỏ               |
| UAT-CF03-03 | Đủ 5 năm B03      | Mở mặc định | Bảng **5 cột năm** + line |
| UAT-CF03-04 | UI RANGE_5Y       | Xuất PDF    | File = 2 cột kỳ neo       |
| UAT-CF03-05 | Thiếu 2023        | RANGE_5Y    | Cột 2023 *Thiếu*          |

### 14.2 Cần bổ sung (review)

| # | Thiếu                        | Mức | Đề xuất    |
|---|------------------------------|:---:|------------|
| 1 | Tính gián tiếp khi thiếu B03 | P1  | FORM rules |

**Đã đóng:** G4 — dual view `RANGE_5Y` (default) + `FILING_2COL` (PDF).
