# FRM-102 — Entity Design

**Screen:** Môi trường Kiểm thử Công thức
**Bounded Context:** N/A (Formula Library — Test Environment sub-domain)
**Spec:** `../SPEC.md` §5 · Domain: `../domain/design.md`

---

## Entity: TestSuite (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| testSuiteId | UUID | PK, auto | Mã bộ test | system |
| maCongThuc | string | required | Công thức được test | FRM-001 |
| tenBoTest | string | required | Tên bộ test | user |
| testCases | TestCase[] | required, min 1 | Danh sách test case | user |
| createdAt | datetime | auto | Thời điểm tạo | system |
| createdBy | string | auto | Người tạo | system |

---

## Entity: TestCase (Entity, owned by TestSuite)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| testCaseId | UUID | PK, auto | Mã test case | system |
| suiteId | UUID | FK, required | Parent suite | TestSuite |
| tenCase | string | required | Tên test case | user |
| giaTriInput | InputMap | required | Map bienSo → giaTri | user |
| giaTriExpected | number | required | Kết quả kỳ vọng | user |
| tolerance | number | required, >= 0 | Sai số tuyệt đối hoặc % | user |
| tolerancePct | number | optional | % sai số (alternative to tolerance) | user |
| createdAt | datetime | auto | Thời điểm tạo | system |

---

## Value Objects

### InputMap

| Field | Type | Description |
|---|---|---|
| values | map<maBienSo, number> | GiaTriInput: maBienSo → giaTri |

### KetQuaTest

| Field | Type | Description |
|---|---|---|
| actual | number | Kết quả thực tế |
| expected | number | Kết quả kỳ vọng |
| diff | number | \|actual - expected\| |
| diffPct | number | diff / |expected| × 100% |
| tolerance | number | Ngưỡng chấp nhận |
| result | TestResult | PASS / FAIL / WARN / INCONCLUSIVE |
| executedAt | datetime | Thời điểm chạy |

### LogTungBuoc

| Field | Type | Description |
|---|---|---|
| step | number | Bước số |
| expression | string | Biểu thức tại bước |
| variables | map<string, number> | Giá trị biến tại bước |
| result | number | Kết quả bước |

---

## Enums

### TestResult

| Value | i18n | Description |
|---|---|---|
| PASS | Đạt | \|actual - expected\| <= tolerance |
| FAIL | Không đạt | \|actual - expected\| > tolerance |
| WARN | Cảnh báo | Trong khoảng 2× tolerance |
| INCONCLUSIVE | Không xác định | Runtime error |

---

## Relationships

```
TestSuite (aggregate root)
  1──n TestCase
       ├── InputMap (value object)
       └── KetQuaTest (value object)
  └── TestResult (enum)
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `TestSuiteQuery` | maCongThuc | GET /formula/tests/suite/{maCongThuc} |
| `HistoryQuery` | maCongThuc? | GET /formula/tests/history |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `TestSuiteDTO` | testSuiteId, maCongThuc, testCases[] | TestSuite + TestCase[] |
| `TestCaseDTO` | testCaseId, tenCase, giaTriInput, giaTriExpected, tolerance, tolerancePct?, createdAt | TestCase |
| `TestResultDTO` | testCaseId, maCongThuc, giaTriInput, giaTriExpected, actual, tolerance, result, diff, diffPct, error?, executedAt | KetQuaTest |
| `BatchTestResultDTO` | testSuiteId, totalCases, passCount, failCount, warnCount, results[], executedAt | batch execution |
| `TestHistoryDTO` | testCaseId, maCongThuc, result, executedAt | history |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `ExecuteTestCommand` | maCongThuc, giaTriInput, giaTriExpected?, tolerance? | POST /formula/tests/execute |
| `BatchTestCommand` | testSuiteId | POST /formula/tests/batch |
| `SaveTestCaseCommand` | maCongThuc, tenCase, giaTriInput, giaTriExpected, tolerance, tolerancePct? | POST /formula/tests |

---

## Data Source

- **Test cases**: user-defined with input values and expected outputs
- **Pre-built suites**: Z-Score VN (5 cases), ROE 3-factor (3 cases), WACC (4 cases), Quick Ratio (2 cases)
- **Execution engine**: backend formula engine (same as FRM-002 evaluate)
- **BC Reference:** BC-3 (formula test harness for all financial KPIs)
