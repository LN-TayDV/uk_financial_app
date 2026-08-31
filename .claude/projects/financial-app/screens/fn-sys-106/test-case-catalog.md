# fn-sys-106 — Test case catalog (agent)

> FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — 3 label MVP-lock giữ readonly

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Màn hiển thị `NgonNgu`/`DinhDangNgay`/`DinhDangTien` | FE |
| D2 | When — quan sát render | FE |
| D3 | Then — cả 3 là label/text, không có input hay handler onChange | FE |
| D5 | Bug nếu sửa sai: dựng thành input cho phép sửa (vi phạm MVP lock) | Risk: R-SYS106-02 |
| D6 | Domino: không (chưa API) | — |

**Loại:** manual

---

## TM-02-01 — Mặc định đơn vị tiền = VND

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Load màn lần đầu, chưa lưu gì | FE |
| D2 | When — xem dropdown `DonViTienMacDinh` | FE |
| D3 | Then — giá trị mặc định là VND | FE |
| D5 | Bug nếu sửa sai: mặc định trống hoặc sai đơn vị | Risk: R-SYS106-03 |

**Loại:** manual

---

## TM-02-02 — Lưu đơn vị tiền đã đổi

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đổi dropdown sang đơn vị khác VND (nếu mock có option) | FE |
| D2 | When — bấm Lưu | FE |
| D3 | Then — mock state cập nhật đúng lựa chọn mới | FE |
| D5 | Bug nếu sửa sai: không lưu / lưu sai | Risk: — |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-01, TM-02-01/02 | Chưa có backend → chỉ verify render/form mock đúng SPEC |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có Java code cho màn này ở Phase 0/2.

---

Mẫu: [screens/fn-sys-106/test-case-catalog.md](./test-case-catalog.md)
