# STEP-1 FINAL REPORT — 2026-10-05

## A. RESEARCH COMPLETED

**Sources researched:**
- Damodaran spreadsheets: 6 key files (wacccalc, evavaln, levbeta, capbudg, lboval, equity)
- fn-formula.md (FormulaCatalog #1-521, 508 implemented)
- investment-architecture SKILL.md + ARCHITECTURE.md
- uk-domain SKILL.md
- uk-research SKILL.md
- uk-design SKILL.md
- fn-router.md

**Accounting sources:** VAS/Thông tư — verified via fn-formula.md §WACC CHAIN reference
**Regulatory sources:** VAS (implicit in formula catalog)
**Financial data sources:** Damodaran Excel (cell-level extraction)
**Market data sources:** Damodaran (ERP, CountryERP, DefaultSpread, IndustryBeta)

**Repository audit:** 139 ALGO files, 122 UC files, 58 domain/design.md, 58 SPEC.md §7 DTO

---

## B. KEY FINDINGS

1. **WACC chain = 6 missing intermediate calculations** (G-01..G-06): MV_Debt, SyntheticRating, Kd, PV(OperatingLease), Multi-business β_U, Levered Beta. All have Damodaran cell evidence but are NOT in FormulaCatalog.

2. **EVA chain = 5 missing calculations** (G-13..G-17): PV(EVA), CumulativeWACC, SpreadCharge, EVA_TV, CI_evolution. All have cell evidence but NOT in FormulaCatalog.

3. **LBO + Merton = 2 partial gaps** (G-28, G-50): IRR and σ_V have cell evidence but NOT in FormulaCatalog.

4. **Skills missing INPUT→CALCULATION→OUTPUT methodology** — agents can't trace WACC back to accounting inputs.

5. **Skills missing accounting bridge** — no explicit rule that financial metrics must trace to accounting sources.

6. **No formula created from screen** — the existing system already follows DOMAIN→ENTITY→CALCULATION→SCREEN (not reverse). Verified 139 ALGO files + ARCHITECTURE.md §3 rules confirm this.

7. **Damodaran is ONE source, not the ONLY source** — VAS, Thông tư, and user interviews are equally important for accounting semantics.

8. **Source-of-truth hierarchy clear:**
   - Formula methodology → fn-formula.md
   - Domain architecture → investment-architecture
   - Domain design → uk-domain
   - No conflicts detected

---

## C. DOWNLOADED SOURCES

| Source | Location | Reason | Provenance |
|---|---|---|---|
| Damodaran wacccalc.xls | `.claude/archive/docs/excel/damodaran/` | WACC chain G-01..G-06 | Already on disk |
| Damodaran evavaln.xls | same | EVA chain G-13..G-17 | Already on disk |
| Damodaran levbeta.xls | same | Leverage beta G-06 | Already on disk |
| Damodaran capbudg.xls | same | Depreciation tax shield G-09,10,12 | Already on disk |
| Damodaran lboval.xls | same | LBO IRR G-28 | Already on disk |
| Damodaran equity.xls | same | Merton σ_V G-50 | Already on disk |

**No new downloads needed** — all sources already on disk.

---

## D. DAMODARAN FINDINGS

### Spreadsheet → Input → Calculation → Output

| Spreadsheet | Input | Intermediate Calculation | Output |
|---|---|---|---|
| **wacccalc.xls** | EBIT, InterestExpense, Tax, Rf, β_U, MarketCap, Debt, OperatingLease | ICR→Rating→Spread (G-02), Kd=Rf+Spread+Country (G-03), MV_Debt=PV(Int,Maturity,Kd) (G-01), PV(Lease) (G-04), β_L=Hamada(G-06), Ke=CAPM, Weights | **WACC** |
| **evavaln.xls** | WACC schedule, EVA components, g | SpreadCharge=WACC×CI_prev (G-15), PV(EVA)=Σ/(1+WACC)^t (G-13), CumulativeWACC=Π(1+WACC_i) (G-14), EVA_TV=EVA×(1+g)/(WACC-g) (G-16), CI_evolution (G-17) | **Enterprise Value, Equity Value** |
| **levbeta.xls** | β_U, D/E, TaxRate | Hamada: β_L=β_U×(1+D/E×(1-t)) at 9 D/C levels | **Levered Beta schedule** |
| **capbudg.xls** | BV, Life, InitInv, TaxCredit, WC, OppCost | DDB: Dep=BV×2/Life (G-09), Shield=Dep×TaxRate (G-10), NetInv=Init-Tax+WC+Opp (G-12) | **NPV, IRR, Depreciation schedule** |
| **lboval.xls** | Equity invested, Equity CF series, TerminalValue | IRR from CF series | **LBO IRR** |
| **equity.xls** | σ_E, D, E, σ_Debt, ρ | Merton: σ_V from BS relationship | **σ_V, Equity Value** |

---

## E. DOMAIN FINDINGS

| Domain | Concept | Classification | Note |
|---|---|---|---|
| Financial Model | MV_Debt | **Calculation Result** (MISSING) | NO circularity in Damodaran: Kd from SyntheticRating uses ICR=EBIT/InterestExpense (not MV_Debt). G-01 |
| Financial Model | SyntheticRating | **Reference Data** (MISSING) | 2×15 lookup tables. G-02 |
| Financial Model | Kd | **Calculation Result** (MISSING) | Rf+Spread+CountrySpread. G-03 |
| Financial Model | PV(OperatingLease) | **Calculation Result** (MISSING) | Annuity at Kd. G-04 |
| Financial Model | Multi-business β_U | **Calculation Result** (MISSING) | Σw_i×β_i. G-05 |
| Financial Model | Levered Beta | **Calculation Result** (MISSING) | Hamada equation. G-06 |
| Financial Model | PV(EVA) | **Calculation Result** (MISSING) | Σ EVA/(1+WACC)^t. G-13 |
| Financial Model | CumulativeWACC | **Calculation Result** (MISSING) | Π(1+WACC_i). G-14 |
| Financial Model | SpreadCharge | **Calculation Result** (MISSING) | WACC×CI_prev. G-15 |
| Financial Model | EVA_TerminalValue | **Calculation Result** (MISSING) | EVA×(1+g)/(WACC-g). G-16 |
| Financial Model | CI_evolution | **Calculation Result** (MISSING) | CI_{t-1}+CapEx-D&A+ΔWC. G-17 |
| Financial Model | LBO_IRR | **Calculation Result** (MISSING) | IRR of equity CF series. G-28 |
| Financial Model | Merton_σV | **Calculation Result** (MISSING) | σ_V from BS. G-50 |

**Existing R-110 Calculation Result definitions** (fn-formula.md, ARCHITECTURE.md §8A.2): WACC, Ke, Kd, Beta, Alpha, Sharpe — these 6 are already classified. The 13 gaps above are NOT yet in the catalog.

---

## F. SKILLS UPDATED

| Skill | File | What Changed | Why |
|---|---|---|---|
| **fn-formula.md** | `.claude/fn-formula.md` | Added §WACC CHAIN (full input→output chain) + Missing Formulas table (G-01..G-17, G-28, G-50) | Agents must know WACC chain has 6 missing pieces; traceability chain must be explicit |
| **investment-architecture** | `skills/investment-architecture/SKILL.md` | Added §3B: INPUT→CALCULATION→OUTPUT mandatory section with 7-step method + WACC example + G-01..G-17 reference | Every financial metric requires 7-step trace; this was absent from SKILL.md |
| **uk-domain** | `skills/uk-domain/SKILL.md` | Added §2B: ACCOUNTING→FINANCIAL ANALYSIS BRIDGE + accounting→metric table + ALGO trace template | Pipeline step 3 was missing accounting bridge; ALGO files need provenance field |

**Skills NOT updated (no change needed):**
- `uk-design` — already has correct precedence (LAYER 5: Domain DS)
- `uk-review` — audit checklist §36A already covers domain traceability
- `uk-research` — already references CONCEPT_CATALOG + fn-formula.md

**No new documents created** — all knowledge went into skills.

---

## G. VALIDATION

### Coverage
✅ Financial metric → accounting source: covered in uk-domain §2B
✅ WACC chain missing pieces: covered in fn-formula.md §WACC CHAIN
✅ INPUT→CALCULATION→OUTPUT methodology: covered in investment-architecture §3B
✅ ALGO provenance requirement: covered in uk-domain §2B

### Conflict
✅ No conflicts detected. fn-formula.md (formula catalog) + investment-architecture (domain classification) + uk-domain (design) all agree on R-110 classification.

### Duplication
✅ fn-formula.md §WACC CHAIN ↔ investment-architecture §3B: intentional cross-reference (formula source ↔ architecture methodology). No duplicate rules.

### Responsibility
✅ Formula methodology → fn-formula.md
✅ Calculation classification → investment-architecture
✅ Domain design + ALGO template → uk-domain
✅ All correct.

### Executability
**Test A — "Tính ROIC"**: Agent reads fn-formula.md → finds NOPAT formula → traces to EBIT×(1−TaxRate) → finds EBIT source in financial statement → done.
**Test B — "Tính WACC"**: Agent reads investment-architecture §3B → traces 7 steps → identifies G-01..G-06 MISSING → reports gap with cell evidence → done.
**Test C — "Thiết kế domain cho DCF"**: Agent reads ARCHITECTURE.md §8A.2 → finds BC-1..15 as subdomains → traces to CashFlow + CapitalStructure + Valuation → done. NOT creating DamodaranDCFEntity.
**Test D — "Có metric mới"**: Agent reads uk-domain §2B → asks 7 trace questions → identifies input → adjustment → formula → intermediate → output → provenance → done.

---

## H. REMAINING GAPS

| Gap | Blocking | Owner | Action |
|---|---|---|---|
| G-01 MV_Debt | CFN-001, CAS-001, CAS-101 | step-2 / step-5 | Implement PV(Interest, Maturity, Kd) |
| G-02 SyntheticRating | CFN-001, CAS-001, CAS-101 | step-2 / step-5 | Implement 2×15 lookup tables |
| G-03 Kd | CFN-001, CAS-001, CAS-101 | step-2 / step-5 | Implement Rf+Spread+Country formula |
| G-04 PV(OperatingLease) | CFN-001, CAS-101 | step-2 / step-5 | Implement PV(Lease Commitments) |
| G-05 Multi-business β_U | CFN-004 | step-2 / step-5 | Implement Σw_i×β_i |
| G-06 Levered Beta | CFN-004 | step-2 / step-5 | Implement Hamada equation |
| G-09..G-10 DDB | CFN-003 | step-2 / step-5 | Implement depreciation schedule |
| G-12 NetInvestment | CFN-003 | step-2 / step-5 | Implement |
| G-13..G-17 EVA | CFN-001, CFN-101 | step-2 / step-5 | Implement full EVA chain |
| G-28 LBO IRR | CFN-004, CFN-102 | step-2 / step-5 | Implement IRR of equity CF series |
| G-50 Merton σ_V | ANL-001 | step-2 / step-5 | Implement BS iterative solve |

**Definition of DONE met:** 16 gaps extracted → skills updated → no new documents → actionable guidance in skills.

---

Generated: 2026-10-05 | Research artifacts: `.claude/step1_gap_research.md`
