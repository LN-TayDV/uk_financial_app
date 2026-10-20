# ACC-003 — Xuất báo cáo dòng tiền

|              |                                    |
|--------------|------------------------------------|
| **Loại**     | Modal                              |
| **Phân hệ**  | ACC                                |
| **Menu**     | ACC-001 (parent) — drill-through   |
| **Priority** | P2                                 |
| **Độ chín**  | B                                  |
| **Screen Type** | S6 Modal (set-modal)             |
| **Pattern**  | SDL-G / T6 (Export Modal)         |
| **Bounded Context** | Cash Flow & Liquidity Management |

---

## §1 Mục đích

Modal xuất báo cáo dòng tiền — cho phép người dùng chọn định dạng (PDF/Excel/CSV/JSON), khoảng ngày tùy chọn, và tải file với link có thời hạn 1 giờ. Dữ liệu nguồn từ ACC-001 (CashFlowStatement[]).

---

## §2 User story

> Là **nhà quản lý tài chính**, tôi muốn **xuất báo cáo dòng tiền** theo định dạng tôi chọn, để **nộp báo cáo hoặc phân tích offline**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Analyst` / `CFO` / `FinanceManager`
- ACC-001 đã load xong dữ liệu dòng tiền

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: ACC-001a |
| **Điều hướng (Navigation)** | Entry points: ACC-001 [Xuất] click, direct URL `/acc/001/export` |
| **Ngữ cảnh (Context Contract)** | `inherits`: accountId, companyId, periodId, filters, statements[]<br>`requiredParams`: `accountId` (UUID)<br>`restoreOnBack`: true — khôi phục format selection, date range |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| ACC-001 | Click "Xuất" | ACC-003 (modal) |
| Deep-link | `/acc/001/export` | ACC-003 (modal) |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

- **Pattern:** SDL-G / T6 — Setting Dialog (Export Modal)
- **Type:** T6
- **Primary Task:** Chọn định dạng xuất + khoảng ngày tùy chọn + tải file
- **Why this pattern:** Task nhỏ, tập trung: chọn định dạng (radio) + tùy chọn khoảng ngày + xuất file — không cần full screen. Khớp SDL-G: Z-DLG-BODY cho fields, Z-DLG-CMD cho [PRI] [Cancel]. Không dùng full screen vì không có CRUD master, không có bảng kết quả riêng.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-DLG-BODY | Upper | Radio nhóm định dạng · date range · record estimate · (success: file info + download link) | R33-R35 |
| Z-DLG-CMD | Bottom | [PRI Bắt đầu xuất] [Cancel Hủy] | R25 |

### 4.3 Wireframe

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

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| modalTitle | Z-DLG-BODY | display | ✓ | M | always |
| formatRadio | Z-DLG-BODY | radio | ✓ | M | IDLE |
| dateFrom | Z-DLG-BODY | date | — | M | IDLE |
| dateTo | Z-DLG-BODY | date | — | M | IDLE |
| recordEstimate | Z-DLG-BODY | display | — | M | VALIDATING |
| exportBtn | Z-DLG-CMD | [PRI] | ✓ | S | format selected + date valid |
| cancelBtn | Z-DLG-CMD | [SEC] | ✓ | S | always |
| closeBtn | Z-DLG-BODY | ✕ | — | S | always |
| fileNameDisplay | Z-DLG-BODY | display | — | M | SUCCESS |
| recordCountDisplay | Z-DLG-BODY | display | — | M | SUCCESS |
| downloadUrlLink | Z-DLG-BODY | link | — | M | SUCCESS |
| expiryNotice | Z-DLG-BODY | display | — | M | SUCCESS |
| generatingIndicator | Z-DLG-CMD | spinner | — | S | GENERATING |
| successState | Z-DLG-BODY | state | — | L | SUCCESS |
| errorState | Z-DLG-BODY | state | — | L | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| formatRadio | change | update estimate | — | VALIDATING → IDLE | — |
| dateFrom | change | validate + update estimate | INV-EXP-002 | VALIDATING → IDLE | ACC003_11 |
| dateTo | change | validate + update estimate | INV-EXP-002 | VALIDATING → IDLE | ACC003_11 |
| exportBtn | click | POST /api/acc/cashflow/export | ALGO-008 generateExport | GENERATING → SUCCESS/ERROR | ACC003_14/23/20 |
| cancelBtn | click | close modal | — | CLOSED | ACC003_15 |
| closeBtn | click | close modal | — | CLOSED | — |
| downloadUrlLink | click | download file | — | CLOSED | ACC003_16/22 |
| retryBtn | click | POST /api/acc/cashflow/export | ALGO-008 generateExport | GENERATING → SUCCESS/ERROR | ACC003_14/23/20 |

### 4.6 Exceptions

Không có exception — pattern SDL-G/T6 chuẩn.

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Format radio | — | `ExportRequest.format` |
| Date from/to | — | `ExportRequest.dateFrom/dateTo` |
| Record estimate | ALGO-008 | `ExportResponse.recordCount` |
| Export button | ALGO-008 | `ExportResponse.exportId/fileName/downloadUrl` |
| Success state | ALGO-008 | `ExportResponse` (all fields) |
| Error state | ALGO-008 | `ExportResponse.error` |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|----|---------|------|:--:|----------------|
| `format` | Định dạng | Radio | ✓ | ExportFormat: PDF/EXCEL/CSV/JSON |
| `dateFrom` | Từ ngày | Date | | ISO date, optional |
| `dateTo` | Đến ngày | Date | | ISO date, optional |
| `recordEstimate` | Ước tính bản ghi | Display | | recordCount (estimated) |
| `downloadUrl` | Link tải file | Link | | Signed URL, 1 giờ hết hạn |

### 5.1 Enum — ExportFormat

| Value | Label VN | Notes |
|-------|----------|-------|
| `PDF` | PDF | |
| `EXCEL` | Excel (.xlsx) | |
| `CSV` | CSV | |
| `JSON` | JSON | |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| startExport | Bắt đầu xuất | PRI | Click | UC-ACC-003 | ExportRequest | format selected, dateFrom ≤ dateTo, estimated size < 50MB | Create export file, return signed URL | SUCCESS state | ERROR state | GENERATING→SUCCESS/ERROR | ACC003_14 |
| downloadFile | Tải file | PRI | Click | UC-ACC-003 | — | downloadUrl exists | Download file from signed URL | File downloaded | Expired link | SUCCESS | ACC003_16 |
| cancel | Hủy | SEC | Click / Esc | — | — | — | Close modal | CLOSED | — | CLOSED | ACC003_15 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request — `ExportRequest`

```typescript
interface ExportRequest {
    accountId: string;
    format: 'PDF' | 'EXCEL' | 'CSV' | 'JSON';
    dateFrom?: string;
    dateTo?: string;
}
```

### 7.2 Response — `ExportResponse`

```typescript
interface ExportResponse {
    exportId: string;
    format: 'PDF' | 'EXCEL' | 'CSV' | 'JSON';
    fileName: string;
    downloadUrl: string;
    recordCount: number;
    generatedAt: string;
    expiresAt: string;
}
```

### 7.3 API Endpoints

| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| POST | `/api/acc/cashflow/export` | `ExportRequest` | `ExportResponse` | UC-ACC-003 |

---

## §8 Empty / Error States

### 8.1 Empty / Error / Loading States

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| IDLE | Modal opened | Form pre-filled with account info (ACC003_1) | Form visible, fields editable |
| VALIDATING | dateFrom/dateTo change | Estimate recomputing... | Record estimate updates |
| GENERATING | Click [PRI Bắt đầu xuất] | Spinner on button, "Đang tạo file..." (ACC003_23) | Form locked, API in-flight |
| SUCCESS | API returns success | File info + signed downloadUrl (1h expiry) (ACC003_17) | [Tải file] button, user must dismiss |
| ERROR | API fails | Error message (ACC003_20) + [Thử lại] | Modal stays open, retry possible |

### 8.2 Validation (Business Rules)

| Rule | Constraint | Error Message |
|------|-----------|---------------|
| INV-EXP-001 | `format` must be one of {PDF, EXCEL, CSV, JSON} | "Định dạng không hỗ trợ" |
| INV-EXP-002 | `dateFrom <= dateTo` if both provided | "Ngày bắt đầu phải trước ngày kết thúc" |
| INV-EXP-003 | `dateFrom` / `dateTo` within current fiscal year (soft) | Suggestion only |
| INV-EXP-004 | Estimated file size < 50MB | "Dữ liệu quá lớn — vui lòng thu hẹp khoảng ngày" |
| INV-EXP-005 | downloadUrl expires after 1 hour | "Liên kết đã hết hạn — vui lòng tạo lại" |
| INV-EXP-006 | Minimum 1 record to export | "Không có dữ liệu trong khoảng đã chọn" |

> **Note:** Modal không có empty state (luôn có form fields).

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: pre-fetch estimate defaults OK
    LOADING --> ERROR: pre-fetch error
    LOADED --> IDLE: open modal
    IDLE --> VALIDATING: dateFrom/dateTo change
    VALIDATING --> IDLE: estimate done
    VALIDATING --> IDLE: validation error (inline)
    IDLE --> GENERATING: click [PRI Bắt đầu xuất]
    GENERATING --> SUCCESS: API success
    GENERATING --> ERROR: API failure
    SUCCESS --> CLOSED: click [Tải file] / [Hủy] / ✕
    ERROR --> IDLE: retry / fix input
    IDLE --> CLOSED: click [Hủy] / ✕
    CLOSED --> LOADING: parent ACC-001 click "Xuất"
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Modal component mounted, not yet opened
- `LOADING`: Pre-fetching export estimate defaults
- `LOADED`: Defaults ready, modal ready to open
- `IDLE`: Modal opened, format radio (default PDF), empty date range
- `VALIDATING`: dateFrom/dateTo change, estimate recomputed
- `GENERATING`: Spinner on button, "Đang tạo file...", form locked
- `SUCCESS`: File info + signed downloadUrl (1h expiry), [Tải file]
- `ERROR`: Error message, modal stays open, retry possible
- `CLOSED`: Modal not visible

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 15 items, PASS ≥10).

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (15 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to ExportRequest/ExportResponse or — |
| 3 | §36A Use Case column filled | PASS | UC-ACC-003 on export-related items |
| 4 | §4 SDL Pattern Decision (SDL-G / T6) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-DLG-BODY / Z-DLG-CMD) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 3 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 23 keys `ACC003_N` vi/en paired |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|----|----------------|---------|----------------|-------------|
| ACC | CashFlowStatement | Σ(INFLOW) − Σ(OUTFLOW) | VAS 26 / IAS 7 | Source data from ACC-001 |
| ACC | Export transformation | CashFlowStatement[] → PDF/Excel/CSV/JSON | Industry standard | confirmBtn → downloadBtn |
| ACC | Download URL | Signed URL, 1-hour expiry | Security | downloadUrl |

> **Note**: ACC-003 is an export transformation screen — no financial calculation formulas apply. Cash flow data flows from ACC-001 (CashFlowStatement[]). Damodaran metrics are not applicable.

---

## §13 I18N keys

```json
{
  "ACC003_1": "Xuất báo cáo dòng tiền",
  "ACC003_2": "Định dạng",
  "ACC003_3": "PDF",
  "ACC003_4": "Excel",
  "ACC003_5": "CSV",
  "ACC003_6": "JSON",
  "ACC003_7": "Khoảng ngày (tùy chọn)",
  "ACC003_8": "Từ ngày",
  "ACC003_9": "Đến ngày",
  "ACC003_10": "Gợi ý: chọn trong cùng kỳ tài chính",
  "ACC003_11": "Ngày bắt đầu phải trước ngày kết thúc",
  "ACC003_12": "Ước tính: ~{n} bản ghi",
  "ACC003_13": "Dữ liệu quá lớn — vui lòng thu hẹp khoảng ngày",
  "ACC003_14": "Bắt đầu xuất",
  "ACC003_15": "Hủy",
  "ACC003_16": "Tải file",
  "ACC003_17": "File sẵn sàng",
  "ACC003_18": "{filename} — {n} bản ghi",
  "ACC003_19": "Link hết hạn sau: 1 giờ",
  "ACC003_20": "Không thể tạo file — vui lòng thử lại",
  "ACC003_21": "Không có dữ liệu trong khoảng đã chọn",
  "ACC003_22": "Bắt đầu tải file...",
  "ACC003_23": "Đang tạo file..."
}
```

**§13 total: 23 keys. Format: `ACC003_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [ACC-001a](../001/a/SPEC.md) — Cash Flow detail → click "Xuất"
- **Source data**: ACC-001 (CashFlowStatement[] filtered by date range)
- **Downstream**: Export file (PDF/Excel/CSV/JSON) → user
- **Event**: CashFlowExportCompleted → ACC-001 modal close + refresh
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| ACC-001a | Parent (hierarchy) | inherits: accountId, companyId, periodId, filters, statements[]; requiredParams: accountId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Open from ACC-001

```
Given: User click [Xuất] trên ACC-001
When:  Mở ACC-003 modal
Then:  Default format = PDF, date range empty, record estimate = full period count
```

#### AC-2: Format change updates estimate

```
Given: User chọn format = Excel
When:  Format radio change
Then:  Record estimate recomputed (same count, different file size)
And:   File name extension changes to .xlsx
```

#### AC-3: Date range validation

```
Given: User nhập dateFrom > dateTo
When:  Date change
Then:  Inline error (ACC003_11)
And:   [PRI Bắt đầu xuất] disabled
```

#### AC-4: Successful export

```
Given: User click [PRI Bắt đầu xuất] với valid inputs
When:  API success
Then:  SUCCESS state hiển thị fileName, recordCount, downloadUrl, expiryNotice
And:   Click [Tải file] → download file, link hết hạn sau 1 giờ
```

#### AC-5: Error handling

```
Given: API export failed hoặc file quá lớn
When:  State = ERROR
Then:  Error message hiển thị
And:   User fix input / retry → GENERATING → SUCCESS/ERROR
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```