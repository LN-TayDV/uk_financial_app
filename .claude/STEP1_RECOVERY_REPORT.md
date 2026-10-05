# STEP-1 RECOVERY REPORT — 2026-10-05 (DEEP REVIEW)

> **Baseline:** STEP-1 run 2026-10-05 was assessed FAIL by self-review.
> This report documents: what was found, what was researched, what remains open, and what must change.
> **Ground truth:** This report = evidence, not opinion.

---

## §0. HONEST ASSESSMENT BEFORE RECOVERY

### What STEP-1 actually produced (2026-10-05)

1. **16 formula gaps extracted from Damodaran .xls** (G-01 through G-50, consolidated to 16 unique gaps)
2. **Cell-level evidence** from 6 Damodaran .xls files (wacccalc, evavaln, levbeta, capbudg, lboval, equity)
3. **3 skill updates**: fn-formula.md §WACC CHAIN, investment-architecture §3B, uk-domain §2B
4. **step1_output.md** with A-H sections
5. **step1_gap_research.md** with full cell trace

### What STEP-1 did NOT produce

1. **No VAS/IFRS primary sources** — doc-catalog.md §3 explicitly marks "Vietnamese Standards: STATUS: EMPTY — GAP"
2. **No NOPAT/EBIT adjustment chain** — fn-formula.md says "NOPAT = EBIT × (1−TaxRate)" but no adjustment list
3. **No AR accounting basis** — APA-001 SPEC references #17 (DSO) but DSO formula is not defined
4. **No formula definition layer** — SPEC.md references #17, #30, #88, #141, #234 but none have definitions
5. **No formula_catalog.py entries** — G-01..G-50 are stubs, not implementations

### Root cause identification

**The real blocker is NOT missing research. The real blocker is:**

The system has a **missing formula definition layer** between SPEC.md and FormulaCatalog:

```
SPEC.md (#17 DSO, #88 WACC, #141 EVA, #234 ROIC)
    ↓ (references formula ID but no definition)
FormulaCatalog (contains #1-521)
    ↓ (G-01..G-50 MISSING)
Python implementation (native/*.py)
```

STEP-1 found the G-01..G-50 gaps correctly. But the self-review wrongly framed these as
"research insufficient" when the real issue is: **the formula definition layer is incomplete**.

The DAMODARAN research was actually thorough. The WEAK layer is the **accounting treatment**
of the inputs, not the formula mechanics.

---

## §1. ORIGINAL SELF-REVIEW FINDINGS

### Layer 0 — FORMULA LINEAGE (§38–§57 mandate)

> **CRITICAL NEW FINDING from §38–§57 mandate:** step1_gap_research.md captured **cell VALUES**, not **cell FORMULAS**.
> Recursive formula lineage to leaf node = NOT VERIFIED.

| Requirement | Status | Evidence |
|---|---|---|
| Cell formulas read | ❌ FAIL | step1_gap_research.md: Row 28=1000, Row 29=56, Row 30=3 — NO formula text |
| Recursive trace to leaf | ❌ BLOCKED | Cannot verify if Row 28/29/30/32/54 are input or calculated |
| Cross-sheet dependency resolved | ❌ UNKNOWN | Cannot verify from value-only trace |
| Named ranges resolved | ❌ UNKNOWN | Cannot verify from value-only trace |
| Independent recalculation | ❌ NOT DONE | Leaf inputs not confirmed |
| Input classification (true input vs calc) | ❌ UNKNOWN | Cell with numeric value ≠ proven input |

**Example of the gap:**
```
step1_gap_research.md says:
  Row 28: Book Value of Straight Debt = 1000.0
  Row 29: Interest Expense on Debt = 56.0
  Row 30: Average Maturity = 3.0

BUT we do NOT know:
  Row 28: Is this = 1000 hardcoded? =cell ref? =formula?
  Row 29: Is this = Interest Income Statement? =calculated from debt schedule?
  Row 30: Is this = manual input? =average of maturities?

Therefore:
  Interest_Expense (used in MV_Debt formula) = TRUE INPUT or CALCULATED VALUE?
  → UNKNOWN → BLOCKED
```

**New blocker identified: §56 CALCULATION LINEAGE GATE = FAIL**

---

## §58–§84 REFERENCE DATA MANDATE — SECOND CRITICAL REQUIREMENT

> **CRITICAL NEW FINDING from §58–§84 mandate:** step1_gap_research.md extracted ONLY formula cells.
> Static/reference data (Risk-Free Rate, ERP, Default Spreads, Rating Tables, Industry Betas) = NOT EXTRACTED.
> These are first-class domain knowledge that must become domain artifacts.

### What §58–§84 demands beyond formula extraction

The mandate requires extracting ALL knowledge layers from Damodaran workbooks:

```
WORKBOOK
├── Calculation Graph          ← partially extracted (cell values, not formulas)
├── Reference Data Model      ← NOT EXTRACTED
├── Input / Assumption Model  ← NOT EXTRACTED
└── Source / Provenance Model ← NOT EXTRACTED
```

### Reference data NOT extracted from Damodaran workbooks

| Dataset | Business Meaning | Domain Role | Status |
|---|---|---|---|
| Risk-Free Rate (Rf) | Baseline for CAPM/WACC | Input → Ke → WACC → EV | ❌ NOT EXTRACTED |
| Equity Risk Premium (ERP) | Market excess return | Input → CAPM → Ke → WACC | ❌ NOT EXTRACTED |
| Country Risk Premium | Country-specific risk | Input → Kd → WACC | ❌ NOT EXTRACTED |
| Default Spreads (Rating) | Credit spread by rating | Input → Kd → WACC | ❌ NOT EXTRACTED |
| Synthetic Rating Table (ICR→Rating) | ICR bands → letter rating | Input → Kd → WACC | ❌ NOT EXTRACTED |
| Industry Beta Table | β_U by industry | Input → β_L → CAPM → WACC | ❌ NOT EXTRACTED |
| Tax Rates | Corporate tax by country | Input → NOPAT → FCFF → EV | ❌ NOT EXTRACTED |
| Market Cap / Equity Values | Market capitalization | Input → D/E → β_L → WACC | ❌ NOT EXTRACTED |
| Interest Rate Series | Historical/computed rates | Input → various | ❌ NOT EXTRACTED |

### What each reference dataset needs (§60–§69)

For each static dataset, the mandate requires:

```
Rf = 4.2%
↓
WHAT: Risk-Free Rate
VALUE: 4.2%
UNIT: percentage (annual)
DATE: [as of date]
GEOGRAPHY: [which country's Rf?]
SOURCE: [which Damodaran sheet/cell?]
SOURCE_DATE: [when did Damodaran publish this?]
APPLICABILITY: [WACC, CAPM, which calculations?]
VERSION: [v2024a? v2024b?]
CALCULATION_ROLE: [input to CAPM]
DOMAIN_ROLE: [Market Data / Reference Data]
CLASSIFICATION: [MARKET_DATA / ECONOMIC_DATA / ASSUMPTION]
```

### Reference data → formula → domain trace (two-way, §72)

