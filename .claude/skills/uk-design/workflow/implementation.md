# Workflow 3 — Implementation (surgical fix)

> Nguồn: `screen-coder` + `fn-fix` + `fn-screen-shell`. Canonical rule: [`../RULES.md`](../RULES.md) §4.

---

## 1. Nguyên tắc vàng

> **Hỏng ở đâu, sửa ở đó. Fix bug không được làm fail hết màn hình.**
> **Màn chưa phát sinh bug → cấm refactor cả màn** — rủi ro phá baseline.

| Được | Cấm |
|------|-----|
| Sửa đúng dòng/block trong vùng ✅ | Rewrite cả method/class |
| Chèn 1–5 dòng guard/null-check | Refactor "cho sạch" / dọn cả file |
| Sửa branch notificationKey trong scope | Đụng khối 🔒 |
| Giữ Input/Output contract | Đổi JSON shape không qua BA |
| Fix đúng TM bug trong BA §9 | Sửa logic không liên quan "tiện tay" |

**Logic mới — DỪNG.** Gap không có trong BA / không có pattern sẵn → báo user, chờ hướng dẫn.

---

## 2. Điều kiện trước khi chạm file

- [ ] User đã OK BA ([`discovery.md`](./discovery.md) §B9)
- [ ] Không phải `new-logic` chưa có hướng dẫn

---

## 3. Đọc trước (bắt buộc, đúng thứ tự)

| # | Tài liệu | Mục đích |
|---|----------|----------|
| 1 | `{screenId}/workflow.md` Phần 1 + § API scope | Tổng quan nghiệp vụ |
| 2 | `{screenId}/workflow.md` Phần 2 | Domain↔Entity, field map |
| 3 | **`{screenId}/risk-matrix.md`** § API + §1 domino | Risk ID, API regression |
| 4 | **`{screenId}/test-matrix.md`** §3 + TM **predict** 🔴 trong scope | Bug tương lai bị phá khi fix |
| 5 | `{screenId}/workflow-fe-map.md` | FE: Vuex, header, blob |
| 6 | `{screenId}/workflow-coder-map.md` § API | BE: 🔒 / ⚠️ / ✅ |
| 7 | BA output — Risk ID + Files scope | Traceability |
| — | [`.claude/LAW.md`](../../../LAW.md) | Living UI SoT |
| — | [`../implementation/ui-stack.md`](../implementation/ui-stack.md) | Gate shell/component |

> Màn chưa có `workflow-coder-map.md` → đọc workflow Phần 2 + business analysis. **Không đoán logic.**

---

## 4. Nếu task đụng FE (`.vue` / `.vm.ts`)

Trước khi viết template/component:

1. Đọc [`../implementation/ui-stack.md`](../implementation/ui-stack.md) + U0 `CHECKLIST-vue-edit.md` + U1 Articles I–III + `fn-uk-constitution.md`.
2. Chọn layout archetype ([`../implementation/patterns.md`](../implementation/patterns.md)).
3. Chọn tag ([`../implementation/ui-stack.md`](../implementation/ui-stack.md)).
4. **Không** tự dựng lại thứ đã có trong catalog.

Nếu tạo màn mới cần vào menu: nhớ `ProgramsManager` (4 file Java trong `uk.com.web`).

---

## 5. Workflow `/fn-fix`

### 5.1 Resolve scope

- Arg path → màn đó (và sibling **chỉ khi** user nói fleet/group)
- `fleet` hoặc không có arg → đọc `queue.yaml` `items[]` `status: pending`
- Queue rỗng → **hỏi user** cho screenId/path. Không tự invent fleet khổng lồ.

### 5.2 Per item

1. Mở `index.vue` + `*.style.css` (+ vm nếu cần).
2. Phân loại: SET MD · Main · Criteria · khác.
3. Áp checklist section tương ứng:
   - SET → [`../screen/form.md`](../screen/form.md)
   - Main analysis → [`../screen/dashboard.md`](../screen/dashboard.md)
   - Criteria → CRITERIA-GAP-001 ([`../design/spatial-relational.md`](../design/spatial-relational.md))
4. Sửa **tối thiểu** file; giữ chuỗi domain / `codeLabel` trên form.
5. Sửa SoT SCSS/Vue control → `npm run vite:common` trong `uk.vue/.../webapp`.
6. Mark `done` trong queue + append `done.json`.

### 5.3 Artifacts

| File | Vai trò |
|------|---------|
| `queue.yaml` | Work list |
| `done.json` | Completed items |
| `report.md` | Summary lần chạy |
| `VALIDATE.md` | Checklist validate |

### 5.4 Dừng

- `report.md` ngắn: đường dẫn đã đổi · residual · validate pass/fail
- **Không commit** trừ khi user yêu cầu

---

## 6. Self-check trước khi báo Review

```bash
git diff --stat    # chỉ file trong BA scope?
git diff           # có hunk 🔒 / unrelated?
```

- [ ] Risk ID + TM baseline + TM predict ↔ diff ↔ test **khớp**
- [ ] TM predict 🔴 trong scope không bị phá
- [ ] Đã chạy TM regression + API domino
- [ ] Không đụng 🔒
- [ ] Không rewrite
- [ ] Lint OK
- [ ] `vite:common` đã chạy nếu đụng SoT
- [ ] Build sạch (template không mojibake / broken quote)
- [ ] Test PASS → [`../qa/review.md`](../qa/review.md) → [`../qa/testing.md`](../qa/testing.md)

---

## 7. Layer boundary

`WS → App → Dom → Infra` — Entity không vào WS; logic nghiệp vụ không vào infra.

---

## 8. Script & tooling

- **Cấm** tạo `.py` / `.cjs` / `.mjs` one-off trong `view/**`, `uk.fn/**`, root
- Script mới cho hub → `uk.vue/.../build/cli/` hoặc `build/codegen/`, wire qua `npm run uk` / Gradle
- Product formula pipeline → chỉ `finance-formulas/scripts/`
- Cần script cho UI → thêm vào skill này, không rải file

---

## 9. Anti-patterns

- Gate SPA / `spa.html` / FIN* làm SoT
- Thiết kế lại tím / random cards
- Commit không hỏi
- Mở rộng toàn monorepo khi user chỉ nêu 1 màn
- "Cleanup layout" lan sang màn khác ngoài gap review
