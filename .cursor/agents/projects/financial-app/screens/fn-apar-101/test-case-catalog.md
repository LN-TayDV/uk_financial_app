# fn-apar-101 — Test case catalog (agent)

> **Toàn bộ test case nằm ở đây** — FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Load màn hiển thị đủ field theo SPEC §5

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock đủ field theo BA §2.1 | FE |
| D2 | When — mở màn `fn-apar-101` | FE |
| D3 | Then — đủ field/control theo SPEC §5, đúng nhãn VN | FE |
| D4 | Bug nếu sửa sai: thiếu field / sai label | Risk: R-FN-APAR-101-01 |

**Loại:** manual

---

## TM-01-02 — Tên đối tác khớp `data004.a.vm.ts`

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | 9 đối tác mock (5 KH + 4 NCC) | FE |
| D2 | When — mở màn, xem grid | FE |
| D3 | Then — tên khớp chính xác chuỗi ký tự với `AR_INVOICES`/`AP_INVOICES` trong `data004.a.vm.ts` | FE |
| D4 | Bug nếu sửa sai: tên lệch → phá đối chiếu chéo | Risk: R-FN-APAR-101-02 |

**Loại:** manual

---

## TM-02-01 — Tab switch không hiện cùng lúc

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đang ở tab "Hạn mức đối tác" | FE |
| D2 | When — bấm tab "Chuẩn aging (readonly)" | FE |
| D3 | Then — chỉ 1 panel hiện tại một thời điểm | FE |
| D4 | Bug nếu sửa sai: cả 2 panel hiện cùng lúc (bug "Tier 0") | Risk: R-FN-APAR-101-03 |

**Loại:** manual

---

## TM-05-01 — CRUD Sửa/Lưu/Thêm hoạt động đúng

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Chọn 1 dòng đối tác | FE |
| D2 | When — bấm "Sửa", đổi Hạn mức, bấm "Lưu" | FE |
| D3 | Then — grid cập nhật đúng giá trị mới | FE |
| D4 | Bug nếu sửa sai: field sai/không cập nhật | Risk: R-FN-APAR-101-04 |

**Loại:** manual

---

## TM-07-01 — Empty state đúng copy

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock rỗng | FE |
| D2 | When — mở màn | FE |
| D3 | Then — hiện đúng copy SPEC §10 | FE |
| D4 | Bug nếu sửa sai: copy khác SPEC hoặc thiếu link | Risk: R-FN-APAR-101-01 |

**Loại:** manual

---

## UAT tối thiểu tham chiếu SPEC §11

UAT IDs: UAT-SETAPAR01-01…03 — xem đầy đủ Given/When/Then tại [business-analysis.md §8](./business-analysis.md).

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có `*Test.java` cho màn này ở Phase 0/2 vì không có Java code (chỉ Vue/TS mock).
