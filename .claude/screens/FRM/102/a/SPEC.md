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

## 1. Mục đích (1–2 câu)

Chạy thử công thức với giá trị biến — so sánh kỳ vọng PASS/FAIL và log từng bước tính.

## 2. User story

> Là **KTT**, tôi muốn **test #4 OCF với số mẫu và lưu test case**, để **đảm bảo engine khớp Excel trước go-live**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện         | Đến tiếp                |
|---------|-------------------|-------------------------|
| FORM-02 | Chạy thử          | FRM-102 prefill formula |
| FORM-01 | Tính thử nâng cao | FRM-102                 |

## 4. Bố cục (wireframe — SDL-A: Master List + Detail)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

**Pattern:** SDL-A / T1 — Môi trường kiểm thử: list master (grid Tên case | Kỳ vọng | Dung sai | Trạng thái) + test form (Z-WORK) chạy thử 1 công thức với biến nhập tay, so sánh kỳ vọng và log bước tính. Phù hợp vì task = chọn 1 test case rồi chạy/xem kết quả; không phải filter + multi result (SDL-B) hay batch grid (SDL-E).

**Zone allocation (full-screen):**

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV] + [SEC Chạy batch] [SEC So sánh outputs] | R06 |
| Z-SUB | Below Z-CMD | Grid test suite (Tên case | Kỳ vọng | Dung sai | Trạng thái | [Chạy] [Xóa]) | R07, R08, R18 |
| Z-WORK | Center/Bottom | Form test 5 sections: CHỌN CÔNG THỨC · NHẬP GIÁ TRỊ BIẾN · KỲ VỌNG & CHẠY · KẾT QUẢ · NHẬT KÝ BƯỚC TÍNH | R09 |

