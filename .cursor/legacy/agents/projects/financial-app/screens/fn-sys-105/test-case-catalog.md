# fn-sys-105 — Test case catalog (agent)

> FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Đổi kỳ hợp lệ

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | `periodSpine` mock có ≥ 2 kỳ | FE |
| D2 | When — chọn kỳ khác từ dropdown | FE |
| D3 | Then — `kyHienTai` cập nhật đúng | FE |
| D5 | Bug nếu sửa sai: cho chọn kỳ ngoài spine | Risk: R-SYS105-03 |
| D6 | Domino: không (chưa API, chưa nối HOME/CFO) | — |

**Loại:** manual

---

## TM-01-02 — Badge trạng thái dữ liệu

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Kỳ mock được gắn cờ "Thiếu" | FE |
| D2 | When — xem badge | FE |
| D3 | Then — badge hiện đúng *"Thiếu"* | FE |
| D5 | Bug nếu sửa sai: badge sai màu/label | Risk: — |

**Loại:** manual

---

## TM-02-01 — Nhập hạn nộp BCTC

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Field optional, có thể để trống | FE |
| D2 | When — nhập ngày hợp lệ hoặc để trống | FE |
| D3 | Then — validate đúng, không bắt buộc | FE |
| D5 | Bug nếu sửa sai: bắt buộc nhập hoặc validate sai định dạng | Risk: — |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-01/02, TM-02-01 | Chưa có backend → chỉ verify render/form mock đúng SPEC |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có Java code cho màn này ở Phase 0/2.

---

Mẫu: [screens/fn-sys-105/test-case-catalog.md](./test-case-catalog.md)
