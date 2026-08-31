# fn-form-102 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/SET-FORM-02/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-FORM-02/SPEC.md)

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
| Screen ID | `fn-form-102` |
| Tên | Môi trường Kiểm thử Công thức |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/form/102/a/` |
| ScreenModel (VM) | `form102.a.vm.ts` (`Form102A`, đăng ký `FORM102_A`) |

**Nghiệp vụ tóm tắt:** Chạy thử 1 trong 5 công thức mẫu với giá trị biến tuỳ chỉnh, so PASS/FAIL
theo epsilon, hiển thị log từng bước, lưu lại thành test case regression (client-side).

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → buildFormulas() hard-code 5 công thức mẫu trong form102.a.vm.ts, mặc định chọn #4 OCF
[Chọn công thức] → chonCongThuc(maCongThuc) — nạp giá trị biến mặc định, reset trạng thái chạy thử
[Chạy thử] → chayThu() — validate đủ biến → compute() + buoc() → set PASS/FAIL
[Lưu test case] → luuTestCase() — chỉ khi đã chạy thử, push vào testCases (client-side)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| Method | Resource | Trạng thái |
|--------|----------|------------|
| POST | /formulas/{id}/test-run | Chưa tồn tại — new-logic |
| GET/POST | /formulas/test-cases | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Danh mục 5 công thức mẫu là tập con của `form001.a.vm.ts` (chỉ công thức
có `compute()` thật); giá trị biến mặc định tham chiếu `data002.a.vm.ts PERIOD_VALUES['2026-Q2']` —
không phải liên kết API thật.

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `uk.fn/.../view/form/102/a/index.vue`, `form102.a.vm.ts`, `form102.a.style.css` |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` + `*.style.css` với mock data.
- `compute()`/`buoc()` của 5 công thức phải khớp logic thật ở `view/form/001/a/form001.a.vm.ts`.
- Không đăng ký `ProgramsManager`.
- Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`.
- Sau khi tạo file mới: `npm run uk -- sync`.

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.3 Checklist E2E

- [ ] Load màn — 5 công thức hiển thị đúng, mặc định `#4` OCF
- [ ] Chọn công thức khác reset đúng trạng thái
- [ ] Chạy thử: validate thiếu biến, compute đúng, log đúng, PASS/FAIL đúng epsilon
- [ ] Lưu test case: chặn khi chưa chạy thử, thêm đúng dòng khi đã chạy thử
- [ ] `npx vue-tsc --noEmit -p build/typescript/ts-config-modules/fn.json` sạch (trừ 4 lỗi pre-existing)
- [ ] `build-layers.cjs` PASS

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK (blanket auto — user đã cho phép tự động FE) → Coder → Review → Test PASS (FE-only)
```
