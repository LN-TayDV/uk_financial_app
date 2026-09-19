# fn-form-102 — Ma trận test theo thao tác màn hình

> FE-only. Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method | Pattern |
|----|---------------|--------|---------|
| OP-01 | Load màn | field init | P-01 render mock |
| OP-03 | Chọn công thức khác | `chonCongThuc()` | P-02 state reset |
| OP-05 | Chạy thử | `chayThu()` | P-03 compute + log |
| OP-06 | Lưu test case | `luuTestCase()` | P-03 mock CRUD (append-only) |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-01-01 | Mock 5 công thức | Mở màn | Dropdown đủ 5 công thức, mặc định chọn `#4` OCF, form biến nạp `OCF=35.300.000.000` | Sai mặc định/thiếu công thức | 🟠 | FE render |

### OP-03 — Chọn công thức khác

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-03-01 | Đang ở `#4` OCF đã chạy thử | Chọn `#1` NWC | Reset kết quả/log/kỳ vọng/lỗi, nạp biến mặc định NWC (`CA=260.000.000.000`, `CL=200.000.000.000`) | Giữ log/kết quả cũ | 🟠 | FE render |

### OP-05 — Chạy thử

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-05-01 | `#4` OCF, xoá trống `OCF` | Chạy thử | Lỗi "Nhập đủ biến đầu vào.", không set kết quả | Vẫn chạy với giá trị rỗng | 🔴 | FE render |
| TM-05-02 | `#4` OCF, biến mặc định `35.300.000.000` | Chạy thử lần đầu | `KetQuaThucTe = 35.300.000.000`, `KetQuaKyVong` tự set bằng thực tế, `PassFail = PASS`, log hiển thị đúng câu OCF | Sai compute/log | 🔴 | FE render |
| TM-05-03 | Đã chạy thử `#4` OCF, sửa `KetQuaKyVong` lệch > 0.5% | Chạy thử lại (giữ nguyên biến) | `PassFail = FAIL` | Vẫn PASS dù lệch | 🔴 | FE render |

### OP-06 — Lưu test case

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test |
|-------|-----------|-------------|----------------|-------------|-----|------|
| TM-06-01 | Chưa bấm Chạy thử (`daChayThu=false`) | Bấm Lưu test case | Nút bị `disabled`, không thêm dòng | Vẫn lưu được | 🟠 | FE render |
| TM-06-02 | Đã Chạy thử PASS | Bấm Lưu test case | Thêm 1 dòng vào bảng "Test case đã lưu", dialog info "Đã lưu test case." | Không thêm/duplicate | 🟡 | FE render |

---

## 3. Bảng regression

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Danh mục 5 công thức mẫu | TM-01-01, TM-03-01 |
| `chonCongThuc()` reset state | TM-03-01 |
| Validate Chạy thử | TM-05-01 |
| Rule PASS/FAIL (`EPSILON_PERCENT`) | TM-05-02, TM-05-03 |
| `luuTestCase()` | TM-06-01, TM-06-02 |

---

## 4. Cách BA/Coder dùng khi task

**Coder sau code:** chạy TM BA liệt kê (manual), không TM 🔴 fail.
