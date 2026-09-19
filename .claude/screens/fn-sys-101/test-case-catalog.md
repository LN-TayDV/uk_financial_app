# fn-sys-101 — Test case catalog (agent)

> FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Lưu thông tin DN hợp lệ

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Form điền đủ 7 trường bắt buộc (SPEC §5) | FE |
| D2 | When — bấm Lưu | FE |
| D3 | Then — mock state cập nhật đúng field | FE |
| D5 | Bug nếu sửa sai: không lưu / sai field | Risk: R-SYS101-04 |
| D6 | Domino: không (chưa API) | — |

**Loại:** manual

---

## TM-01-02 — Validation field bắt buộc bỏ trống

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Bỏ trống 1 trong các field BB | FE |
| D2 | When — bấm Lưu | FE |
| D3 | Then — hiện lỗi validation, không lưu | FE |
| D5 | Bug nếu sửa sai: thiếu check BB | Risk: R-SYS101-04 |

**Loại:** manual

---

## TM-01-03 — NamTaiChinhBatDau chặn ngoài 1–12

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Nhập số ngoài khoảng 1–12 | FE |
| D2 | When — bấm Lưu | FE |
| D3 | Then — input chặn hoặc validation lỗi | FE |
| D5 | Bug nếu sửa sai: cho lưu số ngoài khoảng (regression SPEC §12 mục 1) | Risk: R-SYS101-03 |

**Loại:** manual

---

## TM-02-01 — Modal cảnh báo remap khi đổi Thông tư

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Form đang có `CheDoKeToan` = TT200 | FE |
| D2 | When — đổi sang TT99 | FE |
| D3 | Then — modal cảnh báo remap hiện (text tĩnh, không navigate) | FE |
| D5 | Bug nếu sửa sai: không hiện modal / navigate tới màn chưa tồn tại | Risk: R-SYS101-02 |

**Loại:** manual

---

## TM-04-01 — Hủy khôi phục form ban đầu

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đã sửa 1+ field trên form | FE |
| D2 | When — bấm Hủy | FE |
| D3 | Then — form trở về giá trị trước khi sửa | FE |
| D5 | Bug nếu sửa sai: không reset đúng | Risk: — |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-01/02/03, TM-02-01, TM-04-01 | Chưa có backend → chỉ verify render/form mock đúng SPEC |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có Java code cho màn này ở Phase 0/2.

---

Mẫu: [screens/fn-sys-101/test-case-catalog.md](./test-case-catalog.md)
