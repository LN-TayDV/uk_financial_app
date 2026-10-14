# Memory Index

> **Replaced 2026-10-04.** File cũ (32 dòng) lặp lại ownership table của
> `fn-router.md` §1 **và** chứa 1 claim sai (*"DDD Domain Map — 15 bounded contexts"*;
> file đó có **9** context). Đã xoá để bỏ 1 nguồn cạnh tranh.

| Concern | Authority |
|---|---|
| Routing · ownership · precedence | [`fn-router.md`](fn-router.md) §1–§7 |
| UI SoT | [`LAW.md`](LAW.md) · [`uk-design/SKILL.md`](../skills/uk-design/SKILL.md) |
| Step 1 knowledge (2026-10-06 v3) | [`step1/STEP1_MASTER.md`](../workflows/step1/STEP1_MASTER.md) · [`semantic_formula_catalog_v3.md`](../workflows/step1/semantic_formula_catalog_v3.md) · [`re_extract.py`](../archive/docs/excel/extracted_v2/re_extract.py) (37 files · 7,399/8,235 labeled · 89.8% · 2,460 unique labels) |
| Step 2 domain architecture (2026-10-06) | [`step2/STEP2_DOMAIN_ARCHITECTURE.md`](../workflows/step2/STEP2_DOMAIN_ARCHITECTURE.md) (10 sections · 5 domains SOUND · 7 OQs) |
| Business architecture | [`investment-architecture/`](../skills/investment-architecture/SKILL.md) · `ARCHITECTURE.md` §53 = Source Authority |
| DDD decision (HOW-TO-DECIDE) | [`DDD-DECISION-FRAMEWORK.md`](../archive/docs/ddd/DDD-DECISION-FRAMEWORK.md) R-101→R-112 |
| Domain design artifacts | [`uk-business/SKILL.md`](../skills/uk-business/SKILL.md) (sole canonical; `uk-domain` SUPERSEDED 2026-10-14, archived at `archive/skills-superseded/uk-domain/`) |
| Financial formulas (số) | `FormulaCatalog` #1–521 · [`fn-formula.md`](fn-formula.md) |
| Screen registry (runtime) | `uk.fn/fn.web/**/view/_registry/programs.json` |
| Damodaran deep-read | [`archive/docs/excel/DEEP_DAMODARAN_REPORT.md`](../archive/docs/excel/DEEP_DAMODARAN_REPORT.md) — 23 BCs, 200 formulas, gap list |

## Project

- **Owner:** PC · **Stack:** Django (`uk.core`) + DDD feature (`uk.fn/fn.ctx`) + Vue-TS (`uk.vue`, `uk.fn/fn.web`)
- **Excel corpus:** Damodaran — 37 workbooks, 223 sheets, 7,399/8,235 label-traced formulas (89.8%, v3 extraction)
- **Language:** Vietnamese (primary) · framework: DDD

## Evidence status (2026-09-05)

- ✅ **Có evidence:** financial formulas (37 workbooks, 7,185 semantic formulas), `FormulaCatalog` #1–521, Vietnamese tax law (VBHN_2015, TT 111/2013, NĐ 91/2014), VAS (TT 133/2016 extracted 17,551 lines), IFRS (TT 99/2025 extracted 74 pages, Công báo 1563+1564/2025), Damodaran reference data
- ⚠️ **Chưa có evidence:** IFRS consolidation methodology (deferred to separate legislation), user interviews
