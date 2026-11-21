# ALGO-001 — calculateWACCParameters

**Service:** WACCService
**File:** domain/service/ALGO-001_calculate-wacc-parameters.md
**Screen:** CFN-101

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| periodId | string | period selector | required |

## Output

```typescript
interface WACCParameters {
    beta: number;
    riskFreeRate: number;         // Rf (%)
    marketRiskPremium: number;   // MRP = Rm - Rf (%)
    costOfEquity: number;        // Re = Rf + beta × MRP (%)
    costOfDebt: number;         // Rd (%)
    taxRate: number;             // corporate tax rate (%)
    equityWeight: number;        // E/V (%)
    debtWeight: number;         // D/V (%)
    wacc: number;               // WACC (%)
    sourceData: Record<string, number>;  // raw inputs used
}
```

## Algorithm

```
FUNCTION calculateWACCParameters(input: { companyId, periodId }): WACCParameters

1. VALIDATE inputs:
   1a. companyId, periodId required

2. LOAD WACC parameters from SET-CFN-101:
   2a. SELECT lai_suat_phi_rui_ro, phan_bu_rui_ro, beta,
              ty_le_no_vcsh, chi_phi_vay_truoc_thue, thue_suat_tndn
         FROM wacc_params
         WHERE company_id = input.companyId
   2b. params = result

3. VALIDATE ranges per BC-3 formula:
   3a. Rf ∈ [0, 30]%
   3b. MRP ∈ [0, 20]%
   3c. Beta ∈ [0, 5]
   3d. D/V ∈ [0, 80]%
   3e. Rd ∈ [0, 30]%
   3f. If any out of range → validation warning

4. COMPUTE cost of equity (CAPM):
   4a. Re = Rf + Beta × MRP
   4b. Example: 4.5% + 1.2 × 7.5% = 13.5%

5. COMPUTE cost of debt after tax:
   5a. Rd_after_tax = Rd × (1 - T)
   5b. NOTE: taxRate loaded from SET-SYS-02 (readonly)

6. COMPUTE weights:
   6a. debtWeight = D/V (from params)
   6b. equityWeight = 1 - D/V = E/V

7. COMPUTE WACC:
   7a. WACC = equityWeight × Re + debtWeight × Rd × (1 - T)
   7b. Example: 0.6 × 13.5% + 0.4 × 10% × 0.8 = 8.1% + 3.2% = 11.3%

8. COMPUTE param hash (for GOV-001 tamper-evident):
   8a. paramHash = SHA-256(sorted(Rf, MRP, Beta, D/V, Rd, T))
   8b. Store with periodId for certification

9. BUILD sourceData record:
   9a. sourceData = {
           Rf: params.lai_suat_phi_rui_ro,
           MRP: params.phan_bu_rui_ro,
           beta: params.beta,
           DV: params.ty_le_no_vcsh,
           Rd: params.chi_phi_vay_truoc_thue,
           taxRate: params.thue_suat_tndn,
           Re: computed,
           Rd_after_tax: computed,
           WACC: computed
       }

10. RETURN WACCParameters { beta, riskFreeRate: Rf, marketRiskPremium: MRP, costOfEquity: Re, costOfDebt: Rd, taxRate, equityWeight: E/V, debtWeight: D/V, wacc, sourceData }
```

## Edge Cases

| Case | Handling |
|---|---|
| Beta = 0 | Re = Rf (no market risk) |
| D/V = 0 | equityWeight = 100%, WACC = Re |
| D/V = 80% (max) | equityWeight = 20%, debt-heavy structure |
| WACC locked by GOV-001 | Show banner: paramHash from cert time |
| Out-of-range parameters | Show validation warning, still compute |

## Invariants

```
INV-001: Re = Rf + Beta × MRP (CAPM formula)
INV-002: WACC = (E/V) × Re + (D/V) × Rd × (1 - T)
INV-003: equityWeight + debtWeight = 100%
INV-004: Beta ∈ [0, 5] (validated)
INV-005: paramHash = SHA-256(sorted inputs) for GOV-001 certification
```

## Data Lineage

```
Input:  CFN-101 screen / period selector
Source: SET-CFN-101 (WACC params), SET-SYS-02 (tax rate)
Output: WACCParameters → CFN-101 WACC display + CFN-003, CFN-004 inputs
```

## Book Evidence Trace (validation only, no logic change) [CC-CFN-101-01]

- **WACC weighted-average** (step 6–7): `equityWeight × Re + debtWeight × Rd × (1−T)` matches
  Benninga 5th Ch.3 p109 "WACC is a weighted average of cost of equity and cost of debt, weights =
  market values of equity E and debt D, debt after-tax" — evidence `BR-02-benninga5-WACC-001`. **MATCH.**
- **CAPM cost of equity** (step 4, `Re = Rf + Beta × MRP`): matches Benninga 5th Ch.3 §3.7–3.8 p111 —
  evidence `BR-02-benninga5-CAPM-001`. **MATCH.**
- Notes: CFN-101 uses `D/V` entered in SET-CFN-101 (book/market value configurable), not forced
  market value — this is a deliberate Finora parameterization (tamper-evident via `paramHash`, INV-005);
  consistent with Benninga's "weights created by market values" as the default interpretation.
- **No formula logic changed** in this trace (evidence-gated, rule 2026-11-04, `CLAUDE.md` §2).

## Calculation card (8 attributes)

| Attribute | Value |
|---|---|
| **Formula** | Re = Rf + β×MRP (CAPM) · WACC = E/V×Re + D/V×Rd×(1−T), E/V = 1 − D/V |
| **Inputs** | `lai_suat_phi_rui_ro` (Rf, %), `phan_bu_rui_ro` (MRP, %), `beta`, `ty_le_no_vcsh` (D/V, %), `chi_phi_vay_truoc_thue` (Rd, %), `thue_suat_tndn` (T, %, readonly from SET-SYS-02) |
| **Dependencies** | WACC params ← SET-CFN-101 (this screen's own configuration) · taxRate ← SET-SYS-02 (readonly) · **formula-config reference → FRM catalog (D-04)** |
| **Unit** | % for Rf/MRP/Rd/T/Re/WACC; weights decimal ∈ [0,1] |
| **Period** | POINT_IN_TIME (companyId + periodId) |
| **Output** | `WACCParameters { beta, riskFreeRate, marketRiskPremium, costOfEquity, costOfDebt, taxRate, equityWeight, debtWeight, wacc, sourceData }` + `paramHash` (SHA-256 of the sorted inputs, for GOV-001 tamper-evidence) |
| **Validation** | Rf ∈ [0,30]% · MRP ∈ [0,20]% · β ∈ [0,5] · D/V ∈ [0,80]% · Rd ∈ [0,30]% — out-of-range ⇒ validation warning · E/V + D/V = 1 |
| **Provenance** | WACC (market-value E & D weights, after-tax debt) — `BR-02-benninga5-WACC-001` (Benninga 5th p109, DIRECTLY_VERIFIED) · CAPM Re — `BR-02-benninga5-CAPM-001` (p111, DIRECTLY_VERIFIED) |

> **D-04 — this screen owns the WACC *parameter set* for CFN; FRM owns the
> *formula-config* (variable definitions / catalog).** CFN-101 stores and certifies
> the parameters (with `paramHash` for GOV-001) and publishes them to CFN-003 /
> CFN-004. CFN-001/002/004 **reference** this screen rather than duplicating the
> configuration (`SCREEN_MASTER/audit/DECISIONS.md` D-04).
