# fn-gov-001 — Test case catalog (agent)

> **Toàn bộ test case nằm ở đây** — FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase (đúng theo luật cứng, và càng đúng ở đây vì chưa có BE để test).

---

## TM-01-01 — Load màn, checklist/badge đúng theo kỳ mặc định

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock `periodMatrix` 10 kỳ, `selectedPeriodId` mặc định `2026-Q2` (packStatus Đủ) | FE |
| D2 | When — mở màn `fn-gov-001` | FE |
| D3 | Then — 4 checkbox checklist đều check, badge "Nháp", nút "Chốt số kỳ" không disable | FE |
| D4 | Bug nếu sửa sai: checklist/badge lệch kỳ mặc định | Risk: R-GOV001-01 |
| D5 | Domino: không có (chưa API) | — |

**Loại:** manual

---

## TM-02-01 — Đổi kỳ chốt re-tính checklist

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đang ở kỳ `2026-Q2` | FE |
| D2 | When — đổi dropdown sang `2026-Q1` (BCTC Thiếu) | FE |
| D3 | Then — checklist "BCTC đủ Dupont/Z" unchecked, nút Chốt disable + tooltip | FE |
| D4 | Bug nếu sửa sai: giữ checklist kỳ cũ (thiếu reactive theo `selectedPeriodId`) | Risk: R-GOV001-03 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-03-01 — Block chốt kỳ Thiếu dữ liệu

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Kỳ `2026-Q1` (packStatus Thiếu) đang chọn | FE |
| D2 | When — bấm "Chốt số kỳ" (dù đã disable, thử gọi method trực tiếp) | FE |
| D3 | Then — `certifySingle()` return sớm, không tạo CERT, không đổi badge | FE |
| D4 | Bug nếu sửa sai: tạo CERT cho kỳ chưa đủ dữ liệu — vi phạm SPEC §8 rule 2 | Risk: R-GOV001-03 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-03-02 — Confirm dialog khi chốt kỳ Stale

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Kỳ `2025-Q2` (NH Stale, packStatus Warn) đang chọn | FE |
| D2 | When — bấm "Chốt số kỳ" | FE |
| D3 | Then — hiện dialog confirm "Một số nguồn đã cũ. Vẫn chốt?" trước khi tạo CERT | FE |
| D4 | Bug nếu sửa sai: chốt thẳng, không hỏi xác nhận | Risk: R-GOV001-03 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-04-01 — Không cho xác nhận Mở lại khi lý do rỗng

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Kỳ `2025-Q4` đã "Đã chốt", panel Mở lại đang mở | FE |
| D2 | When — để trống textarea lý do, bấm "Xác nhận mở lại" | FE |
| D3 | Then — nút xác nhận vẫn disable / `confirmReopenSingle()` return sớm, badge không đổi | FE |
| D4 | Bug nếu sửa sai: cho mở lại không cần lý do — vi phạm SPEC §5 `LyDoMoLai` bắt buộc | Risk: R-GOV001-04 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-05-02 — Ma trận wizard nhận diện đúng kỳ Trống

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Wizard bước 2, dải bao gồm `2024-Q3` (Trống, khớp gap `fn-data-001`) | FE |
| D2 | When — xem ma trận | FE |
| D3 | Then — hàng `2024-Q3` có packStatus "Thiếu", action "Bỏ qua", checkbox include disabled | FE |
| D4 | Bug nếu sửa sai: cho tick include kỳ không có dữ liệu | Risk: R-GOV001-02 |
| D5 | Domino: lệch với `fn-data-001` tab "Lịch sử đa kỳ" | Đối chiếu thủ công |

**Loại:** manual

---

## TM-06-01 — Bulk certify partial success không rollback

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Wizard bước 3, dải 8Q, AcceptStale=true, 1 kỳ (`2025-Q4`) được mock cố định lỗi | FE |
| D2 | When — bấm "Chốt hàng loạt" | FE |
| D3 | Then — các kỳ khác vẫn có CERT mới; `2025-Q4` nằm trong danh sách lỗi; dialog "{n} kỳ đã chốt · {m} lỗi" | FE |
| D4 | Bug nếu sửa sai: rollback toàn bộ khi có 1 kỳ lỗi — vi phạm SPEC §8 rule 4 | Risk: R-GOV001-05 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-01, TM-02-01, TM-03-*, TM-04-*, TM-05-*, TM-06-01, TM-07-01 | Chưa có backend thật → không có gì để unit-test theo nghĩa nghiệp vụ; chỉ verify render/mock đúng SPEC bằng quan sát thủ công hoặc `runScreenModelLifecycle()` nếu Coder chọn viết lifecycle spy |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có `*Test.java` cho màn này ở Phase 0/2 vì không có Java code (chỉ Vue/TS mock).

---

Mẫu: [screens/fn-gov-001/test-case-catalog.md](./test-case-catalog.md)
