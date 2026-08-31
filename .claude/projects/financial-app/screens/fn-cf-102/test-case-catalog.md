# fn-cf-102 — Test case catalog (agent)

> FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-04-01 — Chỉ 1 kịch bản mặc định tại một thời điểm

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock 2 kịch bản, dòng A đang `MacDinh=true` | FE |
| D2 | When — tick Mặc định dòng B, bấm Lưu | FE |
| D3 | Then — dòng A tự bỏ tick, chỉ dòng B còn `MacDinh=true` | FE |
| D4 | Then — `fn-cf-002` (nếu đối chiếu thủ công) sẽ prefill đúng kịch bản B | FE |
| D5 | Bug nếu sửa sai: cả A và B cùng mặc định — vi phạm SPEC §8 quy tắc 1 | Risk: R-CF102-03 (🔴) |
| D6 | Domino: không (chưa API) | — |

**Loại:** manual

---

## TM-04-02 — Validation thiếu ngưỡng an toàn

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Form để trống `NguongTienMatAnToan` | FE |
| D2 | When — bấm Lưu | FE |
| D3 | Then — validation lỗi, không lưu | FE |
| D5 | Bug nếu sửa sai: lưu với ngưỡng null/0 | Risk: — |

**Loại:** manual

---

## TM-01-01 — Field gợi ý Miller-Orr/Baumol hiển thị

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock có phương sai dòng tiền hàng ngày | FE |
| D2 | When — mở màn | FE |
| D3 | Then — 2 field readonly Miller-Orr/Baumol hiển thị cạnh ngưỡng CFO tự nhập | FE |
| D5 | Bug nếu sửa sai: thiếu field, hoặc Coder tự tính công thức thật thay vì mock | Risk: R-CF102-04 |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-04-01/02, TM-01-01, TM-02-01, TM-03-01 | Chưa có backend → chỉ verify render/CRUD mock đúng SPEC |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có Java code cho màn này ở Phase 0/2.

---

Mẫu: [screens/fn-cf-102/test-case-catalog.md](./test-case-catalog.md)
