# fn-cfo-010 — Test case catalog (agent)

> **Toàn bộ test case nằm ở đây** — FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Load màn hiển thị đủ field

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock đủ field theo BA §2.1 | FE |
| D2 | When — mở màn `fn-cfo-010` | FE |
| D3 | Then — 4 KPI card + bảng roll-forward 8 quý, đúng nhãn VN | FE |
| D4 | Bug nếu sửa sai: thiếu field / sai label | Risk: R-FN-CFO-010-01 |

**Loại:** manual

---

## TM-01-02 — Net PP&E/CAPEX khớp `data002.a.vm.ts`

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | 2 kỳ thật trong mock cfo010 | FE |
| D2 | When — mở màn, xem KPI kỳ 2026-Q2 | FE |
| D3 | Then — Net PP&E=140 tỷ, CAPEX=8,0 tỷ (±0₫), khớp `data002.a.vm.ts` sau khi thêm field | FE |
| D4 | Bug nếu sửa sai: số liệu lệch nguồn `data002` | Risk: R-FN-CFO-010-02 |

**Loại:** manual

---

## TM-02-01 — Roll-forward đúng công thức cho cả 8 dòng

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Bảng 8 dòng, mỗi dòng có Nguyên giá mở/CAPEX/đóng, Hao mòn LK mở/Khấu hao/đóng | FE |
| D2 | When — xem từng dòng bảng | FE |
| D3 | Then — Đóng(NG)=Mở(NG)+CAPEX; Đóng(HMLK)=Mở(HMLK)+Khấu hao; Net=Đóng(NG)−Đóng(HMLK) — đúng cho **cả 8 dòng**, không chỉ 2 dòng thật | FE |
| D4 | Bug nếu sửa sai: 1 dòng bất kỳ lệch công thức | Risk: R-FN-CFO-010-03 |

**Loại:** manual

---

## TM-05-01 — Điều hướng DATA-02/CFO-04 thật

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đang mở màn | FE |
| D2 | When — bấm "Mở nguồn dữ liệu" / "→ Thuê vs Mua tài sản mới" | FE |
| D3 | Then — `navigateToScreenId('DATA002_A')`/`'CFO004_A'` gọi đúng | FE |
| D4 | Bug nếu sửa sai: điều hướng sai/no-op | Risk: R-FN-CFO-010-01 |

**Loại:** manual

---

## TM-06-02/03 — Regression EBIT/LNST/CF đầu tư KHÔNG đổi (⚠️ rủi ro cao nhất task này)

**Loại TM:** `baseline` (regression)

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | `data002.a.vm.ts` B02/B03 đã thêm dòng memo | FE |
| D2 | When — mở `fn-data-002`, xem tab B02 (KQHĐ) và B03 (LCTT) | FE |
| D3 | Then — EBIT=60 tỷ (Q2)/57 tỷ (Q1), LNST=45 tỷ (Q2)/42,75 tỷ (Q1), tổng dòng `II.`=-8 tỷ (Q2)/-7,5 tỷ (Q1) — **giống hệt giá trị trước khi sửa**; đồng thời có thêm 2 dòng memo mới | FE |
| D4 | Bug nếu sửa sai: bất kỳ subtotal nào ở trên bị đổi | Risk: R-FN-CFO-010-04 |
| D5 | Domino: nếu fail, mọi màn dùng `EBIT`/`LNST` (Dupont, Z-Score...) sẽ sai theo | — |

**Loại:** manual — **KHÔNG được bỏ qua**, đây là rủi ro nghiêm trọng nhất của task này.

---

## TM-06-05 — `cfo004.a.vm.ts` không bị sửa

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Task hoàn tất | FE |
| D2 | When — chạy `git diff --stat` | FE |
| D3 | Then — `cfo004.a.vm.ts`/`index.vue` KHÔNG xuất hiện trong danh sách file thay đổi | FE |
| D4 | Bug nếu sửa sai: file bị sửa ngoài phạm vi đã duyệt | Risk: R-FN-CFO-010-06 |

**Loại:** manual (git check, không phải render)

---

## TM-07-01 — Empty state đúng copy

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock rỗng | FE |
| D2 | When — mở màn | FE |
| D3 | Then — hiện đúng copy business-analysis.md §2.6 | FE |
| D4 | Bug nếu sửa sai: copy khác hoặc thiếu link | Risk: R-FN-CFO-010-01 |

**Loại:** manual

---

## TM-07-02 — Nguyên giá=0 không crash

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Kỳ giả lập Nguyên giá=0 | FE |
| D2 | When — xem % đã khấu hao | FE |
| D3 | Then — hiện "—", không `Infinity`/`NaN`/crash | FE |
| D4 | Bug nếu sửa sai: chia cho 0 không được guard | Risk: R-FN-CFO-010-01 |

**Loại:** manual

---

## UAT tối thiểu tham chiếu business-analysis.md §8

UAT IDs: UAT-CFO10-01…06 — xem đầy đủ Given/When/Then tại [business-analysis.md §8](./business-analysis.md).

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có `*Test.java` cho màn này ở Phase 0/2 vì không có Java code (chỉ Vue/TS mock).