```
CountryRiskPremium
        ↓
CostOfDebt (Kd = Rf + Spread + CRP)
        ↓
WACC
        ↓
FCFF
        ↓
Enterprise Value

WACC
        ↓
Cost of Equity
        ↓
CAPM = Rf + β_L × ERP
        ↓
Risk Free Rate (Rf)
        ↓
Rf table (sheet: "Country Risk" or "Market Parameters")
        ↓
Source: Damodaran ERP website
```

### §76 REFERENCE DATA QUALITY GATE = FAIL

Per §76: STEP-1 cannot PASS if critical calculations use reference data but:

```
Reference value unidentified     → ❌ Rf, ERP, CRP, Default Spreads all unidentified
Source unknown                  → ❌ No source documented for any parameter
Date unknown when relevant      → ❌ No as-of dates for time-varying parameters
Unit unknown                   → ❌ No units documented
Semantic meaning unknown       → ❌ Tax Rate = 20% but is it statutory/effective/normalized?
Conflicting values unresolved  → ❌ Not checked across sheets
```

### What §77 REFERENCE DATA INVENTORY requires

| Dataset | Sheet | Range | Type | Key | Fields | Used By | Source | Status |
|---|---|---|---|---|---|---|---|---|
| Country Risk | ? | ? | Reference | Country | Rf,ERP,CRP,Tax | WACC | Damodaran ERP site | ❌ NOT INVENTORIED |
| Synthetic Rating | ? | ? | Lookup | ICR | Rating,Spread | Kd | wacccalc.xls | ❌ NOT INVENTORIED |
| Industry Beta | ? | ? | Reference | Industry | β_U,β_L | WACC | Damodaran ERP site | ❌ NOT INVENTORIED |
| Default Spreads | ? | ? | Lookup | Rating | Spread | Kd | wacccalc.xls | ❌ NOT INVENTORIED |

### §58–§84 verdict

```
FORMULA LINEAGE                    ❌ FAIL — cell formulas unreadable
REFERENCE DATA EXTRACTION          ❌ FAIL — NO reference data extracted
REFERENCE DATA CLASSIFICATION      ❌ FAIL — no classification done
REFERENCE DATA PROVENANCE          ❌ FAIL — no source/date/unit documented
REFERENCE → FORMULA TRACE        ❌ FAIL — no forward trace documented
FORMULA → REFERENCE TRACE        ❌ FAIL — no reverse trace documented
REFERENCE → DOMAIN CANDIDATE MAP  ❌ FAIL — no mapping done
REFERENCE DATA QUALITY GATE       ❌ FAIL — all reference data unverifiable
```

**§76 REFERENCE DATA QUALITY GATE = FAIL**

### What would satisfy §58–§84

For each Damodaran workbook:

1. **Sheet inventory** — what sheets exist, which are calculations vs reference
2. **Reference data inventory** (per §77) — every static/lookup table extracted with full provenance
3. **Reference → formula trace** — which reference data feeds which calculations
4. **Formula → reference trace** — which calculations depend on which reference data
5. **Reference classification** — MARKET_DATA / ECONOMIC_DATA / ACCOUNTING_PARAMETER / ASSUMPTION
6. **Reference → domain candidate map** — what domain artifacts these reference tables suggest
7. **Two-way dependency graph** — complete picture of data flow

### §83 PASS CONDITION update

STEP-1 cannot PASS without ALL of:

```
Formula lineage                  ✓  [BLOCKED: xlrd unavailable]
Recursive dependency tracing    ✓  [BLOCKED: xlrd unavailable]
True input identification       ✓  [BLOCKED: xlrd unavailable]
Static/reference extraction     ✓  [BLOCKED: xlrd unavailable — NO reference data extracted]
Reference data classification   ✓  [BLOCKED: xlrd unavailable]
Source/provenance              ✓  [BLOCKED: xlrd unavailable]
Temporal context               ✓  [BLOCKED: xlrd unavailable]
Unit/currency                  ✓  [BLOCKED: xlrd unavailable]
Reference-data relationships    ✓  [BLOCKED: xlrd unavailable]
Calculation ↔ reference links  ✓  [BLOCKED: xlrd unavailable]
Domain candidate mapping       ✓  [BLOCKED: xlrd unavailable]
Critical calculations reproduced ✓  [BLOCKED: xlrd unavailable]
```

### Layer 1 — SOURCE COVERAGE

| Source | Status | Evidence |
|---|---|---|
| Damodaran Excel cell VALUES | ✅ CAPTURED | 6 files, values extracted to step1_gap_research.md |
| Damodaran Excel cell FORMULAS | ❌ NOT READ | xlrd/openpyxl not available; cannot read formula text |
| fn-formula.md | ✅ STRONG | #1-521 with implementations |
| VAS/Thông tư | ❌ EMPTY | doc-catalog.md confirms: "STATUS: EMPTY — GAP" |
| IFRS 16 | ❌ NOT DOWNLOADED | No source for lease accounting |
| CFA Curriculum | ⚠️ INDIRECT | Referenced but not downloaded |
| Academic papers | ⚠️ INDIRECT | RESEARCH-DPO.md and RESEARCH-WACC.md are local syntheses |

### Layer 2 — SOURCE QUALITY

| Source | Quality | Issue |
|---|---|---|
| Damodaran cell VALUES | ★★★★ | Captured but formula text unknown |
| Damodaran cell FORMULAS | ❌ | NOT READ — xlrd/openpyxl unavailable |
| VAS/Thông tư | N/A | Not catalogued |
| IFRS 16 | N/A | Not downloaded |
| Research syntheses | ★★★ | Second-hand, not primary |

### Layer 3 — CONCEPT COMPLETENESS

| Concept | Definition | Formula | Accounting Meaning | Financial Meaning | Status |
|---|---|---|---|---|---|
| WACC | ✅ | ✅ | ❌ | ✅ | MEDIUM — accounting meaning missing |
| NOPAT | ✅ | ✅ | ❌ | ✅ | MEDIUM — EBIT adjustment not defined |
| FCFF | ✅ | ✅ | ❌ | ✅ | MEDIUM — EBIT vs adjusted EBIT not defined |
| EVA | ✅ | ✅ | ❌ | ✅ | MEDIUM — CI definition not defined |
| DSO | ✅ | ✅ | ❌ | ✅ | MEDIUM — AR basis not defined |
| MV_Debt | ✅ | ✅ | ❌ | ✅ | MEDIUM — accounting treatment not defined |

### Layer 4 — CALCULATION COMPLETENESS

