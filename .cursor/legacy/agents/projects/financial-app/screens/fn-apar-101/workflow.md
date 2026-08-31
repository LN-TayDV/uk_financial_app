# fn-apar-101 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/SET-APAR-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-APAR-01/SPEC.md)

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
| Screen ID | `fn-apar-101` |
| Tên | Hạn mức tín dụng & kỳ hạn |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/101/a/` |
| ScreenModel (VM) | `apar101.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Master hạn mức tín dụng/số ngày nợ/%CK sớm theo đối tác — dùng cảnh báo
analytics `fn-apar-001`/`fn-apar-002`. Tab 2 hiển thị chuẩn aging readonly.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock 9 đối tác hard-code trong apar101.a.vm.ts (khớp tên fn-data-004)
[Thao tác chính] → CRUD local (Sửa/Thêm/Lưu/Hủy) theo §2.5 business-analysis.md, không gọi API
[Tab 2] → copy readonly chuẩn 5-bucket, không cho sửa
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| Method | Resource | Nghiệp vụ | Trạng thái |
|--------|----------|-----------|------------|
| GET/PUT | /settings/apar/credit-limits | (xem SPEC §9) | Chưa tồn tại — new-logic |
| GET | /settings/apar/aging-buckets | (xem SPEC §9) | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (tái dùng tên đối tác thật của
`fn-data-004`), API thật sẽ nối sau khi user duyệt thiết kế BE riêng (new-logic).

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/apar/101/a/index.vue`, `view/apar/101/a/apar101.a.vm.ts`, `view/apar/101/a/apar101.a.style.css` |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.10 Nguyên tắc Coder

> Chi tiết: [workflow-coder-map.md](./workflow-coder-map.md)

- Chỉ tạo `index.vue` + `*.vm.ts` + `*.style.css` với mock data — không tạo API/entity mới.
- Đối tác dùng `<datalist>` khớp tên `data004.a.vm.ts` — không cho gõ tự do.
- 2 tab tách panel riêng (tránh bug "Tier 0" đã gặp ở SPA mock gốc).
- Tái dùng component `nts-*`/layout `app-*` theo catalog vue-ui-components — không tạo component mới.
- Không đăng ký `ProgramsManager`.
- Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`; golden pattern CRUD `view/cf/101/a/`.

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.3 Checklist E2E

- [ ] Load màn — hiển thị đủ field/tab theo SPEC §4/§5
- [ ] Thao tác chính — xử lý đúng theo mock data (CRUD wire thật)
- [ ] Test PASS (FE-only, không phải test nghiệp vụ thật)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA (done) → user OK (auto — user đã cho phép tự động FE) → Coder (coder-map) → Review → Test PASS (FE-only)
```
