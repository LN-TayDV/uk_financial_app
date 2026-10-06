# FRM-102 — Domain Design

## 1. Bounded Context & Sub-domain
| Field | Value |
|---|---|
| Bounded Context | FRM (Formula Management) |
| Sub-domain | Formula Testing / QA |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Transaction Script (execute formula + compare) |
| Architecture | Layered |
| Screen mapping | 03-quan-ly-cong-thuc.md → FRM-001 (Formula Library) / FRM-002 (Formula Editor) / FRM-102 (Test Environment) / FRM-101 (Variable Management) |

## 2. Domain Events
| Event | Description |
|---|---|
| `TestCaseExecuted` | Fired after a single test case execution completes (pass or fail) |
| `TestSuiteRunCompleted` | Fired after a batch test suite run finishes |
| `TestCaseSaved` | Fired after a test case is persisted |
| `TestCaseDeleted` | Fired after a test case is removed |
| `BatchTestRunCompleted` | Fired after a batch test run (multiple suites) completes |
| `FormulaRegressionFailed` | Fired when a batch test run contains at least one FAIL result |

## 3. Core Domain Concepts
| Concept | Description | Consistent with parent |
|---|---|---|
| `TestSuite` (BoTest) | A named collection of test cases for one formula. E.g., "Z-Score test suite" | FRM-002 `BieuThuc`; FRM-101 `MaBienSo` |
| `TestCase` (Trường hợp kiểm thử) | A single test: variable inputs → expected output. Used for batch execution | FRM-002 `BieuThuc`, `BienSo` |
| `TestResult` (KetQuaTest) | Actual output vs expected output vs tolerance. States: PASS/FAIL/WARN/INCONCLUSIVE | FRM-002 `KetQuaMau` |
| `ExecutionLog` (Nhật ký thực thi) | Step-by-step log of formula evaluation: variable substitution, intermediate results, final result | FRM-002 `ParseTree` |
| `Tolerance` (Sai số cho phép) | Acceptable difference: relative (% of expected) or absolute. E.g., ±1% or ±0.01 | — |
| `TestRunner` | Service that executes `BieuThuc` with given `GiaTriInput` and returns `TestResult` | FRM-002 `FormulaExecutor` |
| `TestSuiteId` | UUID identifier for a TestSuite | — |

## 4. Value Objects

```
TestSuiteId          — UUID, identifier of TestSuite
TestCaseId           — UUID, identifier of TestCase
TestResult           — Enum: PASS | FAIL | WARN | INCONCLUSIVE
Tolerance            — { type: 'ABSOLUTE' | 'RELATIVE', value: number, pct?: number }
GiaTriInput          — { [maBienSo: string]: number }  — variable code → value mapping
GiaTriExpected       — number, the expected result value
ExecutionStep        — { step: number, expression: string, result: number, variables: object }
ExecutionLog         — { steps: ExecutionStep[], finalResult: number, durationMs: number, error?: string }
TestCase             — { id, tenCase, giaTriInput, giaTriExpected, tolerance, createdAt }
TestSuite            — { id, maCongThuc, tenBoTest, testCases: TestCase[], createdAt }
```

## 5. Entity & Aggregate Root

```
TestSuite (Aggregate Root)
  ├── testSuiteId: TestSuiteId
  ├── maCongThuc: string           — references Formula.maCongThuc (FRM-001)
  ├── tenBoTest: string            — display name, e.g., "Z-Score VN"
  ├── testCases: TestCase[]
  ├── createdAt: string
  └── updatedAt: string

  Business invariants:
    - TestSuite.testCases is non-empty
    - Each TestCase.giaTriInput keys must exist in FRM-101 variable catalog
    - Each TestCase.giaTriExpected is a finite number
    - Each TestCase.tolerance.value > 0
    - maCongThuc must reference an ACTIVE formula in FRM-001 catalog
```

## 6. Business Rules & Invariants

