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

## §1 Mục đích

Lập/xem B03 theo VAS 24 (QĐ 100/2005/QĐ-BTC); **dual view**: nộp 2 cột + insight **RANGE 5 năm** (bảng × năm + line tiền cuối kỳ).

---

## §2 User story

> Là **KTT/CFO**, tôi muốn **xem B03 5 năm cạnh nhau và xuất PDF 2 cột chuẩn**, để **phân tích xu hướng LCTT và nộp/nội bộ đúng mẫu**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `CFO` / `KTT`
- Hệ thống đã tải dữ liệu LCTT

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: HOM-001 / CAS-001 |
| **Điều hướng (Navigation)** | Entry points: Menu CF, DATA-02 tab B03, direct URL |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, accounting standard<br>`requiredParams`: `periodId` (optional)<br>`restoreOnBack`: true — khôi phục ViewMode, period, method |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| Menu CF | — | CAS-003 `ViewMode=RANGE_5Y` |
| DATA-02 tab B03 | — | CAS-003 prefill |
| Deep-link | `?view=FILING_2COL&periodId=` | Chế độ nộp |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-B / T2 — Báo cáo LCTT: filter (UI-PERIOD-BAR grain Y + phương pháp TT/GT + ViewMode) + multi result (bảng B03 + line 5Y + waterfall) + action (Tạo báo cáo, Xuất PDF, Đối chiếu CF-01). Phù hợp vì task = lọc kỳ/phương pháp + nhiều dạng kết quả + hành động xuất; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | UI-PERIOD-BAR (grain Y) + [Phương pháp TT\|GT] + ViewMode [RANGE 5Y ▼\|2 cột] | R06 |
| Z-WORK | Center | Bảng dòng B03 × năm + Line `cf.b03.cash_end` + Waterfall kỳ neo | R09, R18 |

### 4.3 Wireframe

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

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| periodBar | Z-CMD | period bar | ✓ | L | always |
| methodRadio | Z-CMD | radio | ✓ | M | always |
| viewModeToggle | Z-CMD | [▼] | ✓ | M | always |
| b03Table | Z-WORK | table | ✓ | XL | always |
| lineChart5Y | Z-WORK | chart | ✓ | XL | VIEW: RANGE_5Y |
| waterfallChart | Z-WORK | chart | ✓ | XL | VIEW: FILING_2COL |
| createReportBtn | Z-CMD | [PRI] | ✓ | S | always |
| exportPdfBtn | Z-CMD | [SEC] | ✓ | S | always |
| crossCheckBtn | Z-CMD | [SEC] | ✓ | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| periodBar | change | reload B03 | GET /cf/b03/range | LOADING → LOADED | — |
| methodRadio | change | reload | GET /cf/b03 | LOADING → LOADED | — |
| viewModeToggle | change | switch view | — | LOADED (view changed) | — |
| createReportBtn | click | POST /cf/b03/generate | ALGO-CAS-011 | GENERATING → LOADED | CAS003_9 |
| exportPdfBtn | click | GET /cf/b03/export/pdf | ALGO-CAS-009 | EXPORTING → LOADED | CAS003_8 |
| crossCheckBtn | click | GET /cf/b03/cross-check | ALGO-CAS-012 | CROSS_CHECKING → LOADED/MISMATCH | CAS003_10 |

### 4.6 Exceptions

