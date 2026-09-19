# fn-form-001 — Test case catalog (agent)

> **Toàn bộ test case nằm ở đây** — FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0/2:** điền catalog — **cấm** tạo `*Test.java` trong codebase (chưa có BE để test).

---

## TM-01-01 — Load màn hiển thị đủ catalog 39 công thức

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Catalog 39 công thức theo BA §2.1 | FE |
| D2 | When — mở màn `fn-form-001` | FE |
| D3 | Then — Grid đủ cột, mặc định chọn #30 | FE |
| D4 | Bug nếu sửa sai: thiếu công thức / sai cột | Risk: R-FN-FORM-001-02 |

**Loại:** manual

---

## TM-05-01 — Tính thử #30 Dupont ROE ra đúng số

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Số DATA-02 2026-Q2: LNST=45B, DT=300B, TS=420B, VCSH=200B | FE |
| D2 | When — chọn #30, bấm Tính thử | FE |
| D3 | Then — ROE = 22.5%, khớp #24 ROE trực tiếp (LNST/VCSH) | FE |
| D4 | Bug nếu sửa sai: số liệu lệch `data002.a.vm.ts` | Risk: R-FN-FORM-001-03 |

**Loại:** manual

---

## TM-05-02 — Tính thử công thức chưa hỗ trợ báo đúng thông báo

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Chọn #88 WACC (không có `compute`) | FE |
| D2 | When — bấm Tính thử | FE |
| D3 | Then — hiện "Chưa hỗ trợ Tính thử…" | FE |
| D4 | Bug nếu sửa sai: hiện số giả không nguồn | Risk: R-FN-FORM-001-02 |

**Loại:** manual

---

## TM-07-01 — Empty state tìm kiếm đúng copy

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Gõ từ khóa không khớp | FE |
| D2 | When — filtered rỗng | FE |
| D3 | Then — "Không tìm thấy công thức." | FE |
| D4 | Bug nếu sửa sai: copy khác SPEC §10 | Risk: R-FN-FORM-001-01 |

**Loại:** manual

---

## UAT tối thiểu tham chiếu SPEC §11

UAT IDs: UAT-FORM01-01, UAT-FORM01-02, UAT-FORM01-03 — xem đầy đủ Given/When/Then tại
[business-analysis.md §8](./business-analysis.md).

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có `*Test.java` cho màn này (chỉ Vue/TS mock).

---

Mẫu: [screens/fn-form-001/test-case-catalog.md](./test-case-catalog.md)
