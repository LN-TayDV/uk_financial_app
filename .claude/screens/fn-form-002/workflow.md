# fn-form-002 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/MAIN-FORM-02/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-FORM-02/SPEC.md)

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
| Screen ID | `fn-form-002` |
| Tên | Soạn thảo Công thức |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/002/a/` |
| ScreenModel (VM) | `form002.a.vm.ts` |

**Nghiệp vụ tóm tắt:** MVP THIN/DEFER — nhân bản + đổi nhãn công thức có sẵn, kiểm tra cú pháp cơ
bản (ngoặc khớp + biến tồn tại SET-FORM-01), chưa có editor kéo-thả đầy đủ.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → prefill "bản sao #30 Dupont ROE" trong form002.a.vm.ts (field init, không query-param thật)
[Kiểm tra cú pháp] → kiemTraCuPhap() — regex ngoặc + biến {X} khớp KNOWN_VARIABLES (duplicate SET-FORM-01)
[Lưu nháp/Kích hoạt] → đổi trangThai client-side, không gọi API
[Điều hướng] → navigateToScreenId('FORM102_A') (Chạy thử) / navigateToScreenId('FORM001_A') (Hủy)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| Method | Resource | Trạng thái |
|--------|----------|------------|
| GET/POST/PUT | /formulas/custom | Chưa tồn tại — new-logic |
| POST | /formulas/validate-syntax | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.**

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `uk.fn/.../view/form/002/a/index.vue`, `form002.a.vm.ts`, `form002.a.style.css` |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` + `*.style.css` với mock data.
- Danh mục biến hợp lệ duplicate từ `view/form/101/a/form101.a.vm.ts` — không bịa biến khác.
- Không đăng ký `ProgramsManager`.
- Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`; golden pattern `view/cf/101/a/`.
- Sau khi tạo file mới: `npm run uk -- sync`.

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.3 Checklist E2E

- [ ] Load màn — prefill đúng field mock
- [ ] Kiểm tra cú pháp: biểu thức hợp lệ → OK; biến lạ → lỗi đúng biến
- [ ] `npx vue-tsc --noEmit -p build/typescript/ts-config-modules/fn.json` sạch (trừ 4 lỗi pre-existing)
- [ ] `build-layers.cjs` PASS

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK (blanket auto — user đã cho phép tự động FE) → Coder → Review → Test PASS (FE-only)
```
