# DAT-104 — Lịch sử Dữ liệu Xác thực

|                |                                          |
|----------------|------------------------------------------|
| **Loại**       | Setting                                  |
| **Phân hệ**    | DATA (DAT)                               |
| **Parent**     | DAT-006 (Phê duyệt BCTC)                 |
| **Menu**       | Nguồn dữ liệu → Xác thực → Lịch sử dữ liệu |
| **Persona chính** | QTV, KTT                               |
| **Priority**   | P1                                       |
| **Độ chín**    | C                                        |
| **Screen Type**| S2 Setting Form                          |
| **Pattern**    | SDL-G (Setting Form with Table)          |
| **Bounded Context** | Historical Data Governance (Data Governance) |

---

## §1 Mục đích

Hiển thị lỗi xác thực dữ liệu từ các kênh nạp, cho phép người dùng xem chi tiết lỗi, chấp nhận hoặc từ chối dữ liệu không hợp lệ, và áp dụng quy tắc sửa đổi tự động. Đảm bảo chất lượng dữ liệu lịch sử tài chính (kể cả dữ liệu tham khảo Damodaran 41 file Excel) trước khi dữ liệu được lưu vào kho dữ liệu lịch sử.

---

## §2 User story

> Là **QTV**, tôi muốn **xem và xử lý lỗi xác thực dữ liệu sau mỗi lần nạp**, để **đảm bảo chất lượng dữ liệu trước khi dữ liệu được lưu vào kho dữ liệu lịch sử**, bao gồm cả dữ liệu tham khảo Damodaran 41 file Excel.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `QTV` / `KTT`
- Có ít nhất một lượt nạp dữ liệu đã hoàn thành (LoadRun với status = COMPLETED)
- Có lỗi validation cần được xử lý

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: DAT-006 (Phê duyệt BCTC) |
| **Điều hướng (Navigation)** | Entry points: DAT-006 sau khi nạp, DAT-101 menu "Xác thực dữ liệu", direct URL `/settings/data/validation` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, loadRunId context<br>`requiredParams`: `loadRunId` (UUID)<br>`restoreOnBack`: true — khôi phục filters, scroll position, selection |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| DAT-006 | Sau khi nạp dữ liệu | DAT-104 |
| DAT-101 | Menu "Xác thực dữ liệu" | DAT-104 |
| Deep-link | `/settings/data/validation` | DAT-104 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-G** (Setting Form with Table) với zone Z-CMD/Z-SUB/Z-WORK.

### 4.1 Pattern Decision

