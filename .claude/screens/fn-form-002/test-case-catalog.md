# fn-form-002 — Test case catalog (agent)

> FE-only. Matrix: [test-matrix.md](./test-matrix.md)

---

## TM-05-01 — Kiểm tra cú pháp hợp lệ trả về OK

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Biểu thức prefill "ROE = ({LNST}/{DoanhThu})×({DoanhThu}/{TS})×({TS}/{VCSH})" | FE |
| D2 | When — bấm Kiểm tra cú pháp | FE |
| D3 | Then — `syntaxOk = true`, không lỗi | FE |
| D4 | Bug nếu sửa sai: báo lỗi nhầm với biểu thức hợp lệ | Risk: R-FN-FORM-002-02 |

**Loại:** manual

---

## TM-05-02 — Biến không tồn tại bị chặn Kích hoạt

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Thêm `{XYZ}` vào biểu thức | FE |
| D2 | When — Kiểm tra cú pháp / Lưu & Kích hoạt | FE |
| D3 | Then — lỗi "Biến {XYZ} không tồn tại…", `trangThai` vẫn Nháp | FE |
| D4 | Bug nếu sửa sai: vẫn Kích hoạt dù biến sai | Risk: R-FN-FORM-002-02 |

**Loại:** manual

---

## UAT tối thiểu tham chiếu SPEC §11

UAT IDs: UAT-FORM02-01, UAT-FORM02-02, UAT-FORM02-03 — xem [business-analysis.md §8](./business-analysis.md).

---

## Java impl (Phase 4)

**N/A** — không có Java code cho màn này.

---

Mẫu: [screens/fn-form-002/test-case-catalog.md](./test-case-catalog.md)
