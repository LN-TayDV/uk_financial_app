# fn-sys-104 — Test case catalog (agent)

> FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Sửa quyền vai trò khác QTV

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Ma trận hiển thị đủ 8 dòng module | FE |
| D2 | When — đổi ô của KTT/CFO/GD | FE |
| D3 | Then — ô cập nhật đúng giá trị mới | FE |
| D5 | Bug nếu sửa sai: không cập nhật / sai vai trò | Risk: — |

**Loại:** manual

---

## TM-01-02 — Chặn thu hẹp quyền QTV

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Ô QTV đang ở "Cấu hình" | FE |
| D2 | When — thử đổi sang "Xem"/"Không" | FE |
| D3 | Then — chặn thay đổi, hiện lỗi "Không thể thu hẹp QTV" | FE |
| D5 | Bug nếu sửa sai: cho thu hẹp QTV (vi phạm rule cứng SPEC §8 mục 1) | Risk: R-SYS104-02 |

**Loại:** manual

---

## TM-02-01 — Lưu ma trận hợp lệ

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Ma trận không vi phạm rule QTV | FE |
| D2 | When — bấm Lưu | FE |
| D3 | Then — mock state cập nhật đúng ma trận | FE |
| D5 | Bug nếu sửa sai: không lưu / lưu sai | Risk: — |

**Loại:** manual

---

## TM-03-01 — Khôi phục mặc định (factory reset)

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Ma trận đã bị sửa khác default | FE |
| D2 | When — bấm Khôi phục mặc định | FE |
| D3 | Then — ma trận reset đúng về factory (SPEC §5 + APAR §12 mục 2) | FE |
| D5 | Bug nếu sửa sai: nút chết / reset thiếu dòng | Risk: R-SYS104-03, R-SYS104-04 |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-01/02, TM-02-01, TM-03-01 | Chưa có backend → chỉ verify render/ma trận mock đúng SPEC |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có Java code cho màn này ở Phase 0/2.

---

Mẫu: [screens/fn-sys-104/test-case-catalog.md](./test-case-catalog.md)
