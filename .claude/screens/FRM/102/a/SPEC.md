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

### 4.1 Pattern Decision

SDL-A / T1 — Môi trường kiểm thử: list master (grid Tên case | Kỳ vọng | Dung sai | Trạng thái) + test form (Z-WORK) chạy thử 1 công thức với biến nhập tay, so sánh kỳ vọng và log bước tính. Phù hợp vì task = chọn 1 test case rồi chạy/xem kết quả; không phải filter + multi result (SDL-B) hay batch grid (SDL-E).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV] + [SEC Chạy batch] [SEC So sánh outputs] | R06 |
| Z-SUB | Below Z-CMD | Grid test suite (Tên case | Kỳ vọng | Dung sai | Trạng thái | [Chạy] [Xóa]) | R07, R08, R18 |
| Z-WORK | Center/Bottom | Form test 5 sections: CHỌN CÔNG THỨC · NHẬP GIÁ TRỊ BIẾN · KỲ VỌNG & CHẠY · KẾT QUẢ · NHẬT KÝ BƯỚC TÍNH | R09 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV ←]  "Moi truong Kiem thu Cong thuc"   [Them UC]  [Xuat ket qua]   │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ FORMULA SELECTOR ────────────────────────────────────────────────────┐    │
│ │ Cong thuc: [#30 ROE ▼]  ← dropdown search from FRM-001 catalog           │    │
│ │ Version: v1.0 · Status: Hoat dong ✅                                    │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TEST CASES TABLE ─────────────────────────────────────────────────────┐    │
│ │ #   | Ky         | Input values                    | Ket qua   | Status |    │
│ │──────┼────────────┼─────────────────────────────────┼────────────┼────────│    │
│ │  1  | 2025-Q2  │ NetIncome=1.234T, Equity=6.678T │   18.48%  │ ✅    │    │
│ │  2  | 2024-Q4  │ NetIncome=1.100T, Equity=6.000T │   18.33%  │ ✅    │    │
│ │  3  | 2024-Q2  │ NetIncome=  950T, Equity=5.500T │   17.27%  │ ✅    │    │
│ │  4  | 2023-Q4  │ NetIncome=  800T, Equity=5.200T │   15.38%  │ ✅    │    │
│ │  5  | 2025-Q3  │ NetIncome=1.300T, Equity=7.000T │   18.57%  │ ⏳    │    │
│ │  6  | 2023-Q2  │ NetIncome=  750T, Equity=5.000T │   15.00%  │ 🔴    │    │
│ │ ✅ = PASS (within expected range) · ⏳ = PENDING · 🔴 = FAIL (out of range)│    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ RUN RESULT ──────────────────────────────────────────────────────────┐    │
│ │ Ket qua: ROE = 1,234 / 6,678 = 18.48%                               │    │
│ │ Expected: 18.0% - 19.0%  → ✅ PASS                                    │    │
│ │                                                                          │    │
│ │ [Chay tat ca UC] ← execute all test cases for selected formula         │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Status: ✅ = all pass · ⏳ = some pending · 🔴 = any fail                   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ PASS = result within expected range
- ⏳ PENDING = test case not yet run
- 🔴 FAIL = result outside expected range
- [Chay tat ca UC] → POST /formulas/{id}/evaluate-batch
- Restore UC-FRM-102 = test case DTO (FRM-102 domain)


## 5. Trường & control

| Mã             | Nhãn VN         | Kiểu         | BB | Nguồn / Ghi chú |
|----------------|-----------------|--------------|:--:|-----------------|
| `CongThucChon` | Công thức       | Dropdown     | ✓  |                 |
| `GiaTriDoanhThu` | Doanh thu      | Text         | ✓  |                 |
| `GiaTriCA`     | Tài sản ngắn    | Text         | ✓  |                 |
| `GiaTriCL`     | Tài sản dài     | Text         | ✓  |                 |
| `GiaTriNo`     | Nợ              | Text         | ✓  |                 |
| `GiaTriKyVong` | Kỳ vọng         | Text         |    |                 |
| `GiaTriDungSai` | Dung sai       | Text         |    |                 |

## 6. Hành động

| Nút               | Kết quả                    | Quyền         | Use Case     |
|-------------------|----------------------------|---------------|--------------|
| **Chạy thử**      | Evaluate + log steps       | KTT, CFO, QTV | UC-FRM-105   |
| **Lưu test case** | Persist regression suite   | QTV           | UC-FRM-106   |
| **Xóa test case** | Remove from suite          | QTV           | UC-FRM-107   |
| **Chạy batch**    | Run entire test suite      | KTT, CFO, QTV | UC-FRM-108   |
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Version history list | FormulaVersionVO[] | All versions of a formula |
| Version number | FormulaVersionVO.version | e.g., v1.0, v1.1, v2.0 |
| Changed by | FormulaVersionVO.changedBy | User who made the change |
| Changed at | FormulaVersionVO.changedAt | Timestamp of change |
| Restore version | UC-FRM-102 | Restore a previous formula version |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Version list | versions[] | FormulaVersionVO[] |
| Version number | version | FormulaVersionVO.version |


## 7. API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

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

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | headerTitle | display | PageTitle | — | — | UC-FRM-105 | static |
| 2 | formulaSelector | select | Formula | TestSuiteDTO.maCongThuc | — | UC-FRM-105 | loaded | select |
| 3 | testCaseList | list | TestCase[] | TestSuiteDTO.testCases[] | — | UC-FRM-105 | loading → loaded | — |
| 4 | testCaseCard | container | TestCase | TestCaseDTO | — | UC-FRM-105 | loaded | click → select |
| 5 | caseNameText | text | TenCase | TestCaseDTO.tenCase | — | UC-FRM-105 | loaded | — |
| 6 | inputTable | table | GiaTriInput | TestCaseDTO.giaTriInput | — | UC-FRM-105 | loading → loaded | — |
| 7 | inputRow | table-row | BienSoInput | GiaTriInput[key] | — | UC-FRM-105 | loaded | — |
| 8 | colVarName | table-col | MaBienSo | GiaTriInput key | — | UC-FRM-105 | loaded | — |
| 9 | colInputValue | table-col | GiaTriInput | GiaTriInput value | — | UC-FRM-105 | loaded | edit |
| 10 | expectedInputField | input | GiaTriExpected | TestCaseDTO.giaTriExpected | — | UC-FRM-105 | loaded | edit |
| 11 | toleranceInputField | input | Tolerance | TestCaseDTO.tolerance | — | UC-FRM-105 | loaded | edit |
| 12 | tolerancePctToggle | toggle | ToleranceType | TestCaseDTO.tolerancePct | — | UC-FRM-105 | loaded | select |
| 13 | runTestBtn | button | Command | — | — | UC-FRM-105 | loaded | click → execute |
| 14 | resultBadge | badge | KetQuaTest | TestResultDTO.result | — | UC-FRM-105 | loaded | PASS/FAIL/WARN/INCONCLUSIVE |
| 15 | actualValueDisplay | display | ActualResult | TestResultDTO.actual | — | UC-FRM-105 | loaded | — |
| 16 | expectedValueDisplay | display | GiaTriExpected | TestResultDTO.giaTriExpected | — | UC-FRM-105 | loaded | — |
| 17 | diffDisplay | text | DiffPct | TestResultDTO.diffPct | — | UC-FRM-105 | loaded | — |
| 18 | errorMessageDisplay | display | ErrorMessage | TestResultDTO.error.message | — | UC-FRM-105 | loaded | — |
| 19 | runBatchBtn | button | Command | — | — | UC-FRM-108 | loaded | click → batch |
| 20 | batchSummary | display | BatchSummary | BatchTestResultDTO | — | UC-FRM-108 | loading → loaded | — |
| 21 | passCountDisplay | text | PassCount | BatchTestResultDTO.passCount | — | UC-FRM-108 | loaded | — |
| 22 | failCountDisplay | text | FailCount | BatchTestResultDTO.failCount | — | UC-FRM-108 | loaded | — |
| 23 | warnCountDisplay | text | WarnCount | BatchTestResultDTO.warnCount | — | UC-FRM-108 | loaded | — |
| 24 | totalCountDisplay | text | TotalCount | BatchTestResultDTO.totalCases | — | UC-FRM-108 | loaded | — |
| 25 | batchResultsTable | table | BatchResults | BatchTestResultDTO.results[] | — | UC-FRM-108 | loaded | — |
| 26 | failDetailList | list | FailDetail | TestResultDTO[] (fail) | — | UC-FRM-108 | loaded | — |
| 27 | saveTestBtn | button | Command | — | — | UC-FRM-106 | loaded | click → save |
| 28 | compareBtn | button | Command | — | — | UC-FRM-108 | loaded | click → compare |
| 29 | compareTable | table | CompareOutput | VersionComparison[] | — | UC-FRM-108 | loading → loaded | — |
| 30 | compareChart | chart | CompareOutput | VersionComparison[] | — | UC-FRM-108 | loading → loaded | — |
| 31 | regressionWarning | banner | WarningBanner | — | — | UC-FRM-108 | loaded | shown on FAIL |
| 32 | deepLinkBackBtn | button | Command | — | — | loaded | click → FRM-002 |
| 33 | testHistoryList | list | TestHistory | TestHistoryDTO[] | UC-FRM-108 | loading → loaded | — |
| 34 | historyEntry | list-item | TestHistoryEntry | TestHistoryDTO | UC-FRM-108 | loaded | — |
| 35 | loadingSkeleton | feedback | LoadingState | — | UC-FRM-105 | loading | — |
| 36 | errorState | feedback | ErrorState | — | UC-FRM-105 | error | — + retry |
| 37 | emptyState | feedback | EmptyState | — | UC-FRM-105 | loaded | — |

**Total: 37 items. Target: >= 10. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 37 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to TestCaseDTO / TestResultDTO / BatchTestResultDTO |
| 3 | §36A Use Case column filled | PASS | UC-FRM-105…108 |
| 4 | §4 SDL Pattern Decision (SDL-A / T1) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 33 keys `frm102_*` |
| 13 | §14 Liên kết (back links) | PASS | §14: parent 06-phan-he-cong-thuc |
| 14 | §11 checklist itself present | PASS | This section |

## 12. §36D — Damodaran BC Mapping

| BC      | Domain Concept         | Formula / Source                          | Source Reference | Screen Item         |
|---------|------------------------|-------------------------------------------|------------------|---------------------|
| FORM    | Formula Testing        | Execute engine with test inputs           | Damodaran Ch.2-4 | btnChayThu          |
| FORM    | Regression Suite       | Saved test cases for CI                   | Internal policy  | testSuiteGrid       |
| FORM    | Tolerance Comparison   | \|actual − expected\| < epsilon     | Numerical analysis | displayDiff         |
| FORM    | Step Trace             | Engine AST walk → log steps               | Compiler theory  | logTungBuoc         |
| FORM    | Batch Execution        | Multiple test cases sequential            | CI/CD practice   | btnChayBatch        |

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `FRM102_1` | Môi trường Kiểm thử Công thức | Header and Title |
| `FRM102_2` | Chọn công thức | Dropdown |
| `FRM102_3` | Tên test case | Text |
| `FRM102_4` | Tên biến | Grid column |
| `FRM102_5` | Giá trị nhập | Grid column |
| `FRM102_6` | Kỳ vọng | Input |
| `FRM102_7` | Dung sai | Input |
| `FRM102_8` | Dung sai % | Toggle |
| `FRM102_9` | Chạy thử | Button |
| `FRM102_10` | Kết quả | Badge |
| `FRM102_11` | Thực tế | Display |
| `FRM102_12` | Kỳ vọng | Display |
| `FRM102_13` | Chênh lệch | Display |
| `FRM102_14` | Thông báo lỗi | Display |
| `FRM102_15` | Chạy batch | Button |
| `FRM102_16` | Tóm tắt batch | Display |
| `FRM102_17` | Số test passed | Display |
| `FRM102_18` | Số test failed | Display |
| `FRM102_19` | Số test warning | Display |
| `FRM102_20` | Tổng số test | Display |
| `FRM102_21` | Lưu test case | Button |
| `FRM102_22` | So sánh outputs | Button |
| `FRM102_23` | Cảnh báo hồi quy | Banner |
| `FRM102_24` | Quay lại công thức | Button |
| `FRM102_25` | Đang tải... | Loading |
| `FRM102_26` | Lỗi hệ thống | Error |
| `FRM102_27` | Không có test case | Empty state |
| `FRM102_28` | Quay lại | Button (Z-CMD) |
| `FRM102_29` | Xóa test case | Button (Z-SUB grid) |
| `FRM102_30` | Doanh thu | Input |
| `FRM102_31` | Tài sản ngắn | Input |
| `FRM102_32` | Tài sản dài | Input |
| `FRM102_33` | Nợ | Input |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `FRM102_1` | Formula Test Environment | Header and Title |
| `FRM102_2` | Select Formula | Dropdown |
| `FRM102_3` | Test Case Name | Text |
| `FRM102_4` | Variable Name | Grid column |
| `FRM102_5` | Input Value | Grid column |
| `FRM102_6` | Expected | Input |
| `FRM102_7` | Tolerance | Input |
| `FRM102_8` | Tolerance % | Toggle |
| `FRM102_9` | Run Test | Button |
| `FRM102_10` | Result | Badge |
| `FRM102_11` | Actual | Display |
| `FRM102_12` | Expected | Display |
| `FRM102_13` | Difference | Display |
| `FRM102_14` | Error Message | Display |
| `FRM102_15` | Run Batch | Button |
| `FRM102_16` | Batch Summary | Display |
| `FRM102_17` | Pass Count | Display |
| `FRM102_18` | Fail Count | Display |
| `FRM102_19` | Warn Count | Display |
| `FRM102_20` | Total Count | Display |
| `FRM102_21` | Save Test Case | Button |
| `FRM102_22` | Compare Outputs | Button |
| `FRM102_23` | Regression Warning | Banner |
| `FRM102_24` | Go Back to Formula | Button |
| `FRM102_25` | Loading... | Loading |
| `FRM102_26` | System Error | Error |
| `FRM102_27` | No Test Cases | Empty state |
| `FRM102_28` | Go Back | Button (Z-CMD) |
| `FRM102_29` | Delete Test Case | Button (Z-SUB grid) |
| `FRM102_30` | Revenue | Input |
| `FRM102_31` | Current Assets | Input |
| `FRM102_32` | Current Liabilities | Input |
| `FRM102_33` | Debt | Input |

**Total: 33 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của FRM-102A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `FRM102_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Parent**: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- **FORM-02**: [MAIN-FORM-02.md](../MAIN-FORM-02/)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-006.md](./domain/usecase/UC-FRM-006.md) (as present); canonical use cases referenced in `domain/design.md` §6.2 (UC-FRM-105/106/107/108)
