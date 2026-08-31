# fn-cfo-009 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/MAIN-CFO-09/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-CFO-09/SPEC.md)

| Tài liệu | Vai trò |
|----------|---------|
| **File này** | Tổng quan, API (dự kiến — chưa tồn tại), Domain↔Entity |
| **workflow-coder-map.md** | Coder: lưu đồ, I/O, ý nghĩa code |
| **business-analysis.md** | Rủi ro, case tiềm ẩn, phụ thuộc dữ liệu chéo module |

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-cfo-009` |
| Tên | Cổ tức, Mua lại cổ phần & Phát hành chứng khoán |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/009/a/` |
| ScreenModel (VM, dự kiến) | `cfo009.a.vm.ts` |

**Nghiệp vụ tóm tắt:** xem business-analysis.md §1.1 (chi tiết đầy đủ theo SPEC.md §1–2).

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock data hard-code trong cfo009.a.vm.ts (giống pattern fov001.a.vm.ts / cf101.a.vm.ts)
[Thao tác chính] → xử lý client-side theo §2.3 business-analysis.md, không gọi API
[Điều hướng liên màn] → router.push sang màn khác (mock, không tạo route nếu module đích chưa bootstrap)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

> Xem business-analysis.md §2.4 — danh sách endpoint dự kiến theo SPEC.md §9 (chỉ để đặt tên method VM,
> không phải endpoint BE có thể gọi).

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE, API thật sẽ nối sau khi user duyệt
thiết kế BE riêng (new-logic, ngoài phạm vi Phase 0 này).

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/009/a/index.vue`, `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/009/a/cfo009.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.10 Nguyên tắc Coder

> Chi tiết: [workflow-coder-map.md](./workflow-coder-map.md)

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- Tái dùng component `nts-*`/layout `app-*` theo catalog vue-ui-components — không tạo component mới.
- Không đăng ký `ProgramsManager` (ngoài phạm vi Phase 0/BA hiện tại — chờ user xác nhận riêng ở Phase 2).
- Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`; theo golden pattern `view/cf/101/a/` hoặc `view/sys/101/a/`.
- **Dùng đúng số liệu cross-reference đã chốt** ở business-analysis.md §10 (WACC, thuế suất, TS/NV, spine kỳ…) — không bịa số độc lập.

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
