# Evidence — FIN-P01 Repository & Architecture Discovery

Generated 2026-10-22. All evidence from file reads at working tree (commit state).

## Inputs verified (authoritative, per P01 task file)

| # | Input | Path | Status |
|---|-------|------|--------|
| I1 | CLAUDE.md / AGENTS.md / fn-router.md / LAW.md | `.claude/governance/` | VERIFIED |
| I2 | PROTOTYPE-LAW.md, MATRIX.md, REGISTRY.md | `.claude/screens/` | VERIFIED |
| I3 | Audit reality artifact | `.claude/work/audit/domain_reality/audit_data_reality.md` | VERIFIED |
| I4 | fn.ctx README + PARITY.md | `uk.fn/fn.ctx/` | VERIFIED |
| I5 | package.json + uk.cjs | `uk.vue/src/main/webapp/` | VERIFIED |
| I6 | Production view tree | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/` | VERIFIED (empty) |
| I7 | 3 generated types | `uk.vue/src/main/webapp/screen-runtime/types/` | VERIFIED (all empty) |

## Findings

### T1 — LAW.md precedence (§PRECEDENCE/§BOUNDARY/§MUST/§MUST NOT)
`.claude/governance/LAW.md:5–17` — precedence chain:
1. User message phiên này
2. LAW.md — SSOT duy nhất Lane C, toàn bộ `uk.fn/**/view/**`
3. `uk-design/RULES.md` — canonical rule UI ngoài phạm vi LAW
4. Path-scoped reference: `fn-uk-constitution.md`, `fn-be-python-ddd.md`, `fn-formula.md` — **đọc khi path khớp, KHÔNG auto-attach** (Claude Code không có glob hard như Cursor `.mdc`)
5. `.claude/archive/**` — reference only, KHÔNG override LAW.md

`LAW.md:19–22` BOUNDARY: LAW/uk-design quyết định UI (layout, spacing, gap, unit, chrome, card, table/chart pair, tab, component, viewport); KHÔNG quyết định business (entity, data model, công thức, analytics → `investment-architecture`).
`LAW.md:39–43` MUST NOT: không gate SPA #0–29; không invent Vue chrome / đè `.nts-input`/.proceed/help/tab/combo; không quyết định entity/data model/công thức/analytics; không commit/npm run dev trừ khi user xin.
→ **Path-scoped reference không auto-attach; `.claude/screens/**` là REFERENCE không phải SSOT; spec mâu thuẫn code → `uk.fn/**/view/**` thắng.** PASS.

### T2 — fn-router.md ownership & conflict
`.claude/governance/fn-router.md:11–15` ownership table: `investment-architecture` sở hữu DDD decisions / investment domain; `uk-design` sở hữu screen/UI design & implementation; `LAW.md` > `uk-design/RULES.md` > section file > `fn-uk-constitution.md` > `archive/` (§Conflict:97).
→ `uk-design` > `investment-architecture` về UI; `LAW.md` > `uk-design/RULES.md` về scope. PASS.

### T3 — T12 depth classification from audit artifact
`.claude/work/audit/domain_reality/audit_data_reality.md:126–131`:
- FULL: 36 (ACC001a, ACC002a, ACC005a, ANL001a, ANL002a, APA001a/002a/003a/101a, CAS001a/002a/003a, CFN001a–004a, DAT001a–003a, DAT005a/006a, DAT007a, DAT104a, DAT200a, FRM001a, HOM001a, ORD001a, PFL001a, PFL002a, SEC001a/002a/003a, TAX001a/002a, TSX001a/002a/002b)
- PARTIAL: 32
- SHELL: 18 (ACC003a, ACC102a, CFN101a, PFL002b/f, SET001b/c/d, SET002a–004a, SYS105a, UID002a)
Data source: MOCK 60, BACKEND 15, EMPTY 0. Tests: 39/86 (45%). PASS.

### T4 — Screen ID convention (MATRIX.md + REGISTRY.md)
- `.claude/screens/MATRIX.md:6` — 68 unique screen groups, 83 SPEC.md files (variants), sections §1–§14 required per SPEC.
- `.claude/screens/REGISTRY.md:14–16` — 77 prototype screens (`.claude/screens/prototype/src/views`), 17 contexts (HOM, PFL, SEC, ORD, ACC, TAX, ANL, SET, APA, CAS, CFN, DAT, FRM, GOV, SYS, TSX, UID). Convention prototype: `CTX/nnn/v` (ví dụ `ACC/001/a`).
- Production: `programs.json` / `_PROGRAMS` Django registry **đã bị xoá** (REGISTRY.md:3–8, 34–41). Không thể verify 62 entries production — discrepancy ghi vào CHƯA LÀM/BLOCKED dưới đây.
→ Prototype convention ghi rõ; production registry gone. PASS (với discrepancy nêu rõ).

### T5 — Generated types EMPTY
- `uk.vue/src/main/webapp/screen-runtime/types/routing-graph.generated.ts` (29 lines): `ROUTING_GRAPH = []`, `ROUTING_BUILD_MODULES = []`
- `screen-dev-loaders.generated.ts` (20 lines): `SCREEN_DEV_LOADERS = {}`
- `screen-bean-ids.d.ts` (12 lines): `interface UkScreenBeanMap {}`
→ Codegen pipeline intact (`syncCodegen`, `generate-routing-graph.cjs` tham chiếu) nhưng inputs gone → output EMPTY. PASS.

### T6 — fn.ctx DDD layering & parity
- `uk.fn/fn.ctx/README.md:9–12`: `dom`/`app` = no Django; `ws` = thin HTTP → app; depends on uk.core; Sources Root = uk.fn/fn.ctx.
- `uk.fn/fn.ctx/PARITY.md`: Java → Python parity convention; module statuses (ffr.dom.cashflow done, func.dom.formula partial/stub, etc.); platform nav done.
PASS.

### T7 — uk.vue package.json + uk.cjs
- `uk.vue/src/main/webapp/package.json:15`: `"uk": "node build/cli/uk.cjs"` — Node CLI dispatcher; scripts `build`, `dev`, `check`, `test`, `vite:ui`, `vite:common` (Vite 4 + esbuild).
- AGENTS.md Dev: Forbidden `backend/`, `uk.be/`, Gradle/JDK toolchain. Không tìm thấy Gradle toolchain trong package.json / uk.vue.
→ Build = Vite 4 + esbuild qua `npm run uk -- ...`; Gradle gitignored/retired stub. PASS.

### T8 — Production view tree empty
`Get-ChildItem` on `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/` → no output (0 files). Dir exists, empty; deleted commit f91e4f16 (per 00-shared-contract §0.1).
→ Cảnh báo: production `uk.fn/fn.web/view/` = 0 files. PASS (state confirmed).

### T9 — PROTOTYPE-LAW promotion rule
`.claude/screens/PROTOTYPE-LAW.md:4–5, 84–92` — LAW.md path-scoped `uk.fn/**/view/**` KHÔNG auto-attach prototype; `programs.json` không phải runtime SoT prototype (đã xoá); generator production không sửa; **chỉ promote sau khi chủ dự án xác nhận `OK PROMOTE TO PRODUCTION`**; không tự động promote prototype sang production trước batch đầu user phê duyệt.
PASS.

## Acceptance criteria (T1–T9)
T1 PASS — LAW.md precedence + boundary + MUST/MUST NOT recorded.
T2 PASS — fn-router.md ownership + conflict resolution recorded.
T3 PASS — FULL 36 / PARTIAL 32 / SHELL 18 recorded from audit artifact.
T4 PASS — MATRIX.md (68 groups / 83 SPECs) + REGISTRY.md (77 screens / 17 ctx / convention CTX/nnn/v) recorded; production _PROGRAMS 62 entries NOT verifiable (registry deleted) — discrepancy noted.
T5 PASS — 3 generated types EMPTY confirmed.
T6 PASS — fn.ctx dom/app no Django, ws thin HTTP→app, Java→Python parity recorded.
T7 PASS — uk.cjs Node CLI dispatcher; Gradle/JDK forbidden; Vite 4 + esbuild recorded.
T8 PASS — production view/ = 0 files confirmed.
T9 PASS — no auto-promote prototype→production before user first-batch approval recorded.

## Discrepancy / open item
Production Django `_PROGRAMS` 62 entries cannot be verified because `programs.json` and the production view tree are deleted (commit f91e4f16). Only prototype inventory remains. This does not block P01; flagged for P02/P09/P10 context.

## File modified
- `.claude/work/tasks/kilo-tasks/STATUS.md` — P01 row TODO → DONE with summary + evidence pointer.
