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

## 7. Hành động

| Nút               | Kết quả            | Quyền         |
|-------------------|--------------------|---------------|
| **Chạy thử**      | Evaluate + log     | KTT, CFO, QTV |
| **Lưu test case** | Persist regression | QTV           |

## 8. Quy tắc & validation

1. PASS khi |thực tế − kỳ vọng| < epsilon.
2. Log hiển thị từng bước NWC, OCF…

## 9. API / dữ liệu

| Method   | Resource                  |
|----------|---------------------------|
| POST     | `/formulas/{id}/test-run` |
| GET/POST | `/formulas/test-cases`    |

## 10. Empty / Error / Stale

| State      | Copy VN                   |
|------------|---------------------------|
| Thiếu biến | *"Nhập đủ biến đầu vào."* |
| FAIL       | Badge đỏ + diff số        |

## 11. UAT tối thiểu

| ID               | Given         | When     | Then            |
|------------------|---------------|----------|-----------------|
| UAT-SETFORM02-01 | #4 OCF sample | Chạy thử | PASS + log bước |
| UAT-SETFORM02-02 | Kỳ vọng sai   | Chạy     | FAIL hiển thị   |

## 12. Cần bổ sung? (review)

| # | Thiếu                                         | Mức | Đề xuất                                  |
|---|-----------------------------------------------|:---:|------------------------------------------|
| 1 | **Portfolio: MERGE → FORM-01** panel Tính thử | P1  | Suite CI có thể giữ backend; UI demo gộp |
| 2 | Suite test CI                                 | P1  | BE pipeline                              |

## 13. Liên kết

- Parent: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- FORM-02: [MAIN-FORM-02.md](../MAIN-FORM-02/)
