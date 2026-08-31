# fn-cf-103 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/SET-CF-03/SPEC.md`](../../../../../skills/fn-screen/spa/SET-CF-03/SPEC.md)

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-cf-103` |
| Tên | TCTD được cấp phép giao dịch phái sinh ngoại hối |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/103/a/` |
| ScreenModel (VM, dự kiến) | `cf103.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Duy trì danh sách TCTD được NHNN cấp phép giao dịch phái sinh ngoại hối
(VB-17) và tỷ giá tham chiếu (biên độ giao dịch) cho QTV — feed `fn-cf-004` để đối chiếu tính hợp
lệ từng hợp đồng phái sinh đang mở.

## 1.3 Bố cục UI

```
┌─ Danh sách TCTD được cấp phép: TCTD | Loại hình được phép | Ghi chú ───────────┐
├─ Tỷ giá tham chiếu: Nguồn tỷ giá trung tâm (readonly) | Biên độ giao dịch (%) ─┤
└─ [Lưu] [Hủy] [→ Xem MAIN-CF-04] ────────────────────────────────────────────────┘
```

→ ScreenModel state (Phase 2): `counterparties[]`, `bienDoGiaoDich`, `editingId`, `formModel{tenTCTD, loaiHinhDuocPhep[], ghiChu}`.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock danh sách TCTD hard-code trong cf103.a.vm.ts
[Thêm/Sửa TCTD] → mở modal dùng lại pattern chung (tên + checkbox Forward/Swap/Option + ghi chú)
[Lưu] → ghi đè/thêm dòng mock; đổi biên độ giao dịch → mock cập nhật
[Hủy] → khôi phục form/biên độ ban đầu
[→ Xem MAIN-CF-04] → router.push sang fn-cf-004 (KHÔNG đồng bộ dữ liệu thật 2 chiều — mock độc lập)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET/PUT | `/settings/cf/authorized-fx-counterparties` | CRUD danh sách TCTD cấp phép | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (giống pattern `fov001.a.vm.ts`
hiện có tại `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/fov/001/a/`), API thật sẽ nối sau khi
user duyệt thiết kế BE riêng (new-logic, ngoài phạm vi Phase 0 này). Đối chiếu với `fn-cf-004` chỉ
mang tính minh họa (mock 2 màn độc lập, không có store dùng chung thật).

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Thêm TCTD | `addCounterparty()` | Mở modal, tạo dòng mock mới sau khi điền |
| Sửa TCTD | `editCounterparty(id)` | Mở modal, nạp dòng vào form |
| Lưu | `saveCounterparty()` / `saveBienDo()` | Ghi đè mock list / biên độ |
| Hủy | `cancelEdit()` | Reset form/biên độ |
| Xem MAIN-CF-04 | `goToCf04()` | `router.push('/cf/004/a')` |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/cf/103/a/index.vue`, `view/cf/103/a/cf103.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng — Phase 4: kiểm tra render theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- Modal Thêm/Sửa TCTD dùng lại pattern chung (`.modalMask`/`.modalBox` nếu port nguyên bản, hoặc
  `nts-dialog` nếu vue-ui đã có tương đương) — không tạo modal riêng từ đầu.
- Không đăng ký `ProgramsManager` (Phase 2 riêng).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-01: GET/PUT /settings/cf/authorized-fx-counterparties

### 1.1 Tổng quan API

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | CRUD danh sách TCTD cấp phép + biên độ giao dịch |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock local state |

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `cf103.a.vm.ts` (mock CRUD TCTD) | TM-01-*, TM-02-* (test-matrix.md) |

## 3.3 Checklist E2E

- [ ] Load màn — danh sách TCTD hiển thị đúng
- [ ] Thêm/Sửa/Xóa (nếu có)/Lưu/Hủy hoạt động đúng trên mock
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
