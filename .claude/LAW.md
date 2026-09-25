# LAW — living UI SoT (Lane C)

**supersedes:** fill-width 2400 trên analysis desk; pair `column-gap: 12`; đơn vị ngoài ô; chart `min-height: 320` trừ khi màn/LAW nói khác; criteria-gap 12px như khe B2. Archive `.mdc` và `docs/ui-governance` = reference only.

## PRECEDENCE
1. User message phiên này
2. File này (`LAW.md`) — **SSOT duy nhất** cho routine screen edit (Lane C), toàn bộ `uk.fn/**/view/**`
3. Skill đang invoke
4. Path-scoped reference (đọc khi path khớp, không auto-attach — Claude Code không có glob hard
   như Cursor `.mdc` cũ): [`fn-uk-constitution.md`](./fn-uk-constitution.md) (`uk.fn/**/view/**`) ·
   [`fn-be-python-ddd.md`](./fn-be-python-ddd.md) (`uk.core/**`, `uk.fn/fn.ctx/**`)
5. Archive / U1 (`09-uk-fn-vue-design-constitution.md`) / `FINAL-UI-CONSTITUTION.md` = tra cứu chi
   tiết/rationale khi LAW.md không nói rõ 1 pattern cụ thể — **không MUST**, không được override
   LAW.md khi 2 bên khác nhau. (Thống nhất 2026-08-31 — 3 file này trước đó tự nhận là SoT/authority
    cùng lúc, xem  Round 4 — **tra cứu, không phải input runtime**.)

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
- Đọc 15 constitution / `FINAL-UI-CONSTITUTION` / `MAP.md` trừ khi skill chỉ định **một** file.
- Invent Vue chrome; đè `.nts-input` / `.proceed` / help / tab / combo trong CSS màn (width cell OK).
- Commit / `npm run dev` trừ khi user xin.
