# PIPELINE — uks.fe → FN shell (PROMPT 1→8)

| Phase | Status | I/O |
|-------|--------|-----|
| **1** Research contract | **SEALED** | `00-uks-fe-layout-interaction-contract.md` |
| **1b** FRONTIER ADR | **SEALED** | ADR-FE-01…05 |
| **2** Skill + rule | **SEALED** | `skills/fn-screen-shell` · `rules/fn-screen-shell.mdc` |
| **3** Shell runtime | **SEALED** | `AppPageLayout` + `fmt.ts` + `AppShellDialog` |
| **4** Migrate 2 mẫu | **SEALED** | `CFN/001/a` · `cf/004` |
| **5** Audit + lô A/B/C | **SEALED** | `_tools/audit_screen_shell.py` · report · P0=0 |
| **6** Interaction playbook | **SEALED** (re-verify) | `00b-uks-fe-interaction-playbook.md` (I-01…I-10 + I-10b) |
| **7** Recursive Best-First | **SEALED** (re-run) | P0=0 · FRONTIER=ADR only · `_tools/PROMPT7-recursive-report.md` |
| **8** External refs | **SEALED** (re-verify) | `08-external-refs-gap-map.md` — GAP→UK/ADR only |

## ACTIVE

`TERMINATED` — pipeline shell layout/interaction **1→8 hoàn tất** 2026-08-01 (P8 re-verify).

Muốn mở lại: chỉ khi P0 regression · BA mở ADR-FE-01…03/06 · hoặc ticket component mới.

## Vận hành (sau TERMINATED)

| Việc | Lệnh / path |
|------|-------------|
| Audit trước PR FE | `npm run audit:screen-shell` (cwd `uk.vue/.../webapp`) hoặc `python .claude/fn-sceen/vue-ui-components/_tools/audit_screen_shell.py --fail-on-p0` |
| Smoke static màn nóng | `_tools/SMOKE-hot-screens.md` |
| App thật | `npm run uk -- run` · `dev HOM/001/a` · `demo` (catalog `demo/001/c`) |
| Blocker `uk run` | ~~`TSX/001/a` esbuild miss Vite~~ → **FIXED** `moduleNeedsFullVite` (không sticky-cache esbuild; scss/katex/nested `.vue` → Vite). Verify: Vite build `TSX/001/a` OK |
| Nghiệp vụ / bug | Skill `fn-screen-shell` bắt buộc — **không** research layout thêm |

## Re-run audit

```bash
python .claude/fn-sceen/vue-ui-components/_tools/audit_screen_shell.py --fail-on-p0
# hoặc
cd uk.vue/src/main/webapp && npm run audit:screen-shell
```

## Nợ giữ (ADR)

| ID | Nội dung |
|----|----------|
| ADR-FE-01 | EmployeeFilter |
| ADR-FE-02 | Dual-list 1:1 |
| ADR-FE-03 | Không copy StepProgress CSS |
| ADR-FE-06 | `app-dashboard-layout` trên HOME/CF-001 = intentional P1 (tile density) |

ADR-FE-04 audit tooling · ADR-FE-05 playbook → **DONE**.
