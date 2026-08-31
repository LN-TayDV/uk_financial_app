# fn-sys-102 — Test case catalog (agent)

> FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Lưu bảng thuế TNDN hợp lệ

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Bảng thuế TNDN các năm nằm trong 0–50% | FE |
| D2 | When — bấm Lưu | FE |
| D3 | Then — mock state cập nhật đúng bảng | FE |
| D5 | Bug nếu sửa sai: không lưu / sai field | Risk: R-SYS102-03 |
| D6 | Domino: không (chưa API, không nối CFO) | — |

**Loại:** manual

---

## TM-01-02 — Validation % ngoài 0–50

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Nhập % âm hoặc > 50 | FE |
| D2 | When — bấm Lưu | FE |
| D3 | Then — hiện lỗi validation, không lưu | FE |
| D5 | Bug nếu sửa sai: thiếu check khoảng hợp lệ | Risk: R-SYS102-03 |

**Loại:** manual

---

## TM-01-03 — Chặn sửa năm quá khứ

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Cột năm quá khứ có cờ readonly | FE |
| D2 | When — thử sửa ô | FE |
| D3 | Then — input disabled, giữ nguyên giá trị | FE |
| D5 | Bug nếu sửa sai: cho sửa năm quá khứ | Risk: R-SYS102-02 |

**Loại:** manual

---

## TM-02-01 — Dropdown meta VAT đủ option

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mở dropdown `PhuongPhapVAT`/`KyKeKhaiVAT` | FE |
| D2 | When — click | FE |
| D3 | Then — option đầy đủ, chọn được | FE |
| D5 | Bug nếu sửa sai: option mock thiếu | Risk: — |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-01/02/03, TM-02-01 | Chưa có backend → chỉ verify render/form mock đúng SPEC |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có Java code cho màn này ở Phase 0/2.

---

Mẫu: [screens/fn-sys-102/test-case-catalog.md](./test-case-catalog.md)
