# fn-form-101 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/SET-FORM-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-FORM-01/SPEC.md)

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
| Screen ID | `fn-form-101` |
| Tên | Quản lý Biến số Hệ thống |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/101/a/` |
| ScreenModel (VM) | `form101.a.vm.ts` |

**Nghiệp vụ tóm tắt:** CRUD 14 biến chuẩn map tới field flat BCTC (DATA-02) hoặc thông số SYS
(SYS-102) — nguồn nạp cho engine công thức FORM-01/02/SET-FORM-02.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → buildDefaultVariables() hard-code 14 biến trong form101.a.vm.ts
[CRUD] → addNew()/editVariable()/saveVariable()/deleteVariable() — client-side, pattern cf101.a
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| Method | Resource | Trạng thái |
|--------|----------|------------|
| GET/PUT | /settings/form/variables | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Số liệu `duongDanBCTC` chỉ là chuỗi ghi chú tham chiếu tới field flat
của `data002.a.vm.ts`/`sys102.a.vm.ts`, không phải liên kết API thật.

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `uk.fn/.../view/form/101/a/index.vue`, `form101.a.vm.ts`, `form101.a.style.css` |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` + `*.style.css` với mock data.
- Golden pattern CRUD list+form: `view/cf/101/a/cf101.a.vm.ts` (grid + form dưới, Sửa/Xóa/Lưu/Hủy).
- Không đăng ký `ProgramsManager`.
- Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`.
- Sau khi tạo file mới: `npm run uk -- sync`.

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.3 Checklist E2E

- [ ] Load màn — 14 biến hiển thị đúng field
- [ ] CRUD: Thêm/Sửa/Xóa hoạt động đúng validate rule 1–3
- [ ] `npx vue-tsc --noEmit -p build/typescript/ts-config-modules/fn.json` sạch (trừ 4 lỗi pre-existing)
- [ ] `build-layers.cjs` PASS

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK (blanket auto — user đã cho phép tự động FE) → Coder → Review → Test PASS (FE-only)
```
