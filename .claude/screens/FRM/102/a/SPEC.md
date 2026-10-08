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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Chọn công thức: [#4 OCF ▼] ──────────────────────────────────────────────────────┐
├─ Nhập giá trị biến (dynamic form) ───────────────────────────────────────────────┤
├─ Kết quả: Thực tế | Kỳ vọng | PASS/FAIL ──────────────────────────────────────────┤
├─ Log từng bước tính ──────────────────────────────────────────────────────────────┤
└─ [Chạy thử] [Lưu test case] ──────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã             | Nhãn VN         | Kiểu         | BB | Nguồn / Ghi chú |
|----------------|-----------------|--------------|:--:|-----------------|
| `CongThucChon` | Công thức       | Dropdown     | ✓  |                 |
| `GiaTriBien`   | Giá trị biến    | Dynamic form | ✓  | Theo công thức  |
| `KetQuaThucTe` | Kết quả thực tế | Số out       |    |                 |
| `KetQuaKyVong` | Kỳ vọng         | Số           |    | So sánh         |
| `PassFail`     | PASS/FAIL       | Badge        |    |                 |
| `LogTungBuoc`  | Nhật ký bước    | Text out     |    | Debug           |

## 6. Table · Chart · Đa kỳ

N/A.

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

## 8. Hành động

| Nút               | Kết quả            | Quyền         |
|-------------------|--------------------|---------------|
| **Chạy thử**      | Evaluate + log     | KTT, CFO, QTV |
| **Lưu test case** | Persist regression | QTV           |

## 9. Quy tắc & validation

1. PASS khi |thực tế − kỳ vọng| < epsilon.
2. Log hiển thị từng bước NWC, OCF…

## 10. Empty / Error / Stale

| State      | Copy VN                   |
|------------|---------------------------|
| Thiếu biến | *"Nhập đủ biến đầu vào."* |
| FAIL       | Badge đỏ + diff số        |

## 12. UAT tối thiểu

| ID               | Given         | When     | Then            |
|------------------|---------------|----------|-----------------|
| UAT-SETFORM02-01 | #4 OCF sample | Chạy thử | PASS + log bước |
| UAT-SETFORM02-02 | Kỳ vọng sai   | Chạy     | FAIL hiển thị   |

## 13. I18N Keys

| Key | Label |
|---|---|
| FRM102_1 | Môi trường Kiểm thử Công thức |
| FRM102_2 | Công thức |
| FRM102_3 | Giá trị biến |
| FRM102_4 | Kết quả thực tế |
| FRM102_5 | Kỳ vọng |
| FRM102_6 | Đạt / Không đạt |
| FRM102_7 | Nhật ký bước |
| FRM102_8 | Chạy thử |
| FRM102_9 | Lưu test case |
| FRM102_10 | Thiếu biến |
| FRM102_11 | Đạt |
| FRM102_12 | Không đạt |
| FRM102_13 | Cảnh báo |
| FRM102_14 | Không xác định |
| FRM102_15 | Đang chạy... |

## 14. Cần bổ sung? (review)

| # | Thiếu                                         | Mức | Đề xuất                                  |
|---|-----------------------------------------------|:---:|------------------------------------------|
| 1 | **Portfolio: MERGE → FORM-01** panel Tính thử | P1  | Suite CI có thể giữ backend; UI demo gộp |
| 2 | Suite test CI                                 | P1  | BE pipeline                              |

## 15. Liên kết

- Parent: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- FORM-02: [MAIN-FORM-02.md](../MAIN-FORM-02/)
