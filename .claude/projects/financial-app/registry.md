# Screen Registry — financial-app

**Gate:** [../../framework/README.md](../../framework/README.md)  
**Process:** [../../framework/process/standard-fix-process.md](../../framework/process/standard-fix-process.md)  
**Discovery:** [../../framework/discovery/codebase-scan-method.md](../../framework/discovery/codebase-scan-method.md)

---

## Legend

| Status | Agent MUST |
|--------|------------|
| `ready` | Phase 1–4: BA → ⛔ GATE → Coder → Review → Test |
| `planned` | **Discovery** → **Phase 0** — [new-screen-bootstrap.md](../../framework/process/new-screen-bootstrap.md) |

**Screen key:** `{webapp}-{module}-{num}` (vd. `fn-demo-001` → `uk.fn/.../view/demo/001/a/`)

---

## Screens

| Screen key | Mô tả | View path | Status | Agent | Test |
|------------|-------|-----------|--------|-------|------|
| fn-demo-001 | UI catalog demo + Finance Formula Calculator | `uk.fn/.../view/demo/001/a/` | ready | [AGENT.md](./screens/com-demo-001/AGENT.md) | — |
| fn-func | Corporate finance formulas #1–#510 | `uk.fn/fn.ctx/func/` | ready | DOM + WS | golden |
| fn-insight-slice | **P0** DATA→GOV→CFO→HOME + CF/APAR stub app | `ctx/func/insight` + 6 màn wire | ready | [VERTICAL-SLICE](../../../../fn-sceen/VERTICAL-SLICE.md) | `InsightAppServiceStubTest` |
| fn-home-001 | Hub HOME-00 | `view/home/001/a` | **TERMINATION** · NỢ OK · view-vm PASS | [AGENT.md](./screens/fn-home-001/AGENT.md) | `home001.a.vm.test.ts` |
| fn-cfo-001 | Dupont + ROIC/EVA | `view/cfo/001/a` | wire stub · P0 done · view-vm PASS | Insight dupont/roic | `cfo001.a.vm.test.ts` |
| fn-cfo-002 | Z″ + covenant | `view/cfo/002/a` | wire stub · P0 done · view-vm PASS | Insight zscore/covenant | `cfo002.a.vm.test.ts` |
| fn-data-006 | Bulk BCTC | `view/data/006/a` | wire stub · view-vm PASS | Insight import | `data006.a.vm.test.ts` |
| fn-gov-001 | CERT | `view/gov/001/a` | wire stub · view-vm PASS | Insight certify | `gov001.a.vm.test.ts` |
| fn-cf-002 | Dự báo 13 tuần | `view/cf/002/a` | wire stub · view-vm PASS | Insight cf/* | `cf002.a.vm.test.ts` |
| fn-apar-001 | Aging AR | `view/apar/001/a` | wire stub · view-vm PASS | Insight apar/aging | `apar001.a.vm.test.ts` |

> **AUTO CONTINUE (2026-07-31):** P0 Decision-Pack slice = *live stub* đủ #CT tối thiểu (bảng §6). NỢ blocked/new-logic ghi ADR — không GATE. Xem [ADR-BLOCKED-NODES.md](./ADR-BLOCKED-NODES.md).

> Legacy `fov/frp/frs/fst/fse`: **đã xóa view + gỡ registry** (cleanup 2026-08-01 · TAXONOMY-MAP). Không bootstrap Screen Agent trên taxonomy cũ.
> Menu SoI: HOME→DATA→GOV→CFO(001–004,101–102)→CF→APAR→FORM→SYS→FUNC. FFR/SIIF/CFO-05…09 **đã xóa view** (đợt 2 · 2026-08-01), không còn trên đĩa lẫn menu.
> Dev stack: màn mặc định `home/001/a` (`build/cli/lib/demo-urls.cjs`) — gỡ màn nào thì `demo-urls.test.cjs` báo đỏ trước khi `uk run` timeout.
>
> Consolidation: [CONSOLIDATION.md](../../../../CONSOLIDATION.md)

---

## Thêm màn (Phase 0)

1. Discovery: `@.claude/skills/screen-discovery/SKILL.md` + Screen key
2. Copy templates → `screens/{screenKey}/`
3. Status → `ready`, link `AGENT.md`
4. Gradle/npm test task nếu có (stack guide)

---

## Search hints

```bash
# View + VM
rg -l "demo/001" uk.fn --glob "*.{vue,ts}"
# Component hub
rg -l "NtsDatePicker" uk.vue/src/main/webapp/vue-ui
# Backend WS
rg -n "@RestController|WebService" uk.core uk.fn --glob "*.java"
```
