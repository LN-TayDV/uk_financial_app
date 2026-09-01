"""FormulaEvaluatePhase1 — Java port (auto-converted dispatch + specs)."""
from __future__ import annotations

from decimal import Decimal
from typing import List, Mapping

from func.dom.formula.bond.bond_valuation_formulas import BondValuationFormulas
from func.dom.formula.budgeting.capital_budgeting_formulas import CapitalBudgetingFormulas
from func.dom.formula.eval.formula_eval_label import clean_parameter_label
from func.dom.formula.eval.formula_eval_param_spec import FormulaEvalParamSpec
from func.dom.formula.eval.formula_eval_spec import FormulaEvalSpec
from func.dom.formula.eval.formula_evaluate_params import FormulaEvaluateParams
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_evaluate_response import FormulaEvaluateResponse
from func.dom.formula.eval.formula_ui_phase import FormulaUiPhase
from func.dom.formula.formula_catalog import FormulaCatalog
from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.ratio.financial_ratio_formulas import FinancialRatioFormulas
from func.dom.formula.statements.financial_statements_formulas import FinancialStatementsFormulas
from func.dom.formula.stock.stock_valuation_formulas import StockValuationFormulas
from func.dom.formula.tvm.time_value_of_money_formulas import TimeValueOfMoneyFormulas

p = FormulaEvaluateParams.p
periods = FormulaEvaluateParams.periods
requireFlows = FormulaEvaluateParams.requireFlows
requireFlows3 = FormulaEvaluateParams.requireFlows3
optional = FormulaEvaluateParams.optional