```
┌─ Z-CMD ────────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  [Chạy batch] [So sánh outputs]                                 │
├─────────────────────────────────────────────────────────────────────────────────┤
│ Z-SUB:                                                                        │
│ ┌─ Grid: Tên case | Kỳ vọng | Dung sai | Trạng thái | [Chạy] [Xóa]          │ │
│ │ ○ {Test Case 1}  | 12.0%  | ±0.5%  | PASS ✓  | [ ]  │ │
│ │ ● {Test Case 2}  | 8.5%   | ±1.0%  | FAIL  │ [ ]  │ │
│ └──────────────────────────────────────────────────────────────────────────────┘ │
│ Z-WORK:                                                                       │
│ ┌─ SECTION 1: CHỌN CÔNG THỨC ────────────────────────────────────────────────┐ │
│ │ Công thức* [#4 OCF ▼]                                                    │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 2: NHẬP GIÁ TRỊ BIẾN (dynamic form từ formula variables) ────────┐ │
│ │ {DoanhThu} [________]  {CA} [________]  {CL} [________]  {Nợ} [________]  │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 3: KỲ VỌNG & CHẠY ─────────────────────────────────────────────────┐ │
│ │ Kỳ vọng [________]  Dung sai (±) [________]  [Chạy thử] [Lưu test case]    │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 4: KẾT QUẢ ─────────────────────────────────────────────────────────┐ │
│ │ Thực tế: [________]  |  Kỳ vọng: [________]  |  PASS/FAIL  |  Diff: [________] │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 5: NHẬT KÝ BƯỚC TÍNH (expandable) ─────────────────────────────────┐ │
│ │ 1. NWC = CA − CL = 100 − 30 = 70                                             │ │
│ │ 2. OCF = LNST + Depreciation − ΔNWC = 15 + 5 − 10 = 10                       │ │
│ │ ...                                                                           │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Giải thích zones:**

- **Z-CMD** (TOP): Commands cấp cao của task - navigation, chạy batch toàn bộ suite, so sánh outputs lịch sử. Theo R06 full-screen CMD TOP; thứ tự [NAV] [SEC/PRI...] hợp lý.
- **Z-SUB** (LEFT/CENTER): Subject zone chứa test suite grid (danh sách test case) - subject selection (R08). Single selection → load test case vào form (R29). [Chạy]/[Xóa] per-row actions (row-level) - ưu tiên action screen-level trong Z-CMD khi áp dụng, nhưng per-row cũng hợp lý cho thao tác nhanh trên test case cụ thể.
- **Z-WORK** (CENTER/RIGHT): Work zone - form cấu hình test (SECTION 1-3), kết quả (SECTION 4), trace (SECTION 5). Đây là work chính của user.
- **Z-AUX**: Không dùng.

**Thứ tự ưu tiên thị giác & lý do bố trí:**

1. **Z-CMD (TOP)**: Commands rõ ràng - xác định context (Test env) và global actions.
2. **Z-SUB (TOP-MID)**: Test suite grid ngay trên - quick overview trạng thái PASS/FAIL, chọn case để chỉnh sửa.
3. **Z-WORK (BOTTOM-MID)**: Form + kết quả + log chi tiết - user cần tập trung vào test đang chọn/chạy. Sectioning rõ ràng, theo thứ tự nhập → chạy → kết quả → log.

**Quan hệ:**

- Select row Z-SUB → EDIT_MODE, prefill SECTION 2-3 (R29). Result/log update sau khi chạy.
- `[Chạy thử]` Z-WORK → RUNNING → RESULT (update SECTION 4,5, trạng thái row Z-SUB).
- `[Chạy batch]` Z-CMD → BATCH_RUN, cập nhật nhiều row.
- `[Lưu test case]` → save to suite, refresh Z-SUB grid.

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|-----------------|-------------|------------------|
| Z-CMD: [NAV ← Back] button | ALGO-FRM102-001 | Navigation to parent screen |
| Z-CMD: [Chạy batch] button | ALGO-FRM102-002 | `POST /formulas/test-cases/batch` → `BatchTestCommand` |
| Z-CMD: [So sánh outputs] button | ALGO-FRM102-003 | `GET /formulas/test-history` → `HistoryQuery` → `TestHistoryDTO[]` |
| Z-SUB: Grid: Tên case column | ALGO-FRM102-004 | TestCaseDTO.tenCase |
| Z-SUB: Grid: Kỳ vọng column | ALGO-FRM102-005 | TestCaseDTO.giaTriExpected |
| Z-SUB: Grid: Dung sai column | ALGO-FRM102-006 | TestCaseDTO.tolerance |
| Z-SUB: Grid: Trạng thái column | ALGO-FRM102-007 | TestCaseDTO.lastResult (from TestHistoryDTO) |
| Z-SUB: Grid: [Chạy] button | ALGO-FRM102-008 | `POST /formulas/{id}/test-run` → `ExecuteTestCommand` |
| Z-SUB: Grid: [Xóa] button | ALGO-FRM102-009 | `DeleteTestCaseCommand` |
| Z-WORK: SECTION 1: Công thức dropdown | ALGO-FRM102-010 | `ExecuteTestCommand.maCongThuc` (for test run) / `TestSuiteDTO.maCongThuc` (for suite) |
| Z-WORK: SECTION 2: {DoanhThu} input | ALGO-FRM102-011 | `ExecuteTestCommand.giaTriInput.DoanhThu` |
| Z-WORK: SECTION 2: {CA} input | ALGO-FRM102-012 | `ExecuteTestCommand.giaTriInput.CA` |
| Z-WORK: SECTION 2: {CL} input | ALGO-FRM102-013 | `ExecuteTestCommand.giaTriInput.CL` |
| Z-WORK: SECTION 2: {Nợ} input | ALGO-FRM102-014 | `ExecuteTestCommand.giaTriInput.No` |
| Z-WORK: SECTION 3: Kỳ vọng input | ALGO-FRM102-015 | `ExecuteTestCommand.giaTriExpected` |
| Z-WORK: SECTION 3: Dung sai input | ALGO-FRM102-016 | `ExecuteTestCommand.tolerance` |
| Z-WORK: SECTION 3: [Chạy thử] button | ALGO-FRM102-017 | `POST /formulas/{id}/test-run` → `ExecuteTestCommand` (same as Z-SUB grid [Chạy] button) |
| Z-WORK: SECTION 3: [Lưu test case] button | ALGO-FRM102-018 | `SaveTestCaseCommand` → `TestCaseDTO` |
| Z-WORK: SECTION 4: Thực tế display | ALGO-FRM102-019 | `TestResultDTO.actual` |
| Z-WORK: SECTION 4: Kỳ vọng display | ALGO-FRM102-020 | `TestResultDTO.giaTriExpected` |
| Z-WORK: SECTION 4: PASS/FAIL badge | ALGO-FRM102-021 | `TestResultDTO.result` |
| Z-WORK: SECTION 4: Diff display | ALGO-FRM102-022 | `TestResultDTO.diff` |
| Z-WORK: SECTION 5: Nhật ký bước tính panel | ALGO-FRM102-023 | `TestResultDTO.steps[]` |

## 5. Trường & control

| Mã             | Nhãn VN         | Kiểu         | BB | Nguồn / Ghi cúch |
|----------------|-----------------|--------------|:--:|-----------------|
| `CongThucChon` | Công thức       | Dropdown     | ✓  |                 |
| `GiaTriDoanhThu` | Doanh thu      | Text         | ✓  |                 |
| `GiaTriCA`     | Tài sản ngắn    | Text         | ✓  |                 |
| `GiaTriCL`     | Tài sản dài     | Text         | ✓  |                 |
| `GiaTriNo`     | Nợ              | Text         | ✓  |                 |
| `GiaTriKyVong` | Kỳ vọng         | Text         |    |                 |
| `GiaTriDungSai` | Dung sai       | Text         |    |                 |

## 6. Hành động

## 6. Hành động

| Nút               | Kết quả                    | Quyền         | Use Case     |
|-------------------|----------------------------|---------------|--------------|
| **Chạy thử**      | Evaluate + log steps       | KTT, CFO, QTV | UC-FRM-105   |
| **Lưu test case** | Persist regression suite   | QTV           | UC-FRM-106   |
| **Xóa test case** | Remove from suite          | QTV           | UC-FRM-107   |
| **Chạy batch**    | Run entire test suite      | KTT, CFO, QTV | UC-FRM-108   |

## 7. API / DTO

| Method   | Resource                  | DTO                                           |
|----------|---------------------------|-----------------------------------------------|
| POST     | `/formulas/{id}/test-run` | `ExecuteTestCommand` → `TestResultDTO`        |
| GET      | `/formulas/test-cases`    | `TestSuiteQuery` → `TestSuiteDTO`             |
| POST     | `/formulas/test-cases`    | `SaveTestCaseCommand` → `TestCaseDTO`         |
| DELETE   | `/formulas/test-cases/:id`| `DeleteTestCaseCommand`                        |
| POST     | `/formulas/test-cases/batch` | `BatchTestCommand` → `BatchTestResultDTO` |
| GET      | `/formulas/test-history`  | `HistoryQuery` → `TestHistoryDTO[]`           |

### 7.1 Request DTO

```typescript
interface TestSuiteQuery {
    maCongThuc: string;
}

