# Formula inventory (W0)

Scan-only. Không refactor. SSOT số: `FormulaCatalog` (#1–510).

## Snapshot

- Catalog: **1–510** (`FormulaCatalog.MAX`).
- Eval dispatch mapped: **496** IDs.
- Reserved (no evaluate): `[151, 152, 153, 154, 155, 156, 157, 158, 159, 250, 251, 252, 253, 254]` — 14 IDs.
- Gaps (not reserved, no façade return): **0**.
- Eval còn nhúng toán (W1): **done** — `#68` / `#417` gọi façade/native.
- Evaluate-ready claim: `EVALUATE_READY = 496` (= 510 − 14 reserved).
- `*Formulas` methods: 510 — 12 inline façade (W1) → **dCall**.
- Native public defs: **521** (docstring `#ID` trên hàm: 62; còn lại ID nằm ở module header — W1 gắn per-hàm).
- Test files mention explicit `#ID`: **18** / 496 ready — lỗ vàng chính W2.

## Layers (as-is)

```
evaluate(#N) → FormulaEvaluateEngine → Phase1–5._dispatch
             → *Formulas.method  (Decimal façade)
             → native/*.py      (float kernel, dCall)
```

- native = toán. `*Formulas` = facade. eval = map ID → hàm. `FinanceMath` = Decimal rounding.
- W1: xóa bản sao; giữ 1 kernel. Inline façade còn sót (APV full, v.v.).

## Bands (`FormulaCatalog`)

| Band | Range |
|------|------:|
| statements | 1–10 |
| ratios | 11–30 |
| tvm | 31–44 |
| bond | 45–52 |
| stock | 53–61 |
| budgeting | 62–70 |
| risk-core | 71–82 |
| capital | 83–90 |
| leverage | 91–96 |
| working | 97–105 |
| options | 106–112 |
| international | 113–116 |
| additional-core | 117–164 |
| cashflow | 165–185 |
| tax | 186–205 |
| portfolio | 206–225 |
| models | 226–245 |
| ifrs16 | 246–255 |
| credit | 256–265 |
| simulation | 266–275 |
| banking | 276–285 |
| structured | 286–295 |
| esg | 296–305 |
| risk-extended | 306–338 |
| bond-extended | 339–343 |
| stock-extended | 344–349 |
| ratio-extended | 350–358 |
| tvm-extended | 359–363 |
| options-extended | 364–375 |
| international-extended | 376–384 |
| core-extended | 385–393 |
| leverage-extended | 394–405 |
| academic | 406–430 |
| frontier | 431–438 |
| apv-full | 439–444 |
| trinomial | 445–450 |
| quant-adv | 451–455 |
| capital-structure-analysis | 456–490 |
| apv-scenario | 491–495 |
| portfolio-scenario | 496–505 |
| finance-scenario | 506–510 |

## W2 kernel map (ưu tiên wave sau)

| #ID | Ý | eval → façade | native | golden test file |
|----:|---|---------------|--------|------------------|
| 17 | DSO | `FinancialRatioFormulas.daysSalesOutstanding` | `native/ratios.py::daysSalesOutstanding` | — |
| 15 | DIO (days inventory) | `FinancialRatioFormulas.daysInventory` | `native/ratios.py::daysInventory` | — |
| 19 | DPO | `FinancialRatioFormulas.daysPayableOutstanding` | `native/ratios.py::daysPayableOutstanding` | — |
| 25 | ROE | `FinancialRatioFormulas.returnOnEquity` | `native/ratios.py::returnOnEquity` | — |
| 30 | DuPont ROE | `FinancialRatioFormulas.returnOnEquityDuPont` | `native/ratios.py::returnOnEquityDuPont` | test_formula_cfo_dupont30.py, test_formula_numpy_mathlib.py, test_formula_phase_golden.py |
| 62 | NPV | `CapitalBudgetingFormulas.netPresentValue` | `native/budgeting.py::npv` | test_formula_numpy_mathlib.py, test_formula_phase_golden.py |
| 63 | IRR | `CapitalBudgetingFormulas.internalRateOfReturn` | `native/budgeting.py::irr` | test_formula_phase_golden.py, test_formula_cfo_p0_golden.py |
| 64 | MIRR | `CapitalBudgetingFormulas.modifiedInternalRateOfReturn` | `native/budgeting.py::mirr` | test_formula_cfo_p0_golden.py |
| 81 | CAPM E(R) | `RiskReturnFormulas.capmExpectedReturn` | `native/capital.py::capmExpectedReturn` | test_formula_phase_golden.py |
| 87 | cost of equity CAPM | `CostOfCapitalFormulas.costOfEquityCapm` | `native/capital.py::capmExpectedReturn` | — |
| 88 | WACC | `CostOfCapitalFormulas.weightedAverageCostOfCapital` | `native/capital.py::wacc` | test_formula_phase_golden.py |
| 97 | CCC | `WorkingCapitalFormulas.cashConversionCycle` | `native/working_capital.py::cashConversionCycle` | test_formula_phase_golden.py |
| 98 | inventory period | `WorkingCapitalFormulas.inventoryPeriod` | `native/working_capital.py::inventoryPeriod` | — |
| 99 | receivable period ≈ DSO | `WorkingCapitalFormulas.receivablePeriod` | `native/working_capital.py::receivablePeriod` | — |
| 100 | payable period ≈ DPO | `WorkingCapitalFormulas.payablePeriod` | `native/working_capital.py::payablePeriod` | — |
| 236 | Altman Z public | `ValuationModelsFormulas.altmanZScorePublic` | `native/valuation.py::altmanZScorePublic` | — |
| 256 | Altman Z'' private | `CreditRiskFormulas.altmanZScorePrivate` | `native/credit.py::altmanZScorePrivate` | — |
| 257 | Altman Z emerging | `CreditRiskFormulas.altmanZScoreEmerging` | `native/credit.py::altmanZScoreEmerging` | — |
| 350 | Altman Z (ratios-ext, levels) | `FinancialRatioFormulas.altmanZScore` | `—` | — |

Trùng ý (W1/W2): DSO **#17** (từ turnover) vs **#99** (AR/sales×365); DPO **#19** vs **#100**;
CAPM **#81** vs **#87**; Altman **#236 / #256 / #257 / #350** (khác hệ số / input). Không gộp khi công thức khác.

## VM còn tự tính / freeze số (ngoài CBM)

| Màn | Loại |
|-----|------|
| `apar/001/a/apar001.a.vm.ts` | DSO-series-mock-not-#17 |
| `apar/002/a/apar002.a.vm.ts` | DPO-series-mock-not-#19 |
| `cfo/001/a/cfo001.a.vm.ts` | canonical-const+evaluate-api |
| `cfo/002/a/cfo002.a.vm.ts` | local-math |
| `cfo/003/a/cfo003.a.vm.ts` | canonical-const,reimplements-kernel |
| `cfo/004/a/cfo004.a.vm.ts` | canonical-const,local-math,reimplements-kernel |
| `cfo/005/a/cfo005.a.vm.ts` | canonical-SGR-from-ROE |
| `cfo/006/a/cfo006.a.vm.ts` | canonical-const |
| `cfo/007/a/cfo007.a.vm.ts` | canonical-ROE-Z-DSO-freeze |
| `cfo/008/a/cfo008.a.vm.ts` | dupont-projection-local |
| `cfo/009/a/cfo009.a.vm.ts` | local-math |
| `cfo/101/a/cfo101.a.vm.ts` | local-math |
| `fov/001/a/fov001.a.vm.ts` | evaluate-api-#11-#20-#456-#474 |
| `frp/002/a/frp002.a.vm.ts` | evaluate-api-#10-#181-#182 |
| `home/001/a/home001.a.vm.ts` | canonical-ROE-18.5-freeze |

### W3 hits (kernel trùng catalog)

| Màn | Copy | Catalog nên gọi |
|-----|------|-----------------|
| `cfo/001/a` | `WACC_CANONICAL=11.15`; ROE KPI đã `evaluate(#30)` + fallback | #88 WACC; #30 đã nối |
| `cfo/003/a` | `function npv/irr/mirr/pi/discountedPayback` + WACC 11.1% | #62 #63 #64 #65 #67; r từ #88 |
| `cfo/004/a` | `simulateWc` ROE/WACC/FCFE; PV thuế; DFL | #25/#30 ROE, #88 WACC, #165+ FCFE, #93 DFL |
| `cfo/005/a` | SGR freeze từ ROE×b (#146 comment) | #59 sustainableGrowth / #146 |
| `cfo/006/a` | WACC 11.15 freeze; synergy NPV số BA | #88; #238 synergyNpv |
| `cfo/007/a` | ROE/Z″/DSO freeze BA | #30; #256 Z″; #17/#99 DSO |
| `cfo/008/a` | Dupont ROE dự phóng local | #30 |
| `cfo/009/a` | Gordon `P0=D1/(k-g)` local | #53 |
| `cfo/101/a` | Hamada unlever/relever local | #89 #90 / #231–232 |
| `cfo/002/a` | Z″ + Merton/KMV + norm CDF local | #256/#257; PD → native.credit/distributions |
| `apar/001/a` | DSO series mock, không #17/#99 | #17 hoặc #99 |
| `apar/002/a` | DPO series mock, không #19/#100 | #19 hoặc #100 |
| `home/001/a` | ROE 18.5% freeze | #30 |
| `fov/001/a` | **đã** evaluate #11 #20 #456 #474 | mẫu đúng |
| `frp/002/a` | **đã** evaluate #10 #181 #182 | mẫu đúng |

CAGR QoQ/YoY trên màn = presentation, không có #ID — không nhét vào catalog.

## Inline façade (W1)

W1 done — 12 candidates now `B.dCall` / `B.dCallList` over native (no façade math).

Scanner lives at `uk.core/tests/_tools/_w0_scan_inventory.py` (inventory.md stays here).

## Native thiếu docstring #ID

459 hàm. W1/W2 gắn ID+tên VN+đơn vị+giả định (thuế 20%, % vs thập phân).

## Map #ID → hàm

| # | Band | eval | native | test |
|--:|------|------|--------|------|
| 1 | statements | `FinancialStatementsFormulas.netWorkingCapital` | `native/statements.py::nwc` | test_formula_phase_golden.py |
| 2 | statements | `FinancialStatementsFormulas.changeInNetWorkingCapital` | `native/statements.py::deltaNwcScalar` | test_formula_phase_golden.py |
| 3 | statements | `FinancialStatementsFormulas.operatingCashFlow` | `native/statements.py::ocfLegacy` | — |
| 4 | statements | `FinancialStatementsFormulas.operatingCashFlowAfterTax` | `native/statements.py::ocfRoss` | test_formula_phase_golden.py |
| 5 | statements | `FinancialStatementsFormulas.cashFlowFromAssets` | `native/statements.py::cashFlowFromAssets` | — |
| 6 | statements | `FinancialStatementsFormulas.cashFlowToCreditors` | `native/statements.py::cashFlowToCreditors` | — |
| 7 | statements | `FinancialStatementsFormulas.cashFlowToStockholders` | `native/statements.py::cashFlowToStockholders` | — |
| 8 | statements | `FinancialStatementsFormulas.netCapitalSpending` | `native/statements.py::netCapitalSpending` | — |
| 9 | statements | `FinancialStatementsFormulas.taxShield` | `native/statements.py::taxShield` | — |
| 10 | statements | `FinancialStatementsFormulas.freeCashFlow` | `native/statements.py::freeCashFlow` | test_formula_phase_golden.py |
| 11 | ratios | `FinancialRatioFormulas.currentRatio` | `native/ratios.py::currentRatio` | test_formula_phase_golden.py |
| 12 | ratios | `FinancialRatioFormulas.quickRatio` | `native/ratios.py::quickRatio` | — |
| 13 | ratios | `FinancialRatioFormulas.cashRatio` | `native/ratios.py::cashRatio` | — |
| 14 | ratios | `FinancialRatioFormulas.inventoryTurnover` | `native/ratios.py::inventoryTurnover` | — |
| 15 | ratios | `FinancialRatioFormulas.daysInventory` | `native/ratios.py::daysInventory` | — |
| 16 | ratios | `FinancialRatioFormulas.receivableTurnover` | `native/ratios.py::receivableTurnover` | — |
| 17 | ratios | `FinancialRatioFormulas.daysSalesOutstanding` | `native/ratios.py::daysSalesOutstanding` | — |
| 18 | ratios | `FinancialRatioFormulas.payableTurnover` | `native/ratios.py::payableTurnover` | — |
| 19 | ratios | `FinancialRatioFormulas.daysPayableOutstanding` | `native/ratios.py::daysPayableOutstanding` | — |
| 20 | ratios | `FinancialRatioFormulas.totalAssetTurnover` | `native/ratios.py::totalAssetTurnover` | — |
| 21 | ratios | `FinancialRatioFormulas.fixedAssetTurnover` | `native/ratios.py::fixedAssetTurnover` | — |
| 22 | ratios | `FinancialRatioFormulas.profitMargin` | `native/ratios.py::profitMargin` | — |
| 23 | ratios | `FinancialRatioFormulas.operatingMargin` | `native/ratios.py::operatingMargin` | — |
| 24 | ratios | `FinancialRatioFormulas.returnOnAssets` | `native/ratios.py::returnOnAssets` | — |
| 25 | ratios | `FinancialRatioFormulas.returnOnEquity` | `native/ratios.py::returnOnEquity` | — |
| 26 | ratios | `FinancialRatioFormulas.earningsPerShare` | `native/ratios.py::earningsPerShare` | — |
| 27 | ratios | `FinancialRatioFormulas.priceEarningsRatio` | `native/ratios.py::priceEarningsRatio` | — |
| 28 | ratios | `FinancialRatioFormulas.marketToBook` | `native/ratios.py::marketToBook` | — |
| 29 | ratios | `FinancialRatioFormulas.equityMultiplier` | `native/ratios.py::equityMultiplier` | — |
| 30 | ratios | `FinancialRatioFormulas.returnOnEquityDuPont` | `native/ratios.py::returnOnEquityDuPont` | test_formula_cfo_dupont30.py,test_formula_numpy_mathlib.py,test_formula_phase_golden.py |
| 31 | tvm | `TimeValueOfMoneyFormulas.futureValue` | `native/tvm.py::futureValue` | test_formula_phase_golden.py |
| 32 | tvm | `TimeValueOfMoneyFormulas.presentValue` | `native/tvm.py::presentValue` | test_formula_phase_golden.py |
| 33 | tvm | `TimeValueOfMoneyFormulas.rateFromFvPv` | `native/tvm.py::rateFromFvPv` | — |
| 34 | tvm | `TimeValueOfMoneyFormulas.periodsFromFvPv` | `native/tvm.py::periodsFromFvPv` | — |
| 35 | tvm | `TimeValueOfMoneyFormulas.futureValueAnnuity` | `native/tvm.py::futureValueAnnuity` | — |
| 36 | tvm | `TimeValueOfMoneyFormulas.presentValueAnnuity` | `native/tvm.py::presentValueAnnuity` | — |
| 37 | tvm | `TimeValueOfMoneyFormulas.futureValueAnnuityDue` | `native/tvm.py::futureValueAnnuityDue` | — |
| 38 | tvm | `TimeValueOfMoneyFormulas.presentValueAnnuityDue` | `native/tvm.py::presentValueAnnuityDue` | — |
| 39 | tvm | `TimeValueOfMoneyFormulas.presentValuePerpetuity` | `native/tvm.py::presentValuePerpetuity` | — |
| 40 | tvm | `TimeValueOfMoneyFormulas.presentValueGrowingPerpetuity` | `native/tvm.py::presentValueGrowingPerpetuity` | — |
| 41 | tvm | `TimeValueOfMoneyFormulas.presentValueGrowingAnnuity` | `native/tvm.py::presentValueGrowingAnnuity` | — |
| 42 | tvm | `TimeValueOfMoneyFormulas.effectiveAnnualRate` | `native/tvm.py::effectiveAnnualRate` | — |
| 43 | tvm | `TimeValueOfMoneyFormulas.annualPercentageRate` | `native/tvm.py::annualPercentageRate` | — |
| 44 | tvm | `TimeValueOfMoneyFormulas.futureValueContinuousCompounding` | `native/tvm.py::futureValueContinuousCompounding` | — |
| 45 | bond | `BondValuationFormulas.bondPrice` | `native/bond.py::bondPrice` | — |
| 46 | bond | `BondValuationFormulas.couponPayment` | `native/bond.py::couponPayment` | — |
| 47 | bond | `BondValuationFormulas.currentYield` | `native/bond.py::currentYield` | — |
| 48 | bond | `BondValuationFormulas.yieldToMaturity` | `native/bond.py::yieldToMaturity` | — |
| 49 | bond | `BondValuationFormulas.capitalGainYield` | `native/bond.py::capitalGainYield` | — |
| 50 | bond | `BondValuationFormulas.macaulayDuration` | `native/bond.py::macaulayDuration` | — |
| 51 | bond | `BondValuationFormulas.modifiedDuration` | `native/bond.py::modifiedDuration` | — |
| 52 | bond | `BondValuationFormulas.convexity` | `native/bond.py::convexity` | — |
| 53 | stock | `StockValuationFormulas.gordonGrowthPrice` | `native/stock.py::gordonGrowthPrice` | test_formula_dom_eval.py |
| 54 | stock | `StockValuationFormulas.nextDividend` | `native/stock.py::nextDividend` | — |
| 55 | stock | `StockValuationFormulas.dividendYield` | `native/stock.py::dividendYield` | — |
| 56 | stock | `StockValuationFormulas.capitalGainYield` | `native/stock.py::capitalGainYield` | — |
| 57 | stock | `StockValuationFormulas.totalReturn` | `native/stock.py::totalReturn` | — |
| 58 | stock | `StockValuationFormulas.requiredReturnFromDdm` | `native/stock.py::requiredReturnFromDdm` | — |
| 59 | stock | `StockValuationFormulas.sustainableGrowth` | `native/stock.py::sustainableGrowth` | — |
| 60 | stock | `StockValuationFormulas.retentionRatio` | `native/stock.py::retentionRatio` | — |
| 61 | stock | `StockValuationFormulas.dividendPayoutRatio` | `native/stock.py::dividendPayoutRatio` | — |
| 62 | budgeting | `CapitalBudgetingFormulas.netPresentValue` | `native/budgeting.py::npv` | test_formula_numpy_mathlib.py,test_formula_phase_golden.py |
| 63 | budgeting | `CapitalBudgetingFormulas.internalRateOfReturn` | `native/budgeting.py::irr` | test_formula_phase_golden.py, test_formula_cfo_p0_golden.py |
| 64 | budgeting | `CapitalBudgetingFormulas.modifiedInternalRateOfReturn` | `native/budgeting.py::mirr` | test_formula_cfo_p0_golden.py |
| 65 | budgeting | `CapitalBudgetingFormulas.profitabilityIndex` | `native/budgeting.py::profitabilityIndex` | — |
| 66 | budgeting | `CapitalBudgetingFormulas.paybackPeriod` | `native/budgeting.py::paybackPeriod` | — |
| 67 | budgeting | `CapitalBudgetingFormulas.discountedPaybackPeriod` | `native/budgeting.py::discountedPaybackPeriod` | — |
| 68 | budgeting | `CapitalBudgetingFormulas.incrementalCashFlow` | `native/budgeting.py::incrementalCashFlow` | — |
| 69 | budgeting | `CapitalBudgetingFormulas.equivalentAnnualCost` | `native/budgeting.py::equivalentAnnualCost` | — |
| 70 | budgeting | `CapitalBudgetingFormulas.equivalentAnnualCost` | `native/budgeting.py::equivalentAnnualCost` | — |
| 71 | risk-core | `RiskReturnFormulas.holdingPeriodReturn` | `native/capital.py::holdingPeriodReturn` | — |
| 72 | risk-core | `RiskReturnFormulas.expectedReturn` | `native/capital.py::expectedReturn` | — |
| 73 | risk-core | `RiskReturnFormulas.variance` | `native/capital.py::variance` | — |
| 74 | risk-core | `RiskReturnFormulas.standardDeviation` | `native/capital.py::standardDeviation` | — |
| 75 | risk-core | `RiskReturnFormulas.coefficientOfVariation` | `native/capital.py::coefficientOfVariation` | — |
| 76 | risk-core | `RiskReturnFormulas.covariance` | `native/capital.py::covariance` | — |
| 77 | risk-core | `RiskReturnFormulas.correlation` | `native/capital.py::correlation` | — |
| 78 | risk-core | `RiskReturnFormulas.portfolioReturn` | `native/capital.py::portfolioReturn` | — |
| 79 | risk-core | `RiskReturnFormulas.twoAssetPortfolioVariance` | `native/capital.py::twoAssetPortfolioVariance` | — |
| 80 | risk-core | `RiskReturnFormulas.beta` | `native/capital.py::beta` | — |
| 81 | risk-core | `RiskReturnFormulas.capmExpectedReturn` | `native/capital.py::capmExpectedReturn` | test_formula_phase_golden.py |
| 82 | risk-core | `RiskReturnFormulas.sharpeRatio` | `native/capital.py::sharpeRatio` | — |
| 83 | capital | `CostOfCapitalFormulas.costOfDebt` | `native/capital.py::costOfDebt` | — |
| 84 | capital | `CostOfCapitalFormulas.afterTaxCostOfDebt` | `native/capital.py::afterTaxCostOfDebt` | — |
| 85 | capital | `CostOfCapitalFormulas.costOfPreferred` | `native/capital.py::costOfPreferred` | — |
| 86 | capital | `CostOfCapitalFormulas.costOfEquityDdm` | `native/capital.py::costOfEquityDdm` | — |
| 87 | capital | `CostOfCapitalFormulas.costOfEquityCapm` | `native/capital.py::capmExpectedReturn` | — |
| 88 | capital | `CostOfCapitalFormulas.weightedAverageCostOfCapital` | `native/capital.py::wacc` | test_formula_phase_golden.py |
| 89 | capital | `CostOfCapitalFormulas.unleveredBeta` | `native/capital.py::unleveredBeta` | — |
| 90 | capital | `CostOfCapitalFormulas.leveredBeta` | `native/capital.py::leveredBeta` | — |
| 91 | leverage | `CapitalStructureFormulas.degreeOfOperatingLeverage` | `native/leverage.py::degreeOfOperatingLeverage` | — |
| 92 | leverage | `CapitalStructureFormulas.degreeOfFinancialLeverage` | `native/leverage.py::degreeOfFinancialLeverage` | — |
| 93 | leverage | `CapitalStructureFormulas.degreeOfTotalLeverage` | `native/leverage.py::degreeOfTotalLeverage` | — |
| 94 | leverage | `CapitalStructureFormulas.earningsPerShare` | `native/leverage.py::earningsPerShare` | — |
| 95 | leverage | `CapitalStructureFormulas.interestTaxShield` | `native/leverage.py::interestTaxShield` | — |
| 96 | leverage | `CapitalStructureFormulas.presentValueTaxShield` | `native/leverage.py::presentValueTaxShield` | — |
| 97 | working | `WorkingCapitalFormulas.cashConversionCycle` | `native/working_capital.py::cashConversionCycle` | test_formula_phase_golden.py |
| 98 | working | `WorkingCapitalFormulas.inventoryPeriod` | `native/working_capital.py::inventoryPeriod` | — |
| 99 | working | `WorkingCapitalFormulas.receivablePeriod` | `native/working_capital.py::receivablePeriod` | — |
| 100 | working | `WorkingCapitalFormulas.payablePeriod` | `native/working_capital.py::payablePeriod` | — |
| 101 | working | `WorkingCapitalFormulas.netWorkingCapital` | `native/working_capital.py::netWorkingCapital` | — |
| 102 | working | `WorkingCapitalFormulas.workingCapitalTurnover` | `native/working_capital.py::workingCapitalTurnover` | — |
| 103 | working | `WorkingCapitalFormulas.economicOrderQuantity` | `native/working_capital.py::economicOrderQuantity` | — |
| 104 | working | `WorkingCapitalFormulas.reorderPoint` | `native/working_capital.py::reorderPoint` | — |
| 105 | working | `WorkingCapitalFormulas.baumolOptimalCashTransfer` | `native/working_capital.py::baumolOptimalCashTransfer` | — |
| 106 | options | `OptionsFormulas.callPayoff` | `native/options.py::callPayoff` | — |
| 107 | options | `OptionsFormulas.putPayoff` | `native/options.py::putPayoff` | — |
| 108 | options | `OptionsFormulas.callProfit` | `native/options.py::callProfit` | — |
| 109 | options | `OptionsFormulas.putProfit` | `native/options.py::putProfit` | — |
| 110 | options | `OptionsFormulas.putCallParityResidual` | `native/options.py::putCallParityResidual` | — |
| 111 | options | `OptionsFormulas.binomialCallOneStep` | `native/options.py::binomialCallOneStep` | — |
| 112 | options | `params.get` | `—` | — |
| 113 | international | `InternationalFinanceFormulas.forwardPremium` | `native/international.py::forwardPremium` | — |
| 114 | international | `InternationalFinanceFormulas.interestRateParityForward` | `native/international.py::interestRateParityForward` | — |
| 115 | international | `InternationalFinanceFormulas.purchasingPowerParitySpot` | `native/international.py::purchasingPowerParitySpot` | — |
| 116 | international | `InternationalFinanceFormulas.crossRate` | `native/international.py::crossRate` | — |
| 117 | additional-core | `AdditionalCorporateFinanceFormulas.enterpriseValue` | `native/additional.py::enterpriseValue` | — |
| 118 | additional-core | `AdditionalCorporateFinanceFormulas.ebitda` | `native/additional.py::ebitda` | — |
| 119 | additional-core | `AdditionalCorporateFinanceFormulas.freeCashFlowToFirm` | `native/additional.py::freeCashFlowToFirm` | — |
| 120 | additional-core | `AdditionalCorporateFinanceFormulas.freeCashFlowToEquity` | `native/additional.py::freeCashFlowToEquity` | — |
| 121 | additional-core | `AdditionalCorporateFinanceFormulas.economicProfit` | `native/additional.py::economicProfit` | — |
| 122 | additional-core | `AdditionalCorporateFinanceFormulas.nopat` | `native/additional.py::nopat` | — |
| 123 | additional-core | `AdditionalCorporateFinanceFormulas.bookValuePerShare` | `native/additional.py::bookValuePerShare` | — |
| 124 | additional-core | `AdditionalCorporateFinanceFormulas.marketCap` | `native/additional.py::marketCap` | — |
| 125 | additional-core | `AdditionalCorporateFinanceFormulas.pegRatio` | `native/additional.py::pegRatio` | — |
| 126 | additional-core | `AdditionalCorporateFinanceFormulas.debtRatio` | `native/additional.py::debtRatio` | — |
| 127 | additional-core | `AdditionalCorporateFinanceFormulas.debtToEquity` | `native/additional.py::debtToEquity` | — |
| 128 | additional-core | `AdditionalCorporateFinanceFormulas.timesInterestEarned` | `native/additional.py::timesInterestEarned` | — |
| 129 | additional-core | `AdditionalCorporateFinanceFormulas.cashCoverage` | `native/additional.py::cashCoverage` | — |
| 130 | additional-core | `AdditionalCorporateFinanceFormulas.grossMargin` | `native/additional.py::grossMargin` | — |
| 131 | additional-core | `AdditionalCorporateFinanceFormulas.netMargin` | `native/additional.py::netMargin` | — |
| 132 | additional-core | `AdditionalCorporateFinanceFormulas.assetGrowth` | `native/additional.py::assetGrowth` | — |
| 133 | additional-core | `AdditionalCorporateFinanceFormulas.revenueGrowth` | `native/additional.py::revenueGrowth` | — |
| 134 | additional-core | `AdditionalCorporateFinanceFormulas.compoundAnnualGrowthRate` | `native/additional.py::compoundAnnualGrowthRate` | — |
| 135 | additional-core | `AdditionalCorporateFinanceFormulas.realReturn` | `native/additional.py::realReturn` | — |
| 136 | additional-core | `AdditionalCorporateFinanceFormulas.fisherNominalRate` | `native/additional.py::fisherNominalRate` | — |
| 137 | additional-core | `AdditionalCorporateFinanceFormulas.breakEvenQuantity` | `native/additional.py::breakEvenQuantity` | — |
| 138 | additional-core | `AdditionalCorporateFinanceFormulas.contributionMargin` | `native/additional.py::contributionMargin` | — |
| 139 | additional-core | `AdditionalCorporateFinanceFormulas.accountingBreakEvenQuantity` | `native/additional.py::accountingBreakEvenQuantity` | — |
| 140 | additional-core | `AdditionalCorporateFinanceFormulas.marketValueAdded` | `native/additional.py::marketValueAdded` | — |
| 141 | additional-core | `AdditionalCorporateFinanceFormulas.economicValueAdded` | `native/additional.py::economicValueAdded` | — |
| 142 | additional-core | `AdditionalCorporateFinanceFormulas.capitalCharge` | `native/additional.py::capitalCharge` | — |
| 143 | additional-core | `AdditionalCorporateFinanceFormulas.retentionRatioFromDividends` | `native/additional.py::retentionRatioFromDividends` | — |
| 144 | additional-core | `AdditionalCorporateFinanceFormulas.dividendPayout` | `native/additional.py::dividendPayout` | — |
| 145 | additional-core | `AdditionalCorporateFinanceFormulas.internalGrowthRate` | `native/additional.py::internalGrowthRate` | — |
| 146 | additional-core | `AdditionalCorporateFinanceFormulas.sustainableGrowthRate` | `native/additional.py::sustainableGrowthRate` | — |
| 147 | additional-core | `AdditionalCorporateFinanceFormulas.priceToSales` | `native/additional.py::priceToSales` | — |
| 148 | additional-core | `AdditionalCorporateFinanceFormulas.evToEbitda` | `native/additional.py::evToEbitda` | — |
| 149 | additional-core | `AdditionalCorporateFinanceFormulas.tobinsQ` | `native/additional.py::tobinsQ` | — |
| 150 | additional-core | `AdditionalCorporateFinanceFormulas.jensenAlpha` | `native/additional.py::jensenAlpha` | — |
| 151 | additional-core | *reserved* | — | — |
| 152 | additional-core | *reserved* | — | — |
| 153 | additional-core | *reserved* | — | — |
| 154 | additional-core | *reserved* | — | — |
| 155 | additional-core | *reserved* | — | — |
| 156 | additional-core | *reserved* | — | — |
| 157 | additional-core | *reserved* | — | — |
| 158 | additional-core | *reserved* | — | — |
| 159 | additional-core | *reserved* | — | — |
| 160 | additional-core | `AdditionalCorporateFinanceFormulas.hedgeFundNetReturn` | `native/additional.py::hedgeFundNetReturn` | — |
| 161 | additional-core | `AdditionalCorporateFinanceFormulas.distributedToPaidIn` | `native/additional.py::distributedToPaidIn` | — |
| 162 | additional-core | `AdditionalCorporateFinanceFormulas.residualValueToPaidIn` | `native/additional.py::residualValueToPaidIn` | — |
| 163 | additional-core | `AdditionalCorporateFinanceFormulas.totalValueToPaidIn` | `native/additional.py::totalValueToPaidIn` | — |
| 164 | additional-core | `AdditionalCorporateFinanceFormulas.commodityRollYield` | `native/additional.py::commodityRollYield` | — |
| 165 | cashflow | `CashFlowManagementFormulas.freeCashFlowToFirm` | `native/cashflow_mgmt.py::freeCashFlowToFirm` | — |
| 166 | cashflow | `CashFlowManagementFormulas.freeCashFlowToEquity` | `native/cashflow_mgmt.py::freeCashFlowToEquity` | — |
| 167 | cashflow | `CashFlowManagementFormulas.operatingCashFlowRatio` | `native/cashflow_mgmt.py::operatingCashFlowRatio` | — |
| 168 | cashflow | `CashFlowManagementFormulas.cashFlowMargin` | `native/cashflow_mgmt.py::cashFlowMargin` | — |
| 169 | cashflow | `CashFlowManagementFormulas.cashFlowToDebt` | `native/cashflow_mgmt.py::cashFlowToDebt` | — |
| 170 | cashflow | `CashFlowManagementFormulas.cashInterestCoverage` | `native/cashflow_mgmt.py::cashInterestCoverage` | — |
| 171 | cashflow | `CashFlowManagementFormulas.cashConversionEfficiency` | `native/cashflow_mgmt.py::cashConversionEfficiency` | — |
| 172 | cashflow | `CashFlowManagementFormulas.defensiveIntervalRatio` | `native/cashflow_mgmt.py::defensiveIntervalRatio` | — |
| 173 | cashflow | `CashFlowManagementFormulas.cashBurnRate` | `native/cashflow_mgmt.py::cashBurnRate` | — |
| 174 | cashflow | `CashFlowManagementFormulas.cashRunwayMonths` | `native/cashflow_mgmt.py::cashRunwayMonths` | — |
| 175 | cashflow | `CashFlowManagementFormulas.dividendCoverageCash` | `native/cashflow_mgmt.py::dividendCoverageCash` | — |
| 176 | cashflow | `CashFlowManagementFormulas.capexToDepreciation` | `native/cashflow_mgmt.py::capexToDepreciation` | — |
| 177 | cashflow | `CashFlowManagementFormulas.reinvestmentRate` | `native/cashflow_mgmt.py::reinvestmentRate` | — |
| 178 | cashflow | `CashFlowManagementFormulas.cashFlowAtRisk` | `native/cashflow_mgmt.py::cashFlowAtRisk` | — |
| 179 | cashflow | `CashFlowManagementFormulas.netDebt` | `native/cashflow_mgmt.py::netDebt` | — |
| 180 | cashflow | `CashFlowManagementFormulas.millerOrrSpread` | `native/cashflow_mgmt.py::millerOrrSpread` | — |
| 181 | cashflow | `CashFlowManagementFormulas.millerOrrReturnPoint` | `native/cashflow_mgmt.py::millerOrrReturnPoint` | — |
| 182 | cashflow | `CashFlowManagementFormulas.millerOrrUpperLimit` | `native/cashflow_mgmt.py::millerOrrUpperLimit` | — |
| 183 | cashflow | `CashFlowManagementFormulas.cashFlowIdentityResidual` | `native/cashflow_mgmt.py::cashFlowIdentityResidual` | — |
| 184 | cashflow | `CashFlowManagementFormulas.qualityOfEarnings` | `native/cashflow_mgmt.py::qualityOfEarnings` | — |
| 185 | cashflow | `CashFlowManagementFormulas.netWorkingCapital` | `native/cashflow_mgmt.py::netWorkingCapital` | — |
| 186 | tax | `CorporateTaxFormulas.effectiveTaxRate` | `native/tax.py::effectiveTaxRate` | — |
| 187 | tax | `CorporateTaxFormulas.cashTaxRate` | `native/tax.py::cashTaxRate` | — |
| 188 | tax | `CorporateTaxFormulas.nopat` | `native/tax.py::nopat` | — |
| 189 | tax | `CorporateTaxFormulas.interestTaxShield` | `native/tax.py::interestTaxShield` | — |
| 190 | tax | `CorporateTaxFormulas.depreciationTaxShield` | `native/tax.py::depreciationTaxShield` | — |
| 191 | tax | `CorporateTaxFormulas.presentValueInterestTaxShieldPerpetuity` | `native/tax.py::presentValueInterestTaxShieldPerpetuity` | — |
| 192 | tax | `CorporateTaxFormulas.presentValueInterestTaxShieldFinite` | `native/tax.py::presentValueInterestTaxShieldFinite` | — |
| 193 | tax | `CorporateTaxFormulas.afterTaxCostOfDebt` | `native/tax.py::afterTaxCostOfDebt` | — |
| 194 | tax | `CorporateTaxFormulas.taxableIncome` | `native/tax.py::taxableIncome` | — |
| 195 | tax | `CorporateTaxFormulas.taxesPayable` | `native/tax.py::taxesPayable` | — |
| 196 | tax | `CorporateTaxFormulas.nolCarryforwardValue` | `native/tax.py::nolCarryforwardValue` | — |
| 197 | tax | `CorporateTaxFormulas.cashTaxesPaid` | `native/tax.py::cashTaxesPaid` | — |
| 198 | tax | `CorporateTaxFormulas.dividendTaxDrag` | `native/tax.py::dividendTaxDrag` | — |
| 199 | tax | `CorporateTaxFormulas.millerTaxAdvantageFactor` | `native/tax.py::millerTaxAdvantageFactor` | — |
| 200 | tax | `CorporateTaxFormulas.apvTaxShieldComponent` | `native/tax.py::apvTaxShieldComponent` | — |
| 201 | tax | `CorporateTaxFormulas.capitalGainsTax` | `native/tax.py::capitalGainsTax` | — |
| 202 | tax | `CorporateTaxFormulas.afterTaxSalvageValue` | `native/tax.py::afterTaxSalvageValue` | — |
| 203 | tax | `CorporateTaxFormulas.afterTaxOperatingCashFlow` | `native/tax.py::afterTaxOperatingCashFlow` | — |
| 204 | tax | `CorporateTaxFormulas.marginalTaxRate` | `native/tax.py::marginalTaxRate` | — |
| 205 | tax | `CorporateTaxFormulas.transferPriceWithMarkup` | `native/tax.py::transferPriceWithMarkup` | — |
| 206 | portfolio | `PortfolioManagementFormulas.portfolioBeta` | `native/portfolio.py::portfolioBeta` | test_formula_phase_golden.py |
| 207 | portfolio | `PortfolioManagementFormulas.portfolioExpectedReturn` | `native/portfolio.py::portfolioExpectedReturn` | — |
| 208 | portfolio | `PortfolioManagementFormulas.portfolioStdDev` | `native/portfolio.py::portfolioStdDev` | — |
| 209 | portfolio | `PortfolioManagementFormulas.capitalMarketLineReturn` | `native/portfolio.py::capitalMarketLineReturn` | — |
| 210 | portfolio | `PortfolioManagementFormulas.securityMarketLineReturn` | `native/portfolio.py::securityMarketLineReturn` | — |
| 211 | portfolio | `PortfolioManagementFormulas.tangencyWeightAsset1` | `native/portfolio.py::tangencyWeightAsset1` | — |
| 212 | portfolio | `PortfolioManagementFormulas.herfindahlIndex` | `native/portfolio.py::herfindahlIndex` | — |
| 213 | portfolio | `PortfolioManagementFormulas.effectiveNumberOfBets` | `native/portfolio.py::effectiveNumberOfBets` | — |
| 214 | portfolio | `PortfolioManagementFormulas.diversificationRatio` | `native/portfolio.py::diversificationRatio` | — |
| 215 | portfolio | `PortfolioManagementFormulas.rebalanceTradeAmount` | `native/portfolio.py::rebalanceTradeAmount` | — |
| 216 | portfolio | `PortfolioManagementFormulas.riskContribution` | `native/portfolio.py::riskContribution` | — |
| 217 | portfolio | `PortfolioManagementFormulas.optimalPortfolioSharpe` | `native/portfolio.py::optimalPortfolioSharpe` | — |
| 218 | portfolio | `PortfolioManagementFormulas.equityWeightForTargetBeta` | `native/portfolio.py::equityWeightForTargetBeta` | — |
| 219 | portfolio | `PortfolioManagementFormulas.surplusOverLiabilities` | `native/portfolio.py::surplusOverLiabilities` | — |
| 220 | portfolio | `PortfolioManagementFormulas.durationGap` | `native/portfolio.py::durationGap` | — |
| 221 | portfolio | `PortfolioManagementFormulas.portfolioValueAtRisk` | `native/portfolio.py::portfolioValueAtRisk` | — |
| 222 | portfolio | `PortfolioManagementFormulas.maximumDrawdown` | `native/portfolio.py::maximumDrawdown` | — |
| 223 | portfolio | `PortfolioManagementFormulas.downsideDeviation` | `native/portfolio.py::downsideDeviation` | — |
| 224 | portfolio | `PortfolioManagementFormulas.sortinoRatioComputed` | `native/portfolio.py::sortinoRatioComputed` | — |
| 225 | portfolio | `PortfolioManagementFormulas.impliedEquilibriumReturn` | `native/portfolio.py::impliedEquilibriumReturn` | — |
| 226 | models | `ValuationModelsFormulas.adjustedPresentValue` | `native/valuation.py::adjustedPresentValue` | — |
| 227 | models | `ValuationModelsFormulas.unleveredFirmValue` | `native/valuation.py::unleveredFirmValue` | — |
| 228 | models | `ValuationModelsFormulas.waccEnterpriseValue` | `native/valuation.py::waccEnterpriseValue` | — |
| 229 | models | `ValuationModelsFormulas.terminalValueExitMultiple` | `native/valuation.py::terminalValueExitMultiple` | — |
| 230 | models | `ValuationModelsFormulas.twoStageDcfValue` | `native/valuation.py::twoStageDcfValue` | — |
| 231 | models | `ValuationModelsFormulas.modiglianiMillerValueWithTaxes` | `native/valuation.py::modiglianiMillerValueWithTaxes` | — |
| 232 | models | `ValuationModelsFormulas.hamadaReleverBeta` | `native/valuation.py::hamadaReleverBeta` | — |
| 233 | models | `ValuationModelsFormulas.economicSpread` | `native/valuation.py::economicSpread` | — |
| 234 | models | `ValuationModelsFormulas.returnOnInvestedCapital` | `native/valuation.py::returnOnInvestedCapital` | — |
| 235 | models | `ValuationModelsFormulas.investedCapital` | `native/valuation.py::investedCapital` | — |
| 236 | models | `ValuationModelsFormulas.altmanZScorePublic` | `native/valuation.py::altmanZScorePublic` | — |
| 237 | models | `ValuationModelsFormulas.epsAccretionDilutionPercent` | `native/valuation.py::epsAccretionDilutionPercent` | — |
| 238 | models | `ValuationModelsFormulas.synergyNpv` | `native/valuation.py::synergyNpv` | — |
| 239 | models | `ValuationModelsFormulas.lboMultipleOnInvestedCapital` | `native/valuation.py::lboMultipleOnInvestedCapital` | — |
| 240 | models | `ValuationModelsFormulas.realOptionExpansionValue` | `native/valuation.py::realOptionExpansionValue` | — |
| 241 | models | `ValuationModelsFormulas.ddmTwoStageTerminalValue` | `native/valuation.py::ddmTwoStageTerminalValue` | — |
| 242 | models | `ValuationModelsFormulas.flowToEquityNpv` | `native/valuation.py::flowToEquityNpv` | — |
| 243 | models | `ValuationModelsFormulas.unleveredCostOfEquity` | `native/valuation.py::unleveredCostOfEquity` | — |
| 244 | models | `ValuationModelsFormulas.taxAdjustedCostOfEquity` | `native/valuation.py::taxAdjustedCostOfEquity` | — |
| 245 | models | `ValuationModelsFormulas.impliedCreditSpread` | `native/valuation.py::impliedCreditSpread` | — |
| 246 | ifrs16 | `Ifrs16LeaseFormulas.leaseLiabilityPresentValue` | `native/lease.py::leaseLiabilityPresentValue` | — |
| 247 | ifrs16 | `Ifrs16LeaseFormulas.levelPaymentLeaseLiability` | `native/lease.py::levelPaymentLeaseLiability` | — |
| 248 | ifrs16 | `Ifrs16LeaseFormulas.rightOfUseAssetAtCommencement` | `native/lease.py::rightOfUseAssetAtCommencement` | — |
| 249 | ifrs16 | `FormulaEvaluatePhase3.boolResult` | `—` | — |
| 250 | ifrs16 | *reserved* | — | — |
| 251 | ifrs16 | *reserved* | — | — |
| 252 | ifrs16 | *reserved* | — | — |
| 253 | ifrs16 | *reserved* | — | — |
| 254 | ifrs16 | *reserved* | — | — |
| 255 | ifrs16 | `Ifrs16LeaseFormulas.leaseLiabilityPresentValue` | `native/lease.py::leaseLiabilityPresentValue` | — |
| 256 | credit | `CreditRiskFormulas.altmanZScorePrivate` | `native/credit.py::altmanZScorePrivate` | — |
| 257 | credit | `CreditRiskFormulas.altmanZScoreEmerging` | `native/credit.py::altmanZScoreEmerging` | — |
| 258 | credit | `CreditRiskFormulas.altmanZScorePublicManufacturing` | `—` | — |
| 259 | credit | `FormulaEvaluatePhase3.boolResult` | `—` | — |
| 260 | credit | `CreditRiskFormulas.mertonDistanceToDefault` | `native/credit.py::mertonDistanceToDefault` | — |
| 261 | credit | `CreditRiskFormulas.mertonDefaultProbability` | `native/credit.py::mertonDefaultProbability` | — |
| 262 | credit | `CreditRiskFormulas.expectedLoss` | `native/credit.py::expectedLoss` | — |
| 263 | credit | `CreditRiskFormulas.creditValueAtRiskParametric` | `native/credit.py::creditValueAtRiskParametric` | — |
| 264 | credit | `CreditRiskFormulas.impliedProbabilityOfDefault` | `native/credit.py::impliedProbabilityOfDefault` | — |
| 265 | credit | `CreditRiskFormulas.pitPdFromTtc` | `native/credit.py::pitPdFromTtc` | — |
| 266 | simulation | `MonteCarloSimulationFormulas.geometricBrownianTerminalPrice` | `native/monte_carlo.py::geometricBrownianTerminalPrice` | — |
| 267 | simulation | `MonteCarloSimulationFormulas.monteCarloValueAtRisk` | `native/monte_carlo.py::monteCarloValueAtRisk` | — |
| 268 | simulation | `MonteCarloSimulationFormulas.monteCarloExpectedShortfall` | `native/monte_carlo.py::monteCarloExpectedShortfall` | — |
| 269 | simulation | `MonteCarloSimulationFormulas.stressScenarioPnL` | `native/monte_carlo.py::stressScenarioPnL` | — |
| 270 | simulation | `MonteCarloSimulationFormulas.multiFactorStressPnL` | `native/monte_carlo.py::multiFactorStressPnL` | — |
| 271 | simulation | `MonteCarloSimulationFormulas.reverseStressLossRatio` | `native/monte_carlo.py::reverseStressLossRatio` | — |
| 272 | simulation | `MonteCarloSimulationFormulas.boxMullerStandardNormal` | `native/monte_carlo.py::boxMullerStandardNormal` | — |
| 273 | simulation | `MonteCarloSimulationFormulas.cornishFisherQuantile` | `native/monte_carlo.py::cornishFisherQuantile` | — |
| 274 | simulation | `MonteCarloSimulationFormulas.durationGapStressLoss` | `native/monte_carlo.py::durationGapStressLoss` | — |
| 275 | simulation | `MonteCarloSimulationFormulas.liquidityStressLoss` | `native/monte_carlo.py::liquidityStressLoss` | — |
| 276 | banking | `BankingMetricsFormulas.netInterestMargin` | `native/banking.py::netInterestMargin` | — |
| 277 | banking | `BankingMetricsFormulas.netInterestIncome` | `native/banking.py::netInterestIncome` | — |
| 278 | banking | `BankingMetricsFormulas.costToIncomeRatio` | `native/banking.py::costToIncomeRatio` | — |
| 279 | banking | `BankingMetricsFormulas.loanToDepositRatio` | `native/banking.py::loanToDepositRatio` | — |
| 280 | banking | `BankingMetricsFormulas.liquidityCoverageRatio` | `native/banking.py::liquidityCoverageRatio` | — |
| 281 | banking | `BankingMetricsFormulas.netStableFundingRatio` | `native/banking.py::netStableFundingRatio` | — |
| 282 | banking | `BankingMetricsFormulas.tier1CapitalRatio` | `native/banking.py::tier1CapitalRatio` | — |
| 283 | banking | `BankingMetricsFormulas.cet1Ratio` | `native/banking.py::cet1Ratio` | — |
| 284 | banking | `BankingMetricsFormulas.netCashOutflows30Day` | `native/banking.py::netCashOutflows30Day` | — |
| 285 | banking | `BankingMetricsFormulas.returnOnRiskWeightedAssets` | `native/banking.py::returnOnRiskWeightedAssets` | — |
| 286 | structured | `StructuredProductFormulas.weightedAverageCoupon` | `native/structured.py::weightedAverageCoupon` | — |
| 287 | structured | `StructuredProductFormulas.weightedAverageMaturity` | `native/structured.py::weightedAverageMaturity` | — |
| 288 | structured | `StructuredProductFormulas.poolFactor` | `native/structured.py::poolFactor` | — |
| 289 | structured | `StructuredProductFormulas.overcollateralizationRatio` | `native/structured.py::overcollateralizationRatio` | — |
| 290 | structured | `StructuredProductFormulas.subordinationCreditEnhancement` | `native/structured.py::subordinationCreditEnhancement` | — |
| 291 | structured | `StructuredProductFormulas.firstLossAllocation` | `native/structured.py::firstLossAllocation` | — |
| 292 | structured | `StructuredProductFormulas.seniorTrancheLoss` | `native/structured.py::seniorTrancheLoss` | — |
| 293 | structured | `StructuredProductFormulas.absYield` | `native/structured.py::absYield` | — |
| 294 | structured | `StructuredProductFormulas.cprFromSingleMonthlyMortality` | `native/structured.py::cprFromSingleMonthlyMortality` | — |
| 295 | structured | `StructuredProductFormulas.annualizedDefaultRateFromMonthly` | `native/structured.py::annualizedDefaultRateFromMonthly` | — |
| 296 | esg | `EsgCarbonFormulas.carbonCost` | `native/esg.py::carbonCost` | — |
| 297 | esg | `EsgCarbonFormulas.carbonIntensity` | `native/esg.py::carbonIntensity` | — |
| 298 | esg | `EsgCarbonFormulas.emissionsReductionValue` | `native/esg.py::emissionsReductionValue` | — |
| 299 | esg | `EsgCarbonFormulas.shadowCarbonCostNpv` | `native/esg.py::shadowCarbonCostNpv` | — |
| 300 | esg | `EsgCarbonFormulas.esgAdjustedDiscountRate` | `native/esg.py::esgAdjustedDiscountRate` | — |
| 301 | esg | `EsgCarbonFormulas.greenCapexShare` | `native/esg.py::greenCapexShare` | — |
| 302 | esg | `EsgCarbonFormulas.transitionRiskExposure` | `native/esg.py::transitionRiskExposure` | — |
| 303 | esg | `EsgCarbonFormulas.physicalRiskProvision` | `native/esg.py::physicalRiskProvision` | — |
| 304 | esg | `EsgCarbonFormulas.esgLinkedKpiPayout` | `native/esg.py::esgLinkedKpiPayout` | — |
| 305 | esg | `EsgCarbonFormulas.carbonAdjustedProjectNpvPenalty` | `native/esg.py::carbonAdjustedProjectNpvPenalty` | — |
| 306 | risk-extended | `RiskReturnFormulas.arithmeticMeanReturn` | `native/capital.py::arithmeticMeanReturn` | — |
| 307 | risk-extended | `RiskReturnFormulas.geometricMeanReturn` | `native/capital.py::geometricMeanReturn` | — |
| 308 | risk-extended | `RiskReturnFormulas.harmonicMean` | `native/capital.py::harmonicMean` | — |
| 309 | risk-extended | `RiskReturnFormulas.timeWeightedReturn` | `native/capital.py::timeWeightedReturn` | — |
| 310 | risk-extended | `RiskReturnFormulas.moneyWeightedReturn` | `native/capital.py::moneyWeightedReturn` | — |
| 311 | risk-extended | `RiskReturnFormulas.roySafetyFirstRatio` | `native/capital.py::roySafetyFirstRatio` | — |
| 312 | risk-extended | `RiskReturnFormulas.chebyshevMinimumPercentWithin` | `native/capital.py::chebyshevMinimumPercentWithin` | — |
| 313 | risk-extended | `RiskReturnFormulas.sampleVariance` | `native/capital.py::sampleVariance` | — |
| 314 | risk-extended | `RiskReturnFormulas.sampleStandardDeviation` | `native/capital.py::sampleStandardDeviation` | — |
| 315 | risk-extended | `RiskReturnFormulas.standardErrorOfMean` | `native/capital.py::standardErrorOfMean` | — |
| 316 | risk-extended | `RiskReturnFormulas.regressionSlope` | `native/capital.py::regressionSlope` | — |
| 317 | risk-extended | `RiskReturnFormulas.regressionIntercept` | `native/capital.py::regressionIntercept` | — |
| 318 | risk-extended | `RiskReturnFormulas.rSquared` | `native/capital.py::rSquared` | — |
| 319 | risk-extended | `RiskReturnFormulas.trackingError` | `native/capital.py::trackingError` | — |
| 320 | risk-extended | `RiskReturnFormulas.twoAssetPortfolioVariance` | `native/capital.py::twoAssetPortfolioVariance` | — |
| 321 | risk-extended | `RiskReturnFormulas.twoAssetPortfolioStdDev` | `native/capital.py::twoAssetPortfolioStdDev` | — |
| 322 | risk-extended | `RiskReturnFormulas.globalMinimumVarianceWeightAsset1` | `native/capital.py::globalMinimumVarianceWeightAsset1` | — |
| 323 | risk-extended | `RiskReturnFormulas.treynorRatio` | `native/capital.py::treynorRatio` | — |
| 324 | risk-extended | `RiskReturnFormulas.sortinoRatio` | `native/capital.py::sortinoRatio` | — |
| 325 | risk-extended | `RiskReturnFormulas.informationRatio` | `native/capital.py::informationRatio` | — |
| 326 | risk-extended | `RiskReturnFormulas.mSquared` | `native/capital.py::mSquared` | — |
| 327 | risk-extended | `RiskReturnFormulas.activeReturn` | `native/capital.py::activeReturn` | — |
| 328 | risk-extended | `RiskReturnFormulas.valueAtRiskParametric` | `native/capital.py::valueAtRiskParametric` | — |
| 329 | risk-extended | `RiskReturnFormulas.expectedShortfallNormal` | `native/capital.py::expectedShortfallNormal` | — |
| 330 | risk-extended | `RiskReturnFormulas.appraisalRatio` | `native/capital.py::appraisalRatio` | — |
| 331 | risk-extended | `RiskReturnFormulas.implementationShortfall` | `native/capital.py::implementationShortfall` | — |
| 332 | risk-extended | `RiskReturnFormulas.effectiveSpread` | `native/capital.py::effectiveSpread` | — |
| 333 | risk-extended | `RiskReturnFormulas.upMarketCaptureRatio` | `native/capital.py::upMarketCaptureRatio` | — |
| 334 | risk-extended | `RiskReturnFormulas.downMarketCaptureRatio` | `native/capital.py::downMarketCaptureRatio` | — |
| 335 | risk-extended | `RiskReturnFormulas.capitalAllocationLineReturn` | `native/capital.py::capitalAllocationLineReturn` | — |
| 336 | risk-extended | `RiskReturnFormulas.liquidityAdjustedValue` | `native/capital.py::liquidityAdjustedValue` | — |
| 337 | risk-extended | `RiskReturnFormulas.leveredPortfolioReturn` | `native/capital.py::leveredPortfolioReturn` | — |
| 338 | risk-extended | `RiskReturnFormulas.weightDrift` | `native/capital.py::weightDrift` | — |
| 339 | bond-extended | `BondValuationFormulas.approximatePercentPriceChange` | `native/bond.py::approximatePercentPriceChange` | — |
| 340 | bond-extended | `BondValuationFormulas.moneyDuration` | `native/bond.py::moneyDuration` | — |
| 341 | bond-extended | `BondValuationFormulas.priceValueOfBasisPoint` | `native/bond.py::priceValueOfBasisPoint` | — |
| 342 | bond-extended | `BondValuationFormulas.onePeriodForwardRate` | `native/bond.py::onePeriodForwardRate` | — |
| 343 | bond-extended | `BondValuationFormulas.creditSpread` | `native/bond.py::creditSpread` | — |
| 344 | stock-extended | `StockValuationFormulas.hModelPrice` | `—` | — |
| 345 | stock-extended | `StockValuationFormulas.justifiedLeadingPe` | `—` | — |
| 346 | stock-extended | `StockValuationFormulas.justifiedTrailingPe` | `—` | — |
| 347 | stock-extended | `StockValuationFormulas.justifiedPriceToBook` | `—` | — |
| 348 | stock-extended | `StockValuationFormulas.residualIncome` | `—` | — |
| 349 | stock-extended | `StockValuationFormulas.residualIncomeEquityValue` | `native/stock.py::residualIncomeEquityValue` | — |
| 350 | ratio-extended | `FinancialRatioFormulas.altmanZScore` | `—` | — |
| 351 | ratio-extended | `FinancialRatioFormulas.accrualsRatio` | `—` | — |
| 352 | ratio-extended | `FinancialRatioFormulas.cashFlowToNetIncome` | `—` | — |
| 353 | ratio-extended | `FinancialRatioFormulas.defensiveIntervalRatio` | `—` | — |
| 354 | ratio-extended | `FinancialRatioFormulas.financialLeverage` | `—` | — |
| 355 | ratio-extended | `FinancialRatioFormulas.commonSizePercent` | `—` | — |
| 356 | ratio-extended | `FinancialRatioFormulas.taxBurden` | `—` | — |
| 357 | ratio-extended | `FinancialRatioFormulas.interestBurden` | `—` | — |
| 358 | ratio-extended | `FinancialRatioFormulas.extendedDuPontRoe` | `—` | — |
| 359 | tvm-extended | `TimeValueOfMoneyFormulas.requiredReturnForGoal` | `—` | — |
| 360 | tvm-extended | `TimeValueOfMoneyFormulas.requiredPeriodicContribution` | `native/tvm.py::requiredPeriodicContribution` | — |
| 361 | tvm-extended | `TimeValueOfMoneyFormulas.sustainableWithdrawal` | `native/tvm.py::sustainableWithdrawal` | — |
| 362 | tvm-extended | `TimeValueOfMoneyFormulas.taxEquivalentYield` | `native/tvm.py::taxEquivalentYield` | — |
| 363 | tvm-extended | `TimeValueOfMoneyFormulas.afterTaxReturn` | `native/tvm.py::afterTaxReturn` | — |
| 364 | options-extended | `OptionsFormulas.putCallParityCallPrice` | `native/options.py::putCallParityCallPrice` | — |
| 365 | options-extended | `OptionsFormulas.putCallParityPutPrice` | `native/options.py::putCallParityPutPrice` | — |
| 366 | options-extended | `OptionsFormulas.forwardPriceDiscrete` | `native/options.py::forwardPriceDiscrete` | — |
| 367 | options-extended | `OptionsFormulas.forwardPriceContinuous` | `native/options.py::forwardPriceContinuous` | — |
| 368 | options-extended | `OptionsFormulas.blackScholesPut` | `native/options.py::blackScholesPut` | — |
| 369 | options-extended | `OptionsFormulas.callDelta` | `native/options.py::callDelta` | — |
| 370 | options-extended | `OptionsFormulas.putDelta` | `native/options.py::putDelta` | — |
| 371 | options-extended | `OptionsFormulas.gamma` | `native/options.py::gamma` | — |
| 372 | options-extended | `OptionsFormulas.vega` | `native/options.py::vega` | — |
| 373 | options-extended | `OptionsFormulas.callTheta` | `native/options.py::callTheta` | — |
| 374 | options-extended | `OptionsFormulas.callRho` | `native/options.py::callRho` | — |
| 375 | options-extended | `OptionsFormulas.putRho` | `native/options.py::putRho` | — |
| 376 | international-extended | `InternationalFinanceFormulas.gdpDeflator` | `native/international.py::gdpDeflator` | — |
| 377 | international-extended | `InternationalFinanceFormulas.inflationRate` | `native/international.py::inflationRate` | — |
| 378 | international-extended | `InternationalFinanceFormulas.moneyMultiplier` | `native/international.py::moneyMultiplier` | — |
| 379 | international-extended | `InternationalFinanceFormulas.priceElasticityOfDemand` | `native/international.py::priceElasticityOfDemand` | — |
| 380 | international-extended | `InternationalFinanceFormulas.incomeElasticity` | `native/international.py::incomeElasticity` | — |
| 381 | international-extended | `InternationalFinanceFormulas.taylorRuleTargetRate` | `native/international.py::taylorRuleTargetRate` | — |
| 382 | international-extended | `InternationalFinanceFormulas.unemploymentRate` | `native/international.py::unemploymentRate` | — |
| 383 | international-extended | `InternationalFinanceFormulas.marginalPropensityToConsume` | `native/international.py::marginalPropensityToConsume` | — |
| 384 | international-extended | `InternationalFinanceFormulas.marginalPropensityToSave` | `native/international.py::marginalPropensityToSave` | — |
| 385 | core-extended | `AdditionalCorporateFinanceFormulas.enterpriseValueFromFcff` | `native/additional.py::enterpriseValueFromFcff` | — |
| 386 | core-extended | `AdditionalCorporateFinanceFormulas.equityValueFromFcfe` | `native/additional.py::equityValueFromFcfe` | — |
| 387 | core-extended | `AdditionalCorporateFinanceFormulas.gordonTerminalValue` | `native/additional.py::gordonTerminalValue` | — |
| 388 | core-extended | `AdditionalCorporateFinanceFormulas.multiFactorExpectedReturn` | `native/additional.py::multiFactorExpectedReturn` | — |
| 389 | core-extended | `AdditionalCorporateFinanceFormulas.residualIncomeTerminalValue` | `native/additional.py::residualIncomeTerminalValue` | — |
| 390 | core-extended | `AdditionalCorporateFinanceFormulas.equityValueResidualIncomeWithTerminal` | `native/additional.py::equityValueResidualIncomeWithTerminal` | — |
| 391 | core-extended | `AdditionalCorporateFinanceFormulas.netOperatingIncome` | `native/additional.py::netOperatingIncome` | — |
| 392 | core-extended | `AdditionalCorporateFinanceFormulas.capitalizationRate` | `native/additional.py::capitalizationRate` | — |
| 393 | core-extended | `AdditionalCorporateFinanceFormulas.propertyValueFromCapRate` | `native/additional.py::propertyValueFromCapRate` | — |
| 394 | leverage-extended | `CapitalStructureFormulas.degreeOfOperatingLeverageAtPoint` | `native/leverage.py::degreeOfOperatingLeverageAtPoint` | — |
| 395 | leverage-extended | `CapitalStructureFormulas.degreeOfFinancialLeverageAtPoint` | `native/leverage.py::degreeOfFinancialLeverageAtPoint` | — |
| 396 | leverage-extended | `CapitalStructureFormulas.breakevenRevenue` | `native/leverage.py::breakevenRevenue` | — |
| 397 | leverage-extended | `CapitalStructureFormulas.debtToEbitda` | `native/leverage.py::debtToEbitda` | — |
| 398 | leverage-extended | `CapitalStructureFormulas.netDebtToEbitda` | `native/leverage.py::netDebtToEbitda` | — |
| 399 | leverage-extended | `CapitalStructureFormulas.debtServiceCoverageRatio` | `native/leverage.py::debtServiceCoverageRatio` | — |
| 400 | leverage-extended | `CapitalStructureFormulas.fixedChargeCoverageRatio` | `native/leverage.py::fixedChargeCoverageRatio` | — |
| 401 | leverage-extended | `CapitalStructureFormulas.financialLeverage` | `native/leverage.py::financialLeverage` | — |
| 402 | leverage-extended | `CapitalStructureFormulas.interestCoverageRatio` | `native/leverage.py::interestCoverageRatio` | — |
| 403 | leverage-extended | `CapitalStructureFormulas.combinedLeverageAtPoint` | `native/leverage.py::combinedLeverageAtPoint` | — |
| 404 | leverage-extended | `CapitalStructureFormulas.epsWithDebt` | `native/leverage.py::epsWithDebt` | — |
| 405 | leverage-extended | `CapitalStructureFormulas.epsWithoutDebt` | `native/leverage.py::epsWithoutDebt` | — |
| 406 | academic | `AcademicFinanceFormulas.logReturn` | `native/academic.py::logReturn` | — |
| 407 | academic | `AcademicFinanceFormulas.presentValueContinuousCompounding` | `native/academic.py::presentValueContinuousCompounding` | — |
| 408 | academic | `AcademicFinanceFormulas.fisherExactRealRate` | `native/academic.py::fisherExactRealRate` | — |
| 409 | academic | `AcademicFinanceFormulas.fisherApproximateNominalRate` | `native/academic.py::fisherApproximateNominalRate` | — |
| 410 | academic | `AcademicFinanceFormulas.modiglianiMillerNoTaxValue` | `native/academic.py::modiglianiMillerNoTaxValue` | — |
| 411 | academic | `AcademicFinanceFormulas.modiglianiMillerCostOfEquityNoTax` | `native/academic.py::modiglianiMillerCostOfEquityNoTax` | — |
| 412 | academic | `AcademicFinanceFormulas.famaFrenchThreeFactorReturn` | `native/academic.py::famaFrenchThreeFactorReturn` | — |
| 413 | academic | `AcademicFinanceFormulas.binomialEuropeanCallCrr` | `native/academic.py::binomialEuropeanCallCrr` | — |
| 414 | academic | `AcademicFinanceFormulas.waccTargetWeights` | `native/academic.py::waccTargetWeights` | — |
| 415 | academic | `AcademicFinanceFormulas.twoAssetPortfolioReturn` | `native/academic.py::twoAssetPortfolioReturn` | — |
| 416 | academic | `AcademicFinanceFormulas.immunizationAssetWeight` | `native/academic.py::immunizationAssetWeight` | — |
| 417 | academic | `AcademicFinanceFormulas.bootstrapSpotRatesFromZeros` | `native/academic.py::bootstrapSpotRatesFromZeros` | — |
| 418 | academic | `AcademicFinanceFormulas.internalRateOfReturnNewton` | `native/academic.py::internalRateOfReturnNewton` | — |
| 419 | academic | `AcademicFinanceFormulas.annualizedSharpeRatio` | `native/academic.py::annualizedSharpeRatio` | — |
| 420 | academic | `AcademicFinanceFormulas.covarianceFromCorrelation` | `native/academic.py::covarianceFromCorrelation` | — |
| 421 | academic | `AcademicFinanceFormulas.minimumVariancePortfolioReturn` | `native/academic.py::minimumVariancePortfolioReturn` | — |
| 422 | academic | `AcademicFinanceFormulas.damodaranCostOfEquityCapm` | `native/academic.py::damodaranCostOfEquityCapm` | — |
| 423 | academic | `AcademicFinanceFormulas.interestRateParityForwardContinuous` | `native/academic.py::interestRateParityForwardContinuous` | — |
| 424 | academic | `AcademicFinanceFormulas.coveredInterestArbitrageProfit` | `native/academic.py::coveredInterestArbitrageProfit` | — |
| 425 | academic | `AcademicFinanceFormulas.bondPercentPriceChange` | `native/academic.py::bondPercentPriceChange` | — |
| 426 | academic | `AcademicFinanceFormulas.tangencyPortfolioSharpe` | `native/academic.py::tangencyPortfolioSharpe` | — |
| 427 | academic | `AcademicFinanceFormulas.realOptionDeferValue` | `native/academic.py::realOptionDeferValue` | — |
| 428 | academic | `AcademicFinanceFormulas.damodaranTerminalValueFcff` | `native/academic.py::damodaranTerminalValueFcff` | — |
| 429 | academic | `AcademicFinanceFormulas.accountingBreakevenEbit` | `native/academic.py::accountingBreakevenEbit` | — |
| 430 | academic | `AcademicFinanceFormulas.financialBreakevenEbit` | `native/academic.py::financialBreakevenEbit` | — |
| 431 | frontier | `EfficientFrontierFormulas.globalMinimumVarianceWeights` | `native/frontier.py::globalMinimumVarianceWeights` | — |
| 432 | frontier | `FormulaEvaluatePhase4.cov2FromParams` | `—` | — |
| 433 | frontier | `FormulaEvaluatePhase4.cov2FromParams` | `—` | — |
| 434 | frontier | `EfficientFrontierFormulas.portfolioVariance` | `native/frontier.py::portfolioVariance` | — |
| 435 | frontier | `EfficientFrontierFormulas.portfolioStdDev` | `native/frontier.py::portfolioStdDev` | — |
| 436 | frontier | `EfficientFrontierFormulas.globalMinimumVarianceReturn` | `native/frontier.py::globalMinimumVarianceReturn` | — |
| 437 | frontier | `EfficientFrontierFormulas.globalMinimumVarianceStdDev` | `native/frontier.py::globalMinimumVarianceStdDev` | — |
| 438 | frontier | `EfficientFrontierFormulas.efficientFrontierReturnAtStdDev` | `native/frontier.py::efficientFrontierReturnAtStdDev` | — |
| 439 | apv-full | `ApvFullFormulas.adjustedPresentValueFull` | `native/apv.py::adjustedPresentValueFull` | — |
| 440 | apv-full | `ApvFullFormulas.presentValueInterestTaxShieldSchedule` | `native/apv.py::presentValueInterestTaxShieldSchedule` | — |
| 441 | apv-full | `ApvFullFormulas.presentValueDistressCostSchedule` | `native/apv.py::presentValueDistressCostSchedule` | — |
| 442 | apv-full | `ApvFullFormulas.distressProbabilityFromInterestCoverage` | `native/apv.py::distressProbabilityFromInterestCoverage` | — |
| 443 | apv-full | `ApvFullFormulas.directBankruptcyCost` | `native/apv.py::directBankruptcyCost` | — |
| 444 | apv-full | `ApvFullFormulas.adjustedPresentValueWithIndirectDistress` | `native/apv.py::adjustedPresentValueWithIndirectDistress` | — |
| 445 | trinomial | `TrinomialOptionsFormulas.trinomialAmericanCall` | `native/trinomial.py::trinomialAmericanCall` | — |
| 446 | trinomial | `TrinomialOptionsFormulas.trinomialAmericanPut` | `native/trinomial.py::trinomialAmericanPut` | — |
| 447 | trinomial | `TrinomialOptionsFormulas.trinomialEuropeanCall` | `native/trinomial.py::trinomialEuropeanCall` | — |
| 448 | trinomial | `TrinomialOptionsFormulas.trinomialDx` | `native/trinomial.py::trinomialDx` | — |
| 449 | trinomial | `TrinomialOptionsFormulas.trinomialUpProbability` | `native/trinomial.py::trinomialUpProbability` | — |
| 450 | trinomial | `TrinomialOptionsFormulas.earlyExercisePremium` | `native/trinomial.py::earlyExercisePremium` | — |
| 451 | quant-adv | `FactorModelFormulas.famaFrenchFiveFactorReturn` | `native/factor.py::famaFrenchFiveFactorReturn` | — |
| 452 | quant-adv | `FactorModelFormulas.famaFrenchSixFactorWithMomentum` | `native/factor.py::famaFrenchSixFactorWithMomentum` | — |
| 453 | quant-adv | `FactorModelFormulas.factorContribution` | `native/factor.py::factorContribution` | — |
| 454 | quant-adv | `FactorModelFormulas.activeFactorReturn` | `native/factor.py::activeFactorReturn` | — |
| 455 | quant-adv | `FactorModelFormulas.multiFactorExpectedReturn` | `native/factor.py::multiFactorExpectedReturn` | — |
| 456 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.debtToEquity` | `native/scenario.py::debtToEquity` | test_formula_phase_golden.py |
| 457 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.equityToDebt` | `native/scenario.py::equityToDebt` | — |
| 458 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.debtWeight` | `native/scenario.py::debtWeight` | test_formula_phase_golden.py |
| 459 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.equityWeight` | `native/scenario.py::equityWeight` | — |
| 460 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.modiglianiMillerCostOfEquityWithTaxes` | `native/scenario.py::modiglianiMillerCostOfEquityWithTaxes` | — |
| 461 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.waccDebtEquity` | `native/scenario.py::waccDebtEquity` | — |
| 462 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.waccAtDebtLevel` | `native/scenario.py::waccAtDebtLevel` | — |
| 463 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.netIncome` | `native/scenario.py::netIncome` | — |
| 464 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.earningsPerShare` | `native/scenario.py::earningsPerShare` | — |
| 465 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.ebitEpsIndifferencePoint` | `native/scenario.py::ebitEpsIndifferencePoint` | — |
| 466 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.interestExpense` | `native/scenario.py::interestExpense` | — |
| 467 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.sharesRepurchased` | `native/scenario.py::sharesRepurchased` | — |
| 468 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.sharesAfterRepurchase` | `native/scenario.py::sharesAfterRepurchase` | — |
| 469 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.epsAccretionPercent` | `native/scenario.py::epsAccretionPercent` | — |
| 470 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.debtToEnterpriseValue` | `native/scenario.py::debtToEnterpriseValue` | — |
| 471 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.netDebtToEnterpriseValue` | `native/scenario.py::netDebtToEnterpriseValue` | — |
| 472 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.equityValueFromFirmValue` | `native/scenario.py::equityValueFromFirmValue` | — |
| 473 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.firmValueFromCapital` | `native/scenario.py::firmValueFromCapital` | — |
| 474 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.returnOnEquity` | `native/scenario.py::returnOnEquity` | — |
| 475 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.degreeOfFinancialLeverageAtPoint` | `native/scenario.py::degreeOfFinancialLeverageAtPoint` | — |
| 476 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.percentChangeEpsFromEbit` | `native/scenario.py::percentChangeEpsFromEbit` | — |
| 477 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.modiglianiMillerValueWithTaxes` | `native/scenario.py::modiglianiMillerValueWithTaxes` | test_formula_phase_golden.py |
| 478 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.costOfEquityAtDebtToEquity` | `native/scenario.py::costOfEquityAtDebtToEquity` | — |
| 479 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.financialBreakevenEbit` | `native/scenario.py::financialBreakevenEbit` | — |
| 480 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.cashFlowToCreditors` | `native/scenario.py::cashFlowToCreditors` | — |
| 481 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.cashFlowToStockholders` | `native/scenario.py::cashFlowToStockholders` | — |
| 482 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.equityMultiplierFromDebtToEquity` | `native/scenario.py::equityMultiplierFromDebtToEquity` | — |
| 483 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.targetDebtFromLeverageRatio` | `native/scenario.py::targetDebtFromLeverageRatio` | — |
| 484 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.distressProbability` | `native/scenario.py::distressProbability` | — |
| 485 | capital-structure-analysis | `CapitalStructureAnalysisFormulas.degreeOfOperatingLeverageAtPoint` | `native/scenario.py::degreeOfOperatingLeverageAtPoint` | — |
| 486 | capital-structure-analysis | `CapitalStructureScenarioEngine.evaluateAtDebt` | `—` | — |
| 487 | capital-structure-analysis | `CapitalStructureScenarioEngine.debtCapitalScenarios` | `—` | — |
| 488 | capital-structure-analysis | `CapitalStructureScenarioEngine.ebitStressScenarios` | `—` | — |
| 489 | capital-structure-analysis | `CapitalStructureScenarioEngine.findMinimumWaccScenario` | `—` | — |
| 490 | capital-structure-analysis | `CapitalStructureScenarioEngine.compareFinancingPlans` | `—` | — |
| 491 | apv-scenario | `ApvCapitalStructureScenarioEngine.evaluateAtDebtWithApv` | `—` | — |
| 492 | apv-scenario | `ApvCapitalStructureScenarioEngine.apvDebtCapitalScenarios` | `—` | — |
| 493 | apv-scenario | `ApvCapitalStructureScenarioEngine.findMaximumApvScenario` | `—` | — |
| 494 | apv-scenario | `ApvCapitalStructureScenarioEngine.computeApvMetrics` | `—` | — |
| 495 | apv-scenario | `ApvCapitalStructureScenarioEngine.compareApvAndWaccOptima` | `—` | — |
| 496 | portfolio-scenario | `PortfolioScenarioEngine.evaluateAtWeights` | `—` | — |
| 497 | portfolio-scenario | `PortfolioScenarioEngine.totalRebalanceNotional` | `—` | — |
| 498 | portfolio-scenario | `PortfolioScenarioEngine.rebalanceToTangency` | `—` | — |
| 499 | portfolio-scenario | `PortfolioScenarioEngine.efficientFrontierPoint` | `—` | — |
| 500 | portfolio-scenario | `PortfolioScenarioEngine.rebalanceToGlobalMinimumVariance` | `—` | — |
| 501 | portfolio-scenario | `PortfolioScenarioEngine.returnStressScenarios` | `—` | — |
| 502 | portfolio-scenario | `PortfolioScenarioEngine.volatilityStressScenario` | `—` | — |
| 503 | portfolio-scenario | `PortfolioScenarioEngine.efficientFrontierSweep` | `—` | — |
| 504 | portfolio-scenario | `PortfolioScenarioEngine.rebalanceToTangency` | `—` | — |
| 505 | portfolio-scenario | `PortfolioScenarioEngine.rebalanceToTangency` | `—` | — |
| 506 | finance-scenario | `FinanceScenarioEngine.integratedAnalysis` | `—` | — |
| 507 | finance-scenario | `FinanceScenarioEngine.fullCapitalAndPortfolioPlan` | `—` | — |
| 508 | finance-scenario | `FinanceScenarioEngine.leveragePortfolioRiskSnapshot` | `—` | — |
| 509 | finance-scenario | `FinanceScenarioEngine.combinedStressAnalysis` | `—` | — |
| 510 | finance-scenario | `FinanceScenarioEngine.compareRebalanceStrategies` | `—` | — |

## Next

- **W1** Done (kernel dCall, #63 irr, #68/#417 dispatch, analyticsNpv #62).
- **W2** P0 golden: `uk.core/tests/test_formula_cfo_p0_golden.py`.
- **W3** VM CFO/APAR/CF: see `.claude/fn-run/FORMULA-W3.md` — list only this wave.
- **W4** Phần còn lại theo band.