class FormulaEvaluatePhase1:
    @staticmethod
    def supports(formulaNumber: int) -> bool:
        return formulaNumber >= 1 and formulaNumber <= 70

    @staticmethod
    def evaluate(req: FormulaEvaluateRequest) -> FormulaEvaluateResponse:
        n = req.formulaNumber
        FormulaCatalog.validateNumber(n)
        if not FormulaEvaluatePhase1.supports(n):
            return FormulaEvaluateResponse.unsupported(n, FormulaUiPhase.P1.id())
        params = req.params
        result = FormulaEvaluatePhase1._dispatch(n, req, params)
        return FormulaEvaluateResponse.ok(n, FormulaUiPhase.P1.id(), result)

    @staticmethod
    def _dispatch(n: int, req: FormulaEvaluateRequest, params: Mapping[str, Decimal]) -> Decimal:
        match n:
            case 1:
                return FinancialStatementsFormulas.netWorkingCapital(p(params, "currentAssets"),
                                                                     p(params, "currentLiabilities"))
            case 2:
                return FinancialStatementsFormulas.changeInNetWorkingCapital(p(params, "endingNwc"),
                                                                             p(params, "beginningNwc"))
            case 3:
                return FinancialStatementsFormulas.operatingCashFlow(p(params, "ebit"), p(params, "depreciation"),
                                                                     p(params, "taxes"))
            case 4:
                return FinancialStatementsFormulas.operatingCashFlowAfterTax(p(params, "ebit"), p(params, "taxRate"),
                                                                             p(params, "depreciation"))
            case 5:
                return FinancialStatementsFormulas.cashFlowFromAssets(p(params, "ocf"), p(params, "netCapitalSpending"),
                                                                      p(params, "changeNwc"))
            case 6:
                return FinancialStatementsFormulas.cashFlowToCreditors(p(params, "interestPaid"),
                                                                       p(params, "netNewBorrowing"))
            case 7:
                return FinancialStatementsFormulas.cashFlowToStockholders(p(params, "dividends"),
                                                                          p(params, "netNewEquityRaised"))
            case 8:
                return FinancialStatementsFormulas.netCapitalSpending(p(params, "endingNfa"), p(params, "beginningNfa"),
                                                                      p(params, "depreciation"))
            case 9:
                return FinancialStatementsFormulas.taxShield(p(params, "depreciation"), p(params, "taxRate"))
            case 10:
                return FinancialStatementsFormulas.freeCashFlow(p(params, "ocf"), p(params, "capitalSpending"),
                                                                p(params, "changeNwc"))
            case 11:
                return FinancialRatioFormulas.currentRatio(p(params, "currentAssets"), p(params, "currentLiabilities"))
            case 12:
                return FinancialRatioFormulas.quickRatio(p(params, "currentAssets"), p(params, "inventory"),
                                                         p(params, "currentLiabilities"))
            case 13:
                return FinancialRatioFormulas.cashRatio(p(params, "cash"), p(params, "currentLiabilities"))
            case 14:
                return FinancialRatioFormulas.inventoryTurnover(p(params, "cogs"), p(params, "inventory"))
            case 15:
                return FinancialRatioFormulas.daysInventory(p(params, "inventoryTurnover"))
            case 16:
                return FinancialRatioFormulas.receivableTurnover(p(params, "sales"), p(params, "accountsReceivable"))
            case 17:
                return FinancialRatioFormulas.daysSalesOutstanding(p(params, "receivableTurnover"))
            case 18:
                return FinancialRatioFormulas.payableTurnover(p(params, "cogs"), p(params, "accountsPayable"))
            case 19:
                return FinancialRatioFormulas.daysPayableOutstanding(p(params, "payableTurnover"))
            case 20:
                return FinancialRatioFormulas.totalAssetTurnover(p(params, "sales"), p(params, "totalAssets"))
            case 21:
                return FinancialRatioFormulas.fixedAssetTurnover(p(params, "sales"), p(params, "netFixedAssets"))
            case 22:
                return FinancialRatioFormulas.profitMargin(p(params, "netIncome"), p(params, "sales"))
            case 23:
                return FinancialRatioFormulas.operatingMargin(p(params, "ebit"), p(params, "sales"))
            case 24:
                return FinancialRatioFormulas.returnOnAssets(p(params, "netIncome"), p(params, "totalAssets"))
            case 25:
                return FinancialRatioFormulas.returnOnEquity(p(params, "netIncome"), p(params, "equity"))
            case 26:
                return FinancialRatioFormulas.earningsPerShare(p(params, "netIncome"), p(params, "sharesOutstanding"))
            case 27:
                return FinancialRatioFormulas.priceEarningsRatio(p(params, "price"), p(params, "eps"))
            case 28:
                return FinancialRatioFormulas.marketToBook(p(params, "marketValueEquity"), p(params, "bookEquity"))
            case 29:
                return FinancialRatioFormulas.equityMultiplier(p(params, "assets"), p(params, "equity"))
            case 30:
                return FinancialRatioFormulas.returnOnEquityDuPont(p(params, "profitMargin"),
                                                                   p(params, "assetTurnover"),
                                                                   p(params, "equityMultiplier"))
            case 31:
                return TimeValueOfMoneyFormulas.futureValue(p(params, "presentValue"), p(params, "rate"),
                                                            periods(params, "periods"))
            case 32:
                return TimeValueOfMoneyFormulas.presentValue(p(params, "futureValue"), p(params, "rate"),
                                                             periods(params, "periods"))
            case 33:
                return TimeValueOfMoneyFormulas.rateFromFvPv(p(params, "futureValue"), p(params, "presentValue"),
                                                             periods(params, "periods"))
            case 34:
                return TimeValueOfMoneyFormulas.periodsFromFvPv(p(params, "futureValue"), p(params, "presentValue"),
                                                                p(params, "rate"))
            case 35:
                return TimeValueOfMoneyFormulas.futureValueAnnuity(p(params, "payment"), p(params, "rate"),
                                                                   periods(params, "periods"))
            case 36:
                return TimeValueOfMoneyFormulas.presentValueAnnuity(p(params, "payment"), p(params, "rate"),
                                                                    periods(params, "periods"))
            case 37:
                return TimeValueOfMoneyFormulas.futureValueAnnuityDue(p(params, "payment"), p(params, "rate"),
                                                                      periods(params, "periods"))
            case 38:
                return TimeValueOfMoneyFormulas.presentValueAnnuityDue(p(params, "payment"), p(params, "rate"),
                                                                       periods(params, "periods"))
            case 39:
                return TimeValueOfMoneyFormulas.presentValuePerpetuity(p(params, "cashFlow"), p(params, "rate"))
            case 40:
                return TimeValueOfMoneyFormulas.presentValueGrowingPerpetuity(p(params, "cashFlow1"), p(params, "rate"),
                                                                              p(params, "growth"))
            case 41:
                return TimeValueOfMoneyFormulas.presentValueGrowingAnnuity(p(params, "payment"), p(params, "rate"),
                                                                           p(params, "growth"),
                                                                           periods(params, "periods"))
            case 42:
                return TimeValueOfMoneyFormulas.effectiveAnnualRate(p(params, "apr"),
                                                                    periods(params, "compoundingPerYear"))
            case 43:
                return TimeValueOfMoneyFormulas.annualPercentageRate(p(params, "ear"),
                                                                     periods(params, "compoundingPerYear"))
            case 44:
                return TimeValueOfMoneyFormulas.futureValueContinuousCompounding(p(params, "presentValue"),
                                                                                 p(params, "rate"), p(params, "time"))
            case 45:
                return BondValuationFormulas.bondPrice(p(params, "couponPerPeriod"), p(params, "faceValue"),
                                                       p(params, "ytm"), periods(params, "periods"))
            case 46:
                return BondValuationFormulas.couponPayment(p(params, "couponRate"), p(params, "faceValue"))
            case 47:
                return BondValuationFormulas.currentYield(p(params, "annualCoupon"), p(params, "bondPrice"))
            case 48:
                return BondValuationFormulas.yieldToMaturity(p(params, "couponPerPeriod"), p(params, "faceValue"),
                                                             p(params, "marketPrice"), periods(params, "periods"))
            case 49:
                return BondValuationFormulas.capitalGainYield(p(params, "ytm"), p(params, "currentYield"))
            case 50:
                return BondValuationFormulas.macaulayDuration(FormulaEvaluatePhase1.bondFlows(req), p(params, "ytm"))
            case 51:
                return BondValuationFormulas.modifiedDuration(p(params, "macaulayDuration"), p(params, "ytm"))
            case 52:
                return BondValuationFormulas.convexity(FormulaEvaluatePhase1.bondFlows(req), p(params, "ytm"),
                                                       FormulaEvaluatePhase1.bondPriceForConvexity(req))
            case 53:
                return StockValuationFormulas.gordonGrowthPrice(p(params, "dividend1"), p(params, "requiredReturn"),
                                                                p(params, "growth"))
            case 54:
                return StockValuationFormulas.nextDividend(p(params, "dividend0"), p(params, "growth"))
            case 55:
                return StockValuationFormulas.dividendYield(p(params, "dividend1"), p(params, "price0"))
            case 56:
                return StockValuationFormulas.capitalGainYield(p(params, "growth"))
            case 57:
                return StockValuationFormulas.totalReturn(p(params, "dividendYield"), p(params, "capitalGainYield"))
            case 58:
                return StockValuationFormulas.requiredReturnFromDdm(p(params, "dividend1"), p(params, "price0"),
                                                                    p(params, "growth"))
            case 59:
                return StockValuationFormulas.sustainableGrowth(p(params, "roe"), p(params, "retentionRatio"))
            case 60:
                return StockValuationFormulas.retentionRatio(p(params, "dividendPayoutRatio"))
            case 61:
                return StockValuationFormulas.dividendPayoutRatio(p(params, "dividends"), p(params, "netIncome"))
            case 62:
                return CapitalBudgetingFormulas.netPresentValue(p(params, "rate"), requireFlows(req.cashFlows))
            case 63:
                return CapitalBudgetingFormulas.internalRateOfReturn(requireFlows(req.cashFlows))
            case 64:
                return CapitalBudgetingFormulas.modifiedInternalRateOfReturn(
                    requireFlows(req.cashFlows),
                    p(params, "financeRate"),
                    p(params, "reinvestRate"),
                    periods(params, "periods"))
            case 65:
                return CapitalBudgetingFormulas.profitabilityIndex(p(params, "rate"), requireFlows(req.cashFlows))
            case 66:
                return CapitalBudgetingFormulas.paybackPeriod(requireFlows(req.cashFlows))
            case 67:
                return CapitalBudgetingFormulas.discountedPaybackPeriod(p(params, "rate"), requireFlows(req.cashFlows))
            case 68:
                return CapitalBudgetingFormulas.incrementalCashFlowTotal(
                    requireFlows(req.cashFlows),
                    requireFlows(req.cashFlows2),
                )
            case 69 | 70:
                return CapitalBudgetingFormulas.equivalentAnnualCost(
                    p(params, "npv"), p(params, "rate"), periods(params, "periods"))
            case _:
                raise FormulaErrors.unsupportedInPhase(1, n)

    @staticmethod
    def specs() -> List[FormulaEvalSpec]:
        return [FormulaEvaluatePhase1.specOf(n) for n in range(1, 70 + 1)]

    @staticmethod
    def specOf(n: int) -> FormulaEvalSpec:
        match n:
            case 1:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("currentAssets", "CA", "100"),
                                                  FormulaEvaluatePhase1.paramSpec("currentLiabilities", "CL", "40"))
            case 2:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("endingNwc", "Ending NWC", "60"),
                                                  FormulaEvaluatePhase1.paramSpec("beginningNwc", "Beginning NWC",
                                                                                  "50"))
            case 3:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("ebit", "EBIT", "100"),
                                                  FormulaEvaluatePhase1.paramSpec("depreciation", "Depreciation", "20"),
                                                  FormulaEvaluatePhase1.paramSpec("taxes", "Taxes", "25"))
            case 4:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("ebit", "EBIT", "100"),
                                                  FormulaEvaluatePhase1.paramSpec("taxRate", "Tax rate", "0.25"),
                                                  FormulaEvaluatePhase1.paramSpec("depreciation", "Depreciation", "20"))
            case 5:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("ocf", "OCF", "95"),
                                                  FormulaEvaluatePhase1.paramSpec("netCapitalSpending", "NCS", "30"),
                                                  FormulaEvaluatePhase1.paramSpec("changeNwc", "ﾎ年WC", "10"))
            case 6:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("interestPaid", "Interest", "10"),
                                                  FormulaEvaluatePhase1.paramSpec("netNewBorrowing",
                                                                                  "Net new borrowing", "5"))
            case 7:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("dividends", "Dividends", "20"),
                                                  FormulaEvaluatePhase1.paramSpec("netNewEquityRaised",
                                                                                  "Net new equity", "0"))
            case 8:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("endingNfa", "Ending NFA", "500"),
                                                  FormulaEvaluatePhase1.paramSpec("beginningNfa", "Beginning NFA",
                                                                                  "450"),
                                                  FormulaEvaluatePhase1.paramSpec("depreciation", "Depreciation", "30"))
            case 9:
                return FormulaEvaluatePhase1.spec(n,
                                                  FormulaEvaluatePhase1.paramSpec("depreciation", "Depreciation", "30"),
                                                  FormulaEvaluatePhase1.paramSpec("taxRate", "Tax rate", "0.25"))
            case 10:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("ocf", "OCF", "95"),
                                                  FormulaEvaluatePhase1.paramSpec("capitalSpending", "CapEx", "30"),
                                                  FormulaEvaluatePhase1.paramSpec("changeNwc", "ﾎ年WC", "10"))
            case 11:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("currentAssets", "CA", "100"),
                                                  FormulaEvaluatePhase1.paramSpec("currentLiabilities", "CL", "40"))
            case 12:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("currentAssets", "CA", "100"),
                                                  FormulaEvaluatePhase1.paramSpec("inventory", "Inventory", "30"),
                                                  FormulaEvaluatePhase1.paramSpec("currentLiabilities", "CL", "40"))
            case 13:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("cash", "Cash", "20"),
                                                  FormulaEvaluatePhase1.paramSpec("currentLiabilities", "CL", "40"))
            case 14:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("cogs", "COGS", "200"),
                                                  FormulaEvaluatePhase1.paramSpec("inventory", "Inventory", "50"))
            case 15:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("inventoryTurnover",
                                                                                     "Inventory turnover", "4"))
            case 16:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("sales", "Sales", "500"),
                                                  FormulaEvaluatePhase1.paramSpec("accountsReceivable", "AR", "50"))
            case 17:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("receivableTurnover",
                                                                                     "Receivable turnover", "10"))
            case 18:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("cogs", "COGS", "200"),
                                                  FormulaEvaluatePhase1.paramSpec("accountsPayable", "AP", "40"))
            case 19:
                return FormulaEvaluatePhase1.spec(n,
                                                  FormulaEvaluatePhase1.paramSpec("payableTurnover", "Payable turnover",
                                                                                  "5"))
            case 20:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("sales", "Sales", "500"),
                                                  FormulaEvaluatePhase1.paramSpec("totalAssets", "Total assets",
                                                                                  "1000"))
            case 21:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("sales", "Sales", "500"),
                                                  FormulaEvaluatePhase1.paramSpec("netFixedAssets", "Net fixed assets",
                                                                                  "400"))
            case 22:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("netIncome", "Net income", "50"),
                                                  FormulaEvaluatePhase1.paramSpec("sales", "Sales", "500"))
            case 23:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("ebit", "EBIT", "80"),
                                                  FormulaEvaluatePhase1.paramSpec("sales", "Sales", "500"))
            case 24:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("netIncome", "Net income", "50"),
                                                  FormulaEvaluatePhase1.paramSpec("totalAssets", "Total assets",
                                                                                  "1000"))
            case 25:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("netIncome", "Net income", "50"),
                                                  FormulaEvaluatePhase1.paramSpec("equity", "Equity", "400"))
            case 26:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("netIncome", "Net income", "50"),
                                                  FormulaEvaluatePhase1.paramSpec("sharesOutstanding", "Shares", "10"))
            case 27:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("price", "Price", "25"),
                                                  FormulaEvaluatePhase1.paramSpec("eps", "EPS", "5"))
            case 28:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("marketValueEquity", "MVE", "500"),
                                                  FormulaEvaluatePhase1.paramSpec("bookEquity", "Book equity", "400"))
            case 29:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("assets", "Assets", "1000"),
                                                  FormulaEvaluatePhase1.paramSpec("equity", "Equity", "400"))
            case 30:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("profitMargin", "Profit margin",
                                                                                     "0.10"),
                                                  FormulaEvaluatePhase1.paramSpec("assetTurnover", "Asset turnover",
                                                                                  "0.5"),
                                                  FormulaEvaluatePhase1.paramSpec("equityMultiplier",
                                                                                  "Equity multiplier", "2.5"))
            case 31:
                return FormulaEvaluatePhase1.specPeriods(n,
                                                         FormulaEvaluatePhase1.paramSpec("presentValue", "PV", "100"),
                                                         FormulaEvaluatePhase1.paramSpec("rate", "r", "0.08"),
                                                         "periods", "10")
            case 32:
                return FormulaEvaluatePhase1.specPeriods(n,
                                                         FormulaEvaluatePhase1.paramSpec("futureValue", "FV", "215.89"),
                                                         FormulaEvaluatePhase1.paramSpec("rate", "r", "0.08"),
                                                         "periods", "10")
            case 33:
                return FormulaEvaluatePhase1.specPeriods(n,
                                                         FormulaEvaluatePhase1.paramSpec("futureValue", "FV", "215.89"),
                                                         FormulaEvaluatePhase1.paramSpec("presentValue", "PV", "100"),
                                                         "periods", "10")
            case 34:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("futureValue", "FV", "215.89"),
                                                  FormulaEvaluatePhase1.paramSpec("presentValue", "PV", "100"),
                                                  FormulaEvaluatePhase1.paramSpec("rate", "r", "0.08"))
            case 35:
                return FormulaEvaluatePhase1.specPeriods(n, FormulaEvaluatePhase1.paramSpec("payment", "PMT", "100"),
                                                         FormulaEvaluatePhase1.paramSpec("rate", "r", "0.08"),
                                                         "periods", "10")
            case 36:
                return FormulaEvaluatePhase1.specPeriods(n, FormulaEvaluatePhase1.paramSpec("payment", "PMT", "100"),
                                                         FormulaEvaluatePhase1.paramSpec("rate", "r", "0.08"),
                                                         "periods", "10")
            case 37:
                return FormulaEvaluatePhase1.specPeriods(n, FormulaEvaluatePhase1.paramSpec("payment", "PMT", "100"),
                                                         FormulaEvaluatePhase1.paramSpec("rate", "r", "0.08"),
                                                         "periods", "10")
            case 38:
                return FormulaEvaluatePhase1.specPeriods(n, FormulaEvaluatePhase1.paramSpec("payment", "PMT", "100"),
                                                         FormulaEvaluatePhase1.paramSpec("rate", "r", "0.08"),
                                                         "periods", "10")
            case 39:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("cashFlow", "C", "10"),
                                                  FormulaEvaluatePhase1.paramSpec("rate", "r", "0.05"))
            case 40:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("cashFlow1", "C1", "10"),
                                                  FormulaEvaluatePhase1.paramSpec("rate", "r", "0.10"),
                                                  FormulaEvaluatePhase1.paramSpec("growth", "g", "0.03"))
            case 41:
                return FormulaEvaluatePhase1.specPeriods(n, FormulaEvaluatePhase1.paramSpec("payment", "PMT", "100"),
                                                         FormulaEvaluatePhase1.paramSpec("rate", "r", "0.10"),
                                                         FormulaEvaluatePhase1.paramSpec("growth", "g", "0.03"),
                                                         "periods", "5")
            case 42:
                return FormulaEvaluatePhase1.specPeriods(n, "compoundingPerYear", "12",
                                                         FormulaEvaluatePhase1.paramSpec("apr", "APR", "0.12"))
            case 43:
                return FormulaEvaluatePhase1.specPeriods(n, "compoundingPerYear", "12",
                                                         FormulaEvaluatePhase1.paramSpec("ear", "EAR", "0.1268"))
            case 44:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("presentValue", "PV", "100"),
                                                  FormulaEvaluatePhase1.paramSpec("rate", "r", "0.05"),
                                                  FormulaEvaluatePhase1.paramSpec("time", "t", "5"))
            case 45:
                return FormulaEvaluatePhase1.specPeriods(n, FormulaEvaluatePhase1.paramSpec("couponPerPeriod", "Coupon",
                                                                                            "5"),
                                                         FormulaEvaluatePhase1.paramSpec("faceValue", "Face", "100"),
                                                         FormulaEvaluatePhase1.paramSpec("ytm", "YTM", "0.06"),
                                                         "periods", "10")
            case 46:
                return FormulaEvaluatePhase1.spec(n,
                                                  FormulaEvaluatePhase1.paramSpec("couponRate", "Coupon rate", "0.10"),
                                                  FormulaEvaluatePhase1.paramSpec("faceValue", "Face", "100"))
            case 47:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("annualCoupon", "Annual coupon",
                                                                                     "10"),
                                                  FormulaEvaluatePhase1.paramSpec("bondPrice", "Price", "95"))
            case 48:
                return FormulaEvaluatePhase1.specPeriods(n, FormulaEvaluatePhase1.paramSpec("couponPerPeriod", "Coupon",
                                                                                            "5"),
                                                         FormulaEvaluatePhase1.paramSpec("faceValue", "Face", "100"),
                                                         FormulaEvaluatePhase1.paramSpec("marketPrice", "Price", "95"),
                                                         "periods", "10")
            case 49:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("ytm", "YTM", "0.06"),
                                                  FormulaEvaluatePhase1.paramSpec("currentYield", "Current yield",
                                                                                  "0.05"))
            case 50:
                return FormulaEvaluatePhase1.specFlowsWithPeriod(n, "periods", "10",
                                                                 FormulaEvaluatePhase1.paramSpec("ytm", "YTM", "0.06"),
                                                                 FormulaEvaluatePhase1.paramSpec("couponPerPeriod",
                                                                                                 "Coupon", "5"),
                                                                 FormulaEvaluatePhase1.paramSpec("faceValue", "Face",
                                                                                                 "100"))
            case 51:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("macaulayDuration",
                                                                                     "Macaulay duration", "7"),
                                                  FormulaEvaluatePhase1.paramSpec("ytm", "YTM", "0.06"))
            case 52:
                return FormulaEvaluatePhase1.specFlowsWithPeriod(n, "periods", "10",
                                                                 FormulaEvaluatePhase1.paramSpec("ytm", "YTM", "0.06"),
                                                                 FormulaEvaluatePhase1.paramSpec("couponPerPeriod",
                                                                                                 "Coupon", "5"),
                                                                 FormulaEvaluatePhase1.paramSpec("faceValue", "Face",
                                                                                                 "100"))
            case 53:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("dividend1", "D1", "2"),
                                                  FormulaEvaluatePhase1.paramSpec("requiredReturn", "k", "0.10"),
                                                  FormulaEvaluatePhase1.paramSpec("growth", "g", "0.04"))
            case 54:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("dividend0", "D0", "1.92"),
                                                  FormulaEvaluatePhase1.paramSpec("growth", "g", "0.04"))
            case 55:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("dividend1", "D1", "2"),
                                                  FormulaEvaluatePhase1.paramSpec("price0", "P0", "33.33"))
            case 56:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("growth", "g", "0.04"))
            case 57:
                return FormulaEvaluatePhase1.spec(n,
                                                  FormulaEvaluatePhase1.paramSpec("dividendYield", "Div yield", "0.06"),
                                                  FormulaEvaluatePhase1.paramSpec("capitalGainYield", "Cap gain yield",
                                                                                  "0.04"))
            case 58:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("dividend1", "D1", "2"),
                                                  FormulaEvaluatePhase1.paramSpec("price0", "P0", "33.33"),
                                                  FormulaEvaluatePhase1.paramSpec("growth", "g", "0.04"))
            case 59:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("roe", "ROE", "0.15"),
                                                  FormulaEvaluatePhase1.paramSpec("retentionRatio", "Retention",
                                                                                  "0.60"))
            case 60:
                return FormulaEvaluatePhase1.spec(n,
                                                  FormulaEvaluatePhase1.paramSpec("dividendPayoutRatio", "Payout ratio",
                                                                                  "0.40"))
            case 61:
                return FormulaEvaluatePhase1.spec(n, FormulaEvaluatePhase1.paramSpec("dividends", "Dividends", "20"),
                                                  FormulaEvaluatePhase1.paramSpec("netIncome", "Net income", "50"))
            case 62:
                return FormulaEvaluatePhase1.specFlowsOnly(n, FormulaEvaluatePhase1.paramSpec("rate", "r", "0.10"),
                                                           "-100,30,40,50")
            case 63:
                return FormulaEvaluatePhase1.specFlowsOnly(n, "-100,30,40,50")
            case 64:
                return FormulaEvaluatePhase1.specFlowsPeriods(n, FormulaEvaluatePhase1.paramSpec("financeRate",
                                                                                                 "Finance rate",
                                                                                                 "0.08"),
                                                              FormulaEvaluatePhase1.paramSpec("reinvestRate",
                                                                                              "Reinvest rate", "0.10"),
                                                              "periods", "3", "-100,50,60")
            case 65:
                return FormulaEvaluatePhase1.specFlowsOnly(n, FormulaEvaluatePhase1.paramSpec("rate", "r", "0.10"),
                                                           "-100,30,40,50")
            case 66:
                return FormulaEvaluatePhase1.specFlowsOnly(n, "-100,50,60")
            case 67:
                return FormulaEvaluatePhase1.specFlowsOnly(n, FormulaEvaluatePhase1.paramSpec("rate", "r", "0.10"),
                                                           "-100,50,60")
            case 68:
                return FormulaEvaluatePhase1.specTwoFlows(n, "100,120", "80,90")
            case 69 | 70:
                return FormulaEvaluatePhase1.specPeriods(n, FormulaEvaluatePhase1.paramSpec("npv", "NPV", "50"),
                                                         FormulaEvaluatePhase1.paramSpec("rate", "r", "0.10"),
                                                         "periods", "5")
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

    @staticmethod
    def bondFlows(req: FormulaEvaluateRequest):
        if req.cashFlows is not None and len(req.cashFlows) > 0:
            return req.cashFlows
        params = req.params
        return BondValuationFormulas.couponCashFlows(
            p(params, "couponPerPeriod"),
            p(params, "faceValue"),
            periods(params, "periods"),
        )

    @staticmethod
    def bondPriceForConvexity(req: FormulaEvaluateRequest):
        params = req.params
        explicit = params.get("bondPrice")
        if explicit is not None:
            return explicit
        return BondValuationFormulas.bondPrice(
            p(params, "couponPerPeriod"),
            p(params, "faceValue"),
            p(params, "ytm"),
            periods(params, "periods"),
        )