interface HistoryQuery {
    maCongThuc?: string;
}

interface ExecuteTestCommand {
    maCongThuc: string;
    giaTriInput: Record<string, number>;
    giaTriExpected?: number;
    tolerance?: number;
}

interface SaveTestCaseCommand {
    maCongThuc: string;
    tenCase: string;
    giaTriInput: Record<string, number>;
    giaTriExpected: number;
    tolerance: number;
    tolerancePct?: number;
}

interface BatchTestCommand {
    testSuiteId: string;
}

interface DeleteTestCaseCommand {
    testCaseId: string;
}
```

### 7.2 Result DTO

```typescript
interface TestCaseDTO {
    testCaseId: string;
    tenCase: string;
    giaTriInput: Record<string, number>;
    giaTriExpected: number;
    tolerance: number;
    tolerancePct?: number;
    createdAt: string;
}

interface TestSuiteDTO {
    testSuiteId: string;
    maCongThuc: string;
    testCases: TestCaseDTO[];
}

interface TestResultDTO {
    testCaseId: string;
    maCongThuc: string;
    giaTriInput: Record<string, number>;
    giaTriExpected: number;
    actual: number;
    tolerance: number;
    result: 'PASS' | 'FAIL' | 'WARN' | 'INCONCLUSIVE';
    diff: number;
    diffPct: number;
    error?: string;
    executedAt: string;
}

interface BatchTestResultDTO {
    testSuiteId: string;
    totalCases: number;
    passCount: number;
    failCount: number;
    warnCount: number;
    results: TestResultDTO[];
    executedAt: string;
}

