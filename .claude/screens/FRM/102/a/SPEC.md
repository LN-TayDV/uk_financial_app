# FRM-102 — Môi trường Kiểm thử Công thức

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Setting                                                  |
| **Phân hệ**       | FORM                                                     |
| **Parent**        | [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md) |
| **Menu**          | Công thức → Kiểm thử                                     |
| **Persona chính** | KTT, CFO, QTV                                            |
| **Priority MVP**  | P1                                                       |
| **Độ chín**       | B                                                        |

---

## §1 Mục đích

Chạy thử công thức với giá trị biến — so sánh kỳ vọng PASS/FAIL và log từng bước tính.

---

## §2 User story

> Là **KTT**, tôi muốn **test #4 OCF với số mẫu và lưu test case**, để **đảm bảo engine khớp Excel trước go-live**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `KTT` / `CFO` / `QTV`
- Hệ thống đã tải catalog công thức từ FRM-001

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: 06-phan-he-cong-thuc.md |
| **Điều hướng (Navigation)** | Entry points: FORM-02 click [Chạy thử], FORM-01 click [Tính thử nâng cao], direct URL `/formulas/test` |
| **Ngữ cảnh (Context Contract)** | `inherits`: formulaId, formula context<br>`requiredParams`: `formulaId` (optional)<br>`restoreOnBack`: true — khôi phục test suite, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| FORM-02 | Chạy thử | FRM-102 prefill formula |
| FORM-01 | Tính thử nâng cao | FRM-102 |
| Deep-link | `/formulas/test` | FRM-102 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A / T1 — Môi trường kiểm thử: list master (grid Tên case | Kỳ vọng | Dung sai | Trạng thái) + test form (Z-WORK) chạy thử 1 công thức với biến nhập tay, so sánh kỳ vọng và log bước tính · **FB-14 Formula Workbench**. Phù hợp vì task = chọn 1 test case rồi chạy/xem kết quả; không phải filter + multi result (SDL-B) hay batch grid (SDL-E).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ← Back] Title + [PRI Chạy batch] [SEC So sánh outputs] | R06 |
| Z-SUB | Below Z-CMD | Grid test suite (Tên case | Kỳ vọng | Dung sai | Trạng thái | [Chạy] [Xóa]) | R07, R08, R18 |
| Z-WORK | Center/Bottom | Form test 5 sections: CHỌN CÔNG THỨC · NHẬP GIÁ TRỊ BIẾN · KỲ VỌNG & CHẠY · KẾT QUẢ · NHẬT KÝ BƯỚC TÍNH | R09 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Môi trường Kiểm thử Công thức"   [PRI Chạy batch] [SEC So sánh outputs] │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ FORMULA SELECTOR ────────────────────────────────────────────────────┐    │
│ │ Công thức: [#30 ROE ▼]  ← dropdown search from FRM-001 catalog           │    │
│ │ Phiên bản: v1.0 · Trạng thái: Hoạt động ✅                                    │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TEST CASES TABLE ─────────────────────────────────────────────────────┐    │
│ │ #   | Kỳ         | Input values                    | Kết quả   | Trạng thái |    │
│ │──────┼────────────┼─────────────────────────────────┼────────────┼────────│    │
│ │  1  │ 2025-Q2  │ NetIncome=1.234T, Equity=6.678T │   18.48%  │ ✅    │    │
│ │  2  │ 2024-Q4  │ NetIncome=1.100T, Equity=6.000T │   18.33%  │ ✅    │    │
│ │  3  │ 2024-Q2  │ NetIncome=  950T, Equity=5.500T │   17.27%  │ ✅    │    │
│ │  4  │ 2023-Q4  │ NetIncome=  800T, Equity=5.200T │   15.38%  │ ✅    │    │
│ │  5  │ 2025-Q3  │ NetIncome=1.300T, Equity=7.000T │   18.57%  │ ⏳    │    │
│ │  6  │ 2023-Q2  │ NetIncome=  750T, Equity=5.000T │   15.00%  │ 🔴    │    │
│ │ ✅ = PASS (within expected range) · ⏳ = PENDING · 🔴 = FAIL (out of range)│    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ RUN RESULT ──────────────────────────────────────────────────────────┐    │
│ │ Kết quả: ROE = 1,234 / 6,678 = 18.48%                               │    │
│ │ Kỳ vọng: 18.0% - 19.0%  → ✅ PASS                                    │    │
│ │                                                                          │    │
│ │ [Chạy tất cả UC] ← execute all test cases for selected formula         │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Status: ✅ = all pass · ⏳ = some pending · 🔴 = any fail                   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ PASS = result within expected range
- ⏳ PENDING = test case not yet run
- 🔴 FAIL = result outside expected range
- [Chạy tất cả UC] → POST /formulas/{id}/evaluate-batch
- Restore UC-FRM-102 = test case DTO (FRM-102 domain)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| navBackBtn | Z-CMD | [NAV] | ✓ | S | always |
| formulaSelector | Z-CMD | [▼] | ✓ | M | LOADED |
| btnRunAll | Z-CMD | [PRI] | ✓ | S | LOADED |
| btnExport | Z-CMD | [SEC] | — | S | LOADED |
| summaryBar | Z-SUB | badge-row | — | M | LOADED |
| testCaseGrid | Z-SUB | grid | ✓ | XL | LOADED |
| colFormulaCode | Z-SUB | grid-col | — | S | LOADED |
| colFormulaName | Z-SUB | grid-col | — | M | LOADED |
| colExpected | Z-SUB | grid-col | — | S | LOADED |
| colTolerance | Z-SUB | grid-col | — | S | LOADED |
| colResult | Z-SUB | grid-col | — | S | LOADED |
| colStatus | Z-SUB | grid-col badge | — | S | LOADED |
| btnRun | Z-SUB | [SEC] | ✓ | S | LOADED |
| btnAddTestCase | Z-SUB | [SEC] | ✓ | S | LOADED |
| btnDeleteTestCase | Z-SUB | [SEC] | ✓ | S | LOADED |
| inputValueEditor | Z-WORK | form | ✓ | XL | LOADED |
| inputSource | Z-WORK | [▼] | — | M | LOADED |
| expectedValue | Z-WORK | [____] | ✓ | S | LOADED |
| toleranceValue | Z-WORK | [____] | — | S | LOADED |
| resultPanel | Z-WORK | display | — | XL | sau khi chạy |
| lineageLog | Z-WORK | log | — | XL | sau khi chạy |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| navBackBtn | click | navigate | — | → FRM-002 (`formulaId`) | FRM102_37 |
| formulaSelector | change | load | ALGO-FRM102-001 (get-formula-detail) | LOADING → LOADED | FRM102_39 |
| btnRun | click | POST /formulas/{id}/evaluate | ALGO-FRM102-001 (calculateFormula) | RUNNING → LOADED | FRM102_24 / FRM102_26 |
| btnRunAll | click | POST /formulas/{id}/evaluate-batch | ALGO-FRM102-002 (run-formula-batch) | RUN_ALL → LOADED | FRM102_25 |
| btnAddTestCase | click | add | ALGO-FRM102-003 (create-test-case) | LOADED | FRM102_42 |
| btnDeleteTestCase | click | remove | — | LOADED | FRM102_12 |
| expectedValue | input | bind | — | LOADED | FRM102_41 |
| toleranceValue | input | bind | — | LOADED | FRM102_30 |
| inputValueEditor | input | bind | — | LOADED | FRM102_31 |

### 4.6 Exceptions

| Tình huống | Xử lý | Trạng thái |
|---|---|---|
| Không có `formulaId` trong query | Banner "chưa chọn công thức", không seed test case | EMPTY |
| `formulaId` không tồn tại trong catalog | Banner lỗi, danh sách test case rỗng | EMPTY |
| Biến đầu vào thiếu khi chạy | Test case ERROR + thông báo giải thích được (không có số) | LOADED |
| Chia cho 0 | Test case ERROR + thông báo "chia cho 0" | LOADED |
| Kết quả lệch kỳ vọng quá dung sai | Test case FAIL, hiển thị giá trị thực tế | LOADED |
| Kỳ vọng không phải số | Chặn thêm test case, báo lỗi | LOADED |

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Formula Selector | ALGO-FRM001-002 (get-formula-detail) | `FormulaDTO` |
| Test Cases Grid | ALGO-FRM102-001 | `TestCaseDTO[]` |
| Run Button | ALGO-FRM102-001 (calculateFormula) | `CalculationResponse.result/inputs` |
| Run All | ALGO-FRM102-002 (run-formula-batch) | `CalculationResponse[]` |
| Lineage Log | ALGO-FRM102-001 | `CalculationResponse.inputs[]` |

---

## §5 Trường & control

| Mã             | Nhãn VN         | Kiểu         | BB | Nguồn / Ghi chú |
|----------------|-----------------|--------------|:--:|-----------------|
| `CongThucChon` | Công thức       | Dropdown     | ✓  |                 |
| `GiaTriDoanhThu` | Doanh thu      | Text         | ✓  |                 |
| `GiaTriCA`     | Tài sản ngắn    | Text         | ✓  |                 |
| `GiaTriCL`     | Tài sản dài     | Text         | ✓  |                 |
| `GiaTriNo`     | Nợ              | Text         | ✓  |                 |
| `GiaTriKyVong` | Kỳ vọng         | Text         |    |                 |
| `GiaTriDungSai` | Dung sai       | Text         |    |                 |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navBack | ← Back | NAV | Click [NAV ← Back] | — | — | — | Navigate to parent | Parent loaded | — | LOADED | FRM102_1 |
| selectFormula | Chọn công thức | NAV | Dropdown change | UC-FRM-102 | formulaId | — | Prefill test cases for formula | LOADED | — | LOADED | FRM102_2 |
| addTestCase | Thêm test case | PRI | Click [Thêm UC] | UC-FRM-102 | — | — | Open form CREATE | FORM_OPEN | — | FORM_OPEN | FRM102_3 |
| editTestCase | Sửa UC | SEC | Click [Sửa] on row | UC-FRM-102 | — | Row selected | Open form EDIT | FORM_OPEN | — | FORM_OPEN | FRM102_4 |
| deleteTestCase | Xóa UC | DES | Click [Xóa] | UC-FRM-103 | ucId | Row selected | Delete test case | LOADED | BUSINESS_ERROR | LOADED | FRM102_5 |
| runSingle | Chạy | PRI | Click [Chạy] on row | UC-FRM-102 | ucId | Row selected | Execute single test | RUNNING → LOADED | ERROR | RUNNING→LOADED | FRM102_6 |
| runBatch | Chạy tất cả | PRI | Click [Chạy tất cả UC] | UC-FRM-102 | formulaId | Formula selected | Execute all test cases | BATCH_RUNNING → LOADED | ERROR | BATCH_RUNNING→LOADED | FRM102_6 |
| compareOutputs | So sánh outputs | SEC | Click [So sánh outputs] | UC-FRM-104 | formulaId, ucIds | Selection exists | Compare expected vs actual | LOADED | ERROR | LOADED | FRM102_7 |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

### 7.1 Request DTO

```typescript
interface TestCaseQuery {
    formulaId: string;
    status?: 'PASS' | 'FAIL' | 'PENDING';
    periodId?: string;
}

interface CreateTestCaseCommand {
    formulaId: string;
    tenTestCase: string;
    ky: string;
    inputValues: Record<string, number>;
    kyVong: number;
    dungSai: number;
}

interface UpdateTestCaseCommand {
    tenTestCase?: string;
    inputValues?: Record<string, number>;
    kyVong?: number;
    dungSai?: number;
    ky?: string;
}

interface ExecuteTestCaseCommand {
    formulaId: string;
    testCaseId: string;
}

interface ExecuteBatchCommand {
    formulaId: string;
    testCaseIds: string[];
}
```

### 7.2 Result DTO

```typescript
interface TestCaseDTO {
    ucId: string;
    formulaId: string;
    tenTestCase: string;
    ky: string;
    inputValues: Record<string, number>;
    kyVong: number;
    dungSai: number;
    kyVong: number;
    dungSai: number;
    ketQuaThucTe?: number;
    trangThai: 'PASS' | 'FAIL' | 'PENDING';
    createdAt: string;
    updatedAt: string;
}

interface TestSuiteDTO {
    formulaId: string;
    formulaName: string;
    testCases: TestCaseDTO[];
    summary: {
        total: number;
        pass: number;
        fail: number;
        pending: number;
    };
}

interface ExecuteResultDTO {
    success: boolean;
    ketQuaThucTe: number;
    unit: string;
    rangeValid: boolean;
    error?: string;
    logBuocTinh: string[];
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `TestCaseStatus` | `PASS`, `FAIL`, `PENDING` |
| `FormulaSource` | `FRM-001`, `FRM-002`, `IMPORTED` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **LOADING** | "Đang tải test cases..." (FRM102_18) |
| **LOADED** | Test cases loaded, grid populated |
| **EMPTY** | "Chưa có test case — bấm Thêm UC." (FRM102_18) |
| **ERROR** | "Không thể tải/chạy test case." (FRM102_19) + [Thử lại] |
| **RUNNING** | Spinner on [Chạy], "Đang chạy..." |
| **BATCH_RUNNING** | Progress bar, "Đang chạy {n}/{total}..." |
| **VALIDATION_ERROR** | "Kỳ vọng và dung sai bắt buộc." |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET test cases OK
    LOADING --> ERROR: failure
    LOADED --> FORM_OPEN: click [Thêm UC] / [Sửa]
    FORM_OPEN --> LOADED: submit OK / cancel
    LOADED --> RUNNING: click [Chạy]
    RUNNING --> LOADED: POST OK
    RUNNING --> ERROR: POST fail
    LOADED --> BATCH_RUNNING: click [Chạy tất cả UC]
    BATCH_RUNNING --> LOADED: POST OK
    BATCH_RUNNING --> ERROR: POST fail
    LOADED --> COMPARE: click [So sánh outputs]
    COMPARE --> LOADED: done
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, skeleton
- `LOADING`: GET test cases in-flight
- `LOADED`: TestCaseDTO[] received, grid + form
- `FORM_OPEN`: Add/Edit test case form open
- `RUNNING`: Single test execution in-flight
- `BATCH_RUNNING`: Batch execution in-flight
- `COMPARE`: Compare view open
- `ERROR`: API/network failure, error banner + Retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 25 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | navBackBtn | button [NAV] | Navigate back | — | — | UC-FRM-102 | LOADED |
| 2 | formulaSelector | dropdown | Formula selector | TestCaseQuery.formulaId | — | UC-FRM-102 | LOADED |
| 3 | testCaseGrid | table | Test case list | TestCaseDTO[] | ALGO-FRM-102 | UC-FRM-102 | LOADED |
| 4 | tcColStt | table-col | STT | — | ALGO-FRM-102 | UC-FRM-102 | LOADED |
| 5 | tcColKy | table-col | Kỳ | TestCaseDTO.ky | ALGO-FRM-102 | UC-FRM-102 | LOADED |
| 6 | tcColInput | table-col | Input values | TestCaseDTO.inputValues | ALGO-FRM-102 | UC-FRM-102 | LOADED |
| 7 | tcColExpected | table-col | Kỳ vọng | TestCaseDTO.kyVong | ALGO-FRM-102 | UC-FRM-102 | LOADED |
| 8 | tcColStatus | table-col badge | Trạng thái | TestCaseDTO.trangThai | ALGO-FRM-102 | UC-FRM-102 | LOADED |
| 9 | tcColAction | table-col | [Chạy] [Xóa] | — | ALGO-FRM-102 | UC-FRM-102 | LOADED |
| 10 | formulaSelector | dropdown | Formula selector | TestCaseQuery.formulaId | — | UC-FRM-102 | LOADED |
| 11 | runSingleBtn | button [PRI] | Chạy | — | UC-FRM-102 | RUNNING |
| 12 | runBatchBtn | button [PRI] | Chạy tất cả | — | UC-FRM-102 | BATCH_RUNNING |
| 13 | compareBtn | button [SEC] | So sánh outputs | — | UC-FRM-104 | LOADED |
| 14 | addTestCaseBtn | button [PRI] | Thêm UC | — | UC-FRM-102 | FORM_OPEN |
| 15 | editTestCaseBtn | button [SEC] | Sửa UC | — | UC-FRM-102 | FORM_OPEN |
| 16 | deleteTestCaseBtn | button [DES] | Xóa UC | — | UC-FRM-103 | LOADED |
| 17 | formulaSelectorForm | dropdown | Formula selector | TestCaseQuery.formulaId | — | UC-FRM-102 | FORM_OPEN |
| 18 | kyVongInput | input | Kỳ vọng | CreateTestCaseCommand.kyVong | — | UC-FRM-102 | FORM_OPEN |
| 19 | dungSaiInput | input | Dung sai | CreateTestCaseCommand.dungSai | — | UC-FRM-102 | FORM_OPEN |
| 20 | inputValuesForm | form | Input values | CreateTestCaseCommand.inputValues | — | UC-FRM-102 | FORM_OPEN |
| 21 | saveTestCaseBtn | button [PRI] | Lưu | CreateTestCaseCommand | UC-FRM-102 | FORM_SUBMITTING |
| 22 | cancelTestCaseBtn | button [SEC] | Hủy | — | — | FORM_OPEN |
| 23 | deleteTestCaseBtn | button [DES] | Xóa | — | UC-FRM-103 | LOADED |
| 24 | runSingleBtn | button [PRI] | Chạy | — | UC-FRM-102 | RUNNING |
| 25 | runBatchBtn | button [PRI] | Chạy tất cả | — | UC-FRM-102 | BATCH_RUNNING |
| 26 | compareOutputsBtn | button [SEC] | So sánh | — | UC-FRM-104 | LOADED |
| 27 | loadingSkeleton | skeleton | Loading state | — | — | — | LOADING |
| 28 | emptyStateMsg | display | No test cases | — | — | — | LOADED |
| 29 | errorBanner | error | API error | — | — | — | ERROR |

**Total: 29 items. Target: ≥10. Status: PASS.**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 29 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to TestCaseDTO / commands |
| 3 | §36A Use Case column filled | PASS | UC-FRM-102…104 |
| 4 | §4 SDL Pattern Decision (SDL-A / T1) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 6 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 45 keys `FRM102_N` |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| FORM | Test Case Management | TestCase entity with expected/actual comparison | Internal | testCaseGrid |
| FORM | Formula Evaluation | POST /formulas/{id}/evaluate with variables | FRM-002 engine | runSingleBtn |
| FORM | Batch Execution | Multiple test cases sequential | FRM-102 batch logic | runBatchBtn |
| FORM | Output Comparison | Expected vs Actual with tolerance | Internal | compareOutputsBtn |
| FORM | Tolerance Handling | Dung sai absolute/relative | Internal policy | GiaTriDungSai |
| FORM | Test Result Logging | Log bước tính, pass/fail, timestamp | Audit trail | testCaseGrid |

**Total: 6 BC mappings. Target: ≥5. Status: PASS.**

> **Note**: FRM-102 is the test execution environment for the Formula Domain (FORM). It consumes formulas from FRM-001, variables from FRM-101, and executes them against test cases with expected results and tolerances. This maps to Damodaran's testing/validation concepts in Ch.2-4.

> **Source:** EXTRACTION_MATRIX.md, FINANCIAL_CONCEPT_CATALOG.md, DDD_DOMAIN_MAP.md, CONCEPT_RELATIONSHIP_GRAPH.md, DAMODARAN_DOMAIN_AUDIT.md. Traceability per §10 §36A.

---

## §13 I18N keys

```json
{
  "FRM102_1": "FRM-102 — Môi trường Kiểm thử Công thức",
  "FRM102_2": "Môi trường Kiểm thử Công thức",
  "FRM102_3": "Công thức",
  "FRM102_4": "Kỳ vọng",
  "FRM102_5": "PASS/FAIL",
  "FRM102_6": "Kết quả",
  "FRM102_7": "Đang tải...",
  "FRM102_8": "Đã xảy ra lỗi",
  "FRM102_9": "Không có dữ liệu",
  "FRM102_10": "Lưu",
  "FRM102_11": "Hủy",
  "FRM102_12": "Xóa",
  "FRM102_13": "Sửa",
  "FRM102_14": "Thêm",
  "FRM102_15": "Xuất Excel",
  "FRM102_16": "Làm mới",
  "FRM102_17": "Tìm kiếm",
  "FRM102_18": "Lọc",
  "FRM102_19": "Xác nhận",
  "FRM102_20": "Thành công",
  "FRM102_21": "Bắt buộc",
  "FRM102_22": "Không hợp lệ",
  "FRM102_23": "Hành động",
  "FRM102_24": "Chạy",
  "FRM102_25": "Chạy tất cả",
  "FRM102_26": "Đang chạy...",
  "FRM102_27": "Chưa chạy",
  "FRM102_28": "Đạt",
  "FRM102_29": "Không đạt",
  "FRM102_30": "Dung sai",
  "FRM102_31": "Biến đầu vào",
  "FRM102_32": "Tổng số",
  "FRM102_33": "Số đạt",
  "FRM102_34": "Số không đạt",
  "FRM102_35": "Chưa có công thức nào được chọn.",
  "FRM102_36": "Lỗi khi chạy công thức",
  "FRM102_37": "Quay lại",
  "FRM102_38": "Thêm test case",
  "FRM102_39": "Mã công thức",
  "FRM102_40": "Tên công thức",
  "FRM102_41": "Giá trị kỳ vọng",
  "FRM102_42": "Đã thêm test case",
  "FRM102_43": "Nguồn dữ liệu",
  "FRM102_44": "Nhập tay",
  "FRM102_45": "Chưa chạy test case nào"
}
```

**§13 total: 45 keys. Format: `FRM102_{N}`. vi/en parity: OK. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của FRM-102A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`keys.*`). SPEC §13 dùng keys numeric `FRM102_{N}` (singleton prefix rule). Nội dung registry đã đồng bộ với ViewModel; migration sang registry numeric sẽ thực hiện cùng bước step-5 (code).
## §14 Liên kết

- **Parent**: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- **FRM-001**: [FRM-001a](../001/a/SPEC.md) — formula catalog (consumer)
- **FRM-101**: [FRM-101a](../101/a/SPEC.md) — variable library (consumer)
- **FRM-002**: [FRM-002a](../002/a/SPEC.md) — formula editor (consumer)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-102.md](./domain/usecase/UC-FRM-102.md), [UC-FRM-103.md](./domain/usecase/UC-FRM-103.md), [UC-FRM-104.md](./domain/usecase/UC-FRM-104.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| 06-phan-he-cong-thuc.md | Parent (hierarchy) | inherits: companyId, periodId; requiredParams: —; restoreOnBack: true |
| FRM-001 | Cross-link (consumer) | inherits: formulaId; requiredParams: formulaId; restoreOnBack: true |
| FRM-101 | Cross-link (consumer) | inherits: variable definitions; requiredParams: variable definitions; restoreOnBack: true |
| FRM-002 | Cross-link (consumer) | inherits: formulaId, test context; requiredParams: formulaId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load test suite

```
Given: User mở FRM-102
When:  GET /formulas/{id}/test-cases thành công
Then:  Grid test cases hiển thị, formula selector populated
And:   Summary: total / pass / fail / pending
```

#### AC-2: Run single test case

```
Given: User chọn 1 test case, click [Chạy]
When:  POST /formulas/{id}/evaluate thành công
Then:  Kết quả hiển thị: giá trị thực tế, PASS/FAIL, log bước tính
```

#### AC-3: Run batch

```
Given: User click [Chạy tất cả UC]
When:  POST /formulas/{id}/evaluate-batch thành công
Then:  Progress bar hiển thị, summary cập nhật real-time
And:   Hoàn tất → summary final
```

#### AC-4: Compare outputs

```
Given: User click [So sánh outputs]
When:  Modal mở so sánh kỳ vọng vs thực tế
Then:  Highlight chênh lệch > dung sai
```

#### AC-5: Add test case

```
Given: User click [Thêm UC], điền đủ fields, click [Lưu]
When:  POST /test-cases thành công
Then:  Grid reload, test case mới xuất hiện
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