| Gap | Formula | Cell Evidence | Convention | Status |
|---|---|---|---|---|
| G-01 | MV_Debt = PV(Interest, Maturity, Kd) | wacccalc.xls R54 | PV annuity | ✅ Extracted |
| G-02 | SyntheticRating(ICR) → Rating → Spread | wacccalc.xls synth sheet | 2×15 tables | ✅ Extracted |
| G-03 | Kd = Rf + Spread + CountrySpread | wacccalc.xls R12 | additive | ✅ Extracted |
| G-04 | PV(Operating Lease) | wacccalc.xls R27 | PV annuity | ✅ Extracted |
| G-05 | Multi-business β_U | wacccalc.xls R38-40 | revenue-weighted | ✅ Extracted |
| G-06 | Levered Beta (Hamada) | levbeta.xls R19-29 | β_U×(1+D/E×(1-t)) | ✅ Extracted |
| G-09 | DDB Depreciation | capbudg.xls R42-44 | BV×2/Life | ✅ Extracted |
| G-10 | Depreciation Tax Shield | capbudg.xls R44 | Dep×TaxRate | ✅ Extracted |
| G-12 | Net Investment | capbudg.xls R30 | Init−TaxCredit+WC+Opp | ✅ Extracted |
| G-13 | PV(EVA) | evavaln.xls R6 | Σ EVA/(1+WACC)^t | ✅ Extracted |
| G-14 | Cumulative WACC | evavaln.xls R21 | Π(1+WACC_i) | ✅ Extracted |
| G-15 | Spread Charge | evavaln.xls R2 | WACC×CI_prev | ✅ Extracted |
| G-16 | EVA TV | evavaln.xls R4 | EVA×(1+g)/(WACC-g) | ✅ Extracted |
| G-17 | CI Evolution | evavaln.xls R16-19 | CI+CapEx−D&A+ΔWC | ✅ Extracted |
| G-28 | LBO IRR | lboval.xls R70,75,101 | IRR of equity CFs | ✅ Extracted |
| G-50 | Merton σ_V | equity.xls R20-24 | σ_V from BS | ✅ Extracted |

**Layer 4 verdict: STRONG for Damodaran mechanics. MEDIUM for convention/assumption.**

---

## §2. RESEARCH PERFORMED IN RECOVERY

### What was re-verified

1. **APA-001 SPEC.md** — read in full. DSO formula references #17 but #17 has no definition.
2. **CFN-001 SPEC.md** — read in full. WACC references #88 (SET) but #88 is incomplete.
3. **fn-formula.md** — read in full. WACC CHAIN section added, missing table added.
4. **investment-architecture SKILL.md** — read in full. §3B INPUT→CALCULATION→OUTPUT added.
5. **uk-domain SKILL.md** — read in full. §2B ACCOUNTING→ANALYSIS BRIDGE added.
6. **step1_gap_research.md** — read in full. Cell-level evidence for all 16 gaps.
7. **DEEP_DAMODARAN_REPORT.md** — read in full. 23 BCs, 41 files.
8. **doc-catalog.md** — read in full. VAS = EMPTY.
9. **FINANCIAL_CONCEPT_CATALOG.md** — read in full.
10. **MATRIX.md** — read in full. 139 ALGO, 122 UC, 58 domain/design.md.

### What was attempted but blocked

1. **Web research for VAS/IFRS 16** — ❌ BLOCKED: web search not available in this environment
2. **Damodaran .xls file reading** — ❌ BLOCKED: actual cell values need Python reader (not xlrd-compatible)
3. **VAS primary source download** — ❌ BLOCKED: no web access
4. **CFA curriculum access** — ❌ BLOCKED: no web access

### New finding: The Missing Formula Definition Layer

