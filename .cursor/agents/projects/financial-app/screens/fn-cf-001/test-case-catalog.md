# fn-cf-001 — Test case catalog (agent)

> **Toàn bộ test case nằm ở đây** — FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase (đúng theo luật cứng, và càng đúng ở đây vì chưa có BE để test).

---

## TM-01-01 — Load màn hiển thị đủ tab tài khoản + KPI

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock ≥2 tài khoản (VCB, TCB, Quỹ TM) trong VM | FE |
| D2 | When — mở màn `fn-cf-001` | FE |
| D3 | Then — đủ tab theo số tài khoản mock + tab "Tổng quan danh mục" + "+Thêm" | FE |
| D4 | Then — KPI "Tổng số dư khả dụng" = Σ số dư các TK (client tính, không phải BE) | FE |
| D5 | Bug nếu sửa sai: thiếu tab / tổng sai do quên cộng 1 TK | Risk: R-CF001-01 |
| D6 | Domino: không có (chưa API) | — |

**Loại:** manual (chưa có harness FE unit test riêng cho ScreenModel ở dự án này ngoài `runScreenModelLifecycle`)

---

## TM-02-01 — Đổi tab tài khoản filter đúng

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đang ở tab VCB | FE |
| D2 | When — click tab TCB | FE |
| D3 | Then — bảng giao dịch đổi sang dữ liệu mock của TCB | FE |
| D4 | Then — KPI riêng tab (nếu có) cập nhật đúng | FE |
| D5 | Bug nếu sửa sai: giữ nguyên data VCB cũ (thiếu reactive) | Risk: R-CF001-03 |
| D6 | Domino: không | — |

**Loại:** manual

---

## TM-07-01 — Empty state khi chưa có tài khoản

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock `accounts=[]` | FE |
| D2 | When — mở màn | FE |
| D3 | Then — hiện copy đúng SPEC §10: "Chưa liên kết tài khoản ngân hàng. [Cấu hình ngay]" | FE |
| D4 | Then — link trỏ sang `fn-cf-101` (SET-CF-01) | FE |
| D5 | Bug nếu sửa sai: copy khác SPEC hoặc link chết | Risk: R-CF001-02 |
| D6 | Domino: không | — |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-01, TM-02-01, TM-05-01, TM-07-01 | Chưa có backend thật → không có gì để unit-test theo nghĩa nghiệp vụ; chỉ verify render/mock đúng SPEC bằng quan sát thủ công hoặc `runScreenModelLifecycle()` nếu Coder chọn viết lifecycle spy |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có `*Test.java` cho màn này ở Phase 0/2 vì không có Java code (chỉ Vue/TS mock).

---

Mẫu: [screens/fn-cf-001/test-case-catalog.md](./test-case-catalog.md)
