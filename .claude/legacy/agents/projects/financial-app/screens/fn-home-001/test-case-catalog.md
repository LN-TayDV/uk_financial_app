# fn-home-001 — Test case catalog (agent)

> **Toàn bộ test case nằm ở đây** — FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase (đúng theo luật cứng, và càng
đúng ở đây vì chưa có BE để test).

---

## TM-01-01 — Load màn, số liệu khớp 5 VM nguồn

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock `home001.a.vm.ts` tái tạo từ `cf002`/`data001`/`cfo001`/`cfo002`/`gov001` `.vm.ts` | FE |
| D2 | When — mở màn `fn-home-001` | FE |
| D3 | Then — ROE 18,5%, Z-Score 2,71 (Cảnh báo), đáy CF 13 tuần 6,0 tỷ, sẵn sàng dữ liệu 63% | FE |
| D4 | Bug nếu sửa sai: số lệch so với VM nguồn thật | Risk: R-HOME001-01 |
| D5 | Domino: đối chiếu lại 5 file nguồn nếu số đổi | — |

**Loại:** manual

---

## TM-01-02 — Badge trạng thái chốt số khớp GOV-01

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | `gov001.a.vm.ts` `certifications['2026-Q2'].status` mặc định `'Nháp'` | FE |
| D2 | When — mở màn, xem header | FE |
| D3 | Then — badge "Trạng thái chốt số: Nháp", tone `neutral` | FE |
| D4 | Bug nếu sửa sai: badge hiện "Đã chốt" hoặc tone sai | Risk: R-HOME001-01 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-03-01 — R4 (APAR chưa bootstrap) không điều hướng

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | `priorities` mục `id='r4'` có `targetScreenId=undefined` | FE |
| D2 | When — bấm nút "Xử lý công nợ (APAR — chưa bootstrap)" | FE |
| D3 | Then — nút disabled, không gọi `navigateToScreenId`, không lỗi runtime | FE |
| D4 | Bug nếu sửa sai: gọi `navigateToScreenId(undefined)` → lỗi hoặc điều hướng sai màn | Risk: R-HOME001-03 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-03-02 — G0 (macro chưa bootstrap) không điều hướng

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | `priorities` mục `id='g0'` có `targetScreenId=undefined` | FE |
| D2 | When — bấm nút teaser G0 | FE |
| D3 | Then — nút disabled, không điều hướng | FE |
| D4 | Bug nếu sửa sai: điều hướng sai hoặc lỗi runtime | Risk: R-HOME001-03 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-02-01…04 — Operating Pulse điều hướng đúng màn nguồn

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | 4 thẻ Pulse: ROE→CFO001_A, Z-Score→CFO002_A, CF 13 tuần→CF002_A, sẵn sàng dữ liệu→DATA001_A | FE |
| D2 | When — bấm từng thẻ | FE |
| D3 | Then — `navigateToScreenId` gọi đúng screenId tương ứng | FE |
| D4 | Bug nếu sửa sai: trỏ nhầm screenId (VD ROE → CFO002_A) | Risk: R-HOME001-01 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-04-01 — Input Hub khớp đúng 4 pack thật DATA-01

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | `data001.a.vm.ts` `buildMatrix()` có đúng 4 pack: Dupont/Z-Score/TS RANGE/CF-02 | FE |
| D2 | When — xem section "Input Hub" | FE |
| D3 | Then — đúng 4 pack, không bịa thêm (VD không có "G1 Vĩ mô"/"G2 Ngành" như SPA gốc cũ) | FE |
| D4 | Bug nếu sửa sai: hiện pack không có nguồn thật | Risk: R-HOME001-04 |
| D5 | Domino: lệch với DATA-01 nếu `buildMatrix()` đổi | Đối chiếu thủ công |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-*, TM-02-*, TM-03-*, TM-04-*, TM-05-* | Chưa có backend thật cho HOME → không có gì để unit-test theo nghĩa nghiệp vụ; chỉ verify render/mock đúng SPEC + đối chiếu 5 VM nguồn bằng quan sát thủ công hoặc `runScreenModelLifecycle()`/`createScreenModelLifecycleSpy()` nếu Coder viết lifecycle spy |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có `*Test.java` cho màn này ở Phase 0/2 vì không có Java code (chỉ Vue/TS mock).

---

Mẫu: [screens/fn-home-001/test-case-catalog.md](./test-case-catalog.md)
