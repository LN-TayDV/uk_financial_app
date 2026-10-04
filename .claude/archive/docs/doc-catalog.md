# Documentation Catalog

> Last updated: 2026-10-04
> Maintained by: uk-doc skill

## Table of Contents
1. [Academic Papers](#1-academic-papers)
2. [Excel Templates](#2-excel-templates)
3. [Vietnamese Standards](#3-vietnamese-standards)
4. [Industry Data](#4-industry-data)
5. [Methodology / Architecture Books](#5-methodology--architecture-books)
6. [User Interviews](#6-user-interviews)
7. [Research Tracer](#research-tracer)
8. [Open Actions](#open-actions)

---

## 1. Academic Papers

### Working Capital / Valuation

| Paper | Authors | Year | Topic | Key Finding | Rating |
|-------|---------|------|-------|-------------|--------|
| `RESEARCH-DPO.md` | (local synthesis) | 2026-10-03 | DPO definition + formula | DPO = avg(AP)/COGS×365; no dedicated VN standard | ★★★ |
| `RESEARCH-WACC.md` | (local synthesis) | 2026-10-03 | WACC / cost of capital | WACC = w_e·r_e + w_d·r_d·(1−t) | ★★★ |

> ⚠️ Both are **local syntheses**, not primary papers. Primary sources they cite must be
> catalogued here before any threshold is promoted into a business rule.

Location: `docs/academic/`

---

## 2. Excel Templates

### Damodaran Spreadsheets (NYU Stern)

| Item | Value |
|------|-------|
| Source | Aswath Damodaran, NYU Stern |
| URL | https://pages.stern.nyu.edu/~adamodar/pc/ |
| Downloaded | 2026-10-03 |
| Files | 41 (2.8 MB) + 4 missing |
| License | Freely published by NYU for academic/educational use |
| Rating | ★★★★★ |

Key formulas verified: `capbudg.xls` NPV/IRR · `wacccalc.xls` WACC ·
`levbeta.xls` βL = βU × (1 + D/E × (1−t)) · `macrodur.xls` duration ·
`dividends.xls` FCFE vs payout

Catalog: `docs/excel/damodaran/README.md` (tiered index + missing-file list)

### Extraction pipeline

```
Damodaran Excel (41 files)
  → EXTRACTION_MATRIX.md → FINANCIAL_CONCEPT_CATALOG.md
  → DDD_DOMAIN_MAP.md     → CONCEPT_RELATIONSHIP_GRAPH.md
  → uk-business → uk-design → uk-code-*
```

Location: `docs/excel/`

---

## 3. Vietnamese Standards

**STATUS: EMPTY — GAP.**

| Document | Topic | URL | Status |
|----------|-------|-----|--------|
| TT 200/2014/TT-BTC | Hướng dẫn kế toán doanh nghiệp | mof.gov.vn | ❌ NOT CATALOGUED |
| VAS 01–NN | Chuẩn mực kế toán Việt Nam | mof.gov.vn | ❌ NOT CATALOGUED |

Per uk-doc §12 "Common Research Gaps": Vietnamese context is the #1 documented gap.
No VAS / Thông tư has ever been catalogued in this project. Any Vietnamese-context
business rule currently has **no source of record**.

---

## 4. Industry Data

| Source | URL | Access | Rating |
|--------|-----|--------|--------|
| Damodaran (ERP, default spreads) | pages.stern.nyu.edu/adamodar | Free | ★★★★★ |
| CFA Institute | cfainstitute.org | Paid (partial preview) | ★★★★★ |
| Bloomberg / Refinitiv / S&P CapIQ | — | Subscription | ★★★★ |
| IMF / World Bank | imf.org · worldbank.org | Free | ★★★★ |

---

## 5. Methodology / Architecture Books

### DDD Reference — `docs/ddd/`

| Field | Value |
|-------|-------|
| Title | *Learning Domain-Driven Design: Aligning Software Architecture and Business Strategy* |
| Author | Vlad Khononov |
| Publisher | O'Reilly Media, Inc. (Sebastopol, CA) |
| First Edition | October 2021 · Copyright © 2022 Vladislav Khononov |
| ISBN | 978-1-098-10013-1 |
| Errata | http://oreilly.com/catalog/errata.csp?isbn=9781098100131 |
| Extracted | 2026-10-03 · 340 PDF pages |
| Rating | ★★★★ (practitioner synthesis; **not** peer-reviewed, **not** the canonical authority) |
| Coverage | Ch1–13 fully extracted · Ch14–16 (Microservices, EDA, Data Mesh) referenced, not extracted |

**Why ★★★★ and not ★★★★★:** it is a single-author practitioner narrative ("the
*story* of DDD" — Foreword, Julie Lerman). It is a **secondary** source. The canonical
authority it derives from is Evans (2003), which is **not** held in this archive.

**Absorbed into runtime by:** `.claude/skills/uk-design/SKILL.md` §4.4 (7 rules).
**Authority rank:** `.claude/archive/**` = reference only per `LAW.md` PRECEDENCE #5 —
cannot override `LAW.md` or `uk-design/RULES.md`.

### Structural defect — see Open Actions

- `SOURCE:` citations mix **printed page numbers** and **PDF page numbers**
  (conversion: `PDF page = printed page + 26`; verified on Ch1,2,3,4,5,6,7,8,10,11,12,13).
- 8 rules cite `SOURCE: Prompt §XX` — an ephemeral chat artifact, **not a catalogued document**.
- `Domain Storytelling` and `Example Mapping` are presented as book content but have
  **0 occurrences** in 340 pages — they need their own sources.

### Missing sibling sources (uk-doc §8.2 — single-source folders are not sufficient)

Drawn from the book's own References, printed p297–298:

| Source | Year | Why needed |
|--------|------|-----------|
| Evans, E. — *Domain-Driven Design* (Addison-Wesley) | 2003 | **Canonical authority.** "Blue Book." Defines Aggregate/BC/UL formally |
| Vernon, V. — *Domain-Driven Design Distilled* (Addison-Wesley) | 2016 | Short-form canonical; independent check of extracted rules |
| Vernon, V. — *Implementing Domain-Driven Design* (Addison-Wesley) | 2013 | Deeper tactical patterns |
| Millett & Tune — *Patterns, Principles, and Practices of DDD* (Wiley) | 2015 | Independent 2nd opinion on strategic patterns |
| Brandolini, A. — *Introducing EventStorming* (Leanpub) | n.d. | **Primary** source for Ch12. Currently only a 2nd-hand summary |
| Khononov, V. — *Balancing Coupling in Software Design* (Addison-Wesley) | 2022 | Same author; coupling/cost trade-offs |
| Khononov, V. — *What Is Domain-Driven Design?* (O'Reilly) | 2019 | Predecessor; diff-check for claims that drifted |
| Wayne, K. — *Domain Storytelling* | 2018 | **Missing entirely** — `08-discovery.md` now correctly marks the method `NEEDS EXTERNAL VERIFICATION`; acquiring this would close it |
| Wynne, M. — Example Mapping (Cucumber/goodwiki) | — | **Missing entirely** — same status as above |

---

## 6. User Interviews

**STATUS: EMPTY — GAP.** `.claude/archive/user-interviews/` does not exist.

Per uk-doc §8.2, "Business rule" primary source = **user interview**. The
"Investment domain quick-reference" table in `ddd/DOMAIN-DESIGN-FRAMEWORK.md`
(Core/Supporting/Generic per bounded context) is currently **unsourced inference** —
the file itself says "ALWAYS verify with domain expert. Never assume."

No financial metric, threshold, or subdomain classification in this project has a
recorded user confirmation.

---

## Research Tracer

| Research | Topic | Book/Excel Source | Page Verified | User Source | Status |
|----------|-------|-------------------|---------------|-------------|--------|
| DDD-000 | DDD methodology (12 files, 146 rules) | Khononov 2022 ★★★★ | ⚠️ 9/146 verified this pass; 7 wrong refs fixed | ❌ none | ⚠️ REPAIRED — see below |
| APA-005 | DPO | Damodaran + CFA (via RESEARCH-DPO.md) | ✅ formulas verified | ❌ none | ⚠️ no interview |
| APA-006 | WACC | Damodaran `wacccalc.xls` ★★★★★ | ✅ formula verified | ❌ none | ⚠️ no interview |
| VN-000 | VAS / Thông tư | — | — | ❌ none | ❌ NOT STARTED |

**146 rules** = total `SOURCE:` marker count across `reference/01–12`.

### DDD-000 detail

| Field | Value |
|---|---|
| **Repaired** | 8 invalid `Prompt` citations reclassified · 2 unsupported methods marked external · **8** wrong page/chapter citations corrected (7 from review + 1 off-by-one found during repair) · 2 attribution fixes |
| **Copyright status** | 🔴 **DECISION REQUIRED** — not resolved. Working-tree removal ≠ history removal ≠ remote removal |
| **Source status** | ⚠️ Book = ★★★★ single secondary source. Evans (2003) still absent |
| **Repair status** | ⚠️ PARTIAL — 10 of 146 citations verified against source text; 136 unverified |
| **Runtime consumer** | `uk-design/SKILL.md` §4.4 — repaired; archive remains reference-only per `LAW.md` #5 |

#### Citation repair list (remaining, not yet done)

Convention is now fixed as `Ch6 printed p84` (`README.md` §Source traceability). These
citations are still in the old ambiguous bare-`p` form and were **not** verified this pass —
they are candidates, not confirmed defects:

| File | Citations pending normalisation + verification |
|---|---|
| `01-principles.md` | P-03, P-05, P-06, P-07, P-08, P-09, P-10 (7) |
| `02-strategic-design.md` | header `Ch1 p3-19 · Ch11 p169-172`; Core/Generic/Supporting/evolution/boundary rules (6) |
| `03-boundary.md` | header `Ch3 p33-47`; CONCEPT, BC-vs-Subdomain, Physical/Ownership, Semantic Domains (6) |
| `04-context-map.md` | all 11 |
| `05-tactical-model.md` | header `Ch6 p76-95`; VO, Entity, Aggregate, AR, Event, Domain Service, DoF (8) |
| `06-events-commands-queries.md` | header; Command, Event types, Public/Private, Query, CQRS, Policy (10) |
| `07-logic-placement.md` | header; 4 placement rules, Transaction Script, Active Record (6) |
| `08-discovery.md` | header `Ch12 p185-198`; Participants, 10 Steps, Facilitation (4) |
| `09-architecture.md` | header; Layered, P&A, CQRS, Outbox, Saga, Process Manager, Scope (8) |
| `10-anti-patterns.md` | header; AP-01..AP-11, AP-13..AP-15 (14) |
| `11-decision-tree.md` | header `Ch1 p3-19 · Ch10 p159-166`; Steps 1-9 (9) |
| `12-validation.md` | header; V-01..V-08, V-11, V-12 (10) |

**Known-correct already** (verified this pass, no action): `06-...md:10` Ch15 printed p190
commands imperative · `07-logic-placement.md:67` Ch10 printed p161-162 · `11-decision-tree.md:46`
Ch10 printed p161-162 · `05-tactical-model.md:23` Ch6 printed p78-82.

---

## Open Actions

| # | Priority | Action | Owner | Status |
|---|----------|--------|-------|--------|
| 1 | **P0** | Remove `e779b302-*.pdf` + `book_full_text.md` from git and disk. Verbatim reproduction of a copyrighted O'Reilly title, in commit `7d78b43d`, reachable from HEAD, remote `github.com/TayDangvan/uk_financial_app`. Working-tree removal ≠ history removal ≠ remote removal. Requires history rewrite — **not performed**. | user | 🔴 DECISION REQUIRED |
| 2 | **P0** | `uk-design/SKILL.md` §4.4.2 — "Command (past tense)" was factually wrong. | uk-design | ✅ DONE |
| 3 | **P0** | `uk-design/SKILL.md` §4.4.3 + §3 table row — "a screen displays one aggregate" over-constrained reads. | uk-design | ✅ DONE |
| 4 | **P0** | 8 `SOURCE: Prompt §XX` rules reclassified (6 → `SOURCE: PROJECT`, 2 → external). | uk-doc | ✅ DONE |
| 5 | **P1** | Page convention fixed (`printed p`); **8** wrong page/chapter citations corrected. | uk-doc | ✅ DONE (partial — 136 unverified) |
| 6 | **P1** | `Domain Storytelling` + `Example Mapping` marked `NEEDS EXTERNAL VERIFICATION`; removed from README coverage claim. | uk-doc | ✅ DONE (provenance) |
| 7 | **P1** | Rename PDF → `khononov-2022-learning-ddd.pdf`. | uk-doc | ⏸️ MOOT pending action 1 |
| 8 | **P2** | Add Evans (2003) + Vernon (2016) as canonical cross-check for the 146 rules. | uk-doc | ⬜ open |
| 9 | **P2** | Start VAS / Thông tư cataloguing and user interviews — the two documented uk-doc gaps. | uk-business | ⬜ open |
| 10 | **P2** | Verify + normalise the 137 citations listed in §Citation repair list. | uk-doc | ⬜ open |
| 11 | **P1** | The book's "70%" project-failure statistic is uncited at source (`Introduction` printed pxxiii cites no study). Find a real source or drop it as a load-bearing rule. | uk-doc | ⬜ open |