**Pattern:** SDL-G / T6 — Setting Form with Table: filter bar (Z-AUX inside Z-WORK) + error table (Z-WORK) + detail panel (Z-WORK). Phù hợp vì task = lọc + multi-result (error list) + detail view + bulk actions — khớp SDL-G với Z-WORK chứa table + detail panel.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ← Back] Title + [Lọc] [Xuất Excel] [Chọn tất cả] [Bỏ lọc chọn] | R06 |
| Z-SUB | Below Z-CMD | Validation Summary Panel (KPI cards: Tổng lỗi / Nghiêm trọng / Warnings / Info) | R07 |
| Z-WORK | Center | Section 1: Bộ lọc lỗi (Z-AUX inside Z-WORK) + Section 2: Danh sách lỗi (Table) + Section 3: Chi tiết lỗi (Detail Panel) | R09, R18 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-G / T6 / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Lịch sử Dữ liệu Xác thực"     [Lọc]  [Xuất Excel]          │
│ [Chọn tất cả] [Bỏ lọc chọn]                                               │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ ┌─ VALIDATION SUMMARY ────────────────────────────────────────────────┐    │
│ │ Tổng số lỗi: 124    | Lỗi nghiêm trọng: 12    | Lỗi warnings: 112 │    │
│ │ Tổng số dòng: 15000 | Dòng hợp lệ: 14876       | Dòng lỗi: 124     │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ SECTION 1: BỘ LỌC LỖI (Z-AUX inside Z-WORK) ───────────────────────┐    │
│ │ Loại lỗi: [Tất cả loại ▼]  (DataType, SourceSystem, etc.)           │    │
│ │ Mức độ: [Tất cả mức độ ▼]  (Nghiêm trọng, Warning, Info)            │    │
│ │ Nguồn dữ liệu: [Tất cả nguồn ▼]  (BCTC, BankFeed, etc.)             │    │
│ │ Thời gian: [Hôm nay ▼]  (Hôm nay, Hôm qua, 7 ngày qua, etc.)        │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 2: DANH SÁCH LỖI ────────────────────────────────────────┐    │
│ │ STT | Mã lỗi | Nguồn dữ liệu | Loại dữ liệu | Mô tả lỗi       | Hành động │    │
│ │─────┼────────┼──────────────┼──────────────┼─────────────────┼───────────│    │
│ │ 1   | VAL-001| BCTCInternal   | TRANSACTION  | Số tiền âm        | [Sửa] [Chap nhan] [Tu choi] │    │
│ │ 2   | VAL-002| BankFeed       | POSITION     | Mã cổ phiếu không hợp lệ | [Sửa] [Chap nhan] [Tu choi] │    │
│ │ 3   | VAL-003| ExcelImport    | METRIC       | Giá trị null bắt buộc | [Sửa] [Chap nhan] [Tu choi] │    │
│ │ ... | ...    | ...            | ...          | ...             | ...                   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 3: CHI TIẾT LỖI ────────────────────────────────────────┐    │
│ │ Mã lỗi: VAL-001                                                      │    │
│ │ Nguồn dữ liệu: BCTCInternal                                          │    │
│ │ Loại dữ liệu: TRANSACTION                                            │    │
│ │ Mã lỗi chung: AMOUNT_NEGATIVE                                        │    │
│ │ Mô tả: Số tiền trong giao dịch không thể là số âm                    │    │
│ │ Giá trị gây ra lỗi: -500000                                          │    │
│ │ Dòng dữ liệu:                                                        │    │
│ │   Ngày: 01/07/2026                                                   │    │
│ │   Mô tả: GD VCB 001234                                               │    │
│ │   Số tiền: -500000                                                   │    │
│ │   TK nợ: 111                                                         │    │
│ │   TK có: 222                                                         │    │
│ │                                                                      │    │
│ │ Hành động xử lý:                                                     │    │
│ │   [Chap nhan giá trị này]                                            │    │
│ │   [Sửa giá trị thành 500000]                                         │    │
│ │   [Bỏ qua dòng này]                                                  │    │
│ │   [Ap dung quy tac thay thế theo heuristics]                         │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Validation summary shows counts of errors by severity
- Error list table allows filtering by error type, severity, source, and date range
- Selecting a row in error list shows detailed error view in Section 3
- Detail view shows exact data causing error with action choices:
  - Accept value as-is (if rule is wrong)
  - Correct value to specific value
  - Skip row (exclude from load)
  - Apply automatic correction rule (absolute value, average, etc.)
