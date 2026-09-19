# UK RECONSTRUCTION REPORT

> Generated: 2026-08-27 — reverse-engineered from surviving code; no git rollback.

---

## A. WHAT WAS LOST

- **Mega menu navigation integration** — FE called legacy COM webapp (`NAV_WEBAPP_ID = 'com'`) while Django only exposed `/nts.uk.fn.web/webapi/navigation/tree`. API failures returned `EMPTY_TREE` silently → `HeaderNavigationMenu` never rendered (`v-if="tree && tree.masters.length"`).
- **`normalizeNavigationTree()`** — removed from `fetch-navigation-tree.ts` while unit test still imported it.
- **HOME → APAR links** — R4 priority/radar cards had `targetScreenId: undefined` despite APAR001_A being fully implemented.
- **COM backward-compat route** — no `/nts.uk.com.web/webapi/navigation/tree` on Django stack.

**Not lost (code intact):** VM, Vue, `@Bean`, `programs.json`, `routing-graph.generated.ts`, `navigation_tree_builder.py` for all hub screens.

---

## B. WHAT STILL EXISTED

| Screen | VM | Vue | @Bean | Program | Routing | Nav tree |
|--------|----|----|-------|---------|---------|----------|
| HOME001_A | ✓ | ✓ | ✓ | HOME001A | navigable | ✓ |
| CFO001_A | ✓ | ✓ | ✓ | CFO001A | navigable | ✓ |
| CFO002_A | ✓ | ✓ | ✓ | CFO002A | navigable | ✓ |
| CF002_A | ✓ | ✓ | ✓ | CF002A | navigable | ✓ |
| DATA001_A | ✓ | ✓ | ✓ | DATA001A | navigable | ✓ |
| APAR001_A | ✓ | ✓ | ✓ | APAR001A | navigable | ✓ |
| SIIF001_A (G0) | ✓ | ✓ | ✓ | SIIF001A | navigable | ✓ (hidden group) |

Canonical lifecycle (from HOME001_A):

```
@Bean(defineScreenRegistration({ path, layout }))
  → *.a.vm.ts
  → index.vue (getModel('SCREEN_ID'))
  → ScreenLayout / mountScreen
  → routing-graph.generated.ts (codegen)
  → navigation_tree_builder.py
  → fetchNavigationTree → HeaderNavigationMenu
```

---

## C. WHAT WAS REBUILT

1. **`fetch-navigation-tree.ts`** — FN-first webapp resolution (`location.currentAppId ?? 'fn'`), COM fallback, restored `normalizeNavigationTree()`, cache + inflight dedupe.
2. **Django COM compat** — separate `nav_compat_com` router at `/nts.uk.com.web/webapi/navigation/tree` (same `NAV_TREE`).
3. **HOME001_A links** — R4 priority + radar → `APAR001_A`.
4. **Audit tooling** — `uk.core/scripts/audit_uk_screens.py` + `uk.core/tests/test_uk_screen_audit.py`.

---

## D. WHAT WAS FIXED

| Issue | Fix |
|-------|-----|
| Empty mega menu | FE resolves `fn` first; BE serves both FN + COM paths |
| Silent nav failure | Try primary then fallback webapp before `EMPTY_TREE` |
| Missing normalize | Restored group reorder/rename/hide for mega menu |
| HOME APAR disabled | Enabled `targetScreenId: 'APAR001_A'` on R4 cards |
| Ninja router mount error | Separate `nav_compat_com` router instance for COM prefix |

---

## E. NAVIGATION

- **FE:** `fetchNavigationTree()` → `POST /nts.uk.{fn\|com}.web/webapi/navigation/tree`
- **BE:** `NavigationTreeBuilder.build()` via `NAV_TREE` in `navigation_router.py`
- **Hidden from menu:** `Rủi ro Đầu tư Quốc gia (thăm dò)` (SIIF/G0 prototype)
- **G0 from HOME:** intentionally disabled (`targetScreenId: undefined`) — SIIF001_A is explore-only

---

## F. ROUTING

- Source of truth: `@Bean` + `programs.json` → `build/codegen/generate-routing-graph.cjs`
- All key screens present with `navigable: true` — **no manual patch to generated file**
- Regeneration not required (no drift detected in audit)

---

## G. SCREEN REGISTRATION

All key screens follow canonical `@Bean` + `defineScreenRegistration` pattern. No duplicate registrations added.

---

## H. BUILD

| Check | Result |
|-------|--------|
| Python import (`config.api`) | PASS |
| UK screen audit script | PASS (6 PASS, 1 WARN) |
| `test_navigation_tree.py` | PASS |
| `test_uk_screen_audit.py` | PASS |
| TypeScript lints (fetch-navigation-tree.ts) | PASS |
| Full FE rebuild (`npm run build`) | Not run (integration fix only) |

---

## I. TEST

```
HOME001_A    PASS
CFO001_A     PASS
CFO002_A     PASS
CF002_A      PASS
DATA001_A    PASS
APAR001_A    PASS
SIIF001_A    WARN  (G0 prototype — by design)
```

Pytest: `test_uk_screen_audit.py` + `test_navigation_tree.py` — **3 passed**

Run audit anytime:
```bash
python uk.core/scripts/audit_uk_screens.py
```

---

## J. REMAINING ISSUES

1. **G0 / SIIF001_A** — screen exists and is in nav tree (hidden group) but HOME hero G0 card stays disabled until SIIF MVP is declared.
2. **FE full build** — not executed in this session; recommend `npm run test` in `uk.vue/src/main/webapp` after pulling.
3. **Manual E2E** — verify mega menu in browser with BE running on dev ports.

---

## K. FILES MODIFIED

- `uk.vue/.../navigation/fetch-navigation-tree.ts`
- `uk.core/config/api.py`
- `uk.fn/.../view/home/001/a/home001.a.vm.ts`

---

## L. FILES CREATED

- `uk.core/scripts/audit_uk_screens.py`
- `uk.core/tests/test_uk_screen_audit.py`
- `docs/reports/UK-RECONSTRUCTION-REPORT.md` (this file)

---

## M. FILES INTENTIONALLY NOT TOUCHED

- `routing-graph.generated.ts` (generated — no drift)
- `navigation_tree_builder.py` (complete `_PROGRAMS` / `_GROUPS`)
- `programs.json`
- All CFO/CF/DATA/APAR VM + Vue implementations
- Formula kernel / W2.5–W4 work (`docs/reports/FORMULA-*.md`)
