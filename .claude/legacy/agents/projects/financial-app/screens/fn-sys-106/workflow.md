# fn-sys-106 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/SET-SYS-07/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-07/SPEC.md)

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-sys-106` |
| Tên | Ngôn ngữ & định dạng |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/106/a/` |
| ScreenModel (VM, dự kiến) | `sys106.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Locale VN cố định (MVP lock): tiếng Việt, ngày `dd/MM/yyyy`, tiền
`#.### ₫`. Chỉ đơn vị tiền mặc định là chỉnh được. Bước triển khai đầu tiên (Bước 1).

## 1.3 Bố cục UI

```
┌─ Ngôn ngữ & định dạng ────────────────────────────────────────────────────────────┐
│ Ngôn ngữ: Tiếng Việt (readonly MVP)                                               │
│ Định dạng ngày: dd/MM/yyyy (readonly)                                              │
│ Định dạng tiền: #.### ₫ (readonly)                                                 │
│ Đơn vị tiền mặc định: [VND ▼]                                                      │
│ [Lưu] [Hủy]                                                                        │
└────────────────────────────────────────────────────────────────────────────────────┘
```

→ ScreenModel state (Phase 2): `donViTienMacDinh` (chỉnh được), 3 label MVP-lock giữ hard-code
readonly (không cần state riêng vì không thay đổi được).

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock 3 label MVP-lock + donViTienMacDinh (mặc định VND) trong sys106.a.vm.ts
[Đổi đơn vị tiền] → cập nhật client-side
[Lưu] → ghi mock state cục bộ
[Hủy] → khôi phục lựa chọn ban đầu
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET/PUT | `/settings/sys/locale` | Đọc/lưu đơn vị tiền mặc định (locale khác cố định MVP) | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE. Module HOME **chưa bootstrap** —
"ảnh hưởng hiển thị toàn app + PDF export" (SPEC §8 mục 2) và "HOME header tên DN từ SYS-01" (SPEC
§8 mục 3) chỉ là ghi chú thiết kế, không nối liên kết chéo màn thật ở Phase 2.

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Đổi đơn vị tiền | `selectCurrency(code)` | Cập nhật `donViTienMacDinh` client-side |
| Lưu | `saveLocale()` | Ghi mock state |
| Hủy | `cancelEdit()` | Reset về ban đầu |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/sys/106/a/index.vue`, `view/sys/106/a/sys106.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng — Phase 4: kiểm tra render theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- 3 field MVP-lock (`NgonNgu`/`DinhDangNgay`/`DinhDangTien`) là **label readonly**, không phải input.
- `DonViTienMacDinh` mặc định VND, dropdown chỉnh được.
- Không đăng ký `ProgramsManager` (Phase 2 riêng).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-01: GET/PUT /settings/sys/locale

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | Đọc/lưu đơn vị tiền mặc định |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock local state |

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `sys106.a.vm.ts` (mock locale) | TM-01-*, TM-02-* (test-matrix.md) |

## 3.3 Checklist E2E

- [ ] Load màn — 3 label readonly + dropdown đơn vị tiền hiển thị đúng
- [ ] Lưu/Hủy hoạt động đúng trên mock state
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