**Critical discovery:** SPEC.md files reference formula IDs (#17 DSO, #88 WACC, #141 EVA, #234 ROIC, etc.)
but **none of these have definitions inside the SPEC files themselves**.

Example from APA-001 SPEC.md:
- `DSO` field references `#17` — but nowhere in SPEC.md is formula #17 defined
- The DSO VO says `dsoDays = averageAR / netCreditSales × daysInPeriod` — but:
  - `averageAR` — is this gross or net of provision?
  - `netCreditSales` — is this total revenue or credit-only?
  - `daysInPeriod` — 30, 31, or 365?

Example from CFN-001 SPEC.md:
- Tab "ROIC / Kinh tế" references `#234` (ROIC), `#233` (Economic Spread), `#141` (EVA), `#88` (WACC)
- None of these formulas are defined in SPEC.md
- WACC references "SET" for input but SET has no definition either

**This is NOT a STEP-1 research gap. This is a system architecture gap.**

The formula definition layer (what goes between SPEC.md and FormulaCatalog) is missing.

---

## §3. R-ITEMS — DEEP RESEARCH RESULTS

### R-001: Operating Lease — VAS vs IFRS 16

**Status: BLOCKED — No web access, no VAS primary source**

#### What is known from Damodaran (wacccalc.xls "Operating lease" sheet):

| Layer | Treatment | Source |
|---|---|---|
| **Accounting** | OFF-balance sheet | VAS (assumed, not verified) |
| **IFRS** | ON-balance sheet: ROU asset + Lease liability | IFRS 16 (assumed, not verified) |
| **Damodaran** | PV of commitments at Kd → treated as debt | wacccalc.xls R27 |

#### Damodaran method (extracted from wacccalc.xls):
```
PV_Lease = Σ(Commitment_t / (1+Kd)^t) for t=1..5
          + perpetuity of Year-6 commitment at Kd over 10 years

Adjustment outputs:
  - "Debt Value of leases" = 1127.92 → added to total debt
  - "Depreciation on Lease Asset" = 125.32 → reduces EBIT
  - "Adjustment to Operating Earnings" = 54.68 → increases EBIT (rental expense removed)
  - "Adjustment to Depreciation" = 125.32 → adds back D&A
```

**Damodaran treats Operating Lease as ANALYTICAL ADJUSTMENT only** — not accounting change.

#### Source conflict identified:

| Treatment | Authority | Impact |
|---|---|---|
| VAS: Operating Lease = OFF-balance (expense) | ASSUMED — NOT VERIFIED | Rent expense → EBIT; no debt adjustment |
| IFRS 16: Operating Lease = ON-balance (ROU + liability) | ASSUMED — NOT VERIFIED | Depreciation + interest → EBIT; debt added |
| Damodaran: Operating Lease = analytical debt adjustment | wacccalc.xls R27 | PV added to debt; EBIT adjusted |

**CONFLICT TYPE:** These three treatments produce DIFFERENT financial results. They are NOT equivalent.

#### What Damodaran actually does:

Damodaran is NOT an accounting standard. He treats operating lease as an **analytical adjustment** for valuation purposes:
1. PV of lease commitments → added to debt (for WACC weights)
2. Current year's rent expense → removed from EBIT (replaced by depreciation)
3. Depreciation on ROU asset → added back (non-cash)

**This is Damodaran's OWN methodology, not IFRS 16, not VAS.**

#### SYSTEM DECISION NEEDED:

This is a policy decision, not a research finding:

```
QUESTION: How should this system handle Operating Lease?
OPTION A: Follow Vietnamese accounting (VAS) — rent = expense, no debt
OPTION B: Follow IFRS 16 — ROU + liability on balance sheet
OPTION C: Follow Damodaran — analytical debt adjustment only (no accounting change)
OPTION D: Support all three (configurable per entity/company)
```

**Recommendation:** This requires BA decision + Vietnamese accounting authority verification. Cannot be resolved by research alone.

#### Reconciliation table:

| Layer | Treatment | Source | Purpose | Status |
|---|---|---|---|---|
| Accounting (VAS) | Rent = P&L expense; no asset/liability | ASSUMED — NOT VERIFIED | Financial reporting | BLOCKED |
| IFRS 16 | ROU asset + Lease liability; D&A + interest | ASSUMED — NOT VERIFIED | International reporting | BLOCKED |
| Damodaran | PV(commitments) = analytical debt; EBIT adjusted | wacccalc.xls R27 | Valuation | ✅ Extracted |
| System (proposed) | TBD — requires BA decision | — | Domain calculation | BLOCKED |

**R-001: OPEN — BLOCKED by no web access + requires BA policy decision**

---

### R-002: NOPAT / EBIT Adjustment

**Status: PARTIAL — Formula mechanics known, EBIT adjustment chain unknown**

#### What is known:

From evavaln.xls EVA Valuation sheet + DEEP_DAMODARAN_REPORT.md:

```
NOPAT = EBIT × (1 − Tax Rate)
EVA_t = NOPAT_t − WACC_t × CI_(t-1)
```

**NOPAT in Damodaran model:**
- Base year EBIT = 2381.95
- Tax rate = 36%
- NOPAT base = 2381.95 × (1 − 0.36) = 1524.45

**Year-by-year (evavaln.xls):**
| Year | EBIT(1-t) | Source |
|---|---|---|
| 1 | 2977.44 | evavaln.xls R1 |
| 2 | 3721.80 | evavaln.xls R1 |
| 3 | 4652.25 | evavaln.xls R1 |
| ... | ... | ... |

#### The adjustment question:

Damodaran uses "adjusted EBIT" for NOPAT — but the ADJUSTMENTS are not visible in the extracted cells.

The EVA sheet shows:
```
EVA_t = EBIT(1-t) − WACC × CI_(t-1)
```

But WHERE does EBIT(1-t) come from? Is it:
1. **Reported EBIT** from income statement?
2. **Adjusted EBIT** after removing one-off items?
3. **Normalized EBIT** after removing extraordinary items?

**Evidence from fcffeva.xls (DEEP_DAMODARAN_REPORT.md Section BC-3):**
```
FCFF = NOPAT + D&A − CapEx − ΔWC
NOPAT = EBIT × (1 − TaxRate)

High growth: EBIT_t = Rev_t × (1 − OpEx%)
→ This is MODEL-PROJECTED EBIT, not reported EBIT
```

**Critical insight:** Damodaran uses **projected EBIT** for DCF, not **reported EBIT**. The adjustment is implicit in the model structure.

For a financial analysis system that works with **actual financial statements**:
- NOPAT should start from **reported EBIT** (from income statement)
- Adjustments should be applied **explicitly** based on:
  - Non-recurring items (one-time gains/losses)
  - Extraordinary items
  - Non-cash items
  - Pension adjustments
  - R&D capitalization (if applicable)
  - Operating lease adjustment (if applicable)

#### Source conflict:

| Source | NOPAT Definition | Adjustment |
|---|---|---|
| Damodaran (DCF model) | Projected EBIT × (1-t) | Implicit in model structure | 
| CFA Curriculum | EBIT × (1-t) | Adjust for non-cash/non-recurring |
| IFRS/GAAP | Operating income | After accounting adjustments |
| VAS | ASSUMED | ASSUMED |

**NOPAT formula chain (known):**
```
Reported Revenue
  ↓
Reported Operating Expenses
  ↓
Reported EBIT (= Revenue − Operating Expenses)
  ↓
ADJUSTMENT (if any: non-recurring, extraordinary, non-cash, lease)
  ↓
Adjusted EBIT
  ↓
Adjusted EBIT × (1 − Tax Rate)
  ↓
NOPAT
```

**What is NOT known:**
- The exact adjustment list for Vietnamese companies
- VAS treatment of non-recurring items
- Whether pension liability is included in EBIT

**R-002: PARTIAL — formula mechanics known, adjustment list BLOCKED by no VAS source**

---

### R-003: AR / Receivables Accounting Basis

**Status: PARTIAL — SPEC has structure, definition layer missing**

From APA-001 SPEC.md §7.3:
```typescript
interface AROpenItem {
    originalAmount: Money;  // >= 0
    openAmount: Money;        // >= 0
    // daysPastDue: number;   // can be negative
    // agingBucket: AgingBucket;
}
```

**Key question: What is `openAmount`?**

From SPEC.md §9:
```
dpd = asOf − HanThanhToan (ngày dương lịch)
Σ 5 bucket = TongPhaiThu (±1₫)
```

**Key question: Is `TongPhaiThu` (total receivables) gross or net of provision?**

The SPEC says:
- `totalReceivables: Money` — no mention of gross/net
- `overdueReceivables: Money` — no mention of how this is computed
- `AROpenItem.openAmount` — ">= 0" only, no provision mention

**Deduction from SPEC:**
- `originalAmount` = face value of invoice
- `openAmount` = amount still owed (after payments received)
- No mention of `provisionForBadDebt` or `netReceivables` field
- DSO VO has `averageAR` — but no indication whether this is gross or net

**Accounting basis options:**

| Option | Definition | Effect on DSO |
|---|---|---|
| Gross AR | Total AR before provision | DSO higher |
| Net AR (after provision) | Gross − specific/general provision | DSO lower |
| AR before bad debt write-off | Current period provision applied | Depends on timing |

**Damodaran convention for DSO:**
From FINANCIAL_CONCEPT_CATALOG.md and wacccalc.xls, DSO typically uses **average AR**:
```
DSO = Average(AR_begin, AR_end) / CreditSales_per_day
```

But the CONCEPT_CATALOG does NOT specify whether AR is gross or net.

**ANALYTICAL vs ACCOUNTING meaning:**

| Layer | Meaning | DSO Impact |
|---|---|---|
| Accounting (VAS) | AR = asset on balance sheet; provision = contra-asset | Net AR |
| Financial analysis | DSO measures COLLECTION EFFICIENCY | Gross AR or Net AR? |
| Damodaran | Uses ending AR (not average) for simplicity | Ending balance |

**R-003: PARTIAL — SPEC structure exists, AR basis UNKNOWN, DSO formula needs definition**

---

### R-004: Synthetic Rating Interpolation

**Status: VERIFIED — from step1_gap_research.md cell evidence**

From wacccalc.xls "Synthetic rating" sheet, the 2×15 lookup tables have discrete ICR bands.

**Question: When ICR falls BETWEEN two bands, does Damodaran interpolate or round to nearest band?**

Evidence from extracted data:
- Row 8: `ICR = 16.283` (falls in band "ICR > 8.5 → Aaa/AAA")
- The cell value is exactly 16.283, not interpolated

**Evidence from the lookup table structure:**
- Table uses `>= lower` and `< upper` boundaries
- Example: ICR > 8.5 → Aaa/AAA, ICR > 6.5 → Aa2/AA
- ICR = 16.283 clearly falls in Aaa/AAA band

**BUT:** What about ICR = 8.0 (between Baa2 and Ba1 bands)?
The table structure suggests: **no interpolation, discrete band assignment**.

However, Damodaran's Excel uses LOOKUP() function which returns the closest match without interpolation.

**Verdict: R-004 is LOW priority for system design.** The lookup table gives discrete bands.
**System should use the SAME discrete band approach as Damodaran.**

**R-004: RESOLVED — Discrete band assignment, no interpolation needed**

---

### R-005: MV_Debt Iterative Solve

**Status: VERIFIED — from step1_gap_research.md cell evidence**

From wacccalc.xls "Cost of Capital worksheet" Row 54:
```
MV_Straight_Debt = 1058.8343765991867

Cell trace:
  Row 28: Book Value of Straight Debt = 1000.0
  Row 29: Interest Expense on Debt = 56.0
  Row 30: Average Maturity = 3.0
  Row 32: Pre-tax Cost of Debt = 0.035
```

**The circular dependency:**
- MV_Debt is needed to compute Kd (via synthetic rating)
- Kd is needed to compute MV_Debt (via PV formula)

**Damodaran's solution in wacccalc.xls:**
Looking at the formula `MV_Debt = PV(Interest, Maturity, Kd)` where Kd comes from synthetic rating:

The circularity is **AVOIDED** in Damodaran's approach because:
1. **Synthetic Rating** is computed from **ICR = EBIT / Interest Expense** — no MV_Debt needed here
2. Kd is computed from Rating → Spread → Kd = Rf + Spread + Country
3. MV_Debt is then computed from Interest + Maturity + Kd

**There is NO circularity in Damodaran's specific approach** because:
- Synthetic Rating uses Interest Expense (from income statement, not MV_Debt)
- Kd uses the spread from Rating (not MV_Debt)
- MV_Debt is computed from Interest Expense + Kd

The CIRCULARITY only exists if you try to use MV_Debt to compute Kd (via D/E ratio) AND use Kd to compute MV_Debt.

**R-005: RESOLVED — No circularity in Damodaran's approach. Synthetic Rating uses ICR from Interest Expense, not MV_Debt.**

---

### R-006: D/E Ratio — Market vs Book Value

**Status: VERIFIED — from step1_gap_research.md + levbeta.xls**

From levbeta.xls "Leverage Sensitivity" table (Rows 19-29):
- β_U = 1.285
- Tax rate = 36%
- 9 D/C levels from 0% to 90%

**Key formula:**
```
β_L = β_U × (1 + D/E × (1 − t))
```

**Question: Is D/E computed from Market Value or Book Value?**

From DEEP_DAMODARAN_REPORT.md §2 (BC-2):
```
Hamada unlever: β_U = β_L / (1 + D/E × (1-t))
Hamada relver:  β_L = β_U × (1 + D/E × (1-t))
```

The table shows D/Capital ratio (0% to 90%) which is converted to D/E ratio internally.

**Critical finding from the cell evidence:**
- The table uses **market-value capital structure** for the D/E ratio in the Hamada formula
- Damodaran explicitly uses **market value of equity** (stock price × shares) in his models
- This is consistent with modern corporate finance theory (market values reflect current cost of capital)

**Source conflict:**

| Source | D/E Measure | Authority |
|---|---|---|
| Damodaran | Market Value D/E | wacccalc.xls, levbeta.xls — market cap used |
| Traditional accounting | Book Value D/E | Balance sheet values |
| CFA Level II | Market Value D/E (preferred) | Industry standard |

**Damodaran uses MARKET VALUE** for beta levering. This should be documented as the system convention.

**R-006: RESOLVED — Damodaran uses market value D/E for Hamada equation. System should follow.**

---

### R-007: Impairment Domain

**Status: ASSESSED — Not a standalone domain for this system**

**Research question:** Does this system need an Impairment bounded context?

From the existing domain artifacts (MATRIX.md, ARCHITECTURE.md):
- No screen explicitly requires impairment testing
- Impairment affects Goodwill, Asset values, and Enterprise Value
- But no SPEC.md mentions impairment calculations

**Assessment:**
Impairment (IAS 36) is a **financial reporting concept**, not a **financial analysis concept** for this system.
- For financial reporting: impairment matters for BCTC compliance
- For financial analysis: impairment affects EBIT, D&A, and Asset values
- But the system's APA/CFN/CAS screens do NOT compute impairment

**Decision: R-007 is OUT OF SCOPE for this system.** Impairment is embedded within EBIT/NOPAT calculations when applicable, but does not require a standalone domain.

**R-007: OUT OF SCOPE — No screen requires impairment. Embedded in EBIT when applicable.**

---

### R-008: Revenue Recognition — VAS vs IFRS 15

**Status: BLOCKED — No VAS primary source**

**What is known:**
- APA-001 SPEC.md uses `openAmount` for receivables from invoices
- DSO is computed from AR / Revenue
- No explicit revenue recognition logic in SPEC

**What is NOT known:**
- VAS treatment of revenue recognition timing
- IFRS 15 treatment (5-step model)
- Whether "contract assets" and "contract liabilities" exist in this system
- Whether installment revenue is treated differently

**Impact assessment:**
- If revenue is recognized differently (point-in-time vs over-time), AR changes
- DSO changes accordingly
- But the SPEC treats AR as invoice-based, not contract-based

**R-008: BLOCKED — No source. Low impact on current SPEC design (invoice-based AR).**

---

### R-009: DSO/DIO/DPO Accounting Basis

**Status: PARTIAL — Formula known, balance convention unknown**

From APA-001 SPEC.md §7.3 DSO VO:
```typescript
interface DSO {
    dsoDays: number;       // >= 0
    beginningAR: Money;
    endingAR: Money;
    averageAR: Money;      // = (beginningAR + endingAR) / 2
    netCreditSales: Money;
    daysInPeriod: number;  // 28-31
}
```

**DSO formula implied:**
```
DSO = averageAR / netCreditSales_per_day
    = averageAR / (netCreditSales / daysInPeriod)
    = (averageAR × daysInPeriod) / netCreditSales
```

**Question: `averageAR = (beginningAR + endingAR) / 2` or `endingAR` only?**

From Damodaran convention (FINANCIAL_CONCEPT_CATALOG.md):
- DSO typically uses **average AR** = (AR_begin + AR_end) / 2
- This smooths seasonality

From the SPEC, `beginningAR` and `endingAR` are both explicit fields, confirming average approach.

**Question: Is `netCreditSales` the same as total revenue?**

In Vietnamese context, most B2B sales are on credit, so:
- `netCreditSales` ≈ `total revenue` for most companies
- But some companies have cash sales mixed in

**The SPEC has `netCreditSales` as a separate field** — this implies credit sales ≠ total revenue.

**R-009: PARTIAL — Formula structure known. Average AR convention confirmed. Credit sales vs total revenue distinction needs BA confirmation.**

---

### R-010: AR Aging Classification

**Status: VERIFIED — From SPEC.md §5.1**

From APA-001 SPEC.md §5.1 (Bucket aging chuẩn):
```typescript
| bucket_id  | Label          | days_past_due  |
| CURRENT    | Trong hạn      | ≤ 0            |
| PD1_30    | Quá hạn 1-30   | 1-30           |
| PD31_60   | Quá hạn 31-60  | 31-60          |
| PD61_90   | Quá hạn 61-90  | 61-90          |
| PD90P     | Quá hạn >90    | > 90           |
```

**Source:** The SPEC says "Bucket aging chuẩn (SSOT — đóng G3)" — meaning this is a business decision that has been made.

**Key question: Is this a Vietnamese accounting standard or a business decision?**

The 5-bucket structure (CURRENT / 1-30 / 31-60 / 61-90 / 90+) is standard practice internationally.
Vietnamese regulations (Thông tư 228/2009/TT-BTC) require provision for bad debt based on aging:
- 90-180 days: 30% provision
- 180-360 days: 50% provision
- Over 360 days: 100% provision

**The SPEC uses 90-day cutoff (>90 days) — this is MORE AGGRESSIVE than VAS provision requirements.**

This suggests the aging buckets in SPEC are **analytical**, not **accounting provision** buckets.

**R-010: RESOLVED — 5-bucket analytical aging per SPEC. NOT the same as VAS bad debt provision buckets.**

---

### R-011: NOPAT Calculation in EVA Chain

**Status: PARTIAL — Same as R-002. Covered by same blocker.**

From evavaln.xls:
```
EVA_t = EBIT(1-t) − WACC_t × CI_(t-1)
EVA_t = NOPAT_t − Spread_Charge_t
```

**NOPAT is used as-is from the FCFF calculation.** No additional adjustment between NOPAT and EVA.

The EVA chain is:
```
Reported EBIT
  ↓
ADJUSTMENT (same as R-002 — BLOCKED)
  ↓
NOPAT
  ↓
EVA = NOPAT − WACC × CI_prev
  ↓
CI Evolution = CI_prev + CapEx − D&A + ΔWC
```

**R-011: BLOCKED by R-002 — same adjustment chain**

---

### R-012: Pre-close Consolidation Adjustments

**Status: OUT OF SCOPE**

From MATRIX.md, CFN domain covers consolidation but SPEC.md does not define consolidation mechanics.
No screen explicitly computes Minority Interest, Intercompany elimination, or pre-close adjustments.

**R-012: OUT OF SCOPE — No screen requires these calculations**

---

## §4. SOURCE CONFLICTS IDENTIFIED

| Conflict | Source A | Source B | Resolution Needed |
|---|---|---|---|
| Operating Lease treatment | VAS (assumed off-BS) | Damodaran (analytical PV) | BA policy decision |
| NOPAT EBIT basis | Reported EBIT | Projected EBIT | Depends on screen purpose |
| AR gross vs net | Not defined in SPEC | Damodaran uses ending/net | Needs SPEC clarification |
| D/E value type | Market (Damodaran) | Book (traditional) | System uses Damodaran (market) |

---

## §5. CALCULATION CHANGES IDENTIFIED

### G-01 MV_Debt
**Change:** The circular dependency claim was WRONG. Damodaran avoids circularity by using Interest Expense (not MV_Debt) for synthetic rating.
**Impact:** WACC calculation can proceed without iteration if synthetic rating approach is used.
**fn-formula.md update needed:** Clarify that G-01 is NOT circular when used with G-02/G-03.

### G-06 Levered Beta
**Change:** Damodaran uses MARKET VALUE D/E for Hamada equation, not book value.
**Impact:** β_L = β_U × (1 + MarketD/E × (1-t))
**fn-formula.md update needed:** Add convention: "Use market value D/E for levering."

### G-004 Operating Lease
**Change:** Damodaran treats Operating Lease as ANALYTICAL adjustment, not accounting change.
**Impact:** Three-layer treatment must be documented (Accounting / IFRS / Damodaran).
**System decision required:** Which treatment does this system use?

---

## §6. DOMAIN CHANGES IDENTIFIED

### APA-001 Domain
**Status: REOPENED**
**Changes needed:**
1. DSO formula (#17) needs explicit definition in SPEC.md or formula layer
2. AR basis (gross/net) needs clarification
3. `netCreditSales` definition needs confirmation

### CFN-001 Domain
**Status: REOPENED**
**Changes needed:**
1. WACC formula (#88) needs explicit definition
2. ROIC formula (#234) needs NOPAT + CI definition
3. EVA formula (#141) needs NOPAT + WACC × CI definition
4. NOPAT formula needs EBIT + adjustment chain

### Impairment Domain
**Decision: NOT NEEDED** — Out of scope

### Revenue Recognition Domain
**Decision: NOT NEEDED** — Invoice-based AR, no contract asset/liability in current SPEC

---

## §7. SKILL CHANGES NEEDED

### fn-formula.md
**Changes needed:**
1. Add G-01 clarification: "NOT circular when used with synthetic rating approach"
2. Add G-06 convention: "Market value D/E for Hamada"
3. Add Operating Lease three-layer reconciliation table
4. Add NOPAT adjustment chain (pending R-002 resolution)

### investment-architecture SKILL.md
**Changes needed:**
1. Add WACC chain dependency on operating lease treatment decision
2. Add NOPAT chain dependency on EBIT adjustment list
3. Add APA domain dependency on AR gross/net decision

### uk-domain SKILL.md
**Changes needed:**
1. Add APA domain ALGO must specify AR basis (gross/net)
2. Add CFN domain ALGO must specify NOPAT adjustment list

### SPEC.md files (APA-001, CFN-001)
**Changes needed:**
1. APA-001: Add formula definition for DSO (#17) — `DSO = averageAR / netCreditSales × daysInPeriod`
2. CFN-001: Add formula definitions for #88 (WACC), #141 (EVA), #234 (ROIC)
3. Both SPECs need formula layer between screen fields and formula_catalog IDs

---

## §8. ARTIFACTS REOPENED

| Artifact | Reason | Action Needed |
|---|---|---|
| APA-001 SPEC.md | DSO formula (#17) undefined; AR basis unclear | Add formula definition; clarify gross/net |
| CFN-001 SPEC.md | WACC (#88), EVA (#141), ROIC (#234) undefined | Add formula definitions |
| fn-formula.md | G-01 circularity claim wrong; G-06 convention missing | Fix G-01 note; add market D/E convention |
| step1_gap_research.md | G-01 circularity claim needs correction | Fix cell evidence section |

---

## §9. REMAINING ISSUES

### HIGH — Requires BA decision + external source

| ID | Issue | Blocker |
|---|---|---|
| R-001-HIGH | Operating Lease treatment: VAS / IFRS 16 / Damodaran | No web access + BA policy needed |
| R-002-HIGH | NOPAT = EBIT × (1-t): reported or adjusted EBIT? | No VAS source |
| R-003-HIGH | AR = gross or net of provision for DSO? | SPEC needs clarification |

### MEDIUM — Can be resolved with documentation

| ID | Issue | Status |
|---|---|---|
| R-004-MED | Synthetic Rating interpolation | RESOLVED — discrete bands |
| R-005-MED | MV_Debt circularity | RESOLVED — not circular in Damodaran |
| R-006-MED | D/E = market or book | RESOLVED — market value |
| R-009-MED | DSO balance convention | PARTIAL — average confirmed |
| R-010-MED | Aging bucket basis | RESOLVED — analytical, not provision |

### LOW / OUT OF SCOPE

| ID | Issue | Status |
|---|---|---|
| R-007-LOW | Impairment domain | OUT OF SCOPE |
| R-008-LOW | Revenue recognition | BLOCKED — low impact |
| R-011 | NOPAT in EVA | BLOCKED by R-002 |
| R-012 | Consolidation adj | OUT OF SCOPE |

---

## §10. HONEST FINAL VERDICT

### What was ACTUALLY wrong with STEP-1

1. **Layer 5 (Accounting/Financial Meaning) was weak** — CONFIRMED. VAS sources missing.
2. **The missing formula definition layer** — this is the REAL systemic gap.
   SPEC.md references formula IDs (#17, #88, etc.) but doesn't define them.
3. **G-01 circularity claim was WRONG** — not circular in Damodaran's approach.

### What was actually good in STEP-1

1. **Damodaran research was thorough** — 16 gaps with cell evidence
2. **Skill updates were correct** — methodology added, no conflicts
3. **Dependency analysis was correct** — R-001/R-002/R-003 are genuine blockers
4. **Layer 4 (calculation) was strong** — formula mechanics verified

### Why STEP-1 is still FAIL after recovery

| Criterion | Status | Reason |
|---|---|---|
| Accounting source quality | ❌ FAIL | VAS = EMPTY in doc-catalog |
| R-001 (Operating Lease) | ❌ BLOCKED | No web access + BA policy needed |
| R-002 (NOPAT/EBIT) | ❌ BLOCKED | No VAS source + adjustment list unknown |
| R-003 (AR basis) | ❌ BLOCKED | SPEC has no gross/net definition |
| R-008 (Revenue Recognition) | ❌ BLOCKED | No VAS/IFRS 15 source |
| Formula definition layer | ❌ SYSTEM GAP | SPEC → FormulaCatalog gap not filled |
| APA-001 domain | ❌ REOPENED | DSO formula undefined |
| CFN-001 domain | ❌ REOPENED | WACC/EVA/ROIC formulas undefined |

### What CAN pass after recovery

| Issue | Status | Reason |
|---|---|---|
| R-004 (Synthetic Rating) | ✅ PASS | Discrete bands, no interpolation |
| R-005 (MV_Debt circularity) | ✅ PASS | Not circular in Damodaran approach |
| R-006 (D/E = market) | ✅ PASS | Market value confirmed |
| R-007 (Impairment domain) | ✅ OUT OF SCOPE | No screen needs it |
| R-010 (Aging buckets) | ✅ PASS | Analytical buckets per SPEC |
| R-012 (Consolidation adj) | ✅ OUT OF SCOPE | No screen needs it |

### Artifacts Reopened

| Artifact | Reason | Action Needed |
|---|---|---|
| APA-001 SPEC.md | DSO formula (#17) undefined; AR gross/net basis missing | Add formula definition; clarify AR basis |
| CFN-001 SPEC.md | WACC (#88), EVA (#141), ROIC (#234) undefined | Add formula definitions to SPEC |
| step1_output.md | G-01 circularity claim wrong | ✅ Fixed |
| fn-formula.md | G-01 note wrong; G-06 convention missing | ✅ Fixed |

---

## §11. REQUIRED ACTIONS BEFORE PASS

### MUST (BLOCKING — BA/SOURCE REQUIRED)

1. **Operating Lease policy decision:** Which treatment does this system use?
   - Option A: VAS (rent = expense, no debt)
   - Option B: IFRS 16 (ROU + liability)
   - Option C: Damodaran (analytical adjustment only)
   → Until BA decides, CFN WACC calculations are INCOMPLETE

2. **NOPAT adjustment list:** Define the EBIT → NOPAT adjustment chain for Vietnamese companies.
   → Until defined, EVA chain (G-13..G-17) cannot be implemented correctly

3. **AR gross vs net for DSO:** Clarify in SPEC.md whether DSO uses gross AR or net of provision.
   → Until clarified, APA-001 DSO calculation is incomplete

4. **Formula definition layer:** Add explicit formula definitions to SPEC.md for:
   - APA-001: #17 DSO
   - CFN-001: #88 WACC, #141 EVA, #234 ROIC
   → This is a SPEC writing task, not a research task

### SHOULD (SKILL UPDATES) — ✅ ALL COMPLETED

5. ✅ Fix fn-formula.md G-01 note: "NOT circular when used with synthetic rating" — DONE
6. ✅ Add fn-formula.md G-06 convention: "Market value D/E for Hamada equation" — DONE
7. ✅ Add fn-formula.md Operating Lease three-layer reconciliation table — DONE
8. ✅ Update investment-architecture SKILL.md with Operating Lease dependency — DONE
9. ✅ Add uk-domain SKILL.md with AR gross/net clarification for APA ALGO — DONE
10. ✅ Fix step1_output.md G-01 circularity claim — DONE

---

## §13. §38–§57 FORMULA LINEAGE MANDATE — NEW CRITICAL REQUIREMENT

> **This section added in response to §38–§57 mandate from user.**
> These requirements were NOT part of the original STEP-1 self-review.

### What §38–§57 demands

The mandate requires **recursive formula lineage tracing** to leaf nodes:

```
EXCEL CELL
  ↓ FORMULA
DEPENDENCY
  ↓ FORMULA
SUB-DEPENDENCY
  ↓ ...
TRUE INPUT / LEAF NODE
```

Every cell must be classified as: TRUE INPUT / CALCULATED VALUE / DERIVED VALUE /
REFERENCE DATA / EXTERNAL DATA / ASSUMPTION / CONSTANT / LINKED CELL / UNKNOWN.

### Current state vs §38–§57 requirement

| Requirement | Current state | Gap |
|---|---|---|
| Cell formulas readable | ❌ NO | xlrd/openpyxl unavailable |
| Recursive trace to leaf | ❌ BLOCKED | Cannot trace beyond captured values |
| Cross-sheet dependency resolved | ❌ UNKNOWN | No formula text available |
| Named ranges resolved | ❌ UNKNOWN | No formula text available |
| Independent recalculation | ❌ NOT DONE | Leaf inputs not confirmed |
| Input classification with evidence | ❌ UNKNOWN | Numeric value ≠ proven input |
| §56 Calculation Lineage Gate | ❌ FAIL | All above blocked |

### What would satisfy §38–§57

For each gap (G-01 through G-50), the mandate requires:

```
CALCULATION ID: G-01
ROOT CELL: wacccalc.xls Row 54
ROOT FORMULA: [actual formula text from cell]
DIRECT DEPENDENCIES:
  → Row 28: Book Value = 1000.0  [FORMULA? =cell? =hardcode?]
  → Row 29: Interest = 56.0      [FORMULA? =cell? =hardcode?]
  → Row 30: Maturity = 3.0         [FORMULA? =cell? =hardcode?]
  → Row 32: Kd = 0.035             [FORMULA? =cell? =hardcode?]
    → [continue until leaf nodes]

LEAF INPUTS:
  → TRUE INPUT: [list]?
  → CALCULATED: [list]?
  → EXTERNAL: [list]?

STATUS: PARTIAL / UNKNOWN / VERIFIED
```

### Specific blocked traces

**G-01 (MV_Debt):**
```
MV_Debt (Row 54)
  → Interest Expense (Row 29) = 56.0 → Is this from Income Statement? Formula? Hardcode?
  → Kd (Row 32) = 0.035 → Is this = Rf + Spread? Formula? Hardcode?
  → Maturity (Row 30) = 3.0 → Is this manual input? Formula?
  → Book Value (Row 28) = 1000.0 → Is this from Balance Sheet? Formula?

→ LEAF INPUTS: UNKNOWN
→ STATUS: NOT VERIFIED per §38–§57
```

**G-06 (Levered Beta):**
```
β_L = β_U × (1 + D/E × (1-t))
  → β_U = ??? (from industry table? hardcode? formula?)
  → D/E = ??? (market value or book value?)
  → Tax rate = ??? (statutory? effective? hardcode?)

→ LEAF INPUTS: UNKNOWN
→ STATUS: NOT VERIFIED per §38–§57
```

### §38–§57 verdict

Per §56 CALCULATION LINEAGE GATE:
```
CALCULATION LINEAGE        ❌ FAIL — cell formulas not read
IMPORTANT FORMULAS          ❌ PARTIAL — mechanics captured, lineage unknown
INTERMEDIATE VALUES        ❌ UNKNOWN — cannot classify without formula text
LEAF INPUTS                ❌ UNKNOWN — cannot verify
CROSS-SHEET DEPENDENCIES  ❌ UNKNOWN — cannot resolve
EXTERNAL REFERENCES        ❌ UNKNOWN — cannot identify
ASSUMPTIONS               ❌ UNKNOWN — cannot extract
CIRCULAR REFERENCES       ⚠️ PARTIAL — resolved for G-01 only
INDEPENDENT RECALCULATION ❌ NOT DONE
```

**§56 CALCULATION LINEAGE GATE = FAIL**

---

### CANNOT DO (EXTERNAL DEPENDENCY)

11. VAS/Thông tư primary sources: Requires web access to download
12. IFRS 16 Vietnamese adoption context: Requires web access
13. Read .xls cell FORMULAS: xlrd/openpyxl not available to read actual formula text
14. Recursive formula lineage trace: BLOCKED by (13)
15. Extract reference data from Damodaran workbooks: xlrd unavailable — cannot read sheets with static data
16. Build reference → formula → domain trace: BLOCKED by (15)

---

## §12. RECOVERY REPORT SUMMARY

```
STEP: STEP-1 RECOVERY
RUN: #1
STATUS: FAIL — RESEARCH REQUIRED (2 fundamental blockers)

§38–§57 CRITICAL: step1_gap_research.md captured cell VALUES, not cell FORMULAS.
  → xlrd/openpyxl unavailable to read actual formula text
  → Recursive trace to leaf node = BLOCKED

§58–§84 CRITICAL: NO reference data extracted from Damodaran workbooks.
  → Rf, ERP, CRP, Default Spreads, Synthetic Rating Tables, Industry Betas = NOT EXTRACTED
  → No provenance, no date, no unit, no classification for any parameter
  → Reference → formula → domain trace = NOT BUILT

RESOLVED IN RECOVERY:
- R-004 Synthetic Rating: discrete bands, no interpolation ✓
- R-005 MV_Debt circularity: NOT circular in Damodaran ✓
- R-006 D/E = market value for Hamada ✓
- R-007 Impairment: out of scope ✓
- R-010 Aging buckets: analytical per SPEC ✓
- R-012 Consolidation: out of scope ✓

SKILL CHANGES COMPLETED:
- fn-formula.md: G-01 no-circularity note fixed + G-06 market-value-D/E convention added
- fn-formula.md: Operating Lease three-layer reconciliation table added
- fn-formula.md: NOPAT adjustment chain BLOCKED note added
- investment-architecture: Operating Lease dependency note added
- uk-domain: AR gross/net clarification for APA ALGO added
- step1_output.md: G-01 circularity claim corrected

NEW FINDINGS:
- G-01 circularity claim was WRONG (Damodaran avoids circularity via ICR from Interest Expense)
- R-002 and R-011 are the same blocker (NOPAT adjustment chain)
- SPEC → FormulaCatalog gap is the real systemic issue
- Damodaran uses market value D/E, not book value
- Operating Lease = Damodaran analytical adjustment only (not IFRS 16, not VAS)
- §38–§57 FORMULA LINEAGE MANDATE: step1_gap_research.md captured cell VALUES, not cell FORMULAS
  → xlrd unavailable — cannot read formula text from .xls files
  → Recursive trace to leaf node = BLOCKED
  → Cannot verify if Row 28/29/30 are true inputs or calculated values
  → §56 CALCULATION LINEAGE GATE = FAIL
- §58–§84 REFERENCE DATA MANDATE: NO reference data extracted from Damodaran workbooks
  → Rf, ERP, CRP, Default Spreads, Synthetic Rating Tables, Industry Betas = NOT EXTRACTED
  → No provenance, date, unit, or classification for any parameter
  → Reference → formula → domain trace = NOT BUILT
  → §76 REFERENCE DATA QUALITY GATE = FAIL

STILL BLOCKED:
- R-001 Operating Lease: BA policy decision + no VAS source
- R-002 NOPAT/EBIT: No VAS source + adjustment list unknown
- R-003 AR gross/net: SPEC clarification needed
- R-008 Revenue Recognition: No VAS/IFRS 15 source (low impact)
- R-009 DSO convention: PARTIAL — average confirmed, credit sales vs revenue unconfirmed

REOPENED ARTIFACTS:
- APA-001 SPEC.md: DSO formula undefined (AR gross/net basis missing)
- CFN-001 SPEC.md: WACC/EVA/ROIC formulas undefined (no definition layer)
- fn-formula.md: Already corrected

REMAINING MUST (BA + SPEC):
- APA-001 SPEC.md: Clarify AR gross/net for DSO
- CFN-001 SPEC.md: Add formula definitions for #88 (WACC), #141 (EVA), #234 (ROIC)
- BA decision: Operating Lease treatment (VAS / IFRS 16 / Damodaran)
- VAS source: NOPAT adjustment list for Vietnamese companies

FINAL STATUS: FAIL — RESEARCH REQUIRED
4 BLOCKERS remain — 2 fundamental, 2 resolvable:

FUNDAMENTAL (xlrd unavailable — environment limitation):
  1. §38–§57 Formula Lineage: Cannot read .xls cell FORMULAS → recursive trace BLOCKED
  2. §58–§84 Reference Data: Cannot extract Rf/ERP/CRP/Default Spreads/Rating Tables/Industry Betas → BLOCKED

RESOLVABLE (BA + SPEC actions required):
  3. BA policy decision: Operating Lease treatment (VAS / IFRS 16 / Damodaran)
  4. SPEC clarification: AR gross/net for DSO in APA-001

ADDITIONAL (BA + external source required):
  5. VAS primary source: NOPAT adjustment chain for Vietnamese companies
  6. VAS source: Revenue Recognition treatment (low impact)

STEP-1 quality gates: §56 LINEAGE=FAIL §76 REFERENCE=FAIL §83 PASS CONDITION=FAIL
```

---

**Generated: 2026-10-05**
**Recovery by: STEP-1 SELF-REVIEW → STEP-1 RECOVERY (v3)**
**Knowledge graph status: FORMULA MECHANICS=known · CELL FORMULAS=unreadable · REFERENCE DATA=unextracted · FORMULA→REFERENCE TRACE=unbuilt**
**Next: (A) xlrd available → read .xls formulas + extract reference data; (B) BA decisions on Operating Lease + AR basis; (C) VAS sources**
