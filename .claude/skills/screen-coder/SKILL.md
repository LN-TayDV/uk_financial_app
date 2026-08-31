---
name: screen-coder
description: >-
  Implement BA đã được duyệt (Phase 2) cho màn financial-app: chỉ sửa surgical, đúng
  file list trong BA, đối chiếu risk-matrix/coder-map để tránh khối 🔒. Chỉ dùng sau khi
  user đã OK BA. Không bao giờ mở rộng scope.
---

# screen-coder — Phase 2

> Quy trình: [task-intake.md](../../agents/framework/process/task-intake.md)

## Điều kiện trước khi chạm file

- [ ] User đã OK BA
- [ ] Không phải `new-logic` chưa có hướng dẫn user

## Bước 1 — Đọc workflow (bắt buộc trước khi mở IDE), đúng thứ tự

| Thứ tự | Tài liệu | Mục đích |
|--------|----------|----------|
| 1 | `{screenId}/workflow.md` Phần 1 + § API scope | Tổng quan nghiệp vụ |
| 2 | `{screenId}/workflow.md` Phần 2 — API liên quan | Domain↔Entity, field map |
| 3 | **`{screenId}/risk-matrix.md`** § API + **§1 domino** | Risk ID, API regression |
| 4 | **`{screenId}/test-matrix.md`** §3 + TM **predict** 🔴 trong scope | Bug tương lai bị phá khi fix |
| 5 | **`{screenId}/workflow-fe-map.md`** | FE: Vuex, header, blob |
| 6 | **`{screenId}/workflow-coder-map.md`** § API | BE: 🔒/⚠️/✅ |
| 7 | BA output — Risk ID + Files scope | Traceability |
| — | [api-conventions.md](../../agents/framework/stack/uk-monorepo/uk-monorepo-api-conventions.md) | Prefix, message, sync/async |
| — | [bug-prediction-matrix-rule.md](../../agents/framework/testing/bug-prediction-matrix-rule.md) | **Trước commit** — cấm phá màn/API/DB |

> Màn chưa có `workflow-coder-map.md` → đọc workflow Phần 2 + business-analysis; **không đoán logic**.

**Nếu task đụng file `.vue`/`.vm.ts` (FE):** trước khi viết bất kỳ template/component nào,
(1) màn `uk.fn/**/view/**` → `Skill(fn-screen-shell)` + contract
[`00-uks-fe-layout-interaction-contract.md`](../../fn-sceen/vue-ui-components/00-uks-fe-layout-interaction-contract.md)
(hành vi SoT; cấm R-area-04 ép size nút · R-status-01 banner full-width), rồi
(2) `Skill(vue-ui-components)` — chọn layout màn + component có sẵn (form, grid, dialog...).
Không tự dựng lại thứ đã có trong catalog đó.

**Nếu task tạo màn mới cần vào menu điều hướng (không phải modal `registerOnly`):**
`@Bean` + `index.vue`/`*.vm.ts` chỉ đủ để route được — **phải đăng ký thêm ProgramsManager**
(4 file Java trong `uk.com.web`, SSOT chung mọi webapp) để màn hiện trên menu. Xem
[`06-program-manager-registration.md`](../../fn-sceen/vue-ui-components/06-program-manager-registration.md)
— dễ bỏ sót vì file nằm ở webapp khác (`uk.com`) chứ không phải webapp chứa màn.

## Bước 2 — Quét Coder Code Map

Mỗi API trong `workflow-coder-map.md` có:

1. **Lưu đồ** — luồng tầng WS→App→Dom→Infra
2. **Input/Output** — contract không được phá (trừ BA ghi rõ)
3. **Bảng ý nghĩa khối code** — cột `Sửa bug`:
   - ✅ — có thể sửa nếu trong BA scope
   - ⚠️ — sửa được nhưng test kỹ, dễ regression
   - 🔒 — **cấm đụng** — sửa nhầm → fail cả màn

## Nguyên tắc vàng

> **Hỏng ở đâu, sửa ở đó. Fix bug không được làm fail hết màn hình.**
> **Màn chưa phát sinh bug → cấm refactor cả màn** — rủi ro phá baseline. Xem [test-case-philosophy.md](../../agents/framework/testing/test-case-philosophy.md) §4.

| Được | Cấm |
|------|-----|
| Sửa đúng dòng/block trong bảng ✅ | Rewrite cả method/class |
| Chèn 1–5 dòng guard/null-check | Refactor "cho sạch" / dọn cả file |
| Sửa branch notificationKey trong scope | Đụng khối 🔒 |
| Giữ Input/Output API | Đổi JSON shape không qua BA |
| Fix đúng TM bug BA §9 | Sửa logic không liên quan bug "tiện tay" |

### Logic mới — DỪNG

Gap không có trong BA / không có pattern sẵn → báo user, chờ hướng dẫn.

## Self-check trước khi báo Review

```bash
git diff --stat    # chỉ file BA scope?
git diff           # có hunk 🔒 / unrelated?
```

- [ ] Risk ID + **TM baseline + TM predict** ↔ diff ↔ test **match**
- [ ] TM predict 🔴 trong scope không bị phá
- [ ] Đã chạy **TM regression** BA §9 + **API domino** (risk-matrix §1)
- [ ] Không đụng 🔒 (risk-matrix + coder-map)
- [ ] Không rewrite
- [ ] `ReadLints` OK
- [ ] Review → `./gradlew test{ScreenId}` PASS

## Layer boundary

`.ws → .app → .dom → .infra` — Entity không vào WS; logic nghiệp vụ không vào infra.

## Script & tooling — cấm rải file

- **Cấm** tạo `.py` / `.cjs` / `.mjs` one-off trong `view/**`, `uk.fn/**`, root — dùng
  `uk.vue/.../build/cli/` hoặc ghi quy trình vào skill này.
- Cần script mới cho hub → thêm vào `build/cli/` hoặc `build/codegen/`, wire qua
  `npm run uk` / Gradle.
- Product formula pipeline → chỉ `finance-formulas/scripts/` (SSOT có sẵn).
- **Sau Coder:** cập nhật **Nhật ký** bên dưới.

### Nhật ký

| Ngày | Việc đã làm |
|------|-------------|
| 2026-06-30 | Xóa script agent rải catalog (`localize-catalog-vi.mjs`, `_translate-catalog-batch2-vi.mjs`, `scaffold-catalog-page.cjs`); cập nhật `ComponentPageTemplate.vue` comment. |

## Sau Coder

→ `Skill(screen-review)` (verify surgical + 🔒) → `Skill(screen-unit-test)` PASS
