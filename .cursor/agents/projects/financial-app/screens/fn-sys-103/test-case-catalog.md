# fn-sys-103 — Test case catalog (agent)

> FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Lưu TK mặc định hợp lệ

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Chọn 1 TK có trong mock list | FE |
| D2 | When — bấm Lưu | FE |
| D3 | Then — mock state cập nhật TK mặc định | FE |
| D5 | Bug nếu sửa sai: không lưu / lưu TK không hợp lệ | Risk: R-SYS103-03 |
| D6 | Domino: không (chưa API) | — |

**Loại:** manual

---

## TM-02-01 — Navigate mở cấu hình chi tiết

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Màn `fn-sys-103` đã load | FE |
| D2 | When — bấm "Mở cấu hình chi tiết" | FE |
| D3 | Then — chuyển đúng route `fn-cf-101` | FE |
| D5 | Bug nếu sửa sai: link chết / sai route | Risk: R-SYS103-02 |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-01, TM-02-01 | Chưa có backend → chỉ verify render/form mock + navigate đúng SPEC |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có Java code cho màn này ở Phase 0/2.

---

Mẫu: [screens/fn-sys-103/test-case-catalog.md](./test-case-catalog.md)
