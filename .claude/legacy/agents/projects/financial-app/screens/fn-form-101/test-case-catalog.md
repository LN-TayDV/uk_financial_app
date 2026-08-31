# fn-form-101 — Test case catalog (agent)

> FE-only. Matrix: [test-matrix.md](./test-matrix.md)

---

## TM-05-01 — Không cho Lưu mã biến trùng

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đang có `{DoanhThu}` trong danh mục | FE |
| D2 | When — Thêm biến mới cũng đặt mã `{DoanhThu}`, bấm Lưu | FE |
| D3 | Then — lỗi "Mã biến đã tồn tại…", không thêm | FE |
| D4 | Bug nếu sửa sai: cho phép trùng | Risk: R-FN-FORM-101-02 |

**Loại:** manual

---

## TM-05-03 — Chặn xóa biến đang dùng công thức Hoạt động

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | `{DoanhThu}` có `dungBoiCongThuc = [17,19,22,25,30]` | FE |
| D2 | When — bấm Xóa | FE |
| D3 | Then — lỗi "Biến đang được công thức #17, #19, #22, #25, #30 sử dụng.", không xóa | FE |
| D4 | Bug nếu sửa sai: xóa được, vỡ tham chiếu FORM-01 | Risk: R-FN-FORM-101-03 |

**Loại:** manual

---

## UAT tối thiểu tham chiếu SPEC §11

UAT IDs: UAT-SETFORM01-01, UAT-SETFORM01-02 — xem [business-analysis.md §8](./business-analysis.md).

---

## Java impl (Phase 4)

**N/A** — không có Java code cho màn này.

---

Mẫu: [screens/fn-form-101/test-case-catalog.md](./test-case-catalog.md)
