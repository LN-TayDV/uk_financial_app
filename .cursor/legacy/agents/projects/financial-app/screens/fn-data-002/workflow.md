# fn-data-002 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/MAIN-DATA-02/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-DATA-02/SPEC.md)

| Tài liệu | Vai trò |
|----------|---------|
| **File này** | Tổng quan, API (dự kiến — chưa tồn tại), Domain↔Entity |
| **workflow-coder-map.md** | Coder: lưu đồ, I/O, ý nghĩa code |
| **business-analysis.md** | Rủi ro, case tiềm ẩn |

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-data-002` |
| Tên | Bộ BCTC (B01 / B02 / B03) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/002/a/` |
| ScreenModel (VM, dự kiến) | `data002.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Quản lý bộ chỉ tiêu BCTC theo kỳ dùng cho mô hình phân tích — import, validate, publish nháp; không phải UX lập BCTC từ sổ.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock data hard-code trong data002.a.vm.ts (giống pattern fov001.a.vm.ts / cf101.a.vm.ts)
[Thao tác chính] → xử lý client-side theo §2.3 business-analysis.md, không gọi API
[Điều hướng liên màn] → router.push sang màn khác (mock, không tạo route nếu module đích chưa bootstrap)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| Method | Resource | Nghiệp vụ | Trạng thái |
|--------|----------|-----------|------------|
| GET | /data/bctc/{periodId} | (xem SPEC §9) | Chưa tồn tại — new-logic |
| POST | /data/bctc/import | (xem SPEC §9) | Chưa tồn tại — new-logic |
| POST | /data/bctc/{periodId}/publish-draft | (xem SPEC §9) | Chưa tồn tại — new-logic |
| GET | /data/bctc/{periodId}/versions | (xem SPEC §9) | Chưa tồn tại — new-logic |
| GET | /data/bctc/{periodId}/compare?prevPeriodId= | (xem SPEC §9) | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE, API thật sẽ nối sau khi user duyệt
thiết kế BE riêng (new-logic, ngoài phạm vi Phase 0 này).

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/002/a/index.vue`, `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/002/a/data002.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.10 Nguyên tắc Coder

> Chi tiết: [workflow-coder-map.md](./workflow-coder-map.md)

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- Tái dùng component `nts-*`/layout `app-*` theo catalog vue-ui-components — không tạo component mới.
- Không đăng ký `ProgramsManager` (ngoài phạm vi Phase 0/BA hiện tại — chờ user xác nhận riêng ở Phase 2).
- Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`; theo golden pattern `view/cf/101/a/` hoặc `view/sys/101/a/`.

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.3 Checklist E2E

- [ ] Load màn — hiển thị đúng field/tab theo SPEC §4/§5
- [ ] Thao tác chính — xử lý đúng theo mock data
- [ ] Test PASS (FE-only, không phải test nghiệp vụ thật)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
