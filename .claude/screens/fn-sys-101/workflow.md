# fn-sys-101 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/SET-SYS-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-01/SPEC.md)

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-sys-101` |
| Tên | Doanh nghiệp & chế độ BCTC |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/101/a/` |
| ScreenModel (VM, dự kiến) | `sys101.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Nhập thông tin DN in báo cáo + chọn thông tư kế toán (TT200/133/99) để
interpret BCTC import. Bước Setting đầu tiên (sau SYS-07) trong luồng triển khai.

## 1.3 Bố cục UI

```
┌─ Thông tin doanh nghiệp & chế độ BCTC ──────────────────────────────────────────┐
│ Tên DN * | MST * | Địa chỉ * | Ngành | Loại hình DN * | TT * | Tháng NT bắt đầu * │
│ [Lưu] [Hủy]                                                                      │
│ ⚠ Đổi TT → nhắc remap SET-DATA-02                                                │
└──────────────────────────────────────────────────────────────────────────────────┘
```

→ ScreenModel state (Phase 2): `formModel{tenDoanhNghiep, maSoThue, diaChiTruSo, nganhNghe,
loaiHinhDN, cheDoKeToan, namTaiChinhBatDau}`, `showRemapWarning`.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock dữ liệu DN hard-code trong sys101.a.vm.ts (hoặc form trống)
[Đổi CheDoKeToan] → hiện modal cảnh báo remap (text tĩnh, không link thật)
[Lưu] → cập nhật mock state cục bộ
[Hủy] → khôi phục form ban đầu
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET/PUT | `/settings/sys/company` | Đọc/lưu thông tin DN & chế độ BCTC | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (pattern tham chiếu
`fov001.a.vm.ts` tại `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/fov/001/a/`). API thật nối
sau khi user duyệt thiết kế BE riêng (new-logic, ngoài phạm vi Phase 0 này).

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Đổi CheDoKeToan | `onChangeCheDoKeToan()` | Hiện `showRemapWarning=true` (mock) |
| Lưu | `saveCompanyInfo()` | Ghi đè mock state |
| Hủy | `cancelEdit()` | Reset form về trạng thái ban đầu |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/sys/101/a/index.vue`, `view/sys/101/a/sys101.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng — Phase 4: kiểm tra render theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- `NamTaiChinhBatDau` dùng `<input type="number" min="1" max="12">` (đã xác nhận SPEC §12 mục 1).
- Modal remap khi đổi `CheDoKeToan` chỉ hiển thị text tĩnh — không navigate `SET-DATA-02` (chưa bootstrap).
- Không đăng ký `ProgramsManager` (Phase 2 riêng).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-01: GET/PUT /settings/sys/company

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | Đọc/lưu thông tin DN & chế độ BCTC |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock local state |

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `sys101.a.vm.ts` (mock form) | TM-01-*, TM-02-* (test-matrix.md) |

## 3.3 Checklist E2E

- [ ] Load màn — form hiển thị đúng 7 field
- [ ] Đổi CheDoKeToan → modal remap hiện đúng
- [ ] Lưu/Hủy hoạt động đúng trên mock state
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