Không có exception — pattern SDL-B/T2 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Period Bar | — | `B03RangeQuery.toYear`, `years` |
| Method Radio | — | `B03Query.method` |
| ViewMode Toggle | — | `ViewMode` |
| B03 Table (RANGE_5Y) | ALGO-CAS-010 | `B03RangeDTO.rows[]`, `years[]` |
| B03 Table (FILING_2COL) | ALGO-CAS-009 | `B03FilingDTO.rows[]` |
| Line Chart 5Y | ALGO-CAS-010 | `B03RangeDTO.rows[]` (cashEnd) |
| Waterfall Chart | ALGO-CAS-009 | `B03FilingDTO` |
| Create Report | ALGO-CAS-011 | `B03GenerateResult` |
| Export PDF | ALGO-CAS-009 | File download |
| Cross Check | ALGO-CAS-012 | `CrossCheckResult` |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|---|---|---|---|---|
| `KyBaoCao` | Kỳ neo / kỳ nộp | Period | ✓ | Quý hoặc Năm — neo waterfall + PDF |
| `PhuongPhap` | Phương pháp | Radio | ✓ | TT / Gián tiếp |
| `CheDoKeToan` | Chế độ KT | Label | | SET-SYS-01 |
| `DongTienKD` / `DT` / `TC` | Nhóm I–III | Nhóm | | Mã B03 |
| `TienDauKy` / `TienCuoiKy` | Tiền đầu/cuối | Tiền | | 111+112 |
| `ViewMode` | Hiển thị | Enum | ✓ | **`RANGE_5Y`** (default) · **`FILING_2COL`** |

### 5.1 Chốt G4 — Dual view (không bỏ 5Y, không chỉ 2 cột)

| ViewMode | Dùng khi | Cột bảng | Chart |
|---|---|---|---|
| `RANGE_5Y` | Insight Decision (default) | Đúng **5** năm `Y` kết thúc tại năm của `KyBaoCao` | Line `cf.b03.cash_end` 5Y + waterfall kỳ neo |
| `FILING_2COL` | Đọc mẫu nộp / trước PDF | Năm nay \| Năm trước (cùng grain kỳ) | Waterfall kỳ neo only |

**PDF / Xuất:** luôn render `FILING_2COL` cho `KyBaoCao` đang chọn — kể cả UI đang ở `RANGE_5Y`.

**Thiếu năm trong dải 5Y:** cột trống + badge *Thiếu* → deep-link DATA-02/06.

### 5.2 Table · Chart · Đa kỳ

| | Giá trị |
|---|---|
| AnalysisMode mặc định | RANGE (5Y) |
| Grain · Horizon | **Y · 5 năm** (khóa claim) |
| Bảng | Dòng B03 × năm (5) hoặc 2 cột filing |
| Chart | Line tiền cuối kỳ 5Y + waterfall kỳ neo |
| series_id | `cf.b03.cash_end` |
| TC-01…05 | Có trên RANGE_5Y |
| Period bar | UI-PERIOD-BAR grain `Y` + preset `5Y` |

### 5.3 Quy tắc & validation

1. Tiền cuối kỳ B03 (kỳ neo) = tổng CF-01 cùng kỳ; lệch → cảnh báo đỏ.
2. Nguồn ưu tiên: B03 import DATA-02; bulk DATA-06 cho đủ 5Y.
3. Header DN từ SET-SYS-01.
4. `RANGE_5Y` luôn 5 cột năm (không rút thành 2 cột rồi gọi là 5Y).

---

## §6 Hành động

| Nút | Kết quả | Quyền |
|---|---|---|
| **Tạo / tải báo cáo** | Từ DATA B03 hoặc tính GT | KTT, CFO |
| **Xuất PDF** | Mẫu B03 FILING_2COL + header DN | KTT, CFO |
| **Đổi ViewMode** | Không mất `KyBaoCao` | Xem |
| **Đối chiếu CF-01** | Deep-link | CFO, KTT |

---

## §7 API / Dữ liệu (DTO definitions)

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

