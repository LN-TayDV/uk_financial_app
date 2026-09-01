"""FormulaEvaluatePhase2 — Java port (auto-converted dispatch + specs)."""
from __future__ import annotations

from decimal import Decimal
from typing import List, Mapping

from func.dom.formula.capital.cost_of_capital_formulas import CostOfCapitalFormulas
from func.dom.formula.cashflow.cash_flow_management_formulas import CashFlowManagementFormulas
from func.dom.formula.core.additional_corporate_finance_formulas import AdditionalCorporateFinanceFormulas
from func.dom.formula.eval.formula_eval_flow_defaults import FormulaEvalFlowDefaults
from func.dom.formula.eval.formula_eval_label import clean_parameter_label
from func.dom.formula.eval.formula_eval_param_spec import FormulaEvalParamSpec
from func.dom.formula.eval.formula_eval_spec import FormulaEvalSpec
from func.dom.formula.eval.formula_evaluate_params import FormulaEvaluateParams
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_evaluate_response import FormulaEvaluateResponse
from func.dom.formula.eval.formula_ui_phase import FormulaUiPhase
from func.dom.formula.formula_catalog import FormulaCatalog
from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.international.international_finance_formulas import InternationalFinanceFormulas
from func.dom.formula.leverage.capital_structure_formulas import CapitalStructureFormulas
from func.dom.formula.options.options_formulas import OptionsFormulas
from func.dom.formula.risk.risk_return_formulas import RiskReturnFormulas
from func.dom.formula.tax.corporate_tax_formulas import CorporateTaxFormulas
from func.dom.formula.working.working_capital_formulas import WorkingCapitalFormulas

p = FormulaEvaluateParams.p
periods = FormulaEvaluateParams.periods
requireFlows = FormulaEvaluateParams.requireFlows
requireFlows3 = FormulaEvaluateParams.requireFlows3
optional = FormulaEvaluateParams.optional


