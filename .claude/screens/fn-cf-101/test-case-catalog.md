# fn-cf-101 — Test case catalog (agent)

> FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-05-01 — Lưu tài khoản mới hợp lệ

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Form điền đủ trường bắt buộc (SPEC §5) | FE |
| D2 | When — bấm Lưu | FE |
| D3 | Then — dòng mới xuất hiện trong danh sách tài khoản | FE |
| D4 | Then — mock `fn-cf-001` (nếu đối chiếu thủ công) sẽ có tab tương ứng | FE |
| D5 | Bug nếu sửa sai: không thêm dòng / sai field | Risk: R-CF101-02 |
| D6 | Domino: không (chưa API) | — |

**Loại:** manual

---

## TM-05-02 — Validation số TK trùng

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Số TK nhập trùng với 1 dòng đã có | FE |
| D2 | When — bấm Lưu | FE |
| D3 | Then — hiện lỗi validation, không thêm dòng trùng | FE |
| D5 | Bug nếu sửa sai: thiếu check trùng | Risk: — |

**Loại:** manual

---

## TM-03-01 — Xóa liên kết có confirm

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Danh sách có ≥1 tài khoản | FE |
| D2 | When — bấm Xóa → Confirm modal | FE |
| D3 | Then — dòng biến mất khỏi danh sách | FE |
| D5 | Bug nếu sửa sai: không hỏi confirm, xóa nhầm | Risk: R-CF101-02 |

**Loại:** manual

---

## TM-05-03 — Mặc định TenChuTK = tên doanh nghiệp

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mở form Thêm tài khoản mới | FE |
| D2 | When — form mở | FE |
| D3 | Then — `TenChuTK` prefill sẵn tên DN (mock), input vẫn cho phép sửa | FE |
| D5 | Bug nếu sửa sai: để trống, bắt gõ tay mỗi lần (regression theo SPEC §12 mục 3) | Risk: R-CF101-03 |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-05-01/02/03, TM-03-01, TM-04-01 | Chưa có backend → chỉ verify render/CRUD mock đúng SPEC |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có Java code cho màn này ở Phase 0/2.

---

Mẫu: [screens/fn-cf-101/test-case-catalog.md](./test-case-catalog.md)
