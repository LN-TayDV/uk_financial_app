# fn-cf-002 — Test case catalog (agent)

> FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-01-01 — Load màn hiển thị đúng bảng 13W + Actual 12M

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock kịch bản Cơ sở mặc định trong VM | FE |
| D2 | When — mở màn `fn-cf-002` | FE |
| D3 | Then — bảng 13 tuần đủ cột theo SPEC §4 | FE |
| D4 | Then — bảng Actual 12 tháng hiển thị cạnh, không trộn với Fwd | FE |
| D5 | Bug nếu sửa sai: trộn Actual vào Fwd (vi phạm SPEC §8 quy tắc 5) | Risk: R-CF002-03 |
| D6 | Domino: không (chưa API) | — |

**Loại:** manual

---

## TM-04-01 — Khóa phiên bản có breach hiện badge E2 (chỉ local)

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock có `ngayChamNguong ≠ null` (breach) | FE |
| D2 | When — bấm Khóa phiên bản | FE |
| D3 | Then — `lockStatus='LOCKED'`, badge "HOME: ● đang phát" hiện trong chính màn `fn-cf-002` | FE |
| D4 | Then — **không có** network call hay code chạm state module HOME thật | FE |
| D5 | Bug nếu sửa sai: Coder viết side-effect giả lập ghi vào store/module HOME — vi phạm giới hạn cứng | Risk: R-CF002-02 (mức 🔴) |
| D6 | Domino: không | — |

**Loại:** manual — verify bằng đọc code diff, không chỉ quan sát UI

---

## TM-06-01 — So sánh 2 phiên bản overlay đúng

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đã lưu 2 version mock khác hệ số | FE |
| D2 | When — bấm So sánh, chọn version A/B | FE |
| D3 | Then — chart overlay đúng 2 line tương ứng | FE |
| D5 | Bug nếu sửa sai: lấy nhầm version | Risk: R-CF002-04 |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-01, TM-02-01, TM-04-*, TM-06-01 | Chưa có backend → chỉ verify render/mock đúng SPEC; TM-04-* đặc biệt cần review code diff để đảm bảo không side-effect cross-module |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có Java code cho màn này ở Phase 0/2.

---

Mẫu: [screens/fn-cf-002/test-case-catalog.md](./test-case-catalog.md)
