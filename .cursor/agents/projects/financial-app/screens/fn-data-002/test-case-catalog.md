# fn-data-002 — Test case catalog (agent)

> **Toàn bộ test case nằm ở đây** — FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase (đúng theo luật cứng, và càng đúng ở đây vì chưa có BE để test).

---

## TM-01-01 — Load màn hiển thị đủ field theo SPEC §5

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock đủ field theo BA §2.1 | FE |
| D2 | When — mở màn `fn-data-002` | FE |
| D3 | Then — đủ field/control theo SPEC §5, đúng nhãn VN | FE |
| D4 | Bug nếu sửa sai: thiếu field / sai label | Risk: R-FN-DATA-002-01 |
| D5 | Domino: không có (chưa API) | — |

**Loại:** manual (chưa có harness FE unit test riêng cho ScreenModel ở dự án này ngoài `runScreenModelLifecycle`)

---

## TM-05-01 — Action chính xử lý đúng mock

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đang mở màn với mock đủ dữ liệu | FE |
| D2 | When — bấm nút hành động chính (BA §2.3) | FE |
| D3 | Then — state cập nhật đúng theo field mock | FE |
| D4 | Bug nếu sửa sai: field sai/không cập nhật | Risk: R-FN-DATA-002-03 |

**Loại:** manual

---

## TM-07-01 — Empty state đúng copy

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock rỗng | FE |
| D2 | When — mở màn | FE |
| D3 | Then — hiện đúng copy SPEC §10 | FE |
| D4 | Bug nếu sửa sai: copy khác SPEC hoặc thiếu link | Risk: R-FN-DATA-002-02 |

**Loại:** manual

---

## UAT tối thiểu tham chiếu SPEC §11

UAT IDs: UAT-DATA02-01, UAT-DATA02-02, UAT-DATA02-03, UAT-DATA02-04 — xem đầy đủ Given/When/Then tại [business-analysis.md §8](./business-analysis.md).

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có `*Test.java` cho màn này ở Phase 0/2 vì không có Java code (chỉ Vue/TS mock).

---

Mẫu: [screens/fn-data-002/test-case-catalog.md](./test-case-catalog.md)
