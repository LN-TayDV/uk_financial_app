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

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn** (Form with Sections) với zones Z-CMD / Z-WORK(split).

```
┌─ Z-CMD ────────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Môi trường Kiểm thử Công thức"                                 │
├─────────────────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                                        │
│ ┌─ SECTION 1: CHỌN CÔNG THỨC ────────────────────────────────────────────────┐ │
│ │ Công thức* [#4 OCF ▼]  [Tải biến]                                          │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 2: NHẬP GIÁ TRỊ BIẾN (dynamic form từ formula variables) ────────┐ │
│ │ {DoanhThu} [________]  {CA} [________]  {CL} [________]  {Nợ} [________]  │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 3: KỲ VỌNG & CHẠY ─────────────────────────────────────────────────┐ │
│ │ Kỳ vọng [________]  Dung sai (±) [________]  [Chạy thử] [Lưu test case]    │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 4: KẾT QUẢ ─────────────────────────────────────────────────────────┐ │
│ │ Thực tế: 12.5%  |  Kỳ vọng: 12.0%  |  PASS ✓  |  Diff: +0.5%               │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 5: NHẬT KÝ BƯỚC TÍNH (expandable) ─────────────────────────────────┐ │
│ │ 1. NWC = CA − CL = 100 − 30 = 70                                             │ │
│ │ 2. OCF = LNST + Depreciation − ΔNWC = 15 + 5 − 10 = 10                       │ │
│ │ ...                                                                           │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 6: TEST SUITE (saved cases) ────────────────────────────────────────┐ │
│ │ Grid: Tên case | Kỳ vọng | Dung sai | Trạng thái | [Chạy] [Xóa]            │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Công thức dropdown | ALGO-FRM102-001 | `ExecuteTestCommand.maCongThuc` |
| Dynamic variable inputs | ALGO-FRM102-001 | `ExecuteTestCommand.giaTriInput` |
| Kỳ vọng input | ALGO-FRM102-001 | `ExecuteTestCommand.giaTriExpected` |
| Dung sai input | ALGO-FRM102-001 | `ExecuteTestCommand.tolerance` |
| Chạy thử btn | ALGO-FRM102-002 | `POST /formulas/{id}/test-run → TestResultDTO` |
| Lưu test case btn | ALGO-FRM102-003 | `SaveTestCaseCommand → TestCaseDTO` |
| Test Suite grid | ALGO-FRM102-004 | `TestSuiteDTO.testCases[]` |
| Batch run btn | ALGO-FRM102-005 | `BatchTestCommand → BatchTestResultDTO` |
| Step log panel | ALGO-FRM102-002 | `TestResultDTO.steps[]` (from engine) |

*Wire §4 — SDL-A rút gọn compliant.*

## 5. Trường & control

| Mã             | Nhãn VN         | Kiểu         | BB | Nguồn / Ghi chú |
|----------------|-----------------|--------------|:--:|-----------------|
| `CongThucChon` | Công thức       | Dropdown     | ✓  |                 |
| `GiaTriBien`   | Giá trị biến    | Dynamic form | ✓  | Theo công thức  |
| `KetQuaThucTe` | Kết quả thực tế | Số out       |    |                 |
| `KetQuaKyVong` | Kỳ vọng         | Số           |    | So sánh         |
| `PassFail`     | PASS/FAIL       | Badge        |    |                 |
| `LogTungBuoc`  | Nhật ký bước    | Text out     |    | Debug           |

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

| #  | Screen Item          | Type       | Domain Source           | DTO Field                    | Use Case     | State          | Interaction           |
|----|----------------------|------------|-------------------------|------------------------------|--------------|----------------|-----------------------|
| 1  | selectCongThuc       | dropdown   | Formula[]               | ExecuteTestCommand.maCongThuc| UC-FRM-105   | FORMULA_SEL    | Select → load vars    |
| 2  | inputGiaTriBien      | dynamic    | Formula.bienSo          | ExecuteTestCommand.giaTriInput| UC-FRM-105  | READY          | Input → READY         |
| 3  | inputKyVong          | number     | TestCase.giaTriExpected | ExecuteTestCommand.giaTriExpected| UC-FRM-105 | READY          | Input → READY         |
| 4  | inputDungSai         | number     | TestCase.tolerance      | ExecuteTestCommand.tolerance | UC-FRM-105   | READY          | Input → READY         |
| 5  | btnChayThu           | button     | Evaluate formula        | POST /formulas/{id}/test-run | UC-FRM-105   | READY          | Click → RUNNING       |
| 6  | btnLuuTestCase       | button     | Save regression case    | SaveTestCaseCommand          | UC-FRM-106   | RESULT         | Click → SUITE_LOADED  |
| 7  | btnXoaTestCase       | button     | Delete case             | DeleteTestCaseCommand        | UC-FRM-107   | SUITE_LOADED   | Click → confirm → DEL |
| 8  | btnChayBatch         | button     | Run suite               | BatchTestCommand             | UC-FRM-108   | SUITE_LOADED   | Click → BATCH_RUN     |
| 9  | displayKetQuaThucTe  | display    | TestResult.actual       | TestResultDTO.actual         | UC-FRM-105   | RESULT         | —                     |
| 10 | displayKyVong        | display    | TestResult.expected     | TestResultDTO.giaTriExpected | UC-FRM-105   | RESULT         | —                     |
| 11 | badgePassFail        | badge      | TestResult.result       | TestResultDTO.result         | UC-FRM-105   | RESULT         | PASS/FAIL/WARN        |
| 12 | displayDiff          | display    | TestResult.diff         | TestResultDTO.diff           | UC-FRM-105   | RESULT         | —                     |
| 13 | logTungBuoc          | panel      | Engine step trace       | TestResultDTO.steps[]        | UC-FRM-105   | RESULT         | Expand/collapse       |
| 14 | testSuiteGrid        | grid       | TestCase[]              | TestSuiteDTO.testCases       | UC-FRM-106/7 | SUITE_LOADED   | Select row            |
| 15 | colTenCase           | grid-col   | TestCase.tenCase        | TestCaseDTO.tenCase          | UC-FRM-106   | SUITE_LOADED   | —                     |
| 16 | colKyVong            | grid-col   | TestCase.expected       | TestCaseDTO.giaTriExpected   | UC-FRM-106   | SUITE_LOADED   | —                     |
| 17 | colDungSai           | grid-col   | TestCase.tolerance      | TestCaseDTO.tolerance        | UC-FRM-106   | SUITE_LOADED   | —                     |
| 18 | colTrangThai         | grid-col   | TestCase.lastResult     | TestHistoryDTO.result        | UC-FRM-106   | SUITE_LOADED   | Badge                 |
| 19 | btnChayCase          | grid-btn   | Re-run case             | ExecuteTestCommand           | UC-FRM-105   | SUITE_LOADED   | Click → RUNNING       |
| 20 | btnXoaCase           | grid-btn   | Delete case             | DeleteTestCaseCommand        | UC-FRM-107   | SUITE_LOADED   | Click → confirm → DEL |
| 21 | loadingSkeleton      | skeleton   | Loading state           | —                            | —            | INITIAL        | —                     |
| 22 | emptyStateMsg        | display    | No formula selected     | —                            | —            | INITIAL        | —                     |
| 23 | errorBanner          | error      | API error               | —                            | —            | ERROR          | + Retry               |

**Total: 23 items. Target: >= 10. Status: PASS.**

## 11. §36B — ALGO Outputs

| ALGO            | Screen Item                              | DTO Output                          |
|-----------------|------------------------------------------|-------------------------------------|
| ALGO-FRM102-001 | selectCongThuc, inputGiaTriBien...       | ExecuteTestCommand                  |
| ALGO-FRM102-002 | btnChayThu, logTungBuoc                  | TestResultDTO                       |
| ALGO-FRM102-003 | btnLuuTestCase                           | SaveTestCaseCommand → TestCaseDTO   |
| ALGO-FRM102-004 | testSuiteGrid                            | TestSuiteDTO                        |
| ALGO-FRM102-005 | btnChayBatch                             | BatchTestCommand → BatchTestResultDTO |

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
| `frm102_screen_title` | Môi trường Kiểm thử Công thức | Header |
| `frm102_section_chon_ct` | Chọn công thức | Section |
| `frm102_section_nhap_gia_tri` | Nhập giá trị biến | Section |
| `frm102_section_ky_vong` | Kỳ vọng & Chạy | Section |
| `frm102_section_ket_qua` | Kết quả | Section |
| `frm102_section_log` | Nhật ký bước tính | Section |
| `frm102_section_suite` | Test Suite | Section |
| `frm102_field_cong_thuc` | Công thức | Dropdown |
| `frm102_field_gia_tri_bien` | Giá trị biến | Dynamic inputs |
| `frm102_field_ky_vong` | Kỳ vọng | Number input |
| `frm102_field_dung_sai` | Dung sai (±) | Number input |
| `frm102_btn_chay_thu` | Chạy thử | Primary button |
| `frm102_btn_luu_test_case` | Lưu test case | Secondary button |
| `frm102_btn_xoa_test_case` | Xóa test case | Destructive button |
| `frm102_btn_chay_batch` | Chạy batch | Action button |
| `frm102_display_thuc_te` | Thực tế | Result display |
| `frm102_display_ky_vong` | Kỳ vọng | Result display |
| `frm102_display_pass_fail` | PASS/FAIL/WARN | Badge |
| `frm102_display_diff` | Chênh lệch | Result display |
| `frm102_col_ten_case` | Tên case | Grid column |
| `frm102_col_ky_vong` | Kỳ vọng | Grid column |
| `frm102_col_dung_sai` | Dung sai | Grid column |
| `frm102_col_trang_thai` | Trạng thái | Grid column |
| `frm102_error_missing_vars` | Nhập đủ biến đầu vào | Validation error |
| `frm102_error_engine` | Engine error — kiểm tra log bước | Error |
| `frm102_empty_select_formula` | Chọn công thức để bắt đầu | Empty state |
| `frm102_loading` | Đang tải... | Loading |
| `frm102_running` | Đang chạy... | Running |
| `frm102_batch_running` | Đang chạy batch... | Batch running |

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
- **Use cases**: [domain/usecase/UC-FRM-105.md](./domain/usecase/UC-FRM-105.md), [UC-FRM-106.md](./domain/usecase/UC-FRM-106.md), [UC-FRM-107.md](./domain/usecase/UC-FRM-107.md), [UC-FRM-108.md](./domain/usecase/UC-FRM-108.md)
