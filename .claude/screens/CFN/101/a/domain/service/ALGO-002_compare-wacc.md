# ALGO-002 — compareWACC

**Service:** WACCService
**File:** domain/service/ALGO-002_compare-wacc.md
**Screen:** CFN-101

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| peerIds | string[] | peer selector | optional, 1-10 peers |
| periodId | string | period selector | required |

## Output

```typescript
interface WACCComparison {
    companyWACC: number;        // % of the primary company
    peers: PeerWACC[];
    sectorAverage: number;       // % sector average WACC
    industryBenchmark: number;   // % industry WACC
}

interface PeerWACC {
    companyId: string;
    name: string;
    wacc: number;
    rank: number;               // 1 = lowest (best) WACC
}
```

## Algorithm

```
FUNCTION compareWACC(input: { companyId, peerIds?, periodId }): WACCComparison

1. VALIDATE inputs:
   1a. companyId, periodId required
   1b. peerIds.length ∈ [0, 10] if provided

2. CALCULATE WACC for primary company:
   2a. CALL calculateWACCParameters({ companyId: input.companyId, periodId })
   2b. companyWACC = result.wacc

3. CALCULATE WACC for each peer:
   3a. FOR each peerId IN peerIds:
         i.   Load peer WACC params from SET-CFN-101
         ii.  Compute WACC using same formula
         iii. peers.push({ companyId, name, wacc })
   3b. IF peer has no WACC params → skip (do not include)

4. RANK peers by WACC:
   4a. Sort peers by wacc ASC (lowest = best)
   4b. Assign rank 1 to lowest WACC
   4c. Also compute rank of company among peers

5. COMPUTE sector average:
   5a. Load all companies in the same sector as companyId
   5b. Compute average WACC across sector peers
   5c. sectorAverage = mean(all sector WACCs)

6. COMPUTE industry benchmark:
   6a. Load industry benchmark from reference table:
         industryBenchmark = average WACC for the industry
   6b. Source: Damodaran sector data or internal benchmark table

7. RETURN WACCComparison { companyWACC, peers, sectorAverage, industryBenchmark }
```

## Edge Cases

| Case | Handling |
|---|---|
| No peers selected | peers = [], compare only against benchmarks |
| Peer with no WACC data | Excluded from peers array, no error |
| No sector data | sectorAverage = null |
| No industry benchmark | industryBenchmark = null |
| All peers have higher WACC | Company ranked as best among comparison set |

## Invariants

```
INV-001: peers sorted by wacc ASC, rank starts at 1
INV-002: sectorAverage = mean of all sector company WACCs (or null)
INV-003: companyWACC computed via calculateWACCParameters
INV-004: peer WACCs use the same formula as company
```

## Data Lineage

```
Input:  CFN-101 peer comparison selector
Source: SET-CFN-101 (WACC params), sector data, industry benchmarks
Output: WACCComparison → CFN-101 comparison table + chart
```

## Calculation card (8 attributes)

| Attribute | Value |
|---|---|
| **Formula** | WACC per entity via `calculateWACCParameters` (same formula for all) · rank = sort by WACC ASC (rank 1 = lowest) · sectorAverage = mean of sector WACCs |
| **Inputs** | `companyId`, `peerIds` (0–10), `periodId`; per-entity WACC params from SET-CFN-101 |
| **Dependencies** | WACC per entity ← ALGO-001 `calculateWACCParameters` (→ FRM formula-config, D-04) · sector membership + industry benchmark reference table |
| **Unit** | % for WACC/averages; rank dimensionless |
| **Period** | POINT_IN_TIME (companyId + periodId) |
| **Output** | `WACCComparison { companyWACC, peers: PeerWACC[], sectorAverage, industryBenchmark }` |
| **Validation** | peerIds length ∈ [0,10] · peer without WACC params → **skipped, not included** (no fabricated peer) · no sector data → sectorAverage = null · no benchmark → industryBenchmark = null |
| **Provenance** | WACC formula — `BR-02-benninga5-WACC-001` + `BR-02-benninga5-CAPM-001` (DIRECTLY_VERIFIED) · **peer ranking / sector average** — `FINANCIAL_REFERENCE` (comparison rule, no book formula; the benchmark source is a reference table, not a derived number) |
