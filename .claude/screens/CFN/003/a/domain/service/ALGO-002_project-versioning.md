# ALGO-002 — listAndCompareProjects (CFN-003 SoT: project list, versioning, comparison)

**Service:** InvestmentAppraisalService
**File:** domain/service/ALGO-002_project-versioning.md
**Screen:** CFN-003

> **M-13 re-derive (2026-12-19).** Replaces `ALGO-002_get-solvency-assessment`, which
> shipped a solvency score/grade (leverage-domain) contradicting this screen's SoT
> (SPEC §6 "So sánh dự án", `domain/design.md` UC-CFO-032/033 = compare + persist
> versioned projects). Re-derived to the SPEC identity.

---

## Purpose

Support `UC-CFO-032 (So sánh nhiều dự án)` and `UC-CFO-033 (Lưu và tải dự án)`:
persist evaluated projects as **versioned assumption sets**, list them, and compare
them side by side (NPV / IRR / Payback / KetLuan), re-evaluated against the **current**
WACC so comparisons stay consistent.

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| organizationId | string | URL/session | required |
| discountRate | number (%) | CFN/101 WACC (current) | [1, 50]; FRM-owned (D-04) |

## Calculation card (8 attributes)

| Attribute | Value |
|---|---|
| **Formula** | Compare = rank projects by re-evaluated NPV desc; IRR desc; payback asc · Version = append-only assumption set per save |
| **Inputs** | `organizationId` (id) · `discountRate` (%, [1,50], from CFN/101) · stored per-project {initialInvestment, cashFlows[], version} |
| **Dependencies** | `discountRate` ← CFN/101 · per-project `npv`/`irr`/`payback` ← ALGO-001 re-evaluation |
| **Unit** | NPV: VND · IRR: % · Payback: years · rank: dimensionless |
| **Period** | POINT_IN_TIME (project list) over PROJECT-LIFE schedules (ANNUAL per project) |
| **Output** | `ProjectDTO[]` + `CompareResult { projects, npvRank[], irrRank[], paybackRank[] }` |
| **Validation** | ≥2 projects to compare · each project must have a saved version · re-evaluation must resolve (else project listed with nulls, excluded from ranking) |
| **Provenance** | NPV/IRR re-evaluation — `BR-02-benninga5-IRR-001` (Benninga 5th, p58) · NPV — `DERIVED / FINANCIAL_REFERENCE` · ranking/versioning — `FINANCIAL_REFERENCE` (no formula) |

## Output

```typescript
interface ProjectDTO {
    projectId: string
    tenDuAn: string
    moTaDuAn: string | null
    initialInvestment: number
    discountRate: number          // rate used at the time of the last evaluation
    currentNpv: number | null     // re-evaluated at the CURRENT WACC
    currentIrr: number | null
    currentPayback: number | null
    conclusion: 'NEN_DAU_TU' | 'CAN_NHAC' | 'KHONG_NEN'
    version: string               // ISO timestamp of the latest assumption set
    versionCount: number
    createdAt: string
    updatedAt: string
}

interface CompareResult {
    projects: ProjectDTO[]
    npvRank: string[]             // projectId, NPV desc
    irrRank: string[]             // projectId, IRR desc
    paybackRank: string[]         // projectId, payback asc (shorter = better)
}
```

## Algorithm

```
FUNCTION listAndCompareProjects(input): { projects: ProjectDTO[], comparison: CompareResult }

1. LOAD projects for organizationId, ordered by updatedAt DESC.

2. FOR each project:
   2a. Load its latest assumption version (initialInvestment, cashFlows[]).
   2b. RE-EVALUATE with the CURRENT discountRate (CFN/101) via ALGO-001.
   2c. currentNpv / currentIrr / currentPayback = result (null when unresolved).
   2d. conclusion = result.conclusion (null-safe: keep last stored conclusion
       when re-evaluation cannot resolve).

3. COMPARE (only when ≥2 projects):
   3a. npvRank    = projects sorted by currentNpv DESC (projects with null NPV excluded)
   3b. irrRank    = projects sorted by currentIrr DESC (null excluded)
   3c. paybackRank= projects sorted by currentPayback ASC (null excluded)

4. RETURN { projects, comparison }
```

## Edge Cases

| Case | Handling |
|---|---|
| 0 or 1 project | `comparison.projects` = list; ranks = empty arrays; UI shows empty state |
| A project fails re-evaluation | listed with null metrics, excluded from all three ranks, flagged |
| WACC changed since save | re-evaluation at current WACC differs from stored values; `discountRate` shows the rate used at last evaluation |
| Same project saved many times | version list grows; `versionCount` reported; previous versions retained (audit trail) |

## Invariants

```
INV-001: projectId stable across versions; versions are append-only
INV-002: npvRank ordered by currentNpv DESC; no null-NPV project appears
INV-003: paybackRank ordered by currentPayback ASC; no null-payback project appears
INV-004: every project in the list carries version + versionCount
INV-005: comparison never fabricates a value — unresolved ⇒ null ⇒ excluded from ranks
```

## Data Lineage

```
Input:  CFN-003 saved projects + CFN/101 current WACC
Source: persisted InvestmentProject aggregate (entity/design.md) + CFN/101
Output: ProjectDTO[] + CompareResult → CFN-003 compare table
```

## Book Evidence Trace

- **Re-evaluated NPV/IRR** trace to `BR-02-benninga5-IRR-001` (Benninga 5th, p58) — **MATCH**;
  NPV itself `DERIVED / FINANCIAL_REFERENCE`.
- **Ranking / append-only versioning** — no book formula; `FINANCIAL_REFERENCE`
  (structural behaviour, not a financial calculation). **No invented citations.**