interface TestHistoryDTO {
    testCaseId: string;
    maCongThuc: string;
    result: 'PASS' | 'FAIL' | 'WARN' | 'INCONCLUSIVE';
    executedAt: string;
}
```

### 7.3 Enums

| Enum        | Values                                                            |
|-------------|-------------------------------------------------------------------|
| `TestResult`| `PASS` (Đạt), `FAIL` (Không đạt), `WARN` (Cảnh báo), `INCONCLUSIVE` (Không xác định) |

## 8. Empty / Error / Stale

| State      | Copy VN                                      |
|------------|----------------------------------------------|
| Thiếu biến | *"Nhập đủ biến đầu vào."*                    |
| FAIL       | Badge đỏ + diff số                           |
| WARN       | Badge vàng + diff trong dung sai %           |
| Lỗi engine | *"Engine error — kiểm tra log bước."*        |
| Chưa chọn  | *"Chọn công thức để bắt đầu."*               |

## 9. State Machine

> Xem `domain/design.md` §7 Domain State (canonical state machine).

| State         | Trigger                      | UI                                      |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL`     | Screen mount                 | Skeleton, no formula selected           |
| `FORMULA_SEL` | Dropdown select              | Variable inputs loaded                  |
| `READY`       | All inputs filled            | Chạy thử enabled                        |
| `RUNNING`     | POST test-run in-flight      | Chạy thử → Loading, step log building   |
| `RESULT`      | TestResultDTO received       | PASS/FAIL badge, diff, step log shown   |
| `SUITE_LOADED`| GET test-cases received      | Test suite grid populated               |
| `BATCH_RUN`   | POST batch in-flight         | Batch progress bar                      |
| `ERROR`       | API failure                  | Error banner + Retry                    |

## 10. §36A — Domain Traceability

> Mỗi screen item trace về `domain/design.md` §6.1 + `entity/design.md`. Tổng hợp từ domain artifacts.

| # | Screen Item | Type | Domain Source | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | headerTitle | display | PageTitle | — | UC-FRM-121 | static |
| 2 | formulaSelector | select | Formula | TestSuiteDTO.maCongThuc | UC-FRM-121 | loaded | select |
| 3 | testCaseList | list | TestCase[] | TestSuiteDTO.testCases[] | UC-FRM-121 | loading → loaded | — |
| 4 | testCaseCard | container | TestCase | TestCaseDTO | UC-FRM-121 | loaded | click → select |
| 5 | caseNameText | text | TenCase | TestCaseDTO.tenCase | UC-FRM-121 | loaded | — |
| 6 | inputTable | table | GiaTriInput | TestCaseDTO.giaTriInput | UC-FRM-121 | loading → loaded | — |
| 7 | inputRow | table-row | BienSoInput | GiaTriInput[key] | UC-FRM-121 | loaded | — |
| 8 | colVarName | table-col | MaBienSo | GiaTriInput key | UC-FRM-121 | loaded | — |
| 9 | colInputValue | table-col | GiaTriInput | GiaTriInput value | UC-FRM-121 | loaded | edit |
| 10 | expectedInputField | input | GiaTriExpected | TestCaseDTO.giaTriExpected | UC-FRM-121 | loaded | edit |
| 11 | toleranceInputField | input | Tolerance | TestCaseDTO.tolerance | UC-FRM-121 | loaded | edit |
| 12 | tolerancePctToggle | toggle | ToleranceType | TestCaseDTO.tolerancePct | UC-FRM-121 | loaded | select |
| 13 | runTestBtn | button | Command | — | UC-FRM-121 | loaded | click → execute |
| 14 | resultBadge | badge | KetQuaTest | TestResultDTO.result | UC-FRM-121 | loaded | PASS/FAIL/WARN/INCONCLUSIVE |
| 15 | actualValueDisplay | display | ActualResult | TestResultDTO.actual | UC-FRM-121 | loaded | — |
| 16 | expectedValueDisplay | display | GiaTriExpected | TestResultDTO.giaTriExpected | UC-FRM-121 | loaded | — |
| 17 | diffDisplay | text | DiffPct | TestResultDTO.diffPct | UC-FRM-121 | loaded | — |
| 18 | errorMessageDisplay | display | ErrorMessage | TestResultDTO.error.message | UC-FRM-121 | loaded | — |
| 19 | runBatchBtn | button | Command | — | UC-FRM-122 | loaded | click → batch |
| 20 | batchSummary | display | BatchSummary | BatchTestResultDTO | UC-FRM-122 | loading → loaded | — |
| 21 | passCountDisplay | text | PassCount | BatchTestResultDTO.passCount | UC-FRM-122 | loaded | — |
| 22 | failCountDisplay | text | FailCount | BatchTestResultDTO.failCount | UC-FRM-122 | loaded | — |
| 23 | warnCountDisplay | text | WarnCount | BatchTestResultDTO.warnCount | UC-FRM-122 | loaded | — |
| 24 | totalCountDisplay | text | TotalCount | BatchTestResultDTO.totalCases | UC-FRM-122 | loaded | — |
| 25 | batchResultsTable | table | BatchResults | BatchTestResultDTO.results[] | UC-FRM-122 | loaded | — |
| 26 | failDetailList | list | FailDetail | TestResultDTO[] (fail) | UC-FRM-122 | loaded | — |
| 27 | saveTestBtn | button | Command | — | UC-FRM-123 | loaded | click → save |
| 28 | compareBtn | button | Command | — | UC-FRM-124 | loaded | click → compare |
| 29 | compareTable | table | CompareOutput | VersionComparison[] | UC-FRM-124 | loading → loaded | — |
| 30 | compareChart | chart | CompareOutput | VersionComparison[] | UC-FRM-124 | loading → loaded | — |
| 31 | regressionWarning | banner | WarningBanner | — | UC-FRM-122 | loaded | shown on FAIL |
| 28 | deepLinkBackBtn | button | Command | — | UC-FRM-024 | loaded | click → FRM-002 |
| 29 | testHistoryList | list | TestHistory | TestHistoryDTO[] | UC-FRM-122 | loading → loaded | — |
| 30 | historyEntry | list-item | TestHistoryEntry | TestHistoryDTO | UC-FRM-122 | loaded | — |
| 31 | loadingSkeleton | feedback | LoadingState | — | UC-FRM-121 | loading | — |
| 32 | errorState | feedback | ErrorState | — | UC-FRM-121 | error | — + retry |
| 33 | emptyState | feedback | EmptyState | — | UC-FRM-121 | loaded | — |

