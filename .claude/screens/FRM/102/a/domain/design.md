# FRM-102 — Domain Design

**Screen:** Môi trường Kiểm thử Công thức
**Bounded Context:** Formula Management (FRM) — Test Environment sub-domain
**Parent screen:** 03-quan-ly-cong-thuc.md
**Damodaran Refs:** BC-3 (formula test harness for all financial KPIs)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `BoTest` | Bộ test | ValueObject | Tập hợp test cases cho 1 công thức. VD: "Z-Score test suite" |
| `TestCase` | Test case | ValueObject | 1 test: BienSo inputs → expected output. Dùng cho batch execution |
| `KetQuaTest` | Kết quả test | ValueObject | actual output vs expected output vs tolerance. Pass/Fail/Inconclusive |
| `Pass` | Pass | ValueObject | |actual - expected| ≤ tolerance → Test thành công |
| `Fail` | Fail | ValueObject | |actual - expected| > tolerance → Test thất bại |
| `GiaTriInput` | Giá trị input | ValueObject | maBienSo → value mapping. Dùng cho test execution |
| `GiaTriExpected` | Giá trị kỳ vọng | ValueObject | Expected result. Dùng cho so sánh |
| `Tolerance` | Sai số cho phép | ValueObject | % hoặc tuyệt đối. VD: ±1% hoặc ±0.01 |
| `TestSuiteId` | Mã bộ test | ValueObject | UUID. Identifier của BoTest |

---

## Use Cases

### UC-FRM-121: Chạy test case
- **Actor:** QTV, CFO
- **Trigger:** Bấm "Chạy test" hoặc FRM-002 deep-link
- **Preconditions:** Đã chọn công thức; đã nhập BienSo inputs
- **Flow:**
  1. Load BieuThuc từ FRM-001 catalog
  2. Load GiaTriInput từ form (hoặc pre-fill từ FRM-102 saved values)
  3. Execute BieuThuc với GiaTriInput → actual
  4. Compare: |actual - GiaTriExpected| ≤ Tolerance
  5. Display KetQuaTest: Pass/Fail + diff + chart
  6. Log execution vào audit trail
- **Postconditions:** Result displayed; pass/fail badge; FRM-002 preview updates

### UC-FRM-122: Chạy batch test suite
- **Actor:** QTV
- **Trigger:** Bấm "Chạy tất cả" hoặc scheduled CI
- **Preconditions:** Có BoTest với ≥1 TestCase
- **Flow:**
  1. Load all TestCase trong BoTest
  2. Execute BieuThuc cho mỗi TestCase với GiaTriInput riêng
  3. Collect KetQuaTest per case
  4. Tính summary: Pass count, Fail count, tổng
  5. Nếu Fail → hiển thị chi tiết fail cases
  6. Update FRM-102 test history
- **Postconditions:** Batch result summary; failed cases highlighted

### UC-FRM-123: Lưu test values
- **Actor:** QTV, CFO
- **Trigger:** Bấm "Lưu giá trị test"
- **Preconditions:** Đã nhập GiaTriInput
- **Flow:**
  1. Save GiaTriInput + GiaTriExpected + Tolerance vào `/formula/tests`
  2. Trigger `TestCaseSaved`
- **Postconditions:** Test case persists; reload page → values restored

### UC-FRM-124: Compare outputs
- **Actor:** CFO
- **Trigger:** Bấm "So sánh outputs"
- **Preconditions:** ≥2 test cases hoặc ≥2 formula versions
- **Flow:**
  1. Execute BieuThuc với cùng GiaTriInput trên nhiều phiên bản
  2. Table: Phiên bản | Output | Δ% vs baseline
  3. Chart: bar chart so sánh outputs
- **Postconditions:** Comparison table and chart displayed

---

## Key Calculations / Business Rules

### Test Result Logic

```
actual = Execute(BieuThuc, GiaTriInput)

IF actual has error:
    KetQuaTest = "INCONCLUSIVE" (runtime error)
    reason = actual.error.message
ELIF |actual - GiaTriExpected| ≤ Tolerance:
    KetQuaTest = "PASS"
ELIF |actual - GiaTriExpected| ≤ Tolerance × 2:
    KetQuaTest = "WARN" (within 2× tolerance)
ELSE:
    KetQuaTest = "FAIL"
```

### Tolerance Definition

```
Relative tolerance: Tolerance = GiaTriExpected × tolerance_pct / 100
Absolute tolerance: Tolerance = tolerance_abs

VD:
  GiaTriExpected = 2.5, Tolerance = 1%
  → Tolerance = 0.025
  → Pass if |actual - 2.5| ≤ 0.025
```

### Pre-built Test Suites

| BoTest | Công thức | TestCase |
|--------|-----------|---------|
| Z-Score VN | FRM.ALT_MAN_Z.VN | 5 cases (X1-X5 input ranges) |
| ROE 3-factor | FRM.ROE | 3 cases (high/med/low leverage) |
| WACC | FRM.WACC | 4 cases (different D/V ratios) |
| Quick Ratio | FRM.QUICK_RATIO | 2 cases (normal + stressed) |

### CI / Regression Rules

```
On formula save (FRM-002):
  → Auto-run BoTest của công thức đó
  → Nếu ANY test FAIL → WARN banner
  → Cảnh báo: "Công thức đã thay đổi. Test suite có {n} FAIL. Có muốn tiếp tục lưu?"
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `TestExecuted` | GET `/formula/tests/execute` | FRM-102 (result display), FRM-002 (inline result) |
| `TestSuiteRun` | POST `/formula/tests/batch` | FRM-102 (batch result), CI log |
| `TestCaseSaved` | POST `/formula/tests` | FRM-102 (persistence) |
| `FormulaRegressionFailed` | Batch test with ≥1 FAIL | FRM-002 (save warning) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/formula/tests/suite/{maCongThuc}` | `TestSuiteDTO` |
| POST | `/formula/tests/execute` | `ExecuteTestCommand` → `TestResultDTO` |
| POST | `/formula/tests/batch` | `BatchTestCommand` → `BatchTestResultDTO` |
| POST | `/formula/tests` | `SaveTestCaseCommand` → `TestCaseDTO` |
| GET | `/formula/tests/history` | `HistoryQuery` → `TestHistoryDTO[]` |

```typescript
interface TestSuiteDTO {
  testSuiteId: string
  maCongThuc: string
  testCases: TestCaseDTO[]
}

interface TestCaseDTO {
  testCaseId: string
  tenCase: string
  giaTriInput: { [maBienSo: string]: number }
  giaTriExpected: number
  tolerance: number
  tolerancePct?: number
  createdAt: string
}

interface TestResultDTO {
  testCaseId: string
  maCongThuc: string
  giaTriInput: { [maBienSo: string]: number }
  giaTriExpected: number
  actual: number
  tolerance: number
  result: 'PASS' | 'FAIL' | 'WARN' | 'INCONCLUSIVE'
  diff: number
  diffPct: number
  error?: { code: string; message: string }
  executedAt: string
}

interface BatchTestResultDTO {
  testSuiteId: string
  totalCases: number
  passCount: number
  failCount: number
  warnCount: number
  results: TestResultDTO[]
  executedAt: string
}
```
