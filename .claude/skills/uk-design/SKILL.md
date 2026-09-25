---
name: uk-design
description: >-
  Single Source of Truth cho toàn bộ UI/UX + screen design + layout + responsive/viewport
  + UI implementation + UI review/audit của financial-app (uk.fn Vue FE, Lane C). Gộp từ
  fn-ui-stack, fn-set, fn-main, fn-fix, fn-audit, fn-commands, screen-agent/ba/coder/
  design/discovery/review/unit-test, uk-viewport-upgrade. Dùng cho: thiết kế màn mới, sửa
  layout/CSS, chọn component, đại tu group, viewport/UK-viewport, audit residual, review
  UI, layout decision record. KHÔNG dùng cho: product BA/FIRDE, formula Python, SPA
  pipeline fn-screen (Lane E).
disable-model-invocation: true
---

# uk-design — UI/UX & Screen Design SoT

> Skill duy nhất của `.claude/skills/`. Đọc `LAW.md` **trước**, rồi đọc skill này.
> Đây là **nguồn luật UI duy nhất** — không còn skill nào ngang hàng.

---

## 1. PRECEDENCE (thứ tự tuyệt đối)

| # | Nguồn | Vai trò |
|---|-------|---------|
| 0 | Message của user trong phiên này | — |
| 1 | [`.claude/LAW.md`](../../LAW.md) | **Living UI SoT — thắng mọi thứ** (`AUTH-01`) |
| 2 | **Skill này** (`uk-design/RULES.md`) | Canonical rule cho mọi việc UI còn lại (`AUTH-02`) |
| 3 | [`.claude/fn-router.md`](../../fn-router.md) | Lane routing |
| 4 | Path-scoped: [`fn-uk-constitution.md`](../../fn-uk-constitution.md) (`uk.fn/**/view/**`) · [`fn-be-python-ddd.md`](../../fn-be-python-ddd.md) (BE) | Đọc khi path khớp |
| 5 | `archive/` (toàn bộ) | **Tra cứu chi tiết / rationale. KHÔNG được override LAW hay uk-design** (`AUTH-03`). Chỉ mở **một** file khi skill chỉ định tên |

> LAW.md và uk-design **không lặp lại nhau**. Khi khác → LAW thắng, ghi vào
> [`RULES.md §7 Conflict register`](./RULES.md).

---

## 2. SCOPE

**Thuộc:** UI/UX design · screen architecture · layout · component structure · responsive/viewport · design rules · screen mapping · implementation constraints (UI) · review/audit/QA liên quan UI.

**Không thuộc (đừng tải skill này):**

| Việc | Đi tới đâu |
|------|-----------|
| Product BA / FIRDE / decision spine | **KHÔNG ACTIVE** — đã archive (`C-06`, `C-13`) |
| Công thức Python / `FormulaCatalog` | [`.claude/fn-formula.md`](../../fn-formula.md) — **không có UI content** (`C-07`) |
| Lane B/E corpus (Gate, R0–R26, domain catalog, UX dictionary) | **KHÔNG ACTIVE** — đã archive 2026-09-25, **không còn active path** (`C-13`) |
| Pipeline SPA `fn-screen` / `build-spa` (Lane E) |  — **cấm ở Lane C** |
| Dev stack (port, kill script, MVVM) | [`AGENTS.md`](../../../AGENTS.md) · `screen-runtime/CLAUDE.md` |

---

## 3. WORKFLOW — chọn đúng nhánh

```text
Màn mới / chưa rõ cần gì?   → workflow/discovery.md
Muốn DESIGN lại 1 màn/group → workflow/design.md      (bắt buộc UI-DECISION.md)
Sửa màn có sẵn (surgical)   → workflow/implementation.md
Audit/scan residual (chỉ báo cáo) → qa/audit.md
Review trước khi báo cáo   → qa/review.md
Test/verify                 → qa/testing.md
```

### Slash → section

| Lệnh | Section |
|-------|---------|
| `/fn` | [`implementation/commands.md`](./implementation/commands.md) (router) |
| `/fn-fix` | [`workflow/implementation.md`](./workflow/implementation.md) |
| `/fn-set` | [`screen/form.md`](./screen/form.md) |
| `/fn-main` | [`screen/dashboard.md`](./screen/dashboard.md) |
| `/fn-audit` | [`qa/audit.md`](./qa/audit.md) |
| `/fn-ui` | [`workflow/design.md`](./workflow/design.md) |
| `/screen` | [`workflow/discovery.md`](./workflow/discovery.md) → tiếp `design` → `implementation` → `qa/review` |