## 11. §36B — ALGO Outputs

| ALGO            | Screen Item                              | DTO Output                          |
|-----------------|------------------------------------------|-------------------------------------|
| ALGO-FRM102-001 | Z-CMD: [NAV ← Back] button               | Navigation to parent screen         |
| ALGO-FRM102-002 | Z-CMD: [Chạy batch] button               | `POST /formulas/test-cases/batch` → `BatchTestCommand` |
| ALGO-FRM102-003 | Z-CMD: [So sánh outputs] button          | `GET /formulas/test-history` → `HistoryQuery` → `TestHistoryDTO[]` |
| ALGO-FRM102-004 | Z-SUB: Grid: Tên case column             | TestCaseDTO.tenCase                 |
| ALGO-FRM102-005 | Z-SUB: Grid: Kỳ vọng column              | TestCaseDTO.giaTriExpected          |
| ALGO-FRM102-006 | Z-SUB: Grid: Dung sai column             | TestCaseDTO.tolerance               |
| ALGO-FRM102-007 | Z-SUB: Grid: Trạng thái column           | TestCaseDTO.lastResult (from TestHistoryDTO) |
| ALGO-FRM102-008 | Z-SUB: Grid: [Chạy] button               | `POST /formulas/{id}/test-run` → `ExecuteTestCommand` |
| ALGO-FRM102-009 | Z-SUB: Grid: [Xóa] button                | `DeleteTestCaseCommand`             |
| ALGO-FRM102-010 | Z-WORK: SECTION 1: Công thức dropdown    | `ExecuteTestCommand.maCongThuc` (for test run) / `TestSuiteDTO.maCongThuc` (for suite) |
| ALGO-FRM102-011 | Z-WORK: SECTION 2: {DoanhThu} input      | `ExecuteTestCommand.giaTriInput.DoanhThu` |
| ALGO-FRM102-012 | Z-WORK: SECTION 2: {CA} input            | `ExecuteTestCommand.giaTriInput.CA`   |
| ALGO-FRM102-013 | Z-WORK: SECTION 2: {CL} input            | `ExecuteTestCommand.giaTriInput.CL`   |
| ALGO-FRM102-014 | Z-WORK: SECTION 2: {Nợ} input            | `ExecuteTestCommand.giaTriInput.No`   |
| ALGO-FRM102-015 | Z-WORK: SECTION 3: Kỳ vọng input         | `ExecuteTestCommand.giaTriExpected`   |
| ALGO-FRM102-016 | Z-WORK: SECTION 3: Dung sai input        | `ExecuteTestCommand.tolerance`        |
| ALGO-FRM102-017 | Z-WORK: SECTION 3: [Chạy thử] button     | `POST /formulas/{id}/test-run` → `ExecuteTestCommand` (same as Z-SUB grid [Chạy] button) |
| ALGO-FRM102-018 | Z-WORK: SECTION 3: [Lưu test case] button| `SaveTestCaseCommand` → `TestCaseDTO` |
| ALGO-FRM102-019 | Z-WORK: SECTION 4: Thực tế display       | `TestResultDTO.actual`              |
| ALGO-FRM102-020 | Z-WORK: SECTION 4: Kỳ vọng display       | `TestResultDTO.giaTriExpected`      |
| ALGO-FRM102-021 | Z-WORK: SECTION 4: PASS/FAIL badge       | `TestResultDTO.result`              |
| ALGO-FRM102-022 | Z-WORK: SECTION 4: Diff display          | `TestResultDTO.diff`                |
| ALGO-FRM102-023 | Z-WORK: SECTION 5: Nhật ký bước tính panel| `TestResultDTO.steps[]`             |

