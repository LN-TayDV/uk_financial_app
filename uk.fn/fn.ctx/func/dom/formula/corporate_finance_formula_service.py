"""func.dom.formula.CorporateFinanceFormulaService — FUNC-001 facade."""
from __future__ import annotations

from decimal import Decimal
from typing import Any, Sequence

from func.dom.formula.budgeting.capital_budgeting_formulas import (
    CapitalBudgetingFormulas,
)
from func.dom.formula.capital.cost_of_capital_formulas import CostOfCapitalFormulas
from func.dom.formula.cashflow.cash_flow_management_formulas import (
    CashFlowManagementFormulas,
)
from func.dom.formula.options.options_formulas import OptionsFormulas
from func.dom.formula.risk.value_at_risk_formulas import ValueAtRiskFormulas
from func.dom.formula.stock.stock_valuation_formulas import StockValuationFormulas

CATALOG_MIN = 1
CATALOG_MAX = 450


def _d(x: float | Decimal | int | str) -> Decimal:
    return x if isinstance(x, Decimal) else Decimal(str(x))


def _f(x: Decimal) -> float:
    return float(x)


class CorporateFinanceFormulaService:
    """
    Domain facade for corporate finance formulas (Java CorporateFinanceFormulaService subset).
    Enough surface for FUNC-001 FE: catalog / evaluate / npv / gordon / BSM / Miller-Orr / $VaR.
    Delegates to package *Formulas (not eval.mathlib).
    """

    def catalog(self) -> dict[str, Any]:
        return {
            "min": CATALOG_MIN,
            "max": CATALOG_MAX,
            "convention": "RWJ/BMA textbook",
            "metrics": {
                53: {"name": "Gordon growth", "module": "stock"},
                62: {"name": "NPV", "module": "budgeting"},
                180: {"name": "Miller-Orr spread", "module": "cashflow"},
                200: {"name": "Black-Scholes call", "module": "options"},
                210: {"name": "Dollar VaR", "module": "risk"},
            },
        }

    def gordonGrowth(self, dividend1: float, required_return: float, growth: float) -> float:
        return _f(
            StockValuationFormulas.gordonGrowthPrice(
                _d(dividend1), _d(required_return), _d(growth)
            )
        )

    def npv(self, rate: float, cash_flows: Sequence[float]) -> float:
        return _f(
            CapitalBudgetingFormulas.netPresentValue(_d(rate), [_d(cf) for cf in cash_flows])
        )

    def blackScholesCall(
        self,
        spot: float,
        strike: float,
        risk_free: float,
        time_to_maturity: float,
        volatility: float,
        dividend_yield: float = 0.0,
    ) -> float:
        return _f(
            OptionsFormulas.blackScholesCall(
                _d(spot),
                _d(strike),
                _d(risk_free),
                _d(time_to_maturity),
                _d(volatility),
                _d(dividend_yield),
            )
        )

    def millerOrrSpread(
        self, transaction_cost: float, cash_flow_variance: float, opportunity_cost: float
    ) -> float:
        return _f(
            CashFlowManagementFormulas.millerOrrSpread(
                _d(transaction_cost), _d(cash_flow_variance), _d(opportunity_cost)
            )
        )

    def dollarVar(
        self, portfolio_value: float, mean_return: float, std_dev: float, z_score: float
    ) -> float:
        return _f(
            ValueAtRiskFormulas.dollarValueAtRisk(
                _d(portfolio_value), _d(mean_return), _d(std_dev), _d(z_score)
            )
        )

    def wacc(
        self,
        weight_debt: float,
        cost_debt: float,
        tax_rate: float,
        weight_preferred: float,
        cost_preferred: float,
        weight_equity: float,
        cost_equity: float,
    ) -> float:
        return _f(
            CostOfCapitalFormulas.weightedAverageCostOfCapital(
                _d(weight_debt),
                _d(cost_debt),
                _d(tax_rate),
                _d(weight_preferred),
                _d(cost_preferred),
                _d(weight_equity),
                _d(cost_equity),
            )
        )

    def evaluate(self, body: dict[str, Any]) -> dict[str, Any]:
        """Dispatch to FormulaEvaluateEngine (#1–510); keep thin helpers as fallback."""
        from func.dom.formula.eval.formula_evaluate_engine import (
            FormulaEvaluateEngine,
        )
        from func.dom.formula.eval.formula_evaluate_request import (
            FormulaEvaluateRequest,
        )

        n = int(body.get("formulaNumber") or 62)
        raw_params = body.get("params") or {}
        params = {
            str(k): _d(v)
            for k, v in raw_params.items()
            if not isinstance(v, (list, dict)) and v is not None
        }

        def _flows(key: str) -> list[Decimal] | None:
            src = body.get(key) or raw_params.get(key)
            if not src:
                return None
            return [_d(x) for x in src]

        req = FormulaEvaluateRequest(
            formulaNumber=n,
            params=params,
            cashFlows=_flows("cashFlows"),
            cashFlows2=_flows("cashFlows2"),
            cashFlows3=_flows("cashFlows3"),
        )
        resp = FormulaEvaluateEngine.evaluate(req)
        if resp.supported and resp.result is not None:
            value = _f(resp.result)
            return {
                "formulaNumber": n,
                "phase": resp.phase,
                "supported": True,
                "value": value,
                "result": value,
                "message": resp.message,
                "ok": True,
            }

        # Legacy thin surface (FUNC-001 lab) when engine marks unsupported
        cash_flows = body.get("cashFlows") or raw_params.get("cashFlows") or []
        if n == 53:
            value = self.gordonGrowth(
                float(raw_params["dividend1"]),
                float(raw_params["requiredReturn"]),
                float(raw_params["growth"]),
            )
        elif n == 62:
            value = self.npv(float(raw_params.get("rate", body.get("rate", 0.1))), cash_flows)
        elif n == 180:
            value = self.millerOrrSpread(
                float(raw_params["transactionCost"]),
                float(raw_params["cashFlowVariance"]),
                float(raw_params["opportunityCost"]),
            )
        elif n == 200:
            value = self.blackScholesCall(
                float(raw_params["spot"]),
                float(raw_params["strike"]),
                float(raw_params.get("riskFreeRate", raw_params.get("riskFree", 0.0))),
                float(raw_params["timeToMaturity"]),
                float(raw_params["volatility"]),
                float(raw_params.get("dividendYield") or 0.0),
            )
        elif n == 210:
            value = self.dollarVar(
                float(raw_params["portfolioValue"]),
                float(raw_params["meanReturn"]),
                float(raw_params["stdDev"]),
                float(raw_params["zScore"]),
            )
        else:
            return {
                "formulaNumber": n,
                "phase": resp.phase,
                "supported": False,
                "value": None,
                "result": None,
                "message": resp.message or f"Unsupported #{n}",
                "ok": False,
            }

        return {
            "formulaNumber": n,
            "phase": resp.phase,
            "supported": True,
            "value": value,
            "result": value,
            "message": None,
            "ok": True,
        }


_DEFAULT = CorporateFinanceFormulaService()


def getService() -> CorporateFinanceFormulaService:
    return _DEFAULT
