# ALGO-001 — getAltmanZScore (CFN-002 SoT: Altman Z + covenant headroom)

**Service:** FinancialHealthService
**File:** domain/service/ALGO-001_get-z-score.md
**Screen:** CFN-002

> **M-13 re-derive (2026-12-19).** Replaces `ALGO-001_get-profitability-analysis`
> (profitability/DuPont margins), which contradicted this screen's SoT (SPEC §1 +
> `domain/design.md` = Altman Z-Score financial-health on a quarter range + covenant
> headroom). Per `SCREEN_MASTER/audit/DECISIONS_AND_LIMITATIONS.md` §1, the service
> is re-derived to the SPEC identity. Profitability/margin analysis remains owned by
> the ratio/DuPont screens — not deleted, just not this screen's service.

---

## Purpose

Compute the Altman Z-Score for the selected quarter and the risk zone, plus the
covenant-headroom indicators (ICR, Debt/EBITDA, DSCR) against the configured
covenant thresholds (from CFN/102). Implements `UC-CFO-021 (Z-Score)` +
`UC-CFO-022 (Covenant Headroom)` in `domain/design.md`.

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID |
| periodId | string | quarter selector | required (default 12Q range for trend) |

## Calculation card (8 attributes)

| Attribute | Value |
|---|---|
| **Formula** | Z = 0.717·X1 + 0.847·X2 + 3.107·X3 + 0.420·X4 + 0.998·X5, where X1 = (WC)/TA, X2 = RetainedEarnings/TA, X3 = EBIT/TA, X4 = Equity/TotalDebt, X5 = Revenue/TA (design.md §Key Calculations, unlisted VN weights) · ICR = EBIT/InterestExpense · EBITDA = EBIT + Depreciation · Debt/EBITDA = (Nợ ngắn hạn + Nợ dài hạn)/EBITDA |
| **Inputs** | BCTC per period: `TaiSanLuongDong`, `NoNganHan`, `TongTaiSan`, `LoiNhuanLuyKe`, `EBIT`, `VCSH`, `TongNoPhaiTra`, `DoanhThuThuan`, `InterestExpense`, `Depreciation`, `NoDaiHan` |
| **Dependencies** | covenant thresholds ← CFN/102 (actual-value comparison in ALGO-002) · BCTC period data (DAT-owned datasets) |
| **Unit** | Z: score · ICR/DebtEBITDA/DSCR: times · headroom: % |
| **Period** | QUARTERLY (dải 12Q; gauge = kỳ chọn) |
| **Output** | `ZScoreResult { z, x1..x5, riskZone, indicators[] }` — riskZone: An toàn / Cảnh báo / Nguy hiểm |
| **Validation** | TA > 0 (else X1–X5 undefined → no Z) · TongNoPhaiTra > 0 for X4 · ICR/DebtEBITDA only when EBIT/EBITDA present (null-safe, no fabrication) |
| **Provenance** | Altman Z-Score weights — **DERIVED / FINANCIAL_REFERENCE** (no book record in the Finora KB, do-not-trace; precedent `CCC-NOEVID-001`) · ICR = EBIT/Interest & leverage ratios — `BR-02-elton9-Leverage-001` (Elton 9th p164, DIRECTLY_VERIFIED) · EBITDA identity — `FINANCIAL_REFERENCE` |

## Output

```typescript
interface ZScoreResult {
    periodId: string
    z: number
    x1: number; x2: number; x3: number; x4: number; x5: number
    riskZone: 'AN_TOAN' | 'CAN_BAO' | 'NGUY_HIEM'   // Z > 2.99 / 1.81–2.99 / < 1.81  (cutoffs UNVERIFIED — VN calibration)
    indicators: {
        icr: number | null
        debtToEbitda: number | null
        dscr: number | null
    }
}
```

## Algorithm

```
FUNCTION getAltmanZScore(input): ZScoreResult

1. LOAD BCTC for periodId (balance sheet + income statement).

2. COMPONENTS (null-safe: if a denominator is 0/missing, the component + Z = null):
   2a. x1 = (TaiSanLuongDong - NoNganHan) / TongTaiSan
   2b. x2 = LoiNhuanLuyKe / TongTaiSan
   2c. x3 = EBIT / TongTaiSan
   2d. x4 = VCSH / TongNoPhaiTra
   2e. x5 = DoanhThuThuan / TongTaiSan

3. Z-SCORE (bộ trọng số mặc định — design.md):
   3a. z = 0.717·x1 + 0.847·x2 + 3.107·x3 + 0.420·x4 + 0.998·x5

4. RISK ZONE (cutoffs **UNVERIFIED** — VN calibration nội bộ; user decision 2026-11-12 giữ):
   4a. z > 2.99 → AN_TOAN
   4b. 1.81 ≤ z ≤ 2.99 → CAN_BAO
   4c. z < 1.81 → NGUY_HIEM

5. INDICATORS (for the headroom tab, used by ALGO-002):
   5a. icr = EBIT / InterestExpense (null when InterestExpense = 0 → treat as no-debt)
   5b. ebitda = EBIT + Depreciation
   5c. debtToEbitda = (NoNganHan + NoDaiHan) / ebitda (null when ebitda ≤ 0 → flag)
   5d. dscr = OperatingCashFlow / PrincipalInterest (BC-3 #399; null-safe)

6. RETURN ZScoreResult { periodId, z, x1..x5, riskZone, indicators }
```

## Edge Cases

| Case | Handling |
|---|---|
| TongTaiSan = 0 | x1/x2/x3/x5 undefined → z = null, UI empty state (no invented score) |
| TongNoPhaiTra = 0 | x4 = null → z = null |
| EBITDA ≤ 0 | debtToEbitda flagged BREACH-adjacent; not shown as a ratio |
| No debt (InterestExpense = 0) | icr = null (n/a), not Infinity |

## Invariants

```
INV-001: z ∈ R; riskZone consistent with z thresholds {2.99, 1.81} (thresholds UNVERIFIED — VN calibration)
INV-002: x4 = VCSH/TongNoPhaiTra (design.md, unlisted-VN variant — X4 = equity/debt,
         not the classic equity/assets; do not silently swap variants)
INV-003: every null denominator → null component → null Z; no division-by-zero output
INV-004: indicator values computed from the same BCTC period as the Z-score
```

## Data Lineage

```
Input:  CFN-002 quarter selector
Source: DAT BCTC datasets (period facts) + CFN/102 covenant thresholds (ALGO-002)
Output: ZScoreResult → CFN-002 gauge + X1–X5 table + risk zone + headroom tab
```

## Book Evidence Trace

- **ICR / leverage / interest-coverage as standard risk descriptors** —
  `BR-02-elton9-Leverage-001` (Elton 9th p164, DIRECTLY_VERIFIED). **MATCH (descriptive).**
- **Altman Z-Score (weights + zones)** — **no book record** in the Finora evidence
  registry → `DERIVED / FINANCIAL_REFERENCE`, do-not-trace (precedent
  `CCC-NOEVID-001`). **No invented citation.**
- **Zone cutoffs 2.99/1.81 — UNVERIFIED** (VN calibration nội bộ; không khớp cutoff sách
  public 1.81/2.675 hay private 1.21/2.90 — `BR-02-wp5-EXCEL-ZCutoff-001`).
  User decision 2026-11-12: giữ giá trị hiện tại, label UNVERIFIED.