- Bulk actions via command bar: "Accept all", "Correct all with rule", "Skip all"

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| navBackBtn | Z-CMD | [NAV] | ✓ | S | always |
| filterBtn | Z-CMD | [SEC] | ✓ | S | LOADED |
| exportBtn | Z-CMD | [SEC] | ✓ | S | LOADED |
| selectAllBtn | Z-CMD | [SEC] | — | S | LOADED |
| clearSelectBtn | Z-CMD | [SEC] | — | S | LOADED |
| validationSummary | Z-SUB | panel | ✓ | L | LOADED |
| filterErrorType | Z-WORK | [▼] | — | M | LOADED |
| filterSeverity | Z-WORK | [▼] | — | M | LOADED |
| filterSourceSystem | Z-WORK | [▼] | — | M | LOADED |
| filterTimeRange | Z-WORK | [▼] | — | M | LOADED |
| errorListTable | Z-WORK | table | ✓ | XL | LOADED |
| errorTableColSTT | Z-WORK | table-col | — | S | LOADED |
| errorTableColMaLoi | Z-WORK | table-col | — | M | LOADED |
| errorTableColNguon | Z-WORK | table-col | — | M | LOADED |
| errorTableColLoai | Z-WORK | table-col | — | M | LOADED |
| errorTableColMoTa | Z-WORK | table-col | — | L | LOADED |
| errorTableColHanhDong | Z-WORK | table-col | ✓ | M | LOADED |
| errorDetailPanel | Z-WORK | panel | — | L | ROW_SELECTED |
| detailValidationRuleId | Z-WORK | display | — | M | ROW_SELECTED |
| detailSourceSystem | Z-WORK | display | — | M | ROW_SELECTED |
| detailDataType | Z-WORK | display | — | M | ROW_SELECTED |
| detailErrorDescription | Z-WORK | display | — | L | ROW_SELECTED |
| detailInvalidValue | Z-WORK | display | — | M | ROW_SELECTED |
| detailSuggestedCorrection | Z-WORK | display | — | M | ROW_SELECTED |
| detailRecordId | Z-WORK | display | — | M | ROW_SELECTED |
| detailRecordData | Z-WORK | display | — | L | ROW_SELECTED |
| detailActionTaken | Z-WORK | display | — | M | ROW_SELECTED |
| detailCorrectedValue | Z-WORK | display | — | M | ROW_SELECTED |
| acceptBtn | Z-WORK | [SEC] | ✓ | S | ROW_SELECTED |
| correctBtn | Z-WORK | [SEC] | ✓ | S | ROW_SELECTED |
| skipBtn | Z-WORK | [SEC] | ✓ | S | ROW_SELECTED |
| ruleBtn | Z-WORK | [SEC] | ✓ | S | ROW_SELECTED |
| bulkAcceptBtn | Z-WORK | [SEC] | ✓ | S | SELECTION_EXISTS |
| bulkCorrectBtn | Z-WORK | [SEC] | ✓ | S | SELECTION_EXISTS |
| bulkSkipBtn | Z-WORK | [SEC] | ✓ | S | SELECTION_EXISTS |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| navBackBtn | click | navigate | — | → DAT-006 | DAT104_2 |
| filterBtn | click | apply filters | ALGO-DAT104-001 | LOADED (filtered) | DAT104_3 |
| exportBtn | click | export Excel | — | LOADED | DAT104_4 |
| selectAllBtn | click | select all rows | — | LOADED (all selected) | DAT104_5 |
| clearSelectBtn | click | clear selection | — | LOADED (none selected) | DAT104_6 |
| errorRowBtn | click | open detail | — | ROW_SELECTED | DAT104_7 |
| acceptBtn | click | POST /accept | ALGO-DAT104-002 | PROCESSING → LOADED | DAT104_8 |
| correctBtn | click | POST /correct | ALGO-DAT104-003 | PROCESSING → LOADED | DAT104_9 |
| skipBtn | click | POST /skip | ALGO-DAT104-004 | PROCESSING → LOADED | DAT104_10 |
| ruleBtn | click | POST /apply-rule | ALGO-DAT104-005 | PROCESSING → LOADED | DAT104_11 |
| bulkAcceptBtn | click | POST /bulk-action | ALGO-DAT104-006 | PROCESSING → LOADED | DAT104_12 |
| bulkCorrectBtn | click | POST /bulk-action | ALGO-DAT104-007 | PROCESSING → LOADED | DAT104_13 |
| bulkSkipBtn | click | POST /bulk-action | ALGO-DAT104-008 | PROCESSING → LOADED | DAT104_14 |

### 4.6 Exceptions

