# fn-apar-003 — Test case catalog (agent)

> **Toàn bộ test case nằm ở đây** — FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Load màn hiển thị đủ field

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock đủ field theo BA §2.1 | FE |
| D2 | When — mở màn `fn-apar-003` | FE |
| D3 | Then — 4 KPI card + bảng 8 quý, đúng nhãn VN | FE |
| D4 | Bug nếu sửa sai: thiếu field / sai label | Risk: R-FN-APAR-003-01 |
| D5 | Domino: không có (chưa API) | — |

**Loại:** manual

---

## TM-01-02 — Tồn kho/GVHB khớp `data002.a.vm.ts`

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | 2 kỳ thật trong mock apar003 | FE |
| D2 | When — mở màn, xem KPI kỳ 2026-Q2 | FE |
| D3 | Then — Tồn kho=40 tỷ, GVHB=210 tỷ (±0₫), khớp `data002.a.vm.ts` sau khi thêm field | FE |
| D4 | Bug nếu sửa sai: số liệu lệch nguồn `data002` | Risk: R-FN-APAR-003-02 |

**Loại:** manual

---

## TM-01-03 — KPI hiện tại đúng công thức

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Tồn kho BQ = (40+38)/2 = 39 tỷ, GVHB = 210 tỷ | FE |
| D2 | When — xem KPI strip | FE |
| D3 | Then — Vòng quay = 5,38x, DIO = 16,9 ngày (39/210×91), ΔQoQ = +5,3% | FE |
| D4 | Bug nếu sửa sai: sai công thức §2.3 BA | Risk: R-FN-APAR-003-01 |

**Loại:** manual

---

## TM-02-01 — Badge "Minh hoạ" phân biệt đúng

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Bảng 8 dòng (6 minh hoạ + 2 thật) | FE |
| D2 | When — xem bảng xu hướng | FE |
| D3 | Then — chỉ 2026-Q1/Q2 không có badge, 6 dòng 2024-Q3→2025-Q4 có badge "Minh hoạ" | FE |
| D4 | Bug nếu sửa sai: không phân biệt được, hoặc gắn badge sai dòng | Risk: R-FN-APAR-003-06 |

**Loại:** manual

---

## TM-05-01 — Điều hướng DATA-02/APAR-01 thật

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đang mở màn | FE |
| D2 | When — bấm "Mở nguồn dữ liệu" / "→ Xem CCC ở APAR-01" | FE |
| D3 | Then — `navigateToScreenId('DATA002_A')`/`'APAR001_A'` gọi đúng | FE |
| D4 | Bug nếu sửa sai: điều hướng sai/no-op | Risk: R-FN-APAR-003-01 |

**Loại:** manual

---

## TM-06-01/02/03 — Regression 3 màn khác (⚠️ bắt buộc)

**Loại TM:** `baseline` (regression, không phải test mới)

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | `data002.a.vm.ts`/`data102.a.vm.ts`/`apar001.a.vm.ts` đã sửa | FE |
| D2 | When — mở lần lượt `fn-data-002`, `fn-data-102`, `fn-apar-001` | FE |
| D3 | Then — cả 3 màn render đúng như trước (field/dòng cũ còn nguyên) + field/dòng mới xuất hiện đúng; `apar001` CCC = "32,9 ngày" | FE |
| D4 | Bug nếu sửa sai: field cũ mất, layout vỡ, hoặc CCC tính sai | Risk: R-FN-APAR-003-03, -04 |
| D5 | Domino: đây LÀ bài test domino — nếu 1 trong 3 màn fail, toàn bộ task fail | — |

**Loại:** manual — **KHÔNG được bỏ qua**, đây là điểm khác biệt lớn nhất so với mọi coder-map khác của module APAR/DATA.

---

## TM-07-01 — Empty state đúng copy

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock rỗng | FE |
| D2 | When — mở màn | FE |
| D3 | Then — hiện đúng copy business-analysis.md §2.6 | FE |
| D4 | Bug nếu sửa sai: copy khác hoặc thiếu link | Risk: R-FN-APAR-003-01 |

**Loại:** manual

---

## TM-07-02 — GVHB=0 không crash

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Kỳ giả lập GVHB=0 | FE |
| D2 | When — xem KPI | FE |
| D3 | Then — Vòng quay/DIO hiện "—", không `Infinity`/`NaN`/crash | FE |
| D4 | Bug nếu sửa sai: chia cho 0 không được guard | Risk: R-FN-APAR-003-01 |

**Loại:** manual

---

## UAT tối thiểu tham chiếu business-analysis.md §8

UAT IDs: UAT-APAR03-01…06 — xem đầy đủ Given/When/Then tại [business-analysis.md §8](./business-analysis.md).

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có `*Test.java` cho màn này ở Phase 0/2 vì không có Java code (chỉ Vue/TS mock).
