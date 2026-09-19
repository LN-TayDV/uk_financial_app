# fn-cf-004 — Test case catalog (agent)

> FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Banner + badge cảnh báo TCTD chưa xác minh (VB-17)

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock 3 hợp đồng, 1 hợp đồng có TCTD KHÔNG nằm trong mock danh sách cấp phép | FE |
| D2 | When — mở màn `fn-cf-004` | FE |
| D3 | Then — banner toàn màn hiện đúng số lượng hợp đồng cảnh báo | FE |
| D4 | Then — đúng dòng hợp đồng đó có badge đỏ, 2 hợp đồng còn lại "Hợp lệ" | FE |
| D5 | Bug nếu sửa sai: mock thiếu case cảnh báo (tất cả "Hợp lệ") — mất ý nghĩa test VB-17 | Risk: R-CF004-02 (🔴) |
| D6 | Domino: không (chưa API) | — |

**Loại:** manual

---

## TM-01-02 — KPI hedge ratio đổi màu khi dưới mục tiêu

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock `HedgeRatio=45%`, mục tiêu mặc định 60% | FE |
| D2 | When — mở màn | FE |
| D3 | Then — KPI hedge ratio hiện tone cảnh báo (vàng) | FE |
| D5 | Bug nếu sửa sai: luôn hiện tone neutral bất kể % | Risk: — |

**Loại:** manual

---

## TM-02-01 — Badge cập nhật khi thêm TCTD vào danh sách (mô phỏng)

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock danh sách TCTD cấp phép + 1 hợp đồng đang cảnh báo | FE |
| D2 | When — thêm TCTD đó vào mock danh sách (giả lập, không gọi API) | FE |
| D3 | Then — badge hợp đồng chuyển "Hợp lệ" | FE |
| D5 | Bug nếu sửa sai: badge không tính lại (thiếu reactive) | Risk: R-CF004-04 |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-01, TM-01-02, TM-02-01 | Chưa có backend → chỉ verify render/mock đúng SPEC, đặc biệt logic đối chiếu VB-17 |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có Java code cho màn này ở Phase 0/2.

---

Mẫu: [screens/fn-cf-004/test-case-catalog.md](./test-case-catalog.md)
