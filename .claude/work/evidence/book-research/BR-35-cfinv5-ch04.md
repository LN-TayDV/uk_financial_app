# Evidence File: Corporate Finance and Investment (Pike & Neale 5th Ed) - Chapter 4: Valuation of assets, shares and companies

**Book**: Corporate Finance and Investment: Decisions & Strategies, 5th Edition (Richard Pike & Bill Neale)
**Chapter**: 4 - Valuation of assets, shares and companies
**Source Location**: `.claude/work/bookresearch/extract/CFINV.txt` lines 6929-8843 (Chapter 4 heading at line 6929; practical assignment/end-of-chapter material through ~8843 before Part II/Chapter 5 break at ~8844+)
**Evidence ID**: BR-35
**Date Extracted**: 2026-11-16
**Verification note**: Chapter-level research performed from CFINV.txt extract (PDF TXT pair absent in `.claude/knowledge/books/`; source book PDF present). Line references are extract-line references.

---

## Chapter Summary
Chapter 4 examines why and how assets, shares, and whole companies are valued. It contrasts enterprise value and equity value, reviews valuation using published accounts (NAV/adjusted NAV and its limitations, including intangibles/brands), earnings-based approaches (P/E multiples, earnings yield, EBITDA as a cash-flow proxy), and cash-flow-based approaches (general valuation model, DCF/free cash flow, dividend valuation/growth models and their limitations). It concludes with Shareholder Value Analysis (SVA) and Economic Value Added (EVA) as frameworks linking decisions, value drivers, cash flows, cost of capital, and measured value creation.

---

## Key Concepts and Formulas

