# fn-cf-102 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/SET-CF-02/SPEC.md`](../../../../../skills/fn-screen/spa/SET-CF-02/SPEC.md)

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-cf-102` |
| Tên | Kịch bản Dự báo Dòng tiền |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/102/a/` |
| ScreenModel (VM, dự kiến) | `cf102.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Định nghĩa kịch bản Cơ sở/Lạc quan/Thận trọng với hệ số giả định (giảm
doanh thu, trễ thu, biến động lãi vay) và ngưỡng tiền mặt an toàn cho `fn-cf-002` (Dự báo Dòng
tiền). Grid inline-edit — thêm/sửa/đặt mặc định/lưu tất cả. Có 2 field gợi ý readonly (Miller-Orr,
Baumol) hiển thị cạnh ngưỡng CFO tự nhập.

## 1.3 Bố cục UI

```
┌─ Grid kịch bản ──────────────────────────────────────────────────────────────────┐
│ Tên | Giảm DT% | Trễ thu (ngày) | Δ lãi vay% | Ngưỡng an toàn | Mặc định | [Sửa] │
├─ [Thêm kịch bản] [Lưu tất cả] [Hủy] [Đặt mặc định] ────────────────────────────────┤
└──────────────────────────────────────────────────────────────────────────────────┘
```

→ ScreenModel state (Phase 2): `scenarios[]`, `editingId`, `formModel{tenKichBan, heSoGiamDoanhThu, soNgayTreThu, bienDongLaiSuat, nguongTienMatAnToan, macDinh}`, `nguongGoiY{millerOrr, baumol}` (readonly mock).

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock danh sách kịch bản hard-code trong cf102.a.vm.ts
[Sửa] → nạp đúng dòng vào form
[Thêm kịch bản] → prompt tên → tạo dòng mới, nạp vào form để chỉnh hệ số
[Lưu] → ghi đè dòng đang chọn + cập nhật badge Mặc định nếu tick (chỉ 1 mặc định/DN)
[Hủy] → khôi phục form ban đầu
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET/PUT | `/settings/cf/scenarios` | CRUD danh sách kịch bản | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (giống pattern `fov001.a.vm.ts`
hiện có tại `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/fov/001/a/`), API thật sẽ nối sau khi
user duyệt thiết kế BE riêng (new-logic, ngoài phạm vi Phase 0 này). Trường gợi ý Miller-Orr/Baumol
là số tĩnh mock, KHÔNG tính công thức thật (nếu cần chính xác — dùng `ctx/func/formula/evaluate`
theo pattern `fov001.a.vm.ts`, nhưng đó là quyết định riêng của Coder Phase 2, cần xác nhận thêm).

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Sửa | `editScenario(id)` | Nạp dòng vào form |
| Thêm kịch bản | `addScenario()` | Prompt tên → tạo dòng mock mới |
| Lưu | `saveScenario()` | Ghi đè dòng + cập nhật `macDinh` (chỉ 1) |
| Đặt mặc định | `setDefault(id)` | Bỏ tick các dòng khác |
| Hủy | `cancelEdit()` | Reset form |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/cf/102/a/index.vue`, `view/cf/102/a/cf102.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng — Phase 4: kiểm tra render theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- Chỉ 1 kịch bản `MacDinh=true` tại một thời điểm (SPEC §8 quy tắc 1).
- Không đăng ký `ProgramsManager` (Phase 2 riêng).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-01: GET/PUT /settings/cf/scenarios

### 1.1 Tổng quan API

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | CRUD danh sách kịch bản dự báo |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock local state |

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `cf102.a.vm.ts` (mock CRUD scenario) | TM-01-*, TM-02-* (test-matrix.md) |

## 3.3 Checklist E2E

- [ ] Load màn — grid kịch bản hiển thị đúng
- [ ] Thêm/Sửa/Lưu/Đặt mặc định/Hủy hoạt động đúng
- [ ] Chỉ 1 mặc định tại một thời điểm
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