| ID | Rule | Type |
|---|---|---|
| BR-FRM-102-01 | Test result PASS: `\|actual - expected\| <= tolerance` | Business Rule |
| BR-FRM-102-02 | Test result WARN: `tolerance < \|actual - expected\| <= tolerance * 2` | Business Rule |
| BR-FRM-102-03 | Test result FAIL: `\|actual - expected\| > tolerance * 2` | Business Rule |
| BR-FRM-102-04 | Test result INCONCLUSIVE: formula execution throws runtime error (division by zero, invalid sqrt, etc.) | Business Rule |
| BR-FRM-102-05 | Relative tolerance: `tolerance = \|expected\| * tolerancePct / 100` | Business Rule |
| BR-FRM-102-06 | Tolerance type ABSOLUTE: `tolerance = toleranceAbs` | Business Rule |
| BR-FRM-102-07 | Execution log must show each variable substitution and intermediate result (NWC, OCF, etc.) | Business Rule |
| BR-FRM-102-08 | On formula save (FRM-002): auto-run associated test suite; if any FAIL → warn banner | CI/Regression Rule |
| BR-FRM-102-09 | TestSuite can only contain test cases for ACTIVE formulas | Invariant |
| BR-FRM-102-10 | Execution timeout: 30 seconds per test case; exceeded → INCONCLUSIVE | Business Rule |
| BR-FRM-102-11 | Batch execution: all test cases in suite must complete; partial failure still returns summary | Business Rule |

## 7. Domain State (LOCKED scenario)

```
LOCKED (formula is DEPRECATED or locked for editing):
  - TestSuite is still executable (for regression testing)
  - TestCase creation is blocked
  - Batch execution results are still returned
  - UI shows "Công thức đã bị khóa" banner
```

## 8. Domain Service
```typescript
// TypeScript signatures

// Execute a single test case
function executeTestCase(
  bieuThuc: string,
  testCase: TestCase,
  variableCatalog: VariableDTO[]
): TestResultDTO;

// Execute all test cases in a test suite
function executeTestSuite(
  testSuite: TestSuite,
  bieuThuc: string,
  variableCatalog: VariableDTO[]
): BatchTestResultDTO;

// Compare outputs across formula versions
function compareFormulaOutputs(
  bieuThuc: string,
  inputs: GiaTriInput,
  versions: { phienBan: string; bieuThuc: string }[]
): FormulaVersionComparisonDTO;

// Determine test result from actual vs expected
function determineTestResult(
  actual: number,
  expected: number,
  tolerance: Tolerance
): TestResult;

// Generate execution log for a formula
function generateExecutionLog(
  bieuThuc: string,
  variables: GiaTriInput,
  parseTree: ParseTreeNode
): ExecutionLog;
```

## 9. Data Lineage

```
FRM-001 Formula Catalog
  └── maCongThuc, bieuThuc, bienSo[], tenCongThuc, phienBan

FRM-101 Variable Catalog
  └── maBienSo, tenBienSo, donVi, giaTriHienTai, loaiBienSo

FRM-102 Test Environment
  ├── TestSuite → references FRM-001.maCongThuc
  ├── TestCase.giaTriInput → keys from FRM-101.maBienSo
  ├── TestCase.giaTriExpected → expected output from Damodaran or manual calculation
  └── ExecutionLog → intermediate results trace back to formula variables
```

