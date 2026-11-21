# Memory Index

> **Replaced 2026-10-04.** File cũ (32 dòng) lặp lại ownership table của
> `fn-router.md` §1 **và** chứa 1 claim sai (*"DDD Domain Map — 15 bounded contexts"*;
> file đó có **9** context). Đã xoá để bỏ 1 nguồn cạnh tranh.
>
> **Revised 2026-10-25 (governance overhaul).** Ownership/routing/precedence **không**
> được lặp lại ở đây nữa — tham khảo [`fn-router.md`](fn-router.md) §1–§7.
> File này chỉ còn ghi **facts + evidence status**, không còn là bảng định nghĩa quyền.

## Where things live (concern → authoritative file)

| Concern | Authority |
|---|---|
| Routing · ownership · precedence · lanes · conflict | [`fn-router.md`](fn-router.md) §1–§7 |
| Read policy · runtime SoT · dev commands · hard screen-edit laws | [`AGENTS.md`](AGENTS.md) |
| UI SoT (Lane C) | [`LAW.md`](LAW.md) · [`s7-screen-design/SKILL.md`](../skills/s7-screen-design/SKILL.md) |
| Step 1 knowledge (2026-10-06 v3, archived pipeline) | [`old-workflows/step1/STEP1_MASTER.md`](../archive/pipelines/old-workflows/step1/STEP1_MASTER.md) · [`semantic_formula_catalog_v3.md`](../archive/pipelines/old-workflows/step1/semantic_formula_catalog_v3.md) · [`re_extract.py`](../archive/docs/excel/extracted_v2/re_extract.py) (37 files · 7,399/8,235 labeled · 89.8% · 2,460 unique labels) |
| Step 2 domain architecture (2026-10-06, archived pipeline) | [`old-workflows/step2/STEP2_DOMAIN_ARCHITECTURE.md`](../archive/pipelines/old-workflows/step2/STEP2_DOMAIN_ARCHITECTURE.md) (10 sections · 5 domains SOUND · 7 OQs) |
| **Where the project is right now (resume entry)** | [`../CURRENT.md`](../CURRENT.md) — glance + resume; task state of record = [`work/STATUS.md`](../work/STATUS.md) |
| Business architecture | [`s4-investment-architecture/`](../skills/s4-investment-architecture/SKILL.md) · `ARCHITECTURE.md` §53 = Source Authority |
| DDD decision (HOW-TO-DECIDE) | [`DDD-DECISION-FRAMEWORK.md`](../archive/docs/ddd/DDD-DECISION-FRAMEWORK.md) R-101→R-112 |
| Domain design artifacts | [`s5-domain-design/SKILL.md`](../skills/s5-domain-design/SKILL.md) (sole canonical; `uk-domain` SUPERSEDED 2026-10-14, archived at `archive/skills-superseded/uk-domain/`) |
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

## Governance state (2026-10-25)

- Canonical home: `.claude/governance/` (moved from `general-info/` 2026-10-14, commit `f407a411`).
- Active governance files: `AGENTS.md`, `fn-router.md`, `LAW.md`, `MEMORY.md`, `fn-uk-constitution.md`, `fn-be-python-ddd.md`, `fn-formula.md` (7).
- `.claude/launch.json` = browser preview launcher (read by `mcp__Claude_Browser__preview_start`); `.claude/settings.local.json` = permissions.
- `archive/` = REFERENCE ONLY; `.claude/screens/` = PROTECTED (reference only, runtime SoT = `programs.json`).