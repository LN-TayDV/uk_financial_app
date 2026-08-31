# 23 — UI Implementation Specification (2026-08-03, corrected 2026-08-03)

## Correction — this document originally specified 3 new screens that were already built

The first pass of this document specified 3 candidate screens (Inventory roll-forward, Cap Table/dilution, CAPEX/Fixed-Asset register) as if they didn't exist yet. That was wrong: this repo's own `registry.md` shows all 3 were already implemented in an earlier session (commit `bef784c "Reverse-engineer CBM Excel model, close Inventory/CAPEX gaps, add historical cap table screen"`), using `docs/excel-analysis/` as their own source — the same audit trail this document draws from. The error happened because the coverage matrix (`20-excel-to-application-coverage.md`) was built by re-deriving gaps from the Excel side without first cross-checking `registry.md` for screens built since `10-ui-gap-analysis.md` was last current. Corrected in `20`, `21` (`ZOR-20`), `22`, and here.

**There is no new UI implementation work specified by this audit.** All three candidates already exist:

| Candidate | Screen | Status | Entry point |
|---|---|---|---|
| Inventory roll-forward / register (`XAM-07`) | `fn-apar-003` — Phân tích Hàng tồn kho | fe-built, 45/45 file PASS, **chờ user xác nhận giao hàng** | `.claude/agents/projects/financial-app/screens/fn-apar-003/AGENT.md` |
| Cap Table / dilution / investor returns (`XAM-10`) | `fn-cfo-011` — Lịch sử Gọi vốn & Cơ cấu Sở hữu | fe-built, 45/45 file PASS, **chờ user xác nhận giao hàng** | `.claude/agents/projects/financial-app/screens/fn-cfo-011/AGENT.md` |
| CAPEX / Fixed-Asset register + depreciation (`XAM-11`) | `fn-cfo-010` — CAPEX & Tài sản cố định | fe-built, 45/45 file PASS, **chờ user xác nhận giao hàng** | `.claude/agents/projects/financial-app/screens/fn-cfo-010/AGENT.md` |
| DIO / Cash Conversion Cycle (`XAM-12`) | Closed as a side-effect of `fn-apar-003` | `fn-apar-001`'s CCC KPI now shows 32.9 days, no longer `N/A` | — |

## What is actually left

Per `CLAUDE.md`'s standing rule, **only the user can conclude "giao hàng"/"xong."** All 3 screens above are sitting at that exact gate. This audit does not — and cannot — resolve that; it can only report status accurately, which is what this correction does.

If, after reviewing them, the user finds any of the 3 screens don't actually satisfy what the Excel model called for (e.g. a formula mismatch, a missing chart, a UI gap within the screen itself), that would be a normal bug-fix task against an existing `fe-built` screen — enters through `Skill(screen-agent)` with the relevant screen key, not through Discovery (the screens are already past that phase).

## Handback

This closes the audit. Coverage gates (`22-model-reconciliation-report.md`): 100% on all five (formula/input/chart/table/dependency). Zero silent omissions (`21-zero-omission-register.md`, 20 entries after this correction, all evidenced). Product implementation coverage corrected to 91.7% (11/12 product-relevant elements), with the only "gap" being 2 screens (`fn-cfo-010`, `fn-apar-003`, `fn-cfo-011`) sitting at the delivery-confirmation gate rather than needing new engineering.
