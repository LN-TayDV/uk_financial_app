# ALGO-002 — saveCovenantConfig (CFN-102 SoT: covenant configuration persistence)

**Service:** CovenantService
**File:** domain/service/ALGO-002_covenant-config.md
**Screen:** CFN-102

> **M-13 re-derive (2026-12-19).** Replaces `ALGO-002_calculate-dcf-valuation`
> (Gordon TV / DCF share price), a valuation method that had nothing to do with this
> screen's SoT (SPEC §1 + `domain/design.md` = covenant configuration feeding HOME
> alerts + CFN/002 headroom). Per `SCREEN_MASTER/audit/DECISIONS_AND_LIMITATIONS.md`
> §1 (and the D-04 "CFN/102 SPEC/ALGO contradiction" caveat in
> `SCREEN_MASTER/audit/DECISIONS.md`), re-derived to the covenant SoT. DCF valuation
> remains owned by the valuation screens (CFN/004 APV uses it; FRM owns the
> formula-config) — not by CFN/102.

---

## Purpose

Persist a covenant configuration per lender bank (the "Thêm/Sửa/Lưu" flow of
UC-CFO-121). A covenant set stores the threshold values that CFN/002's headroom tab
and HOME's covenant widget compare against actual metrics.

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| organizationId | string | session | required |
| bankName | string | user input (`TenNganHangVay`) | required; ≤ 1 active covenant per bank |
| icrMin | number (times) | user input (`ICRToiThieu`) | > 0 |
| debtEbitdaMax | number (times) | user input (`NoTrenEBITDAToiDa`) | > 0 |
| currentRatioMin | number (times) | user input (`HeSoThanhToanToiThieu`) | > 0 |
| alertThreshold | number (%) | user input (`NguongCanhBao`) | ∈ [50, 100], default 90 |
| covenantId | string? | existing id on edit | UUID; present on update only |

## Calculation card (8 attributes)

| Attribute | Value |
|---|---|
| **Formula** | Persistence, not a computation: store `{ bankName, icrMin, debtEbitdaMax, currentRatioMin, alertThreshold, active, timestamps }`. The only "calculation" is the validation gate (design.md §Validation Rules). |
| **Inputs** | `bankName`, `icrMin`, `debtEbitdaMax`, `currentRatioMin`, `alertThreshold` (+ `covenantId` on edit) |
| **Dependencies** | **single-covenant-per-bank invariant** ← persistence layer · consumers of the stored set: CFN/002 headroom (ALGO-001 here) + HOME covenant widget |
| **Unit** | times (thresholds), % (alertThreshold) |
| **Period** | POINT_IN_TIME (config is snapshot; not period-scoped) |
| **Output** | `CovenantDTO { covenantId, bankName, icrMin, debtEbitdaMax, currentRatioMin, alertThreshold, active, updatedAt }` |
| **Validation** | icrMin / debtEbitdaMax / currentRatioMin all > 0 · alertThreshold ∈ [50,100] · **at most 1 active covenant per bank** (reject or auto-deactivate prior) |
| **Provenance** | No financial formula — configuration persistence. `FINANCIAL_REFERENCE` (contractual covenant definition from `domain/design.md` §Validation Rules). No book trace. |

## Output

```typescript
interface CovenantDTO {
    covenantId: string
    organizationId: string
    bankName: string
    icrMin: number
    debtEbitdaMax: number
    currentRatioMin: number
    alertThreshold: number
    active: boolean
    createdAt: string
    updatedAt: string
}
```

## Algorithm

```
FUNCTION saveCovenantConfig(input): CovenantDTO

1. VALIDATE thresholds:
   1a. icrMin > 0, debtEbitdaMax > 0, currentRatioMin > 0
   1b. alertThreshold ∈ [50, 100]
   1c. bankName non-empty

2. UNIQUE-BY-BANK RULE:
   2a. If a covenant for (organizationId, bankName) already exists:
         - ON edit (covenantId given) → update in place.
         - ON create → reject with "Mỗi ngân hàng chỉ có 1 covenant active",
           OR auto-deactivate the prior and insert a new one (policy flag).
   2b. If none → insert new.

3. PERSIST + RETURN CovenantDTO { ..., updatedAt: NOW() }
```

## Edge Cases

| Case | Handling |
|---|---|
| Duplicate create for same bank | reject (or auto-deactivate + insert), per the single-active-covenant invariant |
| alertThreshold outside [50,100] | validation error, not persisted |
| Threshold ≤ 0 | validation error, not persisted |
| Deactivate instead of delete | `active=false` row retained (audit trail), not hard-deleted |

## Invariants

```
INV-001: COUNT(covenant WHERE bank = input.bankName AND active = true) ≤ 1 after save
INV-002: icrMin / debtEbitdaMax / currentRatioMin all > 0 (persisted only when valid)
INV-003: alertThreshold ∈ [50, 100]
INV-004: covenantId is stable across edits (update in place, not insert-new)
```

## Data Lineage

```
Input:  CFN/102 covenant form (per bank)
Source: user (CFO / KTT) configuration
Output: CovenantDTO → /settings/cfo/covenants → CFN/102 ALGO-001 (headroom) + HOME covenant widget
```

## Book Evidence Trace

- **Configuration, not a financial formula** — no book trace. `FINANCIAL_REFERENCE`
  (the covenant-threshold definitions are contractual, from `domain/design.md`).
  **No invented citations.** The downstream headroom computation is traced in
  `ALGO-001_covenant-headroom.md` (`BR-02-elton9-Leverage-001`).