Không có exception — pattern SDL-G/T6 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Validation Summary | ALGO-DAT104-021 | `ValidationSummaryDTO` |
| Error List Table | ALGO-DAT104-022 | `ValidationErrorDTO[]` |
| Error Detail Panel | ALGO-DAT104-009..020 | `ValidationErrorDTO` |
| Filter Controls | ALGO-DAT104-001 | `ValidationFilterDTO` |
| Accept Button | ALGO-DAT104-002 | `ValidationAcceptDTO` → `{ success }` |
| Correct Button | ALGO-DAT104-003 | `ValidationCorrectionDTO` → `{ success }` |
| Skip Button | ALGO-DAT104-004 | `ValidationSkipDTO` → `{ success }` |
| Rule Button | ALGO-DAT104-005 | `ValidationRuleApplyDTO` → `{ success }` |
| Bulk Accept | ALGO-DAT104-006 | `ValidationBulkAcceptDTO` → `{ success }` |
| Bulk Correct | ALGO-DAT104-007 | `ValidationBulkCorrectionDTO` → `{ success }` |
| Bulk Skip | ALGO-DAT104-008 | `ValidationBulkSkipDTO` → `{ success }` |
| Bulk Operations | ALGO-DAT104-006..008 | `ValidationBulkActionDTO` → `{ success }` |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|----|-----------------|
| `validationRuleId` | Mã lỗi | Text | ✓ | Validation rule code (e.g., VAL-001) |
| `sourceSystem` | Hệ thống nguồn | Dropdown | ✓ | SourceSystem enum |
| `dataType` | Loại dữ liệu | Dropdown | ✓ | DataType enum |
| `errorDescription` | Mô tả lỗi | Text | — | Description of the validation error |
| `invalidValue` | Giá trị gây ra lỗi | Display | — | The value that caused the error |
| `suggestedCorrection` | Giá trị gợi ý sửa | Text | — | Suggested correction value (if applicable) |
| `recordId` | Mã bản ghi | Text | — | Identifier of the offending record |
| `recordData` | Dữ liệu bản ghi | Object | — | Full record data (JSON) |
| `actionTaken` | Hành động đã xử lý | Enum | — | ACCEPTED, CORRECTED, SKIPPED, RULE_APPLIED |
| `correctedValue` | Giá trị đã sửa | Display | — | The value after correction (if applicable) |
| `processedBy` | Người xử lý | UserPicker | — | User who performed the action |
| `processedAt` | Thời gian xử lý | Display | — | Timestamp of action |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| filterErrors | Lọc | SEC | Click [Lọc] | UC-DAT-010 | ValidationFilterDTO | Valid filter combo | Reload filtered errors | LOADED (filtered) | ERROR | LOADED | DAT104_3 |
| exportErrors | Xuất Excel | SEC | Click [Xuất Excel] | UC-DAT-010 | — | — | Export error list to Excel | File downloaded | ERROR | LOADED | DAT104_4 |
| selectAll | Chọn tất cả | SEC | Click [Chọn tất cả] | UC-DAT-010 | — | — | Select all visible rows | LOADED (all selected) | — | LOADED | DAT104_5 |
| clearSelection | Bỏ lọc chọn | SEC | Click [Bỏ lọc chọn] | UC-DAT-010 | — | — | Clear selection | LOADED (none selected) | — | LOADED | DAT104_6 |
| openDetail | Xem chi tiết | SEC | Click row / [Sửa] | UC-DAT-010 | — | Row selected | Open detail panel | ROW_SELECTED | — | LOADED | DAT104_7 |
| acceptError | Chấp nhận | SEC | Click [Chấp nhận] | UC-DAT-010 | ValidationAcceptDTO | Error selected | Mark error ACCEPTED | LOADED (updated) | ERROR | PROCESSING→LOADED | DAT104_8 |
| correctError | Sửa giá trị | SEC | Click [Sửa giá trị] | UC-DAT-010 | ValidationCorrectionDTO | Valid corrected value | Update value, mark CORRECTED | LOADED (updated) | ERROR | PROCESSING→LOADED | DAT104_9 |
| skipError | Từ chối | SEC | Click [Từ chối] | UC-DAT-010 | ValidationSkipDTO | Error selected | Mark SKIPPED | LOADED (updated) | ERROR | PROCESSING→LOADED | DAT104_10 |
| applyRule | Áp dụng quy tắc | SEC | Click [Áp dụng quy tắc] | UC-DAT-010 | ValidationRuleApplyDTO | Valid ruleId | Apply auto-correction rule | LOADED (updated) | ERROR | PROCESSING→LOADED | DAT104_11 |
| bulkAccept | Chấp nhận tất cả | SEC | Click [Chấp nhận tất cả] | UC-DAT-010 | ValidationBulkAcceptDTO | Selection exists | Bulk ACCEPTED | LOADED (updated) | ERROR | PROCESSING→LOADED | DAT104_12 |
| bulkCorrect | Sửa tất cả | SEC | Click [Sửa tất cả] | UC-DAT-010 | ValidationBulkCorrectionDTO | Selection exists, valid value | Bulk CORRECTED | LOADED (updated) | ERROR | PROCESSING→LOADED | DAT104_13 |
| bulkSkip | Bỏ tất cả | SEC | Click [Bỏ tất cả] | UC-DAT-010 | ValidationBulkSkipDTO | Selection exists | Bulk SKIPPED | LOADED (updated) | ERROR | PROCESSING→LOADED | DAT104_14 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

### 7.1 Request DTO

```typescript
interface HistoricalValue {
    amount: number;
    currency: string;
    unit: string;
}

interface ValidationFilterDTO {
    errorType?: string;
    severity?: 'ERROR' | 'WARNING' | 'INFO';
    sourceSystem?: SourceSystem;
    fromDate?: string;
    toDate?: string;
}

interface ValidationAcceptDTO {
    validationErrorId: string;
}

interface ValidationCorrectionDTO {
    validationErrorId: string;
    correctedValue: HistoricalValue;
}

interface ValidationSkipDTO {
    validationErrorId: string;
}

interface ValidationRuleApplyDTO {
    validationErrorId: string;
    ruleId: string;
}

interface ValidationBulkActionDTO {
    action: 'accept' | 'correct' | 'skip' | 'apply-rule';
    validationErrorIds: string[];
    parameters?: {
        correctedValue?: HistoricalValue;
        ruleId?: string;
    };
}
```

### 7.2 Result DTO

