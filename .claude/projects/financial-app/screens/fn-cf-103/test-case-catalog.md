# fn-cf-103 — Test case catalog (agent)

> FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-02-01 — Thêm 1 TCTD mới qua modal

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Danh sách TCTD mock có sẵn N dòng | FE |
| D2 | When — bấm Thêm TCTD, modal mở, điền tên + tick Forward/Swap, bấm Lưu | FE |
| D3 | Then — danh sách có N+1 dòng, dòng mới đúng dữ liệu đã điền | FE |
| D4 | Then — modal đóng lại sau khi lưu | FE |
| D5 | Bug nếu sửa sai: modal không tồn tại/không mở (gap thiết kế đã ghi ở SPEC §12 mục 2) | Risk: R-CF103-02 (🔴) |
| D6 | Domino: không (chưa API) | — |

**Loại:** manual

---

## TM-04-01 — Lưu biên độ giao dịch

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Biên độ mặc định ±5% | FE |
| D2 | When — đổi thành ±3%, bấm Lưu | FE |
| D3 | Then — giá trị state cập nhật thành ±3% | FE |
| D5 | Bug nếu sửa sai: không lưu, hoặc reset về mặc định | Risk: — |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-02-01, TM-04-01 | Chưa có backend → chỉ verify render/CRUD mock đúng SPEC, đặc biệt modal Thêm/Sửa phải thật sự tồn tại |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có Java code cho màn này ở Phase 0/2.

---

Mẫu: [screens/fn-cf-103/test-case-catalog.md](./test-case-catalog.md)