## §6.1 Screen Item Traceability

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Page title | DISPLAY | — | — | UC-00 | Loaded | — |
| Formula selector dropdown | INPUT | `TestSuite.maCongThuc` | `maCongThuc` | UC-01 | Default/Searching/Selected | Change → load suite |
| Test suite card | DISPLAY | `TestSuite` | `TestSuiteDTO` | UC-01 | Loaded/Empty/Error | — |
| "Chạy test" btn | COMMAND | — | `ExecuteTestCommand` | UC-02 | Default/Loading/Disabled | Click → execute single |
| "Chạy tất cả" btn | COMMAND | — | `BatchTestCommand` | UC-03 | Default/Loading/Disabled | Click → batch execute |
| "Lưu giá trị test" btn | COMMAND | — | `SaveTestCaseCommand` | UC-04 | Default/Loading/Disabled | Click → persist |
| Test case table | DISPLAY | `TestCase[]` | `TestCaseDTO[]` | UC-01/UC-04 | Loading/Loaded/Empty | — |
| Table col: Tên case | DISPLAY | `TestCase.tenCase` | `TestCaseDto.tenCase` | UC-01 | — | — |
| Table col: Giá trị input | DISPLAY | `GiaTriInput` | `TestCaseDto.giaTriInput` | UC-01 | — | Click → expand |
| Table col: Kỳ vọng | DISPLAY | `GiaTriExpected` | `TestCaseDto.giaTriExpected` | UC-01 | — | — |
| Table col: Sai số | DISPLAY | `Tolerance` | `TestCaseDto.tolerance` | UC-01 | — | — |
| Table col: Kết quả | STATUS | `TestResult` | `TestResultDto.result` | UC-02 | PASS/FAIL/WARN/INCONCLUSIVE | Color badge |
| Row action: Chạy | COMMAND | — | `testCaseId` | UC-02 | Default/Hover | Click → single execute |
| Row action: Sửa | COMMAND | — | `testCaseId` | UC-05 | Default/Hover | Click → populate form |
| Row action: Xóa | COMMAND | — | `testCaseId` | UC-06 | Default/Confirm | Click → delete |
| Variable input fields | INPUT | `GiaTriInput` | `giaTriInput[maBienSo]` | UC-02/UC-04 | Empty/Filled/Error | Type |
| Expected value input | INPUT | `GiaTriExpected` | `giaTriExpected` | UC-02/UC-04 | Empty/Filled/Error | Type |
| Tolerance type select | INPUT | `Tolerance.type` | `toleranceType` | UC-02/UC-04 | ABSOLUTE/RELATIVE | Change |
| Tolerance value input | INPUT | `Tolerance.value` | `toleranceValue` | UC-02/UC-04 | Empty/Filled | Type |
| Result card | DISPLAY | `TestResult` | `TestResultDto` | UC-02 | PASS (green) / FAIL (red) / WARN (yellow) / INCONCLUSIVE (gray) | — |
| Diff display | DISPLAY | `\|actual - expected\|` | `TestResultDto.diff` | UC-02 | — | — |
| Execution log panel | DISPLAY | `ExecutionLog` | `ExecutionLogDto` | UC-02 | Collapsed/Expanded | Expand → show steps |
| Step-by-step log | DISPLAY | `ExecutionStep[]` | `ExecutionLogDto.steps` | UC-02 | Loading/Loaded | — |
| Summary bar | DISPLAY | `passCount, failCount, warnCount` | `BatchTestResultDto` | UC-03 | Loaded | — |
| Batch results table | DISPLAY | `TestResultDto[]` | `BatchTestResultDto.results` | UC-03 | Loaded | — |
| Comparison btn | COMMAND | — | — | UC-07 | Default/Hover | Click → compare view |
| Comparison table | DISPLAY | `FormulaVersionComparison` | `FormulaVersionComparisonDto` | UC-07 | Loaded | — |
| Empty state | FEEDBACK | `TestSuite[]` | — | UC-01 | Empty | — |
| Error state | FEEDBACK | — | — | UC-01/UC-02/UC-03 | Error | Click retry |
| Loading state | FEEDBACK | — | — | All | Loading | Skeleton |

## §6.2 Domain Traceability Summary

