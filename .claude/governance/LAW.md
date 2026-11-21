# LAW — living UI SoT (Lane C)

**supersedes:** fill-width 2400 trên analysis desk; pair `column-gap: 12`; đơn vị ngoài ô; chart `min-height: 320` trừ khi màn/LAW nói khác; criteria-gap 12px như khe B2. Archive `.mdc` và `docs/ui-governance` = reference only.

## PRECEDENCE
1. User message phiên này
2. File này (`LAW.md`) — **SSOT duy nhất** cho routine screen edit (Lane C), toàn bộ `uk.fn/**/view/**`
3. s7 catalog (`s7-screen-design/13-financial-layout-systems-library.md` → `16-uk-classic-viewport.md`) — rule UI ngoài phạm vi LAW (`RULES.md` đã xóa 2026-10-14, nội dung gộp vào file này)
4. Path-scoped reference (đọc khi path khớp, không auto-attach — Claude Code không có glob hard
   như Cursor `.mdc` cũ): [`fn-uk-constitution.md`](fn-uk-constitution.md) (`uk.fn/**/view/**`) ·
   [`fn-be-python-ddd.md`](fn-be-python-ddd.md) (`uk.core/**`, `uk.fn/fn.ctx/**`)
5. `.claude/archive/**` (gồm constitution pack cũ `09-uk-fn-vue-design-constitution.md` (now in skills/s7-screen-design/),
   `FINAL-UI-CONSTITUTION.md`, `.mdc` gốc) = tra cứu chi tiết/rationale khi LAW.md không nói rõ
   1 pattern cụ thể — **không MUST**, **không** được override LAW.md khi 2 bên khác nhau.

> Nguyên tắc chung của cả hệ thống (đọc policy, cascade-read guard, audit scope) do
> `.claude/governance/AGENTS.md` sở hữu. File này chỉ sở hữu **luật UI**.

## BOUNDARY
- `LAW.md` / `s7-screen-design` quyết định **UI**: layout, spacing, gap, unit, chrome, card, table/chart pair, tab, component, viewport.
- **Không** quyết định business: entity, data model, công thức, analytics → `s4-investment-architecture`.
- Không tạo Entity / tự tính lại metric chỉ vì UI cần. Cần business meaning → handoff `s4-investment-architecture`.

## MUST
- Desk: Criteria B1 → (nếu có) hàng card → content (KPI/B2, MD, table‖chart) → `#actions`.
- B1: label trên control; 1 chrome box (`border`+`radius`+`padding: var(--uk-app-gap)`); `width: fit-content`.
- B2: label trái, control phải; editor/help/unit bọc `.uk-app-value-cell`; host `nts-*` = `display:contents`.
- Help: không first-child của value-cell; không trong `.nts-input`. Concept → cạnh label. Value → sau box. `position="right center"` = popup.
- Gap: `--uk-app-gap: 15px` giữa sibling B2 / criteria. `gap: 4px` CHỈ trong `.uk-app-field`. KHÔNG dùng gap để thu hẹp width. Dính = thiếu gap, không clamp 9–12rem.
- Cards (decision/aside): 1 hàng ngang; mỗi card = 1/4 `calc((100% - 3 * gap) / 4)` kể cả 1 card; ≥5 `overflow-x: auto`. CẤM full-width, stack dọc, stretch cạnh KPI.
- Units: TRONG ô number (`symbol-char`, phải). CẤM span đơn vị ngoài editor. Table: đơn vị trên header, không nhét chuỗi cell.
- Pair table‖chart: luôn 2 pane cùng lúc (cấm toggle XOR). Pair ôm nội dung (`fit-content`), KHÔNG full-bleed trừ BA. Chart height = chiều cao bảng viewport khi user/chốt màn (APAR-002 DPO).
- Tabs analysis: dọc (DATA-002/003). Giữ ngang MD: CFO-003, CFO-006. CẤM nested tabs. Parent `.tabs-content` `overflow: hidden` nếu TGrid tự scroll.
- Page width analysis: `max-width: 1400`. Fill-width 2400 CHỈ màn grid-list rộng (fleet) — không áp analysis desk.
- Vue: không orphan `v-else` / help/span giữa `v-if`/`v-else` (compile 500).
- Formula: toán = Python `FormulaCatalog`; VM không nhân bản `WACC_CANONICAL`.
- UK chrome: `nts-*` SoT = KO sass `nts.uk.com.js.web/.../lib/nittsu/ui/style/sass/`. Vue shims = glue only. Sửa `uk.vue` CSS → rebuild `common.bundle` + hard refresh.

## MUST NOT
- Gate SPA #0–29 / `build-spa` / `spa.html` ở lane C hoặc D.
- Invent Vue chrome; đè `.nts-input` / `.proceed` / help / tab / combo trong CSS màn (width cell OK).
- Quyết định entity / data model / công thức / analytics (thuộc `s4-investment-architecture`).
- Commit / `npm run dev` trừ khi user xin.