```typescript
interface HistoricalValue {
    amount: number;
    currency: string;
    unit: string;
}

interface ValidationErrorDTO {
    id: string;
    validationRuleId: string;
    sourceSystem: SourceSystem;
    dataType: DataType;
    errorDescription: string;
    invalidValue: HistoricalValue;
    suggestedCorrection?: HistoricalValue;
    recordId: string;
    recordData: any;
    severity: 'ERROR' | 'WARNING' | 'INFO';
    actionTaken?: 'ACCEPTED' | 'CORRECTED' | 'SKIPPED' | 'RULE_APPLIED';
    correctedValue?: HistoricalValue;
    processedBy?: string;
    processedAt?: string;
}

interface ValidationFilterDTO {
    errorType?: string;
    severity?: 'ERROR' | 'WARNING' | 'INFO';
    sourceSystem?: SourceSystem;
    fromDate?: string;
    toDate?: string;
}
```

### 7.3 Action DTOs

```typescript
interface ValidationAcceptDTO { validationErrorId: string; }
interface ValidationCorrectionDTO { validationErrorId: string; correctedValue: HistoricalValue; }
interface ValidationSkipDTO { validationErrorId: string; }
interface ValidationRuleApplyDTO { validationErrorId: string; ruleId: string; }
interface ValidationBulkActionDTO {
    action: 'accept' | 'correct' | 'skip' | 'apply-rule';
    validationErrorIds: string[];
    parameters?: { correctedValue?: HistoricalValue; ruleId?: string; };
}
```

### 7.4 Enums

| Enum | Values |
|------|--------|
| `SourceSystem` | `BCTCInternal`, `BankFeed`, `ARAPInternal`, `ExcelImport`, `ApiPartner` |
| `DataType` | `TRANSACTION`, `POSITION`, `ORDER`, `ACCOUNT`, `METRIC`, `REFERENCE` |
| `ValidationSeverity` | `ERROR`, `WARNING`, `INFO` |
| `ValidationAction` | `ACCEPTED`, `CORRECTED`, `SKIPPED`, `RULE_APPLIED` |

### 7.5 API Endpoints

| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/settings/data/validation/{loadRunId}` | — | `ValidationErrorDTO[]` | UC-DAT-010 (load) |
| POST | `/settings/data/validation/{loadRunId}/accept` | `ValidationAcceptDTO` | `{ success: boolean }` | UC-DAT-010 (accept) |
| POST | `/settings/data/validation/{loadRunId}/correct` | `ValidationCorrectionDTO` | `{ success: boolean }` | UC-DAT-010 (correct) |
| POST | `/settings/data/validation/{loadRunId}/skip` | `ValidationSkipDTO` | `{ success: boolean }` | UC-DAT-010 (skip) |
| POST | `/settings/data/validation/{loadRunId}/apply-rule` | `ValidationRuleApplyDTO` | `{ success: boolean }` | UC-DAT-010 (rule) |
| POST | `/settings/data/validation/bulk-action` | `ValidationBulkActionDTO` | `{ success: boolean }` | UC-DAT-010 (bulk) |

---

## §8 Empty / Error States

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| **LOADING** | Initial GET in-flight | "Đang tải lỗi xác thực..." (DAT104_35) | Skeleton table + summary |
| **LOADED** | ValidationErrorDTO[] received | Full table + summary + detail | Full render |
| **EMPTY** | No validation errors | "Không có lỗi xác thực trong lần nạp này." (DAT104_33) | Empty state illustration |
| **PROCESSING** | Action API in-flight | Spinner on button, "Đang xử lý..." | Buttons disabled |
| **COMPLETED** | All errors processed | "Đã xử lý hoàn tất tất cả lỗi." | Success banner |
| **ERROR** | API failure | "Không thể tải/xử lý lỗi xác thực." (DAT104_36) | Error banner + Retry |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> ERROR: failure
    LOADED --> PROCESSING: action API in-flight
    PROCESSING --> LOADED: POST OK
    PROCESSING --> ERROR: POST fail
    LOADED --> LOADED: filter change
    LOADED --> COMPLETED: all errors processed
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, show skeleton
- `LOADING`: GET /validation in-flight, skeleton table + summary
- `LOADED`: ValidationErrorDTO[] received, full table + summary + detail
- `PROCESSING`: Action API in-flight, spinner on action button
- `ERROR`: API failure, error banner + Retry
- `COMPLETED`: All errors processed, success banner

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 37 items, PASS ≥10).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | navBackBtn | button [NAV] | Navigate back to parent | — | — | UC-DAT-010 | LOADED |
| 2 | filterBtn | button [SEC] | Apply filters to error list | ValidationFilterDTO | ALGO-DAT104-001 | UC-DAT-010 | LOADED |
| 3 | exportBtn | button [SEC] | Export error list to Excel | — | — | UC-DAT-010 | LOADED |
| 4 | selectAllBtn | button [SEC] | Select all rows in error list | — | — | UC-DAT-010 | LOADED |
| 5 | clearSelectBtn | button [SEC] | Clear selected rows | — | — | UC-DAT-010 | LOADED |
| 6 | errorRowBtn | button [SEC] | Open detailed error view for row | — | — | UC-DAT-010 | LOADED |
| 7 | acceptBtn | button [SEC] | Accept the invalid value as-is | ValidationAcceptDTO | ALGO-DAT104-002 | UC-DAT-010 | PROCESSING |
| 8 | correctBtn | button [SEC] | Correct the value to a new value | ValidationCorrectionDTO | ALGO-DAT104-003 | UC-DAT-010 | PROCESSING |
| 9 | skipBtn | button [SEC] | Skip the row (exclude from load) | ValidationSkipDTO | ALGO-DAT104-004 | UC-DAT-010 | PROCESSING |
| 10 | ruleBtn | button [SEC] | Apply automatic correction rule | ValidationRuleApplyDTO | ALGO-DAT104-005 | UC-DAT-010 | PROCESSING |
| 11 | bulkAcceptBtn | button [SEC] | Accept all errors as-is | ValidationBulkAcceptDTO | ALGO-DAT104-006 | UC-DAT-010 | PROCESSING |
| 12 | bulkCorrectBtn | button [SEC] | Correct all errors with suggested value | ValidationBulkCorrectionDTO | ALGO-DAT104-007 | UC-DAT-010 | PROCESSING |
| 13 | bulkSkipBtn | button [SEC] | Skip all rows | ValidationBulkSkipDTO | ALGO-DAT104-008 | UC-DAT-010 | PROCESSING |
| 14 | validationRuleIdDisplay | display | ValidationRuleId | validationRuleId | ALGO-DAT104-009 | — | LOADED |
| 15 | sourceSystemDisplay | display | SourceSystem | sourceSystem | ALGO-DAT104-010 | — | LOADED |
| 16 | dataTypeDisplay | display | DataType | dataType | ALGO-DAT104-011 | — | LOADED |
| 17 | errorDescriptionDisplay | display | ErrorDescription | errorDescription | ALGO-DAT104-012 | — | LOADED |
| 18 | invalidValueDisplay | display | InvalidValue | invalidValue | ALGO-DAT104-013 | — | LOADED |
| 19 | suggestedCorrectionDisplay | display | SuggestedCorrection | suggestedCorrection | ALGO-DAT104-014 | — | LOADED |
| 20 | recordIdDisplay | display | RecordId | recordId | ALGO-DAT104-015 | — | LOADED |
| 21 | recordDataDisplay | display | RecordData | recordData | ALGO-DAT104-016 | — | LOADED |
| 22 | actionTakenDisplay | display | ActionTaken | actionTaken | ALGO-DAT104-017 | — | LOADED |
| 23 | correctedValueDisplay | display | CorrectedValue | correctedValue | ALGO-DAT104-018 | — | LOADED |
| 24 | processedByDisplay | display | ProcessedBy | processedBy | ALGO-DAT104-019 | — | LOADED |
| 25 | processedAtDisplay | display | ProcessedAt | processedAt | ALGO-DAT104-020 | — | LOADED |
| 26 | validationSummary | panel | Validation summary | — | ALGO-DAT104-021 | — | LOADED |
| 27 | errorListTable | table | Error list table | ValidationErrorDTO[] | ALGO-DAT104-022 | UC-DAT-010 | LOADED |
| 28 | errorTableColSTT | table-col | STT | — | ALGO-DAT104-023 | — | LOADED |
| 29 | errorTableColMaLoi | table-col | Mã lỗi | validationRuleId | ALGO-DAT104-024 | — | LOADED |
| 30 | errorTableColNguon | table-col | Nguồn dữ liệu | sourceSystem | ALGO-DAT104-025 | — | LOADED |
| 31 | errorTableColLoai | table-col | Loại dữ liệu | dataType | ALGO-DAT104-026 | — | LOADED |
| 32 | errorTableColMoTa | table-col | Mô tả lỗi | errorDescription | ALGO-DAT104-027 | — | LOADED |
| 33 | errorTableColHanhDong | table-col | Hành động | actionTaken | ALGO-DAT104-028 | — | LOADED |
| 34 | loadingSkeleton | skeleton | Loading state | — | — | — | LOADING |
| 35 | emptyStateMsg | display | No validation errors | — | — | — | LOADED |
| 36 | errorBanner | error | API error | — | — | — | ERROR |
| 37 | retryBtn | button [SEC] | Retry failed API | — | — | UC-DAT-010 | ERROR |

**Total: 37 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 37 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-DAT-010 |
| 4 | §4 SDL Pattern Decision (SDL-G / T6) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 9 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 42 keys `DAT104_N` |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| DATA | ValidationError Entity | ValidationError lifecycle (PENDING → ACCEPTED/CORRECTED/SKIPPED/RULE_APPLIED) | EXTRACTION_MATRIX.md validation flags | validationRuleIdDisplay, actionTakenDisplay |
| DATA | Data Validation Pipeline | Validation rules applied to incoming historical data | EXTRACTION_MATRIX.md cell validation flags | validationRuleIdDisplay, errorDescriptionDisplay |
| DATA | Error Severity Classification | ERROR / WARNING / INFO per validation rule | EXTRACTION_MATRIX.md cell type (input/output/assumption) | severityDisplay, errorDescriptionDisplay |
| DATA | Data Correction Workflow | Accept / Correct / Skip / Rule Applied lifecycle | EXTRACTION_MATRIX.md cell type (input/output/assumption) | acceptBtn, correctBtn, skipBtn, ruleBtn |
| DATA | Data Correction Integrity | Original value + corrected value + audit trail (processedBy/processedAt) | EXTRACTION_MATRIX.md cell provenance | correctedValueDisplay, processedByDisplay, processedAtDisplay |
| DATA | Validation Rule Registry | ValidationRule code (VAL-001, etc.) with description & severity | FINANCIAL_CONCEPT_CATALOG.md validation rules | validationRuleIdDisplay, errorDescriptionDisplay |
| DATA | Bulk Data Quality Operations | Accept/Correct/Skip all with audit trail | Internal policy (audit trail requirement) | bulkAcceptBtn, bulkCorrectBtn, bulkSkipBtn |
| DATA | Validation Summary & Metrics | Total errors, by severity, valid/invalid record counts | EXTRACTION_MATRIX.md quality metrics | validationSummary |
| DATA | Data Lineage & Audit Trail | processedBy, processedAt, actionTaken per error | EXTRACTION_MATRIX.md cell provenance | processedByDisplay, processedAtDisplay, actionTakenDisplay |

**Total: 9 BC mappings. Target: ≥5. Status: PASS.**

> **Note**: DAT-104A is the validation/error handling workbench for the Historical Financial Data Domain (Data Governance). It processes validation errors from the Data Ingestion Pipeline (DAT-101, DAT-102, DAT-103) which ingests data from source systems including Damodaran Excel artifacts (41 files per EXTRACTION_MATRIX.md). The validation errors are detected during data ingestion and normalized per the FINANCIAL_CONCEPT_CATALOG.md validation rules. DAT-104's validation workflow (Accept/Correct/Skip/Rule Applied) ensures data quality before historical data is committed to the Historical Data Store. The ValidationError entity lifecycle (PENDING → ACCEPTED/CORRECTED/SKIPPED/RULE_APPLIED) provides full audit trail with processedBy/processedAt for regulatory compliance. This maps to EXTRACTION_MATRIX.md cell-level evidence and CONCEPT_RELATIONSHIP_GRAPH.md calculation dependencies.

> **Source:** EXTRACTION_MATRIX.md, FINANCIAL_CONCEPT_CATALOG.md, DDD_DOMAIN_MAP.md, CONCEPT_RELATIONSHIP_GRAPH.md, DAMODARAN_DOMAIN_AUDIT.md. Traceability per §10 §36A.

---

## §13 I18N keys

```json
{
  "DAT104_1": "Lịch sử Dữ liệu Xác thực",
  "DAT104_2": "Quay lại",
  "DAT104_3": "Lọc",
  "DAT104_4": "Xuất Excel",
  "DAT104_5": "Chọn tất cả",
  "DAT104_6": "Bỏ lọc chọn",
  "DAT104_7": "Sửa",
  "DAT104_8": "Chấp nhận",
  "DAT104_9": "Sửa giá trị",
  "DAT104_10": "Từ chối",
  "DAT104_11": "Áp dụng quy tắc",
  "DAT104_12": "Chấp nhận tất cả",
  "DAT104_13": "Sửa tất cả",
  "DAT104_14": "Bỏ tất cả",
  "DAT104_15": "Mã lỗi",
  "DAT104_16": "Hệ thống nguồn",
  "DAT104_17": "Loại dữ liệu",
  "DAT104_18": "Mô tả lỗi",
  "DAT104_19": "Giá trị gây ra lỗi",
  "DAT104_20": "Giá trị gợi ý sửa",
  "DAT104_21": "Mã bản ghi",
  "DAT104_22": "Dữ liệu bản ghi",
  "DAT104_23": "Hành động đã xử lý",
  "DAT104_24": "Giá trị đã sửa",
  "DAT104_25": "Người xử lý",
  "DAT104_26": "Thời gian xử lý",
  "DAT104_27": "Tổng số lỗi",
  "DAT104_28": "Lỗi nghiêm trọng",
  "DAT104_29": "Lỗi warnings",
  "DAT104_30": "Tổng số dòng",
  "DAT104_31": "Dòng hợp lệ",
  "DAT104_32": "Dòng lỗi",
  "DAT104_33": "Thống kê xác thực",
  "DAT104_34": "Bảng lỗi",
  "DAT104_35": "STT",
  "DAT104_36": "Mã lỗi",
  "DAT104_37": "Hệ thống nguồn",
  "DAT104_38": "Loại dữ liệu",
  "DAT104_39": "Mô tả lỗi",
  "DAT104_40": "Giá trị gây ra lỗi",
  "DAT104_41": "Không có lỗi xác thực",
  "DAT104_42": "Đang tải...",
  "DAT104_43": "Lỗi API",
  "DAT104_44": "Thử lại",
  "DAT104_45": "Đang xử lý...",
  "DAT104_46": "Đã xử lý xong"
}
```

**§13 total: 46 keys. Format: `DAT104_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [DAT-006](../006/a/SPEC.md) — Phê duyệt BCTC (initial setup trigger)
- **Source data**: Validation results from DAT layer (load validation service)
- **Downstream**: [DAT-001](../001/a/SPEC.md) (Data Status Dashboard) — validation errors drive data quality metrics
- **Related**: [DAT-101](../101/a/SPEC.md) (Kết nối nguồn & lịch nạp), [DAT-102](../102/a/SPEC.md) (Ung dụng Ánh xạ Dữ liệu), [DAT-103](../103/a/SPEC.md) (Giám sát Dữ liệu)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use case**: [domain/usecase/UC-DAT-010.md](./domain/usecase/UC-DAT-010.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| DAT-006 | Parent (hierarchy) | inherits: companyId, periodId, loadRunId; requiredParams: loadRunId; restoreOnBack: true |
| DAT-001 | Cross-link (downstream) | inherits: validation metrics; requiredParams: —; restoreOnBack: true |
| DAT-101 | Cross-link (config) | inherits: sourceSystem; requiredParams: sourceSystem; restoreOnBack: true |
| DAT-102 | Cross-link (config) | inherits: validation rules; requiredParams: —; restoreOnBack: true |
| DAT-103 | Cross-link (config) | inherits: thresholds; requiredParams: —; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load validation errors

```
Given: User mở DAT-104 từ DAT-006 với loadRunId
When:  GET /settings/data/validation/{loadRunId} thành công
Then:  Validation summary + error list table hiển thị
And:   Filters mặc định (Tất cả) áp dụng
```

#### AC-2: Filter errors

```
Given: User chọn filter: sourceSystem = BCTCInternal, severity = ERROR
When:  Click [Lọc]
Then:  Error list chỉ hiển thị lỗi BCTCInternal severity ERROR
And:   Validation summary cập nhật theo kết quả lọc
```

#### AC-3: Accept error

```
Given: User chọn 1 dòng lỗi, click [Chấp nhận]
When:  POST /accept thành công
Then:  Dòng lỗi cập nhật actionTaken = ACCEPTED
And:   Validation summary cập nhật (tổng lỗi giảm, accepted tăng)
```

#### AC-4: Correct error

```
Given: User chọn 1 dòng lỗi, nhập correctedValue, click [Sửa giá trị]
When:  POST /correct thành công
Then:  Dòng lỗi cập nhật actionTaken = CORRECTED, correctedValue hiển thị
And:   Validation summary cập nhật
```

#### AC-5: Bulk actions

```
Given: User chọn 5 dòng lỗi, click [Chấp nhận tất cả]
When:  POST /bulk-action với action=accept thành công
Then:  5 dòng lỗi cập nhật ACCEPTED
And:   Validation summary cập nhật
```

#### AC-6: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/ERROR
```

#### AC-7: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```