### 4.1-4.2 Valuation problem and value concepts
- Valuation is required for strategy, acquisition/defence, flotation, and assessing consequences of financial decisions (lines 6931-6985).
- Distinguish **enterprise value** (value of total assets/company, including debt responsibility) from **equity value** (owners' stake). Innogy example: equity ~£3bn + debt ~£2bn => total cost/value consideration ~£5bn (lines 6996-7027).
- Three basic methods: net asset value, price-earnings multiples, discounted cash flow; methods may differ for whole companies vs part shares (lines 6977-6985).

### 4.3 Valuation using published accounts (NAV)
- **NAV / book value of equity** = total assets less liabilities (lines 7030-7049, 7079-7095).
- NAV is often unreliable as going-concern value; adjusted NAV may be used (lines 7081-7095).
- **NAV limitations** (lines 7116-7279, 7418-7429):
  - Historical cost/depreciation not market/replacement oriented; periodic revaluations/current cost accounting issues.
  - Stock/debtor figures may be unreliable (lower of cost/NRV, bad debts).
  - Intangible assets (people, know-how) often omitted; brands may be capitalised with controversy.
- **Brand valuation methods** (indicative, not definitive): cost-based, market observation, economic valuation (incremental brand earnings/cash flows capitalised), brand-strength multipliers; subjectivity and comparability issues (lines 7288-7414).

### 4.4 P/E ratios
- **P/E (PER)** = market price per share / EPS (lines 7450-7465, 7839 in prior context? see lines 7437-7473).
- High P/E reflects expected future earnings growth, not past performance (lines 7462-7465).
- Earnings yield = EPS / price = 1 / P:E (lines 8215-8220).
- P/E useful as comparative/benchmark tool but circular and accounting-profit based; sector/company differences matter (lines 7468-7493).

### 4.5 EBITDA
- **EBITDA** = Earnings Before Interest, Taxes, Depreciation and Amortisation (operating cash-flow proxy before tax, ignoring working capital movements) (lines 7513-7556).
- Can be compared via EBITDA multiples, but still accounting-based and subject to comparability/definition issues (lines 7533-7556).

### 4.6-4.7 Cash-flow valuation and FCF
- **General Valuation Model (GVM)**: value = sum of discounted future net benefits/cash flows, `V0 = Σ (X_t / (1+k_e)^t)` (lines 7636-7661).
- Newly created company value can be expressed as cash subscription + NPV of activities, or PV of all future inflows less outflows (lines 7651-7661).
- **Free cash flow (FCF)** (broad definition used): cash remaining after operating expenditures, mandatory payments (interest/taxes as applicable in formulation context), and investment expenditure; value of equity as discounted future FCF at `k_e` (lines 7717-7750).
- Text formula: `FCF = [revenues - operating costs] - [interest payments] - [taxes] + [depreciation] - [investment expenditure]`; also `V0 = Σ FCF_t/(1+k_e)^t` (lines 7720-7729).
- FCF must consider replacement/growth investment and working capital movements; depreciation is non-cash but replacement capex matters (lines 7685-7749, Figure 4.1 schema lines 7769-7815).
- Warning: "free cash flow" definitions vary in practice; distinguish broad vs narrow (replacement-only) and backward-looking cash flow statements from forward-looking valuation FCF (lines 7819-7861).

### 4.8 Unquoted companies
- Apply same methods with surrogate/industry comparables, but adjust for marketability/liquidity, information deficiencies, and control/earn-out considerations (lines 7865-7896).

### 4.9 Dividend Valuation Model / Dividend Growth Model
- **DVM**: `P0 = Σ D_t/(1+k_e)^t + P_n/(1+k_e)^n` -> for infinite horizon constant dividends `P0 = D1/k_e` (lines 7927-7955).
- **Dividend Growth Model (DGM)**: `P0 = D0(1+g)/(k_e-g) = D1/(k_e-g)` with `g = b*R` where `b` = retention ratio and `R` = return on reinvested earnings (lines 7985-8052, 8080 caution).
- Multi-stage growth extension for high early growth then stable growth (lines 8132-8201).
- **Limitations**: no-dividend firms, uncertain future projects/returns/lifespan, breakdown if `g >= k_e`, dividend policy control differs for minority shareholders vs acquirers (lines 8079-8210).
- Relationship of earnings yield/P:E to DGM under restrictive assumptions (current return = future R, cash/profit alignment caveats) (lines 8212-8254).

### 4.11 Shareholder Value Analysis (SVA)
- Business worth = NPV of future cash flows discounted at appropriate cost of capital (lines 8255-8272, 8334-8340).
- **Value drivers**: sales growth and margin, working capital and fixed capital investment, cost of capital, taxation; planning horizon and terminal value are key issues (lines 8307-8346).
- Balti plc example illustrates FCF forecast, discounting at required return, and terminal value in shareholder value (lines 8349-8392).

### 4.12 Economic Value Added (EVA)
- **EVA** = NOPAT - (k_e × invested capital) for an all-equity framing in text; residual income concept with accounting adjustments (add back value-creating items like R&D/advertising/goodwill write-offs as appropriate) (lines 8403-8451).
- Positive EVA indicates value creation above capital charge; negative EVA indicates value destruction (lines 8432-8451).
- Limitations: adjustment burden, book vs market values, overhead allocation, cost of capital by unit, potential short-termism/dysfunction (lines 8455-8472).

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance | Rationale |
|---|---|---|---|
| Enterprise vs equity value | CFN, ANL, SEC | CFN-003, CFN-004, CFN-101/102 (context) | Correct value object for appraisal/valuation outputs |
| NAV/adjusted NAV and limitations | CFN, ANL, APA/DAT (asset context) | CFN-004, ANL screens (valuation context) | Balance-sheet vs going-concern/DCF distinction |
| P/E multiples, earnings yield | CFN, ANL, SEC | CFN-001/101/102, valuation/benchmark screens | Relative valuation cross-checks; not cash-flow truth |
| EBITDA and EBITDA multiples | CFN, ANL | CFN-001/003/004 (performance/cash proxy context) | Operating cash proxy; comparability caveats |
| General valuation model / DCF | CFN, ANL | CFN-003, CFN-004 | Core discounted cash-flow valuation |
| Free cash flow definition, capex and WC effects | CFN, CAS, ANL | CFN-003, CFN-004, CAS-002 | FCF must include investment/WC; definition clarity needed |
| DVM/DGM, cost of equity, growth assumptions | CFN, ANL, SEC, PFL | CFN-101/102, equity valuation contexts | Equity valuation and ke/g assumptions/limits |
| Shareholder Value Analysis, value drivers, terminal value | CFN, ANL, ORD | CFN-004 (primary), CFN-003 | Strategic value-driver framework for simulations/plans |
| EVA / residual income, capital charge | CFN, ANL, GOV | CFN-001, CFN-004 | Performance/value-creation metric linked to cost of capital |
| Unquoted valuation, surrogates, marketability | CFN, ANL | CFN-003/004 advisory context | Practical valuation adjustments and uncertainty |

---

## Evidence Quotes (extract line references)

> "The three basic valuation methods are net asset value, price–earnings multiples and discounted cash flow." (CFINV.txt ~6977-6980)
> "To obtain ownership of all the assets, i.e. the whole company, RWE was obliged to offer £3 billion to the shareholders... and either pay off the debt or assume responsibility for it." (CFINV.txt ~7005-7012)
> "The net asset value (NAV)... is the value of net assets or the book value of the owners’ stake..." (CFINV.txt ~7038-7039)
> "EBITDA... equivalent to operating profit with depreciation and amortisation... added back." (CFINV.txt ~7518-7521)
> "The value of any asset is the sum of all future discounted net benefits expected to flow from the asset: V0 = Σ X_t/(1+k_e)^t" (CFINV.txt ~7639-7645)
> "Free cash flow = [revenues-operating costs] - [interest payments] - [taxes] + [depreciation] - [investment expenditure]" (CFINV.txt ~7720-7721)
> "The key assumption of SVA is that a business is worth the net present value of its future cash flows, discounted at the appropriate cost of capital." (CFINV.txt ~8259-8261)
> "EVA = NOPAT - (k_e × invested capital)" (CFINV.txt ~8441)

---

## Knowledge Items (candidate for disposition/traceability)

| KI ID | Concept | Formula/Rule | Target Domain | Candidate Target |
|---|---|---|---|---|
| KI-BR35-0001 | Enterprise vs equity value | Whole firm value vs owners' stake; debt assumed/paid in acquisition | CFN, ANL | CFN-003/004 valuation framing |
| KI-BR35-0002 | NAV and adjusted NAV | NAV = assets - liabilities; adjust for market/replacement/intangibles with caution | CFN, ANL | CFN-004 valuation context; cross-checks |
| KI-BR35-0003 | NAV limitations | Historical cost, stock/debtor quality, intangibles/brands not fully captured | CFN, ANL, DAT | Data/assumption notes for valuation screens |
| KI-BR35-0004 | P/E and earnings yield | P/E = price/EPS; earnings yield = EPS/price; growth expectations drive high P/E | CFN, ANL, SEC | Benchmark/multiple cross-check capability |
| KI-BR35-0005 | EBITDA multiple | EBITDA = EBIT + D&A; proxy not full FCF (ignores WC/tax/capex nuances) | CFN, ANL | Performance proxy notes |
| KI-BR35-0006 | General valuation model | V0 = Σ X_t/(1+k)^t | CFN, ANL | CFN-003/004 DCF foundation |
| KI-BR35-0007 | Free cash flow (valuation) | FCF includes operating cash effects minus required investment; WC movements matter | CFN, CAS, ANL | CFN-003 project FCF; CFN-004 SVA/FCFE context |
| KI-BR35-0008 | DVM/DGM | P0=D1/(k_e-g), g=bR; multi-stage growth; breaks if g>=k_e | CFN, SEC, ANL | Equity valuation reference/cross-check |
| KI-BR35-0009 | Shareholder Value Analysis | Value = NPV(future cash flows) at cost of capital; value drivers (sales growth, margin, WC, fixed capital, cost of capital, tax); terminal value | CFN, ORD, ANL | CFN-004 strategic simulation/planning |
| KI-BR35-0010 | EVA | EVA = NOPAT - (k_e × invested capital); residual income with adjustments; limitations | CFN, ANL, GOV | CFN-001/004 value-creation metrics |

---

## Cross-References
- **Within CFINV**: Ch3 (PV/TVM, NPV/IRR), Ch5 (investment appraisal methods), Ch11 (required return/SVA), Ch18-19 (capital structure/WACC/APV).
- **Existing Finora evidence**: BR-31 (Ch1), BR-32 (Ch3 TVM/NPV/IRR), BR-33 (Ch5 appraisal), BR-34 (Ch10 CAPM/SML), BR-02 Benninga WACC/DCF traces.
- **Potential screen targets**: CFN-003 (project appraisal NPV/IRR/payback, discount rate/WACC, cash flow schedule), CFN-004 (strategic command, WC simulation, FCFE/APV/value drivers, recommendations), CFN-001/101/102 (WACC, EVA/ROIC, DCF context) — to be validated against existing SPEC/domain before edits.

## Validation Status
- ✅ Key formulas/concepts extracted from CFINV.txt lines 6929-8843
- ✅ Line-range references provided for traceability
- ✅ No invented numbers beyond text; mappings marked as candidate targets
- ⚠️ Page numbers not asserted (extract-based evidence)
