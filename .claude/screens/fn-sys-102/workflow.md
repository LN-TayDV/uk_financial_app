# fn-sys-102 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/SET-SYS-02/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-02/SPEC.md)

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-sys-102` |
| Tên | Thuế suất mô hình (TNDN / VAT tham chiếu) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/102/a/` |
| ScreenModel (VM, dự kiến) | `sys102.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Thuế TNDN cho mô hình WACC `(1−T)` (bảng lộ trình theo năm) và meta VAT
tham chiếu — không build tờ khai thuế.

## 1.3 Bố cục UI

```
┌─ Thuế suất cho mô hình phân tích ────────────────────────────────────────────────┐
│ Bảng thuế TNDN theo năm: [2024 readonly][2025 readonly][2026][2027][2028]        │
│ Phương pháp VAT (tham chiếu) | Kỳ kê khai VAT (tham chiếu)                        │
│ [Lưu] [Hủy]                                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

→ ScreenModel state (Phase 2): `taxTable[]{year, rate, readonly}`, `phuongPhapVat`, `kyKeKhaiVat`.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock bảng thuế TNDN theo năm hard-code trong sys102.a.vm.ts (mặc định 20%)
[Sửa % năm hiện tại/2 năm tới] → cập nhật client-side
[Lưu] → ghi đè mock state (KHÔNG nối SET-CFO-01 thật)
[Hủy] → khôi phục bảng ban đầu
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET/PUT | `/settings/sys/tax-model` | Đọc/lưu bảng thuế TNDN + meta VAT | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (pattern tham chiếu
`fov001.a.vm.ts`). "Feed SET-CFO-01" (SPEC §7) là ghi chú thiết kế tương lai — module CFO **chưa
bootstrap**, Phase 2 không nối liên kết chéo màn.

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Sửa % năm | `updateTaxRate(year, rate)` | Cập nhật `taxTable[]` client-side |
| Lưu | `saveTaxModel()` | Ghi đè mock state |
| Hủy | `cancelEdit()` | Reset `taxTable[]`/meta VAT về ban đầu |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/sys/102/a/index.vue`, `view/sys/102/a/sys102.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng — Phase 4: kiểm tra render theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- Bảng thuế TNDN: khóa 2 năm quá khứ (readonly), cho sửa năm hiện tại + 2 năm tới.
- Không đăng ký `ProgramsManager` (Phase 2 riêng).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-01: GET/PUT /settings/sys/tax-model

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | Đọc/lưu bảng thuế TNDN theo năm + meta VAT |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock local state |

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `sys102.a.vm.ts` (mock bảng thuế) | TM-01-*, TM-02-* (test-matrix.md) |

## 3.3 Checklist E2E

- [ ] Load màn — bảng thuế hiển thị đúng 2 quá khứ readonly + 3 năm sửa được
- [ ] Lưu/Hủy hoạt động đúng trên mock state
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
