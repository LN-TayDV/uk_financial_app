# fn-sys-105 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/SET-SYS-05/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-05/SPEC.md)

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-sys-105` |
| Tên | Kỳ phân tích & báo cáo |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/105/a/` |
| ScreenModel (VM, dự kiến) | `sys105.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Đặt kỳ phân tích hiện tại (tháng/quý) + badge trạng thái dữ liệu — gắn
snapshot mọi màn insight (mock; HOME/CFO chưa build).

## 1.3 Bố cục UI

```
┌─ Kỳ phân tích & báo cáo ─────────────────────────────────────────────────────────┐
│ Kỳ hiện tại *: [2026-Q2 ▼]   Trạng thái: [Có BCTC / Thiếu / Stale] (readonly)   │
│ Hạn nộp BCTC năm (nhắc lịch, tuỳ chọn): [__/__/____]                           │
│ [Lưu] [Hủy]                                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

→ ScreenModel state (Phase 2): `kyHienTai`, `trangThaiDuLieuKy` (mock readonly),
`hanNopBctcNam`, `periodSpine[]` (mock danh sách kỳ hợp lệ).

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock kỳ hiện tại + badge cố định trong sys105.a.vm.ts
[Đổi kỳ] → chọn từ periodSpine mock (client-side)
[Nhập HanNopBCTCNam] → validate ngày optional
[Lưu] → cập nhật mock state cục bộ (không đẩy periodId ra HOME/CFO thật)
[Hủy] → khôi phục lựa chọn ban đầu
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET/PUT | `/settings/sys/current-period` | Đọc/lưu kỳ hiện tại + hạn nộp | Chưa tồn tại — new-logic |
| 02 | GET | `/data/readiness/summary?periodId=` | Badge trạng thái dữ liệu | Chưa tồn tại — module DATA chưa bootstrap |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE. Module HOME/CFO/DATA đều **chưa
bootstrap** — "ảnh hưởng mọi màn phân tích + HOME header" (SPEC §8 mục 3) chỉ là ghi chú thiết kế
tương lai.

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Đổi kỳ | `selectPeriod(periodId)` | Cập nhật `kyHienTai` từ `periodSpine` mock |
| Nhập hạn nộp | `updateDeadline(date)` | Cập nhật `hanNopBctcNam` |
| Lưu | `saveCurrentPeriod()` | Ghi mock state |
| Hủy | `cancelEdit()` | Reset về giá trị ban đầu |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/sys/105/a/index.vue`, `view/sys/105/a/sys105.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng — Phase 4: kiểm tra render theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- **Không đụng** `UI-PERIOD-BAR`/topbar toàn hệ thống (SPEC §12 mục 1) — đây là gap riêng, xử lý ở
  lượt chuẩn hoá topbar toàn hệ thống khác, không phải task này.
- Badge trạng thái chỉ mock cố định — không gọi API DATA thật.
- Không đăng ký `ProgramsManager` (Phase 2 riêng).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-01: GET/PUT /settings/sys/current-period

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | Đọc/lưu kỳ hiện tại + hạn nộp BCTC |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock local state |

*(API-02 tương tự — xem §1.5.)*

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `sys105.a.vm.ts` (mock kỳ + badge) | TM-01-*, TM-02-* (test-matrix.md) |

## 3.3 Checklist E2E

- [ ] Load màn — kỳ hiện tại + badge hiển thị đúng mock
- [ ] Đổi kỳ/nhập hạn nộp/Lưu/Hủy hoạt động đúng trên mock state
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
