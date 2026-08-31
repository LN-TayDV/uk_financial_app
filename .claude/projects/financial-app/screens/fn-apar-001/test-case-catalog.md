# fn-apar-001 — Test case catalog (agent)

> **Toàn bộ test case nằm ở đây** — FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Load màn hiển thị đủ field theo SPEC §5

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock đủ field theo BA §2.1 | FE |
| D2 | When — mở màn `fn-apar-001` | FE |
| D3 | Then — đủ field/control theo SPEC §5, đúng nhãn VN | FE |
| D4 | Bug nếu sửa sai: thiếu field / sai label | Risk: R-FN-APAR-001-01 |
| D5 | Domino: không có (chưa API) | — |

**Loại:** manual

---

## TM-01-02 — AR khớp `data004.a.vm.ts`

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | AR mock 5 dòng, tổng 50 tỷ ₫ | FE |
| D2 | When — mở màn, xem Grid aging | FE |
| D3 | Then — Σ 5 bucket = 50 tỷ ₫ (±0₫), dpd/bucket đúng §2.2 business-analysis.md | FE |
| D4 | Bug nếu sửa sai: số liệu lệch nguồn `data004` | Risk: R-FN-APAR-001-02 |

**Loại:** manual

---

## TM-02-01 — Chip bucket lọc đúng

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Grid aging đủ 5 bucket | FE |
| D2 | When — bấm chip `>90` | FE |
| D3 | Then — chỉ còn dòng INV-AR-2026-075 (PD90P) | FE |
| D4 | Bug nếu sửa sai: filter sai/không lọc | Risk: R-FN-APAR-001-06 |

**Loại:** manual

---

## TM-05-01 — Điều hướng DATA-04/CF-02 thật

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đang mở màn | FE |
| D2 | When — bấm "Mở nguồn dữ liệu" / "→ CF-02 thu" | FE |
| D3 | Then — `navigateToScreenId('DATA004_A')`/`'CF002_A'` gọi đúng | FE |
| D4 | Bug nếu sửa sai: điều hướng sai/no-op | Risk: R-FN-APAR-001-01 |

**Loại:** manual

---

## TM-07-01 — Empty state đúng copy

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock rỗng | FE |
| D2 | When — mở màn | FE |
| D3 | Then — hiện đúng copy SPEC §10 | FE |
| D4 | Bug nếu sửa sai: copy khác SPEC hoặc thiếu link | Risk: R-FN-APAR-001-01 |

**Loại:** manual

---

## UAT tối thiểu tham chiếu SPEC §11

UAT IDs: UAT-APAR01-01…06 — xem đầy đủ Given/When/Then tại [business-analysis.md §8](./business-analysis.md).

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có `*Test.java` cho màn này ở Phase 0/2 vì không có Java code (chỉ Vue/TS mock).