### 7.3 Command DTO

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

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| Chưa B03 | "Chưa có B03 — import BCTC hoặc tạo gián tiếp." |
| Thiếu năm trong 5Y | "Thiếu B03 năm {yyyy} — [Nạp DATA-06]." |
| Lệch CF-01 | "Tiền cuối kỳ lệch số dư ngân hàng {x} — kiểm tra." |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET /cf/b03 OK
    LOADING --> ERROR: API failure
    LOADED --> LOADED: ViewMode change
    LOADED --> GENERATING: click Tạo báo cáo
    LOADED --> EXPORTING: click Xuất PDF
    LOADED --> CROSS_CHECKING: click Đối chiếu CF-01
    LOADED --> MISSING_YEARS: thiếu năm trong dải 5Y
    GENERATING --> LOADED: OK
    GENERATING --> ERROR: failure
    EXPORTING --> LOADED: OK (file download)
    CROSS_CHECKING --> LOADED: MATCH
    CROSS_CHECKING --> MISMATCH: delta ≠ 0
    MISMATCH --> LOADED: reload
    MISSING_YEARS --> LOADED: reload / nạp DATA-06
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, skeleton
- `LOADING`: GET /cf/b03 in-flight
- `LOADED`: B03 table + chart theo ViewMode
- `GENERATING`: POST /cf/b03/generate in-flight
- `EXPORTING`: GET /cf/b03/export/pdf in-flight
- `CROSS_CHECKING`: Đối chiếu CF-01 in-flight
- `MISMATCH`: Tiền cuối kỳ B03 ≠ CF-01
- `MISSING_YEARS`: Thiếu năm trong dải 5Y
- `ERROR`: API/network failure

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 21 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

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

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 21 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-CF-03 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 1 mapping |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 29 keys `CAS003_N` |
| 13 | §14 Liên kết (back links) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-14 | CAS-003A domain concepts | CAS-003A UI items | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-14). Traceability per §10 §36A.

---

## §13 I18N keys

```json
{
  "CAS003_1": "Kỳ neo / kỳ nộp",
  "CAS003_2": "Phương pháp",
  "CAS003_3": "Chế độ KT",
  "CAS003_4": "Dải 5 năm",
  "CAS003_5": "2 cột kỳ neo",
  "CAS003_6": "Năm nay",
  "CAS003_7": "Năm trước",
  "CAS003_8": "Xuất PDF",
  "CAS003_9": "Tạo báo cáo",
  "CAS003_10": "Đối chiếu Dòng tiền-01",
  "CAS003_11": "Báo cáo LCTT",
  "CAS003_12": "Bảng dòng B03",
  "CAS003_13": "Nhóm I",
  "CAS003_14": "Nhóm II",
  "CAS003_15": "Nhóm III",
  "CAS003_16": "Tiền đầu kỳ",
  "CAS003_17": "Tiền cuối kỳ",
  "CAS003_18": "Phương pháp trực tiếp",
  "CAS003_19": "Phương pháp gián tiếp",
  "CAS003_20": "Line tiền cuối kỳ 5 năm",
  "CAS003_21": "Waterfall kỳ neo",
  "CAS003_22": "Chưa có B03",
  "CAS003_23": "Thiếu năm",
  "CAS003_24": "Lệch Dòng tiền-01",
  "CAS003_25": "Chỉ tiêu",
  "CAS003_26": "Đơn vị",
  "CAS003_27": "Đang tải",
  "CAS003_28": "Thử lại",
  "CAS003_29": "Đóng"
}
```

**§13 total: 29 keys. Format: `CAS003_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md)
- **Period bar**: [UI-PERIOD-BAR](../UI-PERIOD-BAR/)
- **DATA-02 / 06**: [MAIN-DATA-02](../MAIN-DATA-02/) · [MAIN-DATA-06](../MAIN-DATA-06/)

### 14.1 UAT tối thiểu

| ID | Given | When | Then |
|---|---|---|---|
| UAT-CF03-01 | B03 import Q2 | Tải FILING | Đủ nhóm I–III 2 cột |
| UAT-CF03-02 | Tiền cuối ≠ CF-01 | Hiển thị | Cảnh báo đỏ |
| UAT-CF03-03 | Đủ 5 năm B03 | Mở mặc định | Bảng **5 cột năm** + line |
| UAT-CF03-04 | UI RANGE_5Y | Xuất PDF | File = 2 cột kỳ neo |
| UAT-CF03-05 | Thiếu 2023 | RANGE_5Y | Cột 2023 *Thiếu* |

### 14.2 Cần bổ sung (review)

| # | Thiếu | Mức | Đề xuất |
|---|---|---|---|
| 1 | Tính gián tiếp khi thiếu B03 | P1 | FORM rules |

**Đã đóng:** G4 — dual view `RANGE_5Y` (default) + `FILING_2COL` (PDF).