# fn-apar-002 — Test case catalog (agent)

> **Toàn bộ test case nằm ở đây** — FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Load màn hiển thị đủ field theo SPEC §5

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock đủ field theo BA §2.1 | FE |
| D2 | When — mở màn `fn-apar-002` | FE |
| D3 | Then — đủ field/control theo SPEC §5, đúng nhãn VN | FE |
| D4 | Bug nếu sửa sai: thiếu field / sai label | Risk: R-FN-APAR-002-01 |

**Loại:** manual

---

## TM-01-02 — AP khớp `data004.a.vm.ts`

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | AP mock 4 dòng, tổng 45 tỷ ₫ | FE |
| D2 | When — mở màn, xem Grid aging AP | FE |
| D3 | Then — Σ 5 bucket = 45 tỷ ₫ (±0₫), dpd/bucket đúng §2.2 business-analysis.md | FE |
| D4 | Bug nếu sửa sai: số liệu lệch nguồn `data004` | Risk: R-FN-APAR-002-02 |

**Loại:** manual

---

## TM-01-04 — Tiết kiệm CK sớm đúng theo `fn-apar-101`

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | %CK sớm: 2%/1,5%/1%/0% theo 4 NCC | FE |
| D2 | When — mở màn | FE |
| D3 | Then — Tổng tiết kiệm CK sớm = 630.000.000₫ | FE |
| D4 | Bug nếu sửa sai: % không khớp `fn-apar-101` | Risk: R-FN-APAR-002-03 |

**Loại:** manual

---

## TM-02-01 — Chip bucket lọc đúng

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Grid aging AP đủ 4 bucket có dữ liệu | FE |
| D2 | When — bấm chip `>90` | FE |
| D3 | Then — chỉ còn dòng INV-AP-2026-140 (PD90P) | FE |
| D4 | Bug nếu sửa sai: filter sai/không lọc | Risk: R-FN-APAR-002-05 |

**Loại:** manual

---

## TM-05-01 — Điều hướng DATA-04/CF-02 thật

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đang mở màn | FE |
| D2 | When — bấm "Mở DATA" / "Đưa vào giả định CF-02" | FE |
| D3 | Then — `navigateToScreenId('DATA004_A')`/`'CF002_A'` gọi đúng | FE |
| D4 | Bug nếu sửa sai: điều hướng sai/no-op | Risk: R-FN-APAR-002-01 |

**Loại:** manual

---

## TM-07-01 — Empty state đúng copy

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock rỗng | FE |
| D2 | When — mở màn | FE |
| D3 | Then — hiện đúng copy SPEC §10 | FE |
| D4 | Bug nếu sửa sai: copy khác SPEC hoặc thiếu link | Risk: R-FN-APAR-002-01 |

**Loại:** manual

---

## UAT tối thiểu tham chiếu SPEC §11

UAT IDs: UAT-APAR02-01…05 — xem đầy đủ Given/When/Then tại [business-analysis.md §8](./business-analysis.md).

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có `*Test.java` cho màn này ở Phase 0/2 vì không có Java code (chỉ Vue/TS mock).