| Domain Concept | Screen(s) | Entity/VO | Source of Truth |
|---|---|---|---|
| Formula (`BieuThuc`, `MaCongThuc`) | FRM-001, FRM-002, FRM-102 | `Formula` entity | FRM-001 catalog |
| Variable (`MaBienSo`, `GiaTriHienTai`) | FRM-101, FRM-102 | `Variable` entity | FRM-101 catalog |
| Test Suite | FRM-102 | `TestSuite` aggregate | FRM-102 persistence |
| Test Case | FRM-102 | `TestCase` VO inside `TestSuite` | FRM-102 persistence |
| Test Result | FRM-102 | `TestResult` enum | Computed by `TestRunner` |
| Execution Log | FRM-102 | `ExecutionLog` VO | Computed by formula engine |
| Tolerance | FRM-102 | `Tolerance` VO | FRM-102 input |

## §6.3 I18N Key Coverage

| Key | EN | VI | Used on |
|---|---|---|---|
| `frm.102.title` | Formula Test Environment | Môi trường Kiểm thử Công thức | Page title |
| `frm.102.run_test` | Run Test | Chạy kiểm thử | Run single button |
| `frm.102.run_all` | Run All | Chạy tất cả | Batch button |
| `frm.102.save_test` | Save Test Values | Lưu giá trị test | Save button |
| `frm.102.result.pass` | PASS | Đạt | Result badge |
| `frm.102.result.fail` | FAIL | Không đạt | Result badge |
| `frm.102.result.warn` | WARN | Cảnh báo | Result badge |
| `frm.102.result.inconclusive` | INCONCLUSIVE | Không xác định | Result badge |
| `frm.102.expected` | Expected | Kỳ vọng | Input label |
| `frm.102.tolerance` | Tolerance | Sai số | Input label |
| `frm.102.tolerance.abs` | Absolute | Tuyệt đối | Tolerance type |
| `frm.102.tolerance.rel` | Relative (%) | Tương đối (%) | Tolerance type |
| `frm.102.execution_log` | Execution Log | Nhật ký thực thi | Panel title |
| `frm.102.step` | Step {n} | Bước {n} | Log step |
| `frm.102.input_variable` | Input Variables | Biến số đầu vào | Input section |
| `frm.102.summary` | Summary | Tổng kết | Summary bar |
| `frm.102.suite_name` | Test Suite | Bộ kiểm thử | Table column |
| `frm.102.test_case_name` | Test Case Name | Tên trường hợp kiểm thử | Table column |
| `frm.102.diff` | Difference | Chênh lệch | Diff display |
| `frm.102.compare` | Compare Outputs | So sánh kết quả | Compare button |
| `frm.102.empty_suite` | No test cases found. Add a test case to begin. | Không tìm thấy test case. Thêm test case để bắt đầu. | Empty state |
| `frm.102.formula_locked` | Formula is locked. Test execution is read-only. | Công thức đã bị khóa. Thực thi kiểm thử ở chế độ chỉ đọc. | Locked banner |

## 10. Service Algorithm Index

| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-FRM-102-01 | `executeTestCase` | `bieuThuc`, `TestCase`, `VariableCatalog` | `TestResultDTO` | `frm.application.test_runner.py` |
| ALGO-FRM-102-02 | `executeTestSuite` | `TestSuite`, `bieuThuc`, `VariableCatalog` | `BatchTestResultDTO` | `frm.application.test_runner.py` |
| ALGO-FRM-102-03 | `determineTestResult` | `actual`, `expected`, `Tolerance` | `TestResult` enum | `frm.domain.test_result.py` |
| ALGO-FRM-102-04 | `generateExecutionLog` | `bieuThuc`, `GiaTriInput`, `ParseTree` | `ExecutionLog` | `frm.domain.execution_logger.py` |
| ALGO-FRM-102-05 | `compareFormulaOutputs` | `bieuThuc`, `GiaTriInput`, `versions[]` | `FormulaVersionComparisonDTO` | `frm.application.comparison_service.py` |
| ALGO-FRM-102-06 | `resolveTolerance` | `Tolerance`, `expected` | `number` | `frm.domain.tolerance.py` |
| ALGO-FRM-102-07 | `validateTestCase` | `TestCase`, `VariableCatalog` | `ValidationResult` | `frm.domain.test_case_validator.py` |