## 12. §36D — Damodaran BC Mapping

| BC      | Domain Concept         | Formula / Source                          | Source Reference | Screen Item         |
|---------|------------------------|-------------------------------------------|------------------|---------------------|
| FORM    | Formula Testing        | Execute engine with test inputs           | Damodaran Ch.2-4 | btnChayThu          |
| FORM    | Regression Suite       | Saved test cases for CI                   | Internal policy  | testSuiteGrid       |
| FORM    | Tolerance Comparison   | |actual - expected| < epsilon       | Numerical analysis | displayDiff         |
| FORM    | Step Trace             | Engine AST walk → log steps               | Compiler theory  | logTungBuoc         |
| FORM    | Batch Execution        | Multiple test cases sequential            | CI/CD practice   | btnChayBatch        |

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `frm102_screen_title` | Môi trường Kiểm thử Công thức | Header and Title |
| `frm102_formula_selector` | Chọn công thức | Dropdown |
| `frm102_case_name_text` | Tên test case | Text |
| `frm102_col_var_name` | Tên biến | Grid column |
| `frm102_col_input_value` | Giá trị输入 | Grid column |
| `frm102_expected_input_field` | Kỳ vọng | Input |
| `frm102_tolerance_input_field` | Dung sai | Input |
| `frm102_tolerance_pct_toggle` | Dung sai % | Toggle |
| `frm102_run_test_btn` | Chạy thử | Button |
| `frm102_result_badge` | Kết quả | Badge |
| `frm102_actual_value_display` | Thực tế | Display |
| `frm102_expected_value_display` | Kỳ vọng | Display |
| `frm102_diff_display` | Chênh lệch | Display |
| `frm102_error_message_display` | Thông báo lỗi | Display |
| `frm102_run_batch_btn` | Chạy batch | Button |
| `frm102_batch_summary` | Tóm tắt batch | Display |
| `frm102_pass_count_display` | Số test passed | Display |
| `frm102_fail_count_display` | Số test failed | Display |
| `frm102_warn_count_display` | Số test warning | Display |
| `frm102_total_count_display` | Tổng số test | Display |
| `frm102_save_test_btn` | Lưu test case | Button |
| `frm102_compare_btn` | So sánh outputs | Button |
| `frm102_regression_warning` | Cảnh báo hồi quy | Banner |
| `frm102_deep_link_back_btn` | Quay lại công thức | Button |
| `frm102_loading_skeleton` | Đang tải... | Loading |
| `frm102_error_state` | Lỗi hệ thống | Error |
| `frm102_empty_state` | Không có test case | Empty state |
| `frm102_nav_back_button` | Quay lại | Button (Z-CMD) |
| `frm102_delete_test_case_button` | Xóa test case | Button (Z-SUB grid) |
| `frm102_input_doanh_thu` | Doanh thu | Input |
| `frm102_input_ca` | Tài sản ngắn | Input |
| `frm102_input_cl` | Tài sản dài | Input |
| `frm102_input_no` | Nợ | Input |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `frm102_screen_title` | Formula Test Environment | Header and Title |
| `frm102_formula_selector` | Select Formula | Dropdown |
| `frm102_case_name_text` | Test Case Name | Text |
| `frm102_col_var_name` | Variable Name | Grid column |
| `frm102_col_input_value` | Input Value | Grid column |
| `frm102_expected_input_field` | Expected | Input |
| `frm102_tolerance_input_field` | Tolerance | Input |
| `frm102_tolerance_pct_toggle` | Tolerance % | Toggle |
| `frm102_run_test_btn` | Run Test | Button |
| `frm102_result_badge` | Result | Badge |
| `frm102_actual_value_display` | Actual | Display |
| `frm102_expected_value_display` | Expected | Display |
| `frm102_diff_display` | Difference | Display |
| `frm102_error_message_display` | Error Message | Display |
| `frm102_run_batch_btn` | Run Batch | Button |
| `frm102_batch_summary` | Batch Summary | Display |
| `frm102_pass_count_display` | Pass Count | Display |
| `frm102_fail_count_display` | Fail Count | Display |
| `frm102_warn_count_display` | Warn Count | Display |
| `frm102_total_count_display` | Total Count | Display |
| `frm102_save_test_btn` | Save Test Case | Button |
| `frm102_compare_btn` | Compare Outputs | Button |
| `frm102_regression_warning` | Regression Warning | Banner |
| `frm102_deep_link_back_btn` | Go Back to Formula | Button |
| `frm102_loading_skeleton` | Loading... | Loading |
| `frm102_error_state` | System Error | Error |
| `frm102_empty_state` | No Test Cases | Empty state |
| `frm102_nav_back_button` | Go Back | Button (Z-CMD) |
| `frm102_delete_test_case_button` | Delete Test Case | Button (Z-SUB grid) |
| `frm102_input_doanh_thu` | Revenue | Input |
| `frm102_input_ca` | Current Assets | Input |
| `frm102_input_cl` | Current Liabilities | Input |
| `frm102_input_no` | Debt | Input |

