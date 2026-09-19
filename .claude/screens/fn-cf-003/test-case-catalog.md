# fn-cf-003 — Test case catalog (agent)

> FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Load màn mặc định RANGE_5Y đúng 5 cột năm

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock đủ 5 năm B03 (vd 2022–2026) | FE |
| D2 | When — mở màn `fn-cf-003` | FE |
| D3 | Then — bảng có đúng 5 cột năm, không phải 2 | FE |
| D4 | Then — line tiền cuối kỳ 5Y hiển thị đủ điểm | FE |
| D5 | Bug nếu sửa sai: rút gọn còn 2 cột — vi phạm SPEC §8.4 (quyết định G4) | Risk: R-CF003-03 (🔴) |
| D6 | Domino: không (chưa API) | — |

**Loại:** manual

---

## TM-03-01 — Xuất PDF luôn build FILING_2COL

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | UI đang hiển thị RANGE_5Y | FE |
| D2 | When — bấm Xuất PDF | FE |
| D3 | Then — file sinh ra ở định dạng FILING_2COL (Năm nay \| Năm trước) của `kyBaoCao` | FE |
| D4 | Then — **không** xuất nhầm bảng 5 cột năm | FE |
| D5 | Bug nếu sửa sai: xuất theo view UI đang hiển thị thay vì luôn 2 cột | Risk: R-CF003-04 (🔴) |
| D6 | Domino: không | — |

**Loại:** manual

---

## TM-05-01 — Badge "Thiếu" khi thiếu năm trong dải 5Y

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock thiếu dữ liệu năm 2023 | FE |
| D2 | When — mở RANGE_5Y | FE |
| D3 | Then — cột 2023 trống + badge "Thiếu B03 năm 2023" | FE |
| D5 | Bug nếu sửa sai: ẩn hẳn cột hoặc không có badge | Risk: R-CF003-02 |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-01, TM-03-01, TM-05-01 | Chưa có backend → chỉ verify render/mock đúng SPEC + đúng quyết định G4 dual view |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có Java code cho màn này ở Phase 0/2.

---

Mẫu: [screens/fn-cf-003/test-case-catalog.md](./test-case-catalog.md)
