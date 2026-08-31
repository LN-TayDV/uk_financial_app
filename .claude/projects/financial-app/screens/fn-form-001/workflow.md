# fn-form-001 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/MAIN-FORM-01/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-FORM-01/SPEC.md)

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
| Screen ID | `fn-form-001` |
| Tên | Thư viện Công thức |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/001/a/` |
| ScreenModel (VM) | `form001.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Tra cứu catalog công thức tài chính curated (39/510), lọc theo nhóm P1–P5,
xem chi tiết biểu thức/biến, tính thử với số BCTC thật (DATA-02) khi công thức đã có đủ biến nguồn.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → catalog 39 công thức hard-code trong form001.a.vm.ts (buildCatalog())
[Lọc/tìm] → computed filtered() client-side
[Tính thử] → compute() thật cho P1 + #186/#187 (dùng số DATA-02/SYS-102), còn lại báo chưa hỗ trợ
[Điều hướng] → navigateToScreenId('FORM002_A') (Nhân bản) / navigateToScreenId('FORM101_A') (Biến đầu vào)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| Method | Resource | Nghiệp vụ | Trạng thái |
|--------|----------|-----------|------------|
| GET | /formulas?group=&q=&status= | (xem SPEC §9) | Chưa tồn tại — new-logic |
| GET | /formulas/{id} | (xem SPEC §9) | Chưa tồn tại — new-logic |
| POST | /formulas/{id}/evaluate | (xem SPEC §9) | Chưa tồn tại — new-logic |
| GET | /formulas/{id}/dependency-graph | (xem SPEC §9) | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Số liệu Tính thử FE duplicate trực tiếp từ `view/data/002/a/data002.a.vm.ts`
và `view/sys/102/a/sys102.a.vm.ts` (đã `fe-built`) — không phải API thật, chỉ đồng bộ số mock giữa các VM.

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `uk.fn/.../view/form/001/a/index.vue`, `form001.a.vm.ts`, `form001.a.style.css` |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.10 Nguyên tắc Coder

> Chi tiết: [workflow-coder-map.md](./workflow-coder-map.md)

- Chỉ tạo `index.vue` + `*.vm.ts` + `*.style.css` với mock data — không tạo API/entity mới.
- Tái dùng component `nts-*`/layout `app-*` theo catalog — không tạo component mới (kể cả graph phụ thuộc).
- Không đăng ký `ProgramsManager` (Phase riêng, ngoài phạm vi task hiện tại).
- Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`; golden pattern `view/cf/101/a/` hoặc `view/gov/001/a/`.
- Sau khi tạo file mới: `npm run uk -- sync` (đăng ký routing catalog cho `@Bean`).

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.3 Checklist E2E

- [ ] Load màn — hiển thị đủ field/tab theo SPEC §4/§5 (5 nhóm P1–P5, không phải 7 tab mock cũ)
- [ ] Tính thử P1 (#30) → 22.5%, khớp #24 ROE trực tiếp
- [ ] `npx vue-tsc --noEmit -p build/typescript/ts-config-modules/fn.json` sạch (trừ 4 lỗi pre-existing `DirectivesCatalogPage.vue`)
- [ ] `UK_SCREEN_MODULES=form/001,... FORCE_SCREEN_BUILD=1 node build/cli/build-layers.cjs` PASS

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK (blanket auto — user đã cho phép tự động FE) → Coder (coder-map) → Review → Test PASS (FE-only)
```