**Total: 34 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `frm102_screen_title` | Formula Test Environment | Header |
| `frm102_section_chon_ct` | Select Formula | Section |
| `frm102_section_nhap_gia_tri` | Input Variables | Section |
| `frm102_section_ky_vong` | Expected & Run | Section |
| `frm102_section_ket_qua` | Result | Section |
| `frm102_section_log` | Step Log | Section |
| `frm102_section_suite` | Test Suite | Section |
| `frm102_field_cong_thuc` | Formula | Dropdown |
| `frm102_field_gia_tri_bien` | Variable Values | Dynamic inputs |
| `frm102_field_ky_vong` | Expected Value | Number input |
| `frm102_field_dung_sai` | Tolerance (±) | Number input |
| `frm102_btn_chay_thu` | Run Test | Primary button |
| `frm102_btn_luu_test_case` | Save Test Case | Secondary button |
| `frm102_btn_xoa_test_case` | Delete Test Case | Destructive button |
| `frm102_btn_chay_batch` | Run Batch | Action button |
| `frm102_display_thuc_te` | Actual | Result display |
| `frm102_display_ky_vong` | Expected | Result display |
| `frm102_display_pass_fail` | PASS/FAIL/WARN | Badge |
| `frm102_display_diff` | Difference | Result display |
| `frm102_col_ten_case` | Case Name | Grid column |
| `frm102_col_ky_vong` | Expected | Grid column |
| `frm102_col_dung_sai` | Tolerance | Grid column |
| `frm102_col_trang_thai` | Status | Grid column |
| `frm102_error_missing_vars` | Enter all input variables | Validation error |
| `frm102_error_engine` | Engine error — check step log | Error |
| `frm102_empty_select_formula` | Select a formula to start | Empty state |
| `frm102_loading` | Loading... | Loading |
| `frm102_running` | Running... | Running |
| `frm102_batch_running` | Batch running... | Batch running |

**Total: 29 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

## 14. Liên kết

- **Parent**: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- **FORM-02**: [MAIN-FORM-02.md](../MAIN-FORM-02/)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-006.md](./domain/usecase/UC-FRM-006.md) (as present); canonical use cases referenced in `domain/design.md` §6.2 (UC-FRM-105/106/107/108)
