# Memory Index

> **Replaced 2026-10-04.** File cũ (32 dòng) lặp lại ownership table của
> `fn-router.md` §1 **và** chứa 1 claim sai (*"DDD Domain Map — 15 bounded contexts"*;
> file đó có **9** context). Đã xoá để bỏ 1 nguồn cạnh tranh.

| Concern | Authority |
|---|---|
| Routing · ownership · precedence | [`fn-router.md`](./fn-router.md) §1–§7 |
| UI SoT | [`LAW.md`](./LAW.md) · [`uk-design/SKILL.md`](./skills/uk-design/SKILL.md) |
| Step 1 (Damodaran) audit: FUNDAMENTALLY UNSOUND, 3 CRITICAL root causes | [`verification/step1/S03_ARCHITECTURAL_GATE.md`](./verification/step1/S03_ARCHITECTURAL_GATE.md) |
| Business architecture | [`investment-architecture/`](./skills/investment-architecture/SKILL.md) · `ARCHITECTURE.md` §53 = Source Authority |
| DDD decision (HOW-TO-DECIDE) | [`DDD-DECISION-FRAMEWORK.md`](archive/docs/ddd/DDD-DECISION-FRAMEWORK.md) R-101→R-112 |
| Domain design artifacts | [`uk-domain/SKILL.md`](./skills/uk-domain/SKILL.md) (merged from uk-business, 2026-10-04) |
| Financial formulas (số) | `FormulaCatalog` #1–521 · [`fn-formula.md`](./fn-formula.md) |
| Screen registry (runtime) | `uk.fn/fn.web/**/view/_registry/programs.json` |
| Damodaran deep-read | [`archive/docs/excel/DEEP_DAMODARAN_REPORT.md`](./archive/docs/excel/DEEP_DAMODARAN_REPORT.md) — 23 BCs, 200 formulas, gap list |

## Project

- **Owner:** PC · **Stack:** Django (`uk.core`) + DDD feature (`uk.fn/fn.ctx`) + Vue-TS (`uk.vue`, `uk.fn/fn.web`)
- **Excel corpus:** Damodaran NYU Stern — 40 workbooks, 11,412 formulas (all extracted)
- **Language:** Vietnamese (primary) · framework: DDD

## Evidence status (2026-09-05)

- ✅ **Có evidence:** financial formulas (40 workbooks, 11,412 formulas), `FormulaCatalog` #1–521, runtime code (`ffr`/`func`/`view`)
- ⚠️ **Chưa có evidence:** Vietnamese regulations (`skills/uk-doc/SKILL.md + archive/docs/excel/` §3 `EMPTY`), user interviews (§6 `EMPTY`)
- ⚠️ **Step 1 architecture unsound:** 3 CRITICAL root causes — refactor required before Step 1→Step 2 integration
- → Business rules chưa có nguồn thì phải gắn `PROVISIONAL-INFERENCE`, không được trích như quy định.
