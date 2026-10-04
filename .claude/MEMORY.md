# Memory Index

> **Replaced 2026-10-04.** File cũ (32 dòng) lặp lại ownership table của
> `fn-router.md` §1 **và** chứa 1 claim sai (*"DDD Domain Map — 15 bounded contexts"*;
> file đó có **9** context). Đã xoá để bỏ 1 nguồn cạnh tranh.

| Concern | Authority |
|---|---|
| Routing · ownership · precedence | [`fn-router.md`](./fn-router.md) §1–§7 |
| UI SoT | [`LAW.md`](./LAW.md) · [`uk-design/SKILL.md`](./skills/uk-design/SKILL.md) |
| Business architecture | [`investment-architecture/`](./skills/investment-architecture/SKILL.md) · `ARCHITECTURE.md` §53 = Source Authority |
| DDD decision (HOW-TO-DECIDE) | [`DDD-DECISION-FRAMEWORK.md`](./architecture/ddd/DDD-DECISION-FRAMEWORK.md) R-101→R-112 |
| Domain design artifacts | [`uk-business/SKILL.md`](./skills/uk-business/SKILL.md) |
| Financial formulas (số) | `FormulaCatalog` #1–521 · [`fn-formula.md`](./fn-formula.md) |
| Screen registry (runtime) | `uk.fn/fn.web/**/view/_registry/programs.json` |
| Damodaran deep-read | [`archive/docs/excel/DEEP_DAMODARAN_REPORT.md`](./archive/docs/excel/DEEP_DAMODARAN_REPORT.md) — 23 BCs, 200 formulas, gap list |

## Project

- **Owner:** PC · **Stack:** Django (`uk.core`) + DDD feature (`uk.fn/fn.ctx`) + Vue-TS (`uk.vue`, `uk.fn/fn.web`)
- **Excel evidence:** Damodaran NYU Stern — 41 file + **24 file MISSING**
- **Language:** Vietnamese (primary) · framework: DDD

## Evidence status (2026-10-04)

- ✅ **Có evidence:** financial formulas (41 Excel deep-read, 23 BCs, 200 formulas + `FormulaCatalog` #1–521), runtime code (`ffr`/`func`/`view`), WACC/FCFF/EVA reconciliation verified (evavaln.xls)
- ⚠️ **Chưa có evidence:** Vietnamese regulations (`doc-catalog.md` §3 `EMPTY`), user interviews (§6 `EMPTY`)
- ⚠️ **Missing files:** capstru.xlsx (extraction failed), oplease.xls (not downloaded)
- → Business rules chưa có nguồn thì phải gắn `PROVISIONAL-INFERENCE`, không được trích như quy định.