class FormulaEvaluatePhase2:
    @staticmethod
    def supports(formulaNumber: int) -> bool:
        return formulaNumber >= 71 and formulaNumber <= 205 and (formulaNumber < 151 or formulaNumber > 159)

    @staticmethod
    def evaluate(req: FormulaEvaluateRequest) -> FormulaEvaluateResponse:
        n = req.formulaNumber
        FormulaCatalog.validateNumber(n)
        if not FormulaEvaluatePhase2.supports(n):
            return FormulaEvaluateResponse.unsupported(n, FormulaUiPhase.P2.id())
        params = req.params
        result = FormulaEvaluatePhase2._dispatch(n, req, params)
        return FormulaEvaluateResponse.ok(n, FormulaUiPhase.P2.id(), result)

    @staticmethod
    def _dispatch(n: int, req: FormulaEvaluateRequest, params: Mapping[str, Decimal]) -> Decimal:
        match n:
            case 71:
                return RiskReturnFormulas.holdingPeriodReturn(
                    p(params, "price1"), p(params, "price0"), p(params, "dividend"))
            case 72:
                return RiskReturnFormulas.expectedReturn(
                    requireFlows(req.cashFlows), requireFlows(req.cashFlows2))
            case 73:
                return RiskReturnFormulas.variance(
                    requireFlows(req.cashFlows), requireFlows(req.cashFlows2))
            case 74:
                return RiskReturnFormulas.standardDeviation(p(params, "variance"))
            case 75:
                return RiskReturnFormulas.coefficientOfVariation(
                    p(params, "stdDev"), p(params, "expectedReturn"))
            case 76:
                return RiskReturnFormulas.covariance(
                    requireFlows(req.cashFlows),
                    requireFlows(req.cashFlows2),
                    requireFlows3(req.cashFlows3))
            case 77:
                return RiskReturnFormulas.correlation(
                    p(params, "covariance"), p(params, "stdDevAsset"), p(params, "stdDevMarket"))
            case 78:
                return RiskReturnFormulas.portfolioReturn(
                    requireFlows(req.cashFlows), requireFlows(req.cashFlows2))
            case 79:
                return RiskReturnFormulas.twoAssetPortfolioVariance(
                    p(params, "weight1"),
                    p(params, "weight2"),
                    p(params, "variance1"),
                    p(params, "variance2"),
                    p(params, "covariance12"))
            case 80:
                return RiskReturnFormulas.beta(p(params, "covarianceWithMarket"), p(params, "marketVariance"))
            case 81:
                return RiskReturnFormulas.capmExpectedReturn(
                    p(params, "riskFree"), p(params, "beta"), p(params, "marketReturn"))
            case 82:
                return RiskReturnFormulas.sharpeRatio(
                    p(params, "portfolioReturn"), p(params, "riskFree"), p(params, "portfolioStdDev"))
            case 83:
                return CostOfCapitalFormulas.costOfDebt(p(params, "interest"), p(params, "marketValueDebt"))
            case 84:
                return CostOfCapitalFormulas.afterTaxCostOfDebt(p(params, "costOfDebt"), p(params, "taxRate"))
            case 85:
                return CostOfCapitalFormulas.costOfPreferred(
                    p(params, "preferredDividend"), p(params, "preferredPrice"))
            case 86:
                return CostOfCapitalFormulas.costOfEquityDdm(
                    p(params, "dividend1"), p(params, "price0"), p(params, "growth"))
            case 87:
                return CostOfCapitalFormulas.costOfEquityCapm(
                    p(params, "riskFree"), p(params, "beta"), p(params, "marketReturn"))
            case 88:
                return CostOfCapitalFormulas.weightedAverageCostOfCapital(
                    p(params, "weightDebt"),
                    p(params, "costDebt"),
                    p(params, "taxRate"),
                    p(params, "weightPreferred"),
                    p(params, "costPreferred"),
                    p(params, "weightEquity"),
                    p(params, "costEquity"))
            case 89:
                return CostOfCapitalFormulas.unleveredBeta(
                    p(params, "leveredBeta"), p(params, "taxRate"), p(params, "debtToEquity"))
            case 90:
                return CostOfCapitalFormulas.leveredBeta(
                    p(params, "unleveredBeta"), p(params, "taxRate"), p(params, "debtToEquity"))
            case 91:
                return CapitalStructureFormulas.degreeOfOperatingLeverage(
                    p(params, "percentChangeEbit"), p(params, "percentChangeSales"))
            case 92:
                return CapitalStructureFormulas.degreeOfFinancialLeverage(
                    p(params, "percentChangeEps"), p(params, "percentChangeEbit"))
            case 93:
                return CapitalStructureFormulas.degreeOfTotalLeverage(p(params, "dol"), p(params, "dfl"))
            case 94:
                return CapitalStructureFormulas.earningsPerShare(
                    p(params, "netIncome"), p(params, "preferredDividends"), p(params, "sharesOutstanding"))
            case 95:
                return CapitalStructureFormulas.interestTaxShield(p(params, "debt"), p(params, "taxRate"))
            case 96:
                return CapitalStructureFormulas.presentValueTaxShield(p(params, "taxRate"), p(params, "debt"))
            case 97:
                return WorkingCapitalFormulas.cashConversionCycle(
                    p(params, "inventoryPeriod"), p(params, "receivablePeriod"), p(params, "payablePeriod"))
            case 98:
                return WorkingCapitalFormulas.inventoryPeriod(p(params, "inventory"), p(params, "cogs"))
            case 99:
                return WorkingCapitalFormulas.receivablePeriod(
                    p(params, "accountsReceivable"), p(params, "sales"))
            case 100:
                return WorkingCapitalFormulas.payablePeriod(p(params, "accountsPayable"), p(params, "cogs"))
            case 101:
                return WorkingCapitalFormulas.netWorkingCapital(
                    p(params, "currentAssets"), p(params, "currentLiabilities"))
            case 102:
                return WorkingCapitalFormulas.workingCapitalTurnover(p(params, "sales"), p(params, "nwc"))
            case 103:
                return WorkingCapitalFormulas.economicOrderQuantity(
                    p(params, "demand"), p(params, "orderCost"), p(params, "holdingCost"))
            case 104:
                return WorkingCapitalFormulas.reorderPoint(p(params, "demand"), p(params, "leadTime"))
            case 105:
                return WorkingCapitalFormulas.baumolOptimalCashTransfer(
                    p(params, "fixedTransferCost"), p(params, "totalCashNeed"), p(params, "opportunityCost"))
            case 106:
                return OptionsFormulas.callPayoff(p(params, "spot"), p(params, "strike"))
            case 107:
                return OptionsFormulas.putPayoff(p(params, "spot"), p(params, "strike"))
            case 108:
                return OptionsFormulas.callProfit(p(params, "payoff"), p(params, "premium"))
            case 109:
                return OptionsFormulas.putProfit(p(params, "payoff"), p(params, "premium"))
            case 110:
                return OptionsFormulas.putCallParityResidual(
                    p(params, "callPrice"),
                    p(params, "putPrice"),
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    periods(params, "periods"))
            case 111:
                return OptionsFormulas.binomialCallOneStep(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    p(params, "upFactor"),
                    p(params, "downFactor"),
                    p(params, "riskNeutralProb"))
            case 112:
                dividendYield = params.get("dividendYield")
                if dividendYield is None:
                    dividendYield = Decimal(0)
                return OptionsFormulas.blackScholesCall(
                    p(params, "spot"),
                    p(params, "strike"),
                    p(params, "riskFreeRate"),
                    p(params, "timeToMaturity"),
                    p(params, "volatility"),
                    dividendYield,
                )
            case 113:
                return InternationalFinanceFormulas.forwardPremium(
                    p(params, "forwardRate"), p(params, "spotRate"))
            case 114:
                return InternationalFinanceFormulas.interestRateParityForward(
                    p(params, "spotRate"), p(params, "domesticRate"), p(params, "foreignRate"))
            case 115:
                return InternationalFinanceFormulas.purchasingPowerParitySpot(
                    p(params, "baseSpot"), p(params, "domesticInflation"), p(params, "foreignInflation"))
            case 116:
                return InternationalFinanceFormulas.crossRate(p(params, "rateAb"), p(params, "rateBc"))
            case 117:
                return AdditionalCorporateFinanceFormulas.enterpriseValue(
                    p(params, "equity"), p(params, "debt"), p(params, "cash"))
            case 118:
                return AdditionalCorporateFinanceFormulas.ebitda(
                    p(params, "ebit"), p(params, "depreciation"), p(params, "amortization"))
            case 119:
                return AdditionalCorporateFinanceFormulas.freeCashFlowToFirm(
                    p(params, "ebit"),
                    p(params, "taxRate"),
                    p(params, "depreciation"),
                    p(params, "changeNwc"),
                    p(params, "capex"))
            case 120:
                return AdditionalCorporateFinanceFormulas.freeCashFlowToEquity(
                    p(params, "fcff"),
                    p(params, "interest"),
                    p(params, "taxRate"),
                    p(params, "netBorrowing"))
            case 121:
                return AdditionalCorporateFinanceFormulas.economicProfit(
                    p(params, "nopat"), p(params, "capital"), p(params, "wacc"))
            case 122:
                return AdditionalCorporateFinanceFormulas.nopat(p(params, "ebit"), p(params, "taxRate"))
            case 123:
                return AdditionalCorporateFinanceFormulas.bookValuePerShare(
                    p(params, "equity"), p(params, "shares"))
            case 124:
                return AdditionalCorporateFinanceFormulas.marketCap(p(params, "price"), p(params, "shares"))
            case 125:
                return AdditionalCorporateFinanceFormulas.pegRatio(p(params, "peRatio"), p(params, "growth"))
            case 126:
                return AdditionalCorporateFinanceFormulas.debtRatio(p(params, "debt"), p(params, "assets"))
            case 127:
                return AdditionalCorporateFinanceFormulas.debtToEquity(p(params, "debt"), p(params, "equity"))
            case 128:
                return AdditionalCorporateFinanceFormulas.timesInterestEarned(
                    p(params, "ebit"), p(params, "interest"))
            case 129:
                return AdditionalCorporateFinanceFormulas.cashCoverage(
                    p(params, "ebit"), p(params, "depreciation"), p(params, "interest"))
            case 130:
                return AdditionalCorporateFinanceFormulas.grossMargin(p(params, "sales"), p(params, "cogs"))
            case 131:
                return AdditionalCorporateFinanceFormulas.netMargin(p(params, "netIncome"), p(params, "sales"))
            case 132:
                return AdditionalCorporateFinanceFormulas.assetGrowth(
                    p(params, "endingAssets"), p(params, "beginningAssets"))
            case 133:
                return AdditionalCorporateFinanceFormulas.revenueGrowth(
                    p(params, "currentRevenue"), p(params, "priorRevenue"))
            case 134:
                return AdditionalCorporateFinanceFormulas.compoundAnnualGrowthRate(
                    p(params, "endingValue"), p(params, "beginningValue"), periods(params, "periods"))
            case 135:
                return AdditionalCorporateFinanceFormulas.realReturn(
                    p(params, "nominalReturn"), p(params, "inflation"))
            case 136:
                return AdditionalCorporateFinanceFormulas.fisherNominalRate(
                    p(params, "realRate"), p(params, "inflation"))
            case 137:
                return AdditionalCorporateFinanceFormulas.breakEvenQuantity(
                    p(params, "fixedCost"), p(params, "price"), p(params, "variableCost"))
            case 138:
                return AdditionalCorporateFinanceFormulas.contributionMargin(
                    p(params, "price"), p(params, "variableCost"))
            case 139:
                return AdditionalCorporateFinanceFormulas.accountingBreakEvenQuantity(
                    p(params, "fixedCost"),
                    p(params, "price"),
                    p(params, "variableCost"),
                    p(params, "depreciationPerUnit"))
            case 140:
                return AdditionalCorporateFinanceFormulas.marketValueAdded(
                    p(params, "marketValueEquity"), p(params, "bookEquity"))
            case 141:
                return AdditionalCorporateFinanceFormulas.economicValueAdded(
                    p(params, "nopat"), p(params, "capitalCharge"))
            case 142:
                return AdditionalCorporateFinanceFormulas.capitalCharge(
                    p(params, "wacc"), p(params, "investedCapital"))
            case 143:
                return AdditionalCorporateFinanceFormulas.retentionRatioFromDividends(
                    p(params, "netIncome"), p(params, "dividends"))
            case 144:
                return AdditionalCorporateFinanceFormulas.dividendPayout(
                    p(params, "dividends"), p(params, "netIncome"))
            case 145:
                return AdditionalCorporateFinanceFormulas.internalGrowthRate(
                    p(params, "roa"), p(params, "retentionRatio"))
            case 146:
                return AdditionalCorporateFinanceFormulas.sustainableGrowthRate(
                    p(params, "roe"), p(params, "retentionRatio"))
            case 147:
                return AdditionalCorporateFinanceFormulas.priceToSales(p(params, "marketCap"), p(params, "sales"))
            case 148:
                return AdditionalCorporateFinanceFormulas.evToEbitda(
                    p(params, "enterpriseValue"), p(params, "ebitda"))
            case 149:
                return AdditionalCorporateFinanceFormulas.tobinsQ(
                    p(params, "marketValueAssets"), p(params, "replacementCost"))
            case 150:
                return AdditionalCorporateFinanceFormulas.jensenAlpha(
                    p(params, "actualReturn"),
                    p(params, "riskFree"),
                    p(params, "beta"),
                    p(params, "marketReturn"))
            case 160:
                return AdditionalCorporateFinanceFormulas.hedgeFundNetReturn(
                    p(params, "grossReturn"),
                    p(params, "managementFeeRate"),
                    p(params, "incentiveFeeRate"))
            case 161:
                return AdditionalCorporateFinanceFormulas.distributedToPaidIn(
                    p(params, "cumulativeDistributions"), p(params, "paidInCapital"))
            case 162:
                return AdditionalCorporateFinanceFormulas.residualValueToPaidIn(
                    p(params, "nav"), p(params, "paidInCapital"))
            case 163:
                return AdditionalCorporateFinanceFormulas.totalValueToPaidIn(
                    p(params, "dpi"), p(params, "rvpi"))
            case 164:
                return AdditionalCorporateFinanceFormulas.commodityRollYield(
                    p(params, "spotPrice"), p(params, "futuresPrice"))
            case 165:
                return CashFlowManagementFormulas.freeCashFlowToFirm(
                    p(params, "ebit"),
                    p(params, "taxRate"),
                    p(params, "depreciation"),
                    p(params, "changeNwc"),
                    p(params, "capex"))
            case 166:
                return CashFlowManagementFormulas.freeCashFlowToEquity(
                    p(params, "fcff"),
                    p(params, "interest"),
                    p(params, "taxRate"),
                    p(params, "netBorrowing"))
            case 167:
                return CashFlowManagementFormulas.operatingCashFlowRatio(
                    p(params, "ocf"), p(params, "currentLiabilities"))
            case 168:
                return CashFlowManagementFormulas.cashFlowMargin(p(params, "ocf"), p(params, "sales"))
            case 169:
                return CashFlowManagementFormulas.cashFlowToDebt(p(params, "ocf"), p(params, "totalDebt"))
            case 170:
                return CashFlowManagementFormulas.cashInterestCoverage(
                    p(params, "ocf"), p(params, "interestPaid"))
            case 171:
                return CashFlowManagementFormulas.cashConversionEfficiency(
                    p(params, "ocf"), p(params, "netIncome"))
            case 172:
                return CashFlowManagementFormulas.defensiveIntervalRatio(
                    p(params, "liquidAssets"), p(params, "dailyCashOutflow"))
            case 173:
                return CashFlowManagementFormulas.cashBurnRate(
                    p(params, "beginningCash"), p(params, "endingCash"), periods(params, "periods"))
            case 174:
                return CashFlowManagementFormulas.cashRunwayMonths(
                    p(params, "cash"), p(params, "monthlyBurnRate"))
            case 175:
                return CashFlowManagementFormulas.dividendCoverageCash(
                    p(params, "ocf"), p(params, "dividendsPaid"))
            case 176:
                return CashFlowManagementFormulas.capexToDepreciation(
                    p(params, "capex"), p(params, "depreciation"))
            case 177:
                return CashFlowManagementFormulas.reinvestmentRate(
                    p(params, "capex"), p(params, "changeNwc"), p(params, "ocf"))
            case 178:
                return CashFlowManagementFormulas.cashFlowAtRisk(
                    p(params, "meanCashFlow"), p(params, "stdDevCashFlow"), p(params, "zScore"))
            case 179:
                return CashFlowManagementFormulas.netDebt(p(params, "totalDebt"), p(params, "cash"))
            case 180:
                return CashFlowManagementFormulas.millerOrrSpread(
                    p(params, "transactionCost"), p(params, "cashFlowVariance"), p(params, "opportunityCost"))
            case 181:
                return CashFlowManagementFormulas.millerOrrReturnPoint(
                    p(params, "lowerLimit"), p(params, "spread"))
            case 182:
                return CashFlowManagementFormulas.millerOrrUpperLimit(
                    p(params, "lowerLimit"), p(params, "spread"))
            case 183:
                return CashFlowManagementFormulas.cashFlowIdentityResidual(
                    p(params, "operatingCff"),
                    p(params, "investingCff"),
                    p(params, "financingCff"),
                    p(params, "changeInCash"))
            case 184:
                return CashFlowManagementFormulas.qualityOfEarnings(
                    p(params, "ocf"), p(params, "netIncome"))
            case 185:
                return CashFlowManagementFormulas.netWorkingCapital(
                    p(params, "currentAssets"), p(params, "currentLiabilities"))
            case 186:
                return CorporateTaxFormulas.effectiveTaxRate(p(params, "taxes"), p(params, "pretaxIncome"))
            case 187:
                return CorporateTaxFormulas.cashTaxRate(p(params, "cashTaxes"), p(params, "pretaxIncome"))
            case 188:
                return CorporateTaxFormulas.nopat(p(params, "ebit"), p(params, "taxRate"))
            case 189:
                return CorporateTaxFormulas.interestTaxShield(p(params, "interest"), p(params, "taxRate"))
            case 190:
                return CorporateTaxFormulas.depreciationTaxShield(
                    p(params, "depreciation"), p(params, "taxRate"))
            case 191:
                return CorporateTaxFormulas.presentValueInterestTaxShieldPerpetuity(
                    p(params, "taxRate"), p(params, "debt"))
            case 192:
                return CorporateTaxFormulas.presentValueInterestTaxShieldFinite(
                    p(params, "taxRate"),
                    p(params, "debt"),
                    p(params, "costOfDebt"),
                    periods(params, "periods"))
            case 193:
                return CorporateTaxFormulas.afterTaxCostOfDebt(p(params, "costOfDebt"), p(params, "taxRate"))
            case 194:
                return CorporateTaxFormulas.taxableIncome(p(params, "ebit"), p(params, "interest"))
            case 195:
                return CorporateTaxFormulas.taxesPayable(p(params, "taxableIncome"), p(params, "taxRate"))
            case 196:
                return CorporateTaxFormulas.nolCarryforwardValue(
                    p(params, "netOperatingLoss"), p(params, "taxRate"))
            case 197:
                return CorporateTaxFormulas.cashTaxesPaid(
                    p(params, "bookTaxExpense"),
                    p(params, "changeInDeferredTaxLiability"),
                    p(params, "changeInDeferredTaxAsset"))
            case 198:
                return CorporateTaxFormulas.dividendTaxDrag(
                    p(params, "dividend"), p(params, "dividendTaxRate"))
            case 199:
                return CorporateTaxFormulas.millerTaxAdvantageFactor(
                    p(params, "corporateTaxRate"),
                    p(params, "personalEquityTaxRate"),
                    p(params, "personalDebtTaxRate"))
            case 200:
                return CorporateTaxFormulas.apvTaxShieldComponent(p(params, "pvInterestTaxShields"))
            case 201:
                return CorporateTaxFormulas.capitalGainsTax(
                    p(params, "gain"), p(params, "capitalGainsTaxRate"))
            case 202:
                return CorporateTaxFormulas.afterTaxSalvageValue(
                    p(params, "salvageValue"), p(params, "bookValue"), p(params, "taxRate"))
            case 203:
                return CorporateTaxFormulas.afterTaxOperatingCashFlow(
                    p(params, "ebit"), p(params, "depreciation"), p(params, "taxRate"))
            case 204:
                return CorporateTaxFormulas.marginalTaxRate(p(params, "taxableIncomeBracketRate"))
            case 205:
                return CorporateTaxFormulas.transferPriceWithMarkup(p(params, "cost"), p(params, "markupRate"))
            case _:
                raise FormulaErrors.unsupportedInPhase(2, n)

    @staticmethod
    def specs() -> List[FormulaEvalSpec]:
        return [FormulaEvaluatePhase2.specOf(n) for n in range(71, 205 + 1) if FormulaEvaluatePhase2.supports(n)]

    @staticmethod
    def specOf(n: int) -> FormulaEvalSpec:
        match n:
            case 71:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("price1", "P1", "55"),
                                                  FormulaEvaluatePhase2.paramSpec("price0", "P0", "50"),
                                                  FormulaEvaluatePhase2.paramSpec("dividend", "D", "2"))
            case 72:
                return FormulaEvaluatePhase2.specTwoFlows(n, FormulaEvalFlowDefaults.PROBABILITIES,
                                                          FormulaEvalFlowDefaults.RETURNS)
            case 73:
                return FormulaEvaluatePhase2.specTwoFlows(n, FormulaEvalFlowDefaults.PROBABILITIES,
                                                          FormulaEvalFlowDefaults.RETURNS)
            case 74:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("variance", "Variance", "0.0025"))
            case 75:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("stdDev", "param", "0.05"),
                                                  FormulaEvaluatePhase2.paramSpec("expectedReturn", "E(R)", "0.10"))
            case 76:
                return FormulaEvalSpec.withFlowDefaults(n, [], True, True, True, False,
                                                        FormulaEvalFlowDefaults.PROBABILITIES,
                                                        FormulaEvalFlowDefaults.RETURNS,
                                                        FormulaEvalFlowDefaults.MARKET_RETURNS)
            case 77:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("covariance", "Cov", "0.001"),
                                                  FormulaEvaluatePhase2.paramSpec("stdDevAsset", "ﾏナ", "0.05"),
                                                  FormulaEvaluatePhase2.paramSpec("stdDevMarket", "ﾏノ", "0.15"))
            case 78:
                return FormulaEvaluatePhase2.specTwoFlows(n, FormulaEvalFlowDefaults.WEIGHTS_TWO,
                                                          FormulaEvalFlowDefaults.RETURNS_TWO)
            case 79:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("weight1", "W1", "0.6"),
                                                  FormulaEvaluatePhase2.paramSpec("weight2", "W2", "0.4"),
                                                  FormulaEvaluatePhase2.paramSpec("variance1", "ﾏδｲ", "0.04"),
                                                  FormulaEvaluatePhase2.paramSpec("variance2", "ﾏδｲ", "0.09"),
                                                  FormulaEvaluatePhase2.paramSpec("covariance12", "Cov12", "0.006"))
            case 80:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("covarianceWithMarket", "Cov(Ri,Rm)",
                                                                                  "0.0015"),
                                                  FormulaEvaluatePhase2.paramSpec("marketVariance", "Var(Rm)",
                                                                                  "0.0225"))
            case 81 | 87:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase2.paramSpec("beta", "ﾎｲ", "1.2"),
                                                  FormulaEvaluatePhase2.paramSpec("marketReturn", "Rm", "0.10"))
            case 82:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("portfolioReturn", "Rp", "0.12"),
                                                  FormulaEvaluatePhase2.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase2.paramSpec("portfolioStdDev", "ﾏパ", "0.18"))
            case 83:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("interest", "Interest", "40"),
                                                  FormulaEvaluatePhase2.paramSpec("marketValueDebt", "MV Debt", "500"))
            case 84 | 193:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("costOfDebt", "Kd", "0.08"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"))
            case 85:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("preferredDividend", "Dp", "5"),
                                                  FormulaEvaluatePhase2.paramSpec("preferredPrice", "Pp", "50"))
            case 86:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("dividend1", "D1", "2"),
                                                  FormulaEvaluatePhase2.paramSpec("price0", "P0", "40"),
                                                  FormulaEvaluatePhase2.paramSpec("growth", "g", "0.04"))
            case 88:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("weightDebt", "Wd", "0.30"),
                                                  FormulaEvaluatePhase2.paramSpec("costDebt", "Kd", "0.06"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"),
                                                  FormulaEvaluatePhase2.paramSpec("weightPreferred", "Wp", "0.10"),
                                                  FormulaEvaluatePhase2.paramSpec("costPreferred", "Kp", "0.08"),
                                                  FormulaEvaluatePhase2.paramSpec("weightEquity", "We", "0.60"),
                                                  FormulaEvaluatePhase2.paramSpec("costEquity", "Ke", "0.12"))
            case 89:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("leveredBeta", "ﾎｲL", "1.4"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"),
                                                  FormulaEvaluatePhase2.paramSpec("debtToEquity", "D/E", "0.5"))
            case 90:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("unleveredBeta", "ﾎｲU", "1.1"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"),
                                                  FormulaEvaluatePhase2.paramSpec("debtToEquity", "D/E", "0.5"))
            case 91:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("percentChangeEbit", "%ﾎ忍BIT",
                                                                                  "0.20"),
                                                  FormulaEvaluatePhase2.paramSpec("percentChangeSales", "%ﾎ粘ales",
                                                                                  "0.10"))
            case 92:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("percentChangeEps", "%ﾎ忍PS", "0.30"),
                                                  FormulaEvaluatePhase2.paramSpec("percentChangeEbit", "%ﾎ忍BIT",
                                                                                  "0.20"))
            case 93:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("dol", "DOL", "2.0"),
                                                  FormulaEvaluatePhase2.paramSpec("dfl", "DFL", "1.5"))
            case 94:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("netIncome", "NI", "100"),
                                                  FormulaEvaluatePhase2.paramSpec("preferredDividends", "Pref div",
                                                                                  "10"),
                                                  FormulaEvaluatePhase2.paramSpec("sharesOutstanding", "Shares", "50"))
            case 95 | 191:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("debt", "Debt", "500"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"))
            case 96:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"),
                                                  FormulaEvaluatePhase2.paramSpec("debt", "Debt", "500"))
            case 97:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("inventoryPeriod", "Inv period",
                                                                                  "60"),
                                                  FormulaEvaluatePhase2.paramSpec("receivablePeriod", "AR period",
                                                                                  "45"),
                                                  FormulaEvaluatePhase2.paramSpec("payablePeriod", "AP period", "30"))
            case 98:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("inventory", "Inventory", "100"),
                                                  FormulaEvaluatePhase2.paramSpec("cogs", "COGS", "600"))
            case 99:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("accountsReceivable", "AR", "80"),
                                                  FormulaEvaluatePhase2.paramSpec("sales", "Sales", "1000"))
            case 100:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("accountsPayable", "AP", "50"),
                                                  FormulaEvaluatePhase2.paramSpec("cogs", "COGS", "600"))
            case 101 | 185:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("currentAssets", "CA", "200"),
                                                  FormulaEvaluatePhase2.paramSpec("currentLiabilities", "CL", "80"))
            case 102:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("sales", "Sales", "1000"),
                                                  FormulaEvaluatePhase2.paramSpec("nwc", "NWC", "120"))
            case 103:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("demand", "D", "10000"),
                                                  FormulaEvaluatePhase2.paramSpec("orderCost", "S", "50"),
                                                  FormulaEvaluatePhase2.paramSpec("holdingCost", "H", "2"))
            case 104:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("demand", "D", "100"),
                                                  FormulaEvaluatePhase2.paramSpec("leadTime", "Lead time", "5"))
            case 105:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("fixedTransferCost", "F", "100"),
                                                  FormulaEvaluatePhase2.paramSpec("totalCashNeed", "T", "500000"),
                                                  FormulaEvaluatePhase2.paramSpec("opportunityCost", "i", "0.08"))
            case 106 | 107:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("spot", "S", "50"),
                                                  FormulaEvaluatePhase2.paramSpec("strike", "K", "45"))
            case 108 | 109:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("payoff", "Payoff", "5"),
                                                  FormulaEvaluatePhase2.paramSpec("premium", "Premium", "3"))
            case 110:
                return FormulaEvaluatePhase2.specPeriods(n, "periods", "1",
                                                         FormulaEvaluatePhase2.paramSpec("callPrice", "C", "6"),
                                                         FormulaEvaluatePhase2.paramSpec("putPrice", "P", "2"),
                                                         FormulaEvaluatePhase2.paramSpec("spot", "S", "50"),
                                                         FormulaEvaluatePhase2.paramSpec("strike", "K", "45"),
                                                         FormulaEvaluatePhase2.paramSpec("riskFreeRate", "r", "0.05"))
            case 111:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("spot", "S", "50"),
                                                  FormulaEvaluatePhase2.paramSpec("strike", "K", "50"),
                                                  FormulaEvaluatePhase2.paramSpec("riskFreeRate", "r", "0.05"),
                                                  FormulaEvaluatePhase2.paramSpec("upFactor", "u", "1.10"),
                                                  FormulaEvaluatePhase2.paramSpec("downFactor", "d", "0.90"),
                                                  FormulaEvaluatePhase2.paramSpec("riskNeutralProb", "q", "0.55"))
            case 112:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("spot", "S", "42"),
                                                  FormulaEvaluatePhase2.paramSpec("strike", "K", "40"),
                                                  FormulaEvaluatePhase2.paramSpec("riskFreeRate", "r", "0.10"),
                                                  FormulaEvaluatePhase2.paramSpec("timeToMaturity", "T", "0.5"),
                                                  FormulaEvaluatePhase2.paramSpec("volatility", "param", "0.20"),
                                                  FormulaEvaluatePhase2.paramSpec("dividendYield", "q", "0"))
            case 113:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("forwardRate", "F", "1.12"),
                                                  FormulaEvaluatePhase2.paramSpec("spotRate", "S", "1.10"))
            case 114:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("spotRate", "S", "1.10"),
                                                  FormulaEvaluatePhase2.paramSpec("domesticRate", "id", "0.05"),
                                                  FormulaEvaluatePhase2.paramSpec("foreignRate", "if", "0.03"))
            case 115:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("baseSpot", "S0", "1.00"),
                                                  FormulaEvaluatePhase2.paramSpec("domesticInflation", "ﾏd", "0.03"),
                                                  FormulaEvaluatePhase2.paramSpec("foreignInflation", "ﾏf", "0.01"))
            case 116:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("rateAb", "A/B", "1.10"),
                                                  FormulaEvaluatePhase2.paramSpec("rateBc", "B/C", "0.90"))
            case 117:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("equity", "Equity", "800"),
                                                  FormulaEvaluatePhase2.paramSpec("debt", "Debt", "300"),
                                                  FormulaEvaluatePhase2.paramSpec("cash", "Cash", "100"))
            case 118:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase2.paramSpec("depreciation", "Dep", "30"),
                                                  FormulaEvaluatePhase2.paramSpec("amortization", "Amort", "10"))
            case 119 | 165:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"),
                                                  FormulaEvaluatePhase2.paramSpec("depreciation", "Dep", "30"),
                                                  FormulaEvaluatePhase2.paramSpec("changeNwc", "ﾎ年WC", "10"),
                                                  FormulaEvaluatePhase2.paramSpec("capex", "CapEx", "50"))
            case 120 | 166:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("fcff", "FCFF", "100"),
                                                  FormulaEvaluatePhase2.paramSpec("interest", "Interest", "20"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"),
                                                  FormulaEvaluatePhase2.paramSpec("netBorrowing", "Net borrowing", "5"))
            case 121:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("nopat", "NOPAT", "112.5"),
                                                  FormulaEvaluatePhase2.paramSpec("capital", "Capital", "1000"),
                                                  FormulaEvaluatePhase2.paramSpec("wacc", "WACC", "0.10"))
            case 122 | 188:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"))
            case 123:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("equity", "Equity", "400"),
                                                  FormulaEvaluatePhase2.paramSpec("shares", "Shares", "50"))
            case 124:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("price", "Price", "25"),
                                                  FormulaEvaluatePhase2.paramSpec("shares", "Shares", "50"))
            case 125:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("peRatio", "P/E", "15"),
                                                  FormulaEvaluatePhase2.paramSpec("growth", "g", "0.05"))
            case 126:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("debt", "Debt", "300"),
                                                  FormulaEvaluatePhase2.paramSpec("assets", "Assets", "1000"))
            case 127:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("debt", "Debt", "300"),
                                                  FormulaEvaluatePhase2.paramSpec("equity", "Equity", "400"))
            case 128:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase2.paramSpec("interest", "Interest", "20"))
            case 129:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase2.paramSpec("depreciation", "Dep", "30"),
                                                  FormulaEvaluatePhase2.paramSpec("interest", "Interest", "20"))
            case 130:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("sales", "Sales", "1000"),
                                                  FormulaEvaluatePhase2.paramSpec("cogs", "COGS", "600"))
            case 131:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("netIncome", "NI", "80"),
                                                  FormulaEvaluatePhase2.paramSpec("sales", "Sales", "1000"))
            case 132:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("endingAssets", "Ending", "1100"),
                                                  FormulaEvaluatePhase2.paramSpec("beginningAssets", "Beginning",
                                                                                  "1000"))
            case 133:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("currentRevenue", "Current", "550"),
                                                  FormulaEvaluatePhase2.paramSpec("priorRevenue", "Prior", "500"))
            case 134:
                return FormulaEvaluatePhase2.specPeriods(n, "periods", "2",
                                                         FormulaEvaluatePhase2.paramSpec("endingValue", "Ending",
                                                                                         "121"),
                                                         FormulaEvaluatePhase2.paramSpec("beginningValue", "Beginning",
                                                                                         "100"))
            case 135:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("nominalReturn", "Nominal", "0.08"),
                                                  FormulaEvaluatePhase2.paramSpec("inflation", "Inflation", "0.03"))
            case 136:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("realRate", "Real", "0.05"),
                                                  FormulaEvaluatePhase2.paramSpec("inflation", "Inflation", "0.03"))
            case 137:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("fixedCost", "FC", "10000"),
                                                  FormulaEvaluatePhase2.paramSpec("price", "P", "50"),
                                                  FormulaEvaluatePhase2.paramSpec("variableCost", "VC", "30"))
            case 138:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("price", "P", "50"),
                                                  FormulaEvaluatePhase2.paramSpec("variableCost", "VC", "30"))
            case 139:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("fixedCost", "FC", "10000"),
                                                  FormulaEvaluatePhase2.paramSpec("price", "P", "50"),
                                                  FormulaEvaluatePhase2.paramSpec("variableCost", "VC", "30"),
                                                  FormulaEvaluatePhase2.paramSpec("depreciationPerUnit", "D&A/unit",
                                                                                  "5"))
            case 140:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("marketValueEquity", "MVE", "500"),
                                                  FormulaEvaluatePhase2.paramSpec("bookEquity", "Book", "400"))
            case 141:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("nopat", "NOPAT", "112.5"),
                                                  FormulaEvaluatePhase2.paramSpec("capitalCharge", "Charge", "100"))
            case 142:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("wacc", "WACC", "0.10"),
                                                  FormulaEvaluatePhase2.paramSpec("investedCapital", "IC", "1000"))
            case 143:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("netIncome", "NI", "100"),
                                                  FormulaEvaluatePhase2.paramSpec("dividends", "Dividends", "40"))
            case 144:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("dividends", "Dividends", "40"),
                                                  FormulaEvaluatePhase2.paramSpec("netIncome", "NI", "100"))
            case 145:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("roa", "ROA", "0.08"),
                                                  FormulaEvaluatePhase2.paramSpec("retentionRatio", "b", "0.60"))
            case 146:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("roe", "ROE", "0.15"),
                                                  FormulaEvaluatePhase2.paramSpec("retentionRatio", "b", "0.60"))
            case 147:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("marketCap", "Mkt cap", "500"),
                                                  FormulaEvaluatePhase2.paramSpec("sales", "Sales", "1000"))
            case 148:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("enterpriseValue", "EV", "900"),
                                                  FormulaEvaluatePhase2.paramSpec("ebitda", "EBITDA", "190"))
            case 149:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("marketValueAssets", "MV assets",
                                                                                  "1200"),
                                                  FormulaEvaluatePhase2.paramSpec("replacementCost", "Repl cost",
                                                                                  "1000"))
            case 150:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("actualReturn", "Actual", "0.14"),
                                                  FormulaEvaluatePhase2.paramSpec("riskFree", "Rf", "0.03"),
                                                  FormulaEvaluatePhase2.paramSpec("beta", "ﾎｲ", "1.2"),
                                                  FormulaEvaluatePhase2.paramSpec("marketReturn", "Rm", "0.10"))
            case 160:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("grossReturn", "Gross", "0.15"),
                                                  FormulaEvaluatePhase2.paramSpec("managementFeeRate", "Mgmt fee",
                                                                                  "0.02"),
                                                  FormulaEvaluatePhase2.paramSpec("incentiveFeeRate", "Incentive",
                                                                                  "0.20"))
            case 161:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("cumulativeDistributions",
                                                                                  "Distributions", "80"),
                                                  FormulaEvaluatePhase2.paramSpec("paidInCapital", "Paid-in", "100"))
            case 162:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("nav", "NAV", "130"),
                                                  FormulaEvaluatePhase2.paramSpec("paidInCapital", "Paid-in", "100"))
            case 163:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("dpi", "DPI", "0.80"),
                                                  FormulaEvaluatePhase2.paramSpec("rvpi", "RVPI", "1.30"))
            case 164:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("spotPrice", "Spot", "100"),
                                                  FormulaEvaluatePhase2.paramSpec("futuresPrice", "Futures", "98"))
            case 167:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("ocf", "OCF", "120"),
                                                  FormulaEvaluatePhase2.paramSpec("currentLiabilities", "CL", "80"))
            case 168:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("ocf", "OCF", "120"),
                                                  FormulaEvaluatePhase2.paramSpec("sales", "Sales", "1000"))
            case 169:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("ocf", "OCF", "120"),
                                                  FormulaEvaluatePhase2.paramSpec("totalDebt", "Debt", "300"))
            case 170:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("ocf", "OCF", "120"),
                                                  FormulaEvaluatePhase2.paramSpec("interestPaid", "Interest", "20"))
            case 171 | 184:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("ocf", "OCF", "120"),
                                                  FormulaEvaluatePhase2.paramSpec("netIncome", "NI", "80"))
            case 172:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("liquidAssets", "Liquid", "200"),
                                                  FormulaEvaluatePhase2.paramSpec("dailyCashOutflow", "Daily outflow",
                                                                                  "10"))
            case 173:
                return FormulaEvaluatePhase2.specPeriods(n, "periods", "6",
                                                         FormulaEvaluatePhase2.paramSpec("beginningCash", "Beginning",
                                                                                         "500"),
                                                         FormulaEvaluatePhase2.paramSpec("endingCash", "Ending", "200"))
            case 174:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("cash", "Cash", "200"),
                                                  FormulaEvaluatePhase2.paramSpec("monthlyBurnRate", "Burn/mo", "50"))
            case 175:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("ocf", "OCF", "120"),
                                                  FormulaEvaluatePhase2.paramSpec("dividendsPaid", "Dividends", "30"))
            case 176:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("capex", "CapEx", "60"),
                                                  FormulaEvaluatePhase2.paramSpec("depreciation", "Dep", "30"))
            case 177:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("capex", "CapEx", "60"),
                                                  FormulaEvaluatePhase2.paramSpec("changeNwc", "ﾎ年WC", "10"),
                                                  FormulaEvaluatePhase2.paramSpec("ocf", "OCF", "120"))
            case 178:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("meanCashFlow", "ﾎｼ", "100"),
                                                  FormulaEvaluatePhase2.paramSpec("stdDevCashFlow", "param", "20"),
                                                  FormulaEvaluatePhase2.paramSpec("zScore", "z", "1.645"))
            case 179:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("totalDebt", "Debt", "300"),
                                                  FormulaEvaluatePhase2.paramSpec("cash", "Cash", "100"))
            case 180:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("transactionCost", "F", "100"),
                                                  FormulaEvaluatePhase2.paramSpec("cashFlowVariance", "ﾏδｲ", "400"),
                                                  FormulaEvaluatePhase2.paramSpec("opportunityCost", "i", "0.10"))
            case 181:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("lowerLimit", "L", "10000"),
                                                  FormulaEvaluatePhase2.paramSpec("spread", "h", "6000"))
            case 182:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("lowerLimit", "L", "10000"),
                                                  FormulaEvaluatePhase2.paramSpec("spread", "h", "6000"))
            case 183:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("operatingCff", "OCF", "120"),
                                                  FormulaEvaluatePhase2.paramSpec("investingCff", "ICF", "-60"),
                                                  FormulaEvaluatePhase2.paramSpec("financingCff", "FCF", "-20"),
                                                  FormulaEvaluatePhase2.paramSpec("changeInCash", "ﾎ任ash", "40"))
            case 186:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("taxes", "Taxes", "37.5"),
                                                  FormulaEvaluatePhase2.paramSpec("pretaxIncome", "Pre-tax", "150"))
            case 187:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("cashTaxes", "Cash taxes", "35"),
                                                  FormulaEvaluatePhase2.paramSpec("pretaxIncome", "Pre-tax", "150"))
            case 189:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("interest", "Interest", "20"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"))
            case 190:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("depreciation", "Dep", "30"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"))
            case 192:
                return FormulaEvaluatePhase2.specPeriods(n, "periods", "10",
                                                         FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"),
                                                         FormulaEvaluatePhase2.paramSpec("debt", "Debt", "500"),
                                                         FormulaEvaluatePhase2.paramSpec("costOfDebt", "Kd", "0.06"))
            case 194:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase2.paramSpec("interest", "Interest", "20"))
            case 195:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("taxableIncome", "Taxable", "130"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"))
            case 196:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("netOperatingLoss", "NOL", "50"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"))
            case 197:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("bookTaxExpense", "Book tax", "37.5"),
                                                  FormulaEvaluatePhase2.paramSpec("changeInDeferredTaxLiability",
                                                                                  "ﾎ妊TL", "5"),
                                                  FormulaEvaluatePhase2.paramSpec("changeInDeferredTaxAsset", "ﾎ妊TA",
                                                                                  "2"))
            case 198:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("dividend", "Dividend", "10"),
                                                  FormulaEvaluatePhase2.paramSpec("dividendTaxRate", "Td", "0.15"))
            case 199:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("corporateTaxRate", "Tc", "0.25"),
                                                  FormulaEvaluatePhase2.paramSpec("personalEquityTaxRate", "Te",
                                                                                  "0.20"),
                                                  FormulaEvaluatePhase2.paramSpec("personalDebtTaxRate", "Td", "0.30"))
            case 200:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("pvInterestTaxShields", "PV shields",
                                                                                  "75"))
            case 201:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("gain", "Gain", "20"),
                                                  FormulaEvaluatePhase2.paramSpec("capitalGainsTaxRate", "Tcg", "0.20"))
            case 202:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("salvageValue", "Salvage", "100"),
                                                  FormulaEvaluatePhase2.paramSpec("bookValue", "Book", "60"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"))
            case 203:
                return FormulaEvaluatePhase2.spec(n,
                                                  FormulaEvaluatePhase2.paramSpec("ebit", "EBIT", "150"),
                                                  FormulaEvaluatePhase2.paramSpec("depreciation", "Dep", "30"),
                                                  FormulaEvaluatePhase2.paramSpec("taxRate", "T", "0.25"))
            case 204:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("taxableIncomeBracketRate",
                                                                                     "Marginal rate", "0.25"))
            case 205:
                return FormulaEvaluatePhase2.spec(n, FormulaEvaluatePhase2.paramSpec("cost", "Cost", "100"),
                                                  FormulaEvaluatePhase2.paramSpec("markupRate", "Markup", "0.10"))
            case _:
                raise FormulaErrors.noSpec(n)

    @staticmethod
    def paramSpec(key: str, label: str, defaultValue: str) -> FormulaEvalParamSpec:
        return FormulaEvalParamSpec(key, clean_parameter_label(key, label), defaultValue)

    @staticmethod
    def spec(n: int, *params: FormulaEvalParamSpec) -> FormulaEvalSpec:
        return FormulaEvalSpec.of(n, list(params), False, False, False, False)

    @staticmethod
    def specPeriods(n, *args):
        if args and isinstance(args[0], str):
            period_key, period_default = args[0], args[1]
            params = list(args[2:])
        else:
            period_key, period_default = args[-2], args[-1]
            params = list(args[:-2])
        all_params = list(params) + [FormulaEvalParamSpec(period_key, "Periods", str(period_default))]
        return FormulaEvalSpec.of(n, all_params, False, False, False, True)

    @staticmethod
    def specFlows(n: int, *params: FormulaEvalParamSpec) -> FormulaEvalSpec:
        return FormulaEvalSpec.of(n, list(params), True, False, False, False)

    @staticmethod
    def specFlowsWithPeriod(n: int, periodKey: str, periodDefault: str,
                            *params: FormulaEvalParamSpec) -> FormulaEvalSpec:
        all_params = list(params) + [FormulaEvalParamSpec(periodKey, "Periods", periodDefault)]
        return FormulaEvalSpec.of(n, all_params, True, False, False, True)

    @staticmethod
    def specFlowsOnly(n: int, *args) -> FormulaEvalSpec:
        if not args:
            return FormulaEvalSpec.of(n, [], True, False, False, False)
        if isinstance(args[0], str):
            return FormulaEvalSpec.of(n, [], True, False, False, False)
        return FormulaEvalSpec.of(n, [args[0]], True, False, False, False)

    @staticmethod
    def specFlowsPeriods(n, p1, p2, periodKey, periodDefault, defaultFlows=""):
        return FormulaEvalSpec.of(
            n,
            [p1, p2, FormulaEvalParamSpec(periodKey, "Periods", periodDefault)],
            True, False, False, True,
        )

    @staticmethod
    def specTwoFlows(n, defaultFlows="", defaultFlows2="", *params):
        from func.dom.formula.eval.formula_eval_flow_defaults import FormulaEvalFlowDefaults
        # Overloads from Java: (n, flows, flows2), (n, flows, flows2, *paramSpecs), (n, *paramSpecs)
        args = [defaultFlows, defaultFlows2, *params]
        flow1 = FormulaEvalFlowDefaults.PROBABILITIES
        flow2 = FormulaEvalFlowDefaults.RETURNS
        extra = []
        i = 0
        if i < len(args) and isinstance(args[i], str):
            flow1 = args[i]
            i += 1
        if i < len(args) and isinstance(args[i], str):
            flow2 = args[i]
            i += 1
        while i < len(args):
            if hasattr(args[i], "key"):
                extra.append(args[i])
            i += 1
        return FormulaEvalSpec.withFlowDefaults(
            n, extra, True, True, False, False, flow1, flow2, ""
        )