---

## 4. ĐỌC FILE NÀO KHI NÀO

**Quy tắc chọn:** mở **đúng 1 group** khớp task, rồi mở **đúng 1 file** trong group đó.
Không đọc cả group. Không đọc `RULES.md` lần thứ hai.

| Task của bạn | Mở group | Mở file này **khi** |
|---------------|----------|---------------------|
| **Luật bắt buộc / cấm** | `RULES.md` | luôn — trước khi sửa bất cứ thứ gì |
| **Tái cấu trúc group** (12 phase `/fn-ui`) | `workflow/` | `design.md` |
| **Sửa 1 màn hiện có** | `workflow/` | `implementation.md` |
| **Audit · review · test** | `qa/` | `audit.md` / `review.md` / `testing.md` — theo loại việc |
| **Chọn layout / shell / pattern** | `implementation/` | `patterns.md` (§3 archetype matrix) · `ui-stack.md` (tag `nts-*`, U0/U1) · `interaction.md` |
| **Loại màn · grid · bảng · form · KPI · nav** | `screen/` | `architecture.md` (S1–S12) · `table.md` · `form.md` · `dashboard.md` · `navigation.md` · `patterns.md` |
| **Màu · spacing · a11y · viewport** | `design/` · `responsive/` | `visual-system.md` · `layout-grid-density.md` · `accessibility.md` · `viewport.md` · `responsive-rules.md` |
| **Tìm hiểu *tại sao*** (rationale đã migrate) | `design/` | `principles.md` · `spatial-relational.md` |

> File trong group chưa nêu tên ở trên → `ls` group đó, **đừng** đọc hết.
> Không có group nào cần đọc toàn bộ.

---

## 5. CORE PRINCIPLES (rút gọn — chi tiết ở `design/`)

1. **Một màn = một việc chính.** Không mô tả được bằng 1 câu → tách màn.
2. **Quan hệ trước, không gian sau, CSS cuối cùng.**
   `TASK → HIERARCHY → RELATION → SPACE → COMPONENT → CSS`
3. **Không bao giờ đặt component "vì còn chỗ".** Mỗi vị trí phải trả lời
   *WHY HERE / WHY THIS WIDTH / WHY BESIDE / WHY NOT TAB·MODAL·SPLIT*.
4. **UI hiện tại mặc định SAI về layout** — chỉ là input cho capability/binding/data.
5. **Một visual anchor duy nhất** trên màn composite (TABLE xor CHART xor FORM xor DETAIL).
6. **Ít rule hơn, mạnh hơn.** Rule mới phải qua Abstraction Test; 5 rule cùng ý → MERGE.
7. **Chiều sâu hơn chiều rộng.** Lint sạch nhưng sai hierarchy = FAIL.

---

## 6. CẤM CHUNG

- Đọc hết archive (`docs/ui-governance/`, `15 constitution`, `fn-screen/rules/`, `product-ba/`, `fn-screen/`)
  mỗi task — chỉ mở **một** file khi skill chỉ định đúng tên. `archive/` = REFERENCE ONLY,
  **không bao giờ override** LAW hay `uk-design`.
- Gate SPA #0–29 · `build-spa` · `spa.html` làm SoT ở Lane C/D.
- Tạo `.md` one-off trong `view/**`, `uk.fn/**`, root để ghi luật mới → sửa `uk-design` + `RULES.md`.
- Commit / `npm run dev` khi user chưa yêu cầu.
- Nhân bản luật chung ra từng folder view.

---

## 7. CẤU TRÚC

```text
uk-design/
├── SKILL.md                      ← entry point duy nhất
├── RULES.md                      ← canonical rule source
├── design/                       ← A. Core design
├── screen/                       ← B. Screen architecture
├── responsive/                   ← G. Viewport / responsive
├── workflow/                     ← C. Design workflow
├── implementation/               ← D. Functional UI
└── qa/                           ← E. QA / audit
```

> `MAP.md` (migration log 15 skill → 1 skill) đã archive 2026-09-25 → .

---

## 8. SAU MỖI TASK

Cập nhật **rule mới** vào [`RULES.md`](./RULES.md) (kèm `EVIDENCE`) hoặc file section tương ứng.
Không tạo file mới để ghi một rule.

**Conflict mới?** → thêm vào [`RULES.md §7 Conflict register`](./RULES.md) với trạng thái
`OPEN` hoặc `RESOLVED (bằng chứng: …)`. Không tự âm thầm chọn 1 bên.
