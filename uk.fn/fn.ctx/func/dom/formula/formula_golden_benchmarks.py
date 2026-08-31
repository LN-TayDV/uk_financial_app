"""FormulaGoldenBenchmarks — golden benchmarks (Ross / CFA / Hull).

Port of Java FormulaGoldenBenchmarks.main. Later-batch modules are imported
lazily so this module loads when only batch-1 DOM is present; full main()
requires the complete formula package tree.
"""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.bond.bond_valuation_formulas import BondValuationFormulas
from func.dom.formula.cashflow.cash_flow_management_formulas import (
    CashFlowManagementFormulas,
)
from func.dom.formula.finance_math import FinanceMath
from func.dom.formula.formula_catalog import FormulaCatalog
from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.formula_module import FormulaModule
from func.dom.formula.stock.stock_valuation_formulas import StockValuationFormulas
from func.dom.formula.tvm.time_value_of_money_formulas import TimeValueOfMoneyFormulas


class FormulaGoldenBenchmarks:
    """Golden benchmarks (Ross / CFA / Hull)."""

    TOL = 1e-4

    def __init__(self) -> None:
        raise TypeError("FormulaGoldenBenchmarks is a static utility class")

    @staticmethod
    def main(args: list[str] | None = None) -> None:
        check = FormulaGoldenBenchmarks._check
        bd = FormulaGoldenBenchmarks._bd
        tol = FormulaGoldenBenchmarks.TOL

        check(
            "Gordon growth",
            33.3333,
            float(StockValuationFormulas.gordonGrowthPrice(bd("2"), bd("0.10"), bd("0.04"))),
            tol,
        )
        check(
            "FV compound",
            1259.712,
            float(TimeValueOfMoneyFormulas.futureValue(bd("1000"), bd("0.08"), 3)),
            tol,
        )
        check(
            "Miller-Orr spread",
            200.8298850246509,
            float(CashFlowManagementFormulas.millerOrrSpread(bd("100"), bd("400"), bd("0.10"))),
            tol,
        )

        from func.dom.formula.portfolio.portfolio_management_formulas import (
            PortfolioManagementFormulas,
        )
        from func.dom.formula.risk.value_at_risk_formulas import ValueAtRiskFormulas
        from func.dom.formula.options.options_formulas import OptionsFormulas

        check(
            "Tangency w1",
            0.2692,
            float(
                PortfolioManagementFormulas.tangencyWeightAsset1(
                    bd("0.12"), bd("0.08"), bd("0.02"), bd("0.04"), bd("0.01"), bd("0.005")
                )
            ),
            tol,
        )
        check(
            "Dollar VaR",
            3290.0,
            float(
                ValueAtRiskFormulas.dollarValueAtRisk(
                    bd("100000"), bd("0"), bd("0.02"), bd("1.645")
                )
            ),
            1.0,
        )
        check(
            "BSM call",
            4.76,
            float(
                OptionsFormulas.blackScholesCall(
                    bd("42"), bd("40"), bd("0.10"), bd("0.5"), bd("0.20")
                )
            ),
            0.05,
        )
        bond_price = float(
            BondValuationFormulas.bondPriceSemiannualUs(bd("0.08"), bd("1000"), bd("0.10"), 10)
        )
        if bond_price < 870 or bond_price > 880:
            raise FormulaErrors.benchmarkFailed(
                f"Giá trái phiếu bán niên nằm ngoài khoảng cho phép: {bond_price}"
            )
        if FormulaCatalog.moduleOf(405) != FormulaModule.CAPITAL_STRUCTURE:
            raise FormulaErrors.catalogRoutingFailed(405)
        if FormulaCatalog.moduleOf(413) != FormulaModule.ACADEMIC_FINANCE:
            raise FormulaErrors.catalogRoutingFailed(413)

        from func.dom.formula.academic.academic_finance_formulas import (
            AcademicFinanceFormulas,
        )

        check(
            "Log return BKM",
            0.182321556793952,
            float(AcademicFinanceFormulas.logReturn(bd("1.20"), bd("1.00"))),
            tol,
        )
        check(
            "Fisher exact BMA",
            0.019417,
            float(AcademicFinanceFormulas.fisherExactRealRate(bd("0.05"), bd("0.03"))),
            tol,
        )
        binomial = AcademicFinanceFormulas.binomialEuropeanCallCrr(
            bd("50"), bd("50"), bd("0.05"), bd("0.30"), bd("1.0"), 2
        )
        if float(binomial) < 5 or float(binomial) > 15:
            raise FormulaErrors.benchmarkFailed(f"Binomial CRR nằm ngoài khoảng Hull: {binomial}")
        print("OK Binomial CRR Hull")

        from func.dom.formula.portfolio.efficient_frontier_formulas import (
            EfficientFrontierFormulas,
        )

        cov = [
            [bd("0.04"), bd("0.006"), bd("0.004")],
            [bd("0.006"), bd("0.09"), bd("0.012")],
            [bd("0.004"), bd("0.012"), bd("0.0625")],
        ]
        gmvp = EfficientFrontierFormulas.globalMinimumVarianceWeights(cov)
        weight_sum = FinanceMath.bd(0)
        for w in gmvp:
            weight_sum = FinanceMath.add(weight_sum, w)
        check("GMVP weights sum", 1.0, float(weight_sum), tol)
        if FormulaCatalog.moduleOf(431) != FormulaModule.PORTFOLIO_MANAGEMENT:
            raise FormulaErrors.catalogRoutingFailed(431)

        from func.dom.formula.models.apv_full_formulas import ApvFullFormulas

        apv = ApvFullFormulas.adjustedPresentValueFull(
            bd("0.10"),
            [bd("100"), bd("110")],
            [bd("20"), bd("18")],
            bd("0.30"),
            [bd("0.10"), bd("0.08")],
            [bd("15"), bd("12")],
            bd("0.08"),
        )
        if float(apv) <= 100:
            raise FormulaErrors.benchmarkFailed(
                f"APV đầy đủ phải lớn hơn PV của UFCF đầu tiên: {apv}"
            )
        print("OK APV full BMA")

        from func.dom.formula.options.trinomial_options_formulas import (
            TrinomialOptionsFormulas,
        )

        euro_put = TrinomialOptionsFormulas.trinomialEuropeanPut(
            bd("50"), bd("55"), bd("0.05"), bd("0"), bd("0.30"), bd("1.0"), 40
        )
        amer_put = TrinomialOptionsFormulas.trinomialAmericanPut(
            bd("50"), bd("55"), bd("0.05"), bd("0"), bd("0.30"), bd("1.0"), 40
        )
        if amer_put < euro_put:
            raise FormulaErrors.benchmarkFailed(
                f"Put Mỹ phải >= Put châu Âu: {amer_put} so với {euro_put}"
            )
        print("OK Trinomial American put Hull")

        from func.dom.formula.risk.factor_model_formulas import FactorModelFormulas

        ff6 = FactorModelFormulas.famaFrenchSixFactorWithMomentum(
            bd("0.02"),
            bd("0.06"),
            bd("0.02"),
            bd("0.03"),
            bd("0.01"),
            bd("0.01"),
            bd("0.04"),
            bd("1.0"),
            bd("0.2"),
            bd("0.1"),
            bd("0.05"),
            bd("0.05"),
            bd("0.15"),
        )
        check("FF6 expected return", 0.094, float(ff6), 0.001)
        if FormulaCatalog.moduleOf(452) != FormulaModule.RISK_RETURN:
            raise FormulaErrors.catalogRoutingFailed(452)

        from func.dom.formula.capitalstructure.capital_structure_analysis_formulas import (
            CapitalStructureAnalysisFormulas,
        )
        from func.dom.formula.capitalstructure.capital_structure_scenario_engine import (
            CapitalStructureScenarioEngine,
        )
        from func.dom.formula.capitalstructure.capital_structure_scenario_input import (
            CapitalStructureScenarioInput,
        )
        from func.dom.formula.capitalstructure.financing_plan import FinancingPlan
        from func.dom.formula.scenario.apv_capital_structure_scenario_engine import (
            ApvCapitalStructureScenarioEngine,
        )
        from func.dom.formula.scenario.apv_scenario_overlay import ApvScenarioOverlay
        from func.dom.formula.scenario.finance_scenario_engine import FinanceScenarioEngine
        from func.dom.formula.scenario.portfolio_scenario_engine import (
            PortfolioScenarioEngine,
        )
        from func.dom.formula.scenario.portfolio_scenario_input import (
            PortfolioScenarioInput,
        )

        check(
            "EBIT-EPS indifference RWJ",
            -150.0,
            float(
                CapitalStructureAnalysisFormulas.ebitEpsIndifferencePoint(
                    bd("100"), bd("100"), bd("50"), bd("80")
                )
            ),
            tol,
        )
        check(
            "D/E at 40% leverage",
            0.6667,
            float(CapitalStructureAnalysisFormulas.debtToEquity(bd("400"), bd("600"))),
            tol,
        )
        if FormulaCatalog.moduleOf(465) != FormulaModule.CAPITAL_STRUCTURE:
            raise FormulaErrors.catalogRoutingFailed(465)
        if FormulaCatalog.moduleOf(487) != FormulaModule.CAPITAL_STRUCTURE:
            raise FormulaErrors.catalogRoutingFailed(487)

        cs_input = CapitalStructureScenarioInput.of(
            bd("200"),
            bd("1000"),
            bd("50"),
            None,
            bd("0.06"),
            bd("0.30"),
            bd("0.03"),
            bd("1.0"),
            bd("0.10"),
        )
        baseline_debt = bd("400")
        debt_levels = [bd("0"), bd("200"), bd("400"), bd("600"), bd("800")]
        sweep = CapitalStructureScenarioEngine.debtCapitalScenarios(
            cs_input, baseline_debt, debt_levels
        )
        min_wacc = CapitalStructureScenarioEngine.findMinimumWaccScenario(
            cs_input, baseline_debt, debt_levels
        )
        for scenario in sweep:
            if scenario.wacc() < min_wacc.wacc():
                raise FormulaErrors.benchmarkFailed(
                    "Kịch bản WACC tối thiểu phải là thấp nhất trong sweep."
                )
        print("OK Capital structure debt sweep min WACC at debt=" + str(min_wacc.debt()))

        comparison = CapitalStructureScenarioEngine.compareFinancingPlans(
            bd("400"),
            bd("0.30"),
            FinancingPlan("debt", bd("60"), bd("50"), Decimal(0)),
            FinancingPlan("equity", bd("0"), bd("60"), Decimal(0)),
        )
        check(
            "EBIT-EPS indifference for plans",
            360.0,
            float(comparison.ebitIndifference()),
            tol,
        )
        if comparison.epsPlanA() <= comparison.epsPlanB():
            raise FormulaErrors.benchmarkFailed("Ở EBIT=400, phương án nợ phải có EPS cao hơn.")
        print("OK Financing plan comparison above indifference")

        apv_overlay = ApvScenarioOverlay(
            [bd("100"), bd("110")],
            bd("0.10"),
            bd("0.08"),
            bd("0.15"),
            bd("5"),
        )
        max_apv = ApvCapitalStructureScenarioEngine.findMaximumApvScenario(
            cs_input, baseline_debt, debt_levels, apv_overlay
        )
        if max_apv.apvFull() is None or float(max_apv.apvFull()) <= 0:
            raise FormulaErrors.benchmarkFailed(f"APV đầy đủ phải dương: {max_apv.apvFull()}")
        if FormulaCatalog.moduleOf(493) != FormulaModule.CAPITAL_STRUCTURE:
            raise FormulaErrors.catalogRoutingFailed(493)
        print(f"OK APV max scenario at debt={max_apv.debt()} apv={max_apv.apvFull()}")

        port_cov = [
            [bd("0.04"), bd("0.006")],
            [bd("0.006"), bd("0.09")],
        ]
        port_input = PortfolioScenarioInput(
            [bd("0.6"), bd("0.4")],
            [bd("0.12"), bd("0.08")],
            port_cov,
            [bd("0.20"), bd("0.30")],
            [bd("1.1"), bd("0.8")],
            bd("0.03"),
            bd("1000000"),
            bd("1.645"),
        )
        tangency = PortfolioScenarioEngine.rebalanceToTangency(port_input)
        if len(tangency.rebalanceTrades()) != 2:
            raise FormulaErrors.benchmarkFailed("Cần đúng 2 giao dịch tái cân bằng.")
        if tangency.sharpeRatio() < PortfolioScenarioEngine.evaluateAtWeights(
            port_input, port_input.currentWeights(), 0, "current"
        ).sharpeRatio():
            raise FormulaErrors.benchmarkFailed(
                "Sharpe tiếp tuyến phải >= Sharpe danh mục hiện tại."
            )
        if FormulaCatalog.moduleOf(498) != FormulaModule.PORTFOLIO_MANAGEMENT:
            raise FormulaErrors.catalogRoutingFailed(498)
        print(f"OK Portfolio tangency rebalance Sharpe={tangency.sharpeRatio()}")

        integrated = FinanceScenarioEngine.integratedAnalysis(
            cs_input, baseline_debt, debt_levels, apv_overlay, port_input
        )
        if integrated.maximumApvScenario().apvFull() is None:
            raise FormulaErrors.benchmarkFailed("Phân tích tích hợp thiếu kết quả APV.")
        if FormulaCatalog.moduleOf(506) != FormulaModule.PORTFOLIO_MANAGEMENT:
            raise FormulaErrors.catalogRoutingFailed(506)
        print("OK Integrated finance scenario engine")

        from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
        from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest

        eval11 = FormulaEvaluateEngine.evaluate(
            FormulaEvaluateRequest(
                11,
                {"currentAssets": bd("100"), "currentLiabilities": bd("40")},
                None,
                None,
            )
        )
        if not eval11.supported() or float(eval11.result()) != 2.5:
            raise FormulaErrors.benchmarkFailed("Evaluate #11 (current ratio) không đạt.")
        print(f"OK Formula evaluate engine #11={eval11.result()}")

        eval81 = FormulaEvaluateEngine.evaluate(
            FormulaEvaluateRequest(
                81,
                {"riskFree": bd("0.03"), "beta": bd("1.2"), "marketReturn": bd("0.10")},
                None,
                None,
                None,
            )
        )
        if not eval81.supported() or abs(float(eval81.result()) - 0.114) > 0.001:
            raise FormulaErrors.benchmarkFailed(f"Evaluate #81 (CAPM) không đạt: {eval81.result()}")
        print(f"OK Formula evaluate engine #81 CAPM={eval81.result()}")

        eval206 = FormulaEvaluateEngine.evaluate(
            FormulaEvaluateRequest(
                206,
                {},
                [bd("0.6"), bd("0.4")],
                [bd("1.2"), bd("0.8")],
                None,
            )
        )
        if not eval206.supported() or abs(float(eval206.result()) - 1.04) > 0.001:
            raise FormulaErrors.benchmarkFailed(
                f"Evaluate #206 (portfolio beta) không đạt: {eval206.result()}"
            )
        print(f"OK Formula evaluate engine #206 beta={eval206.result()}")

        eval406 = FormulaEvaluateEngine.evaluate(
            FormulaEvaluateRequest(
                406,
                {"price1": bd("110"), "price0": bd("100")},
                None,
                None,
                None,
            )
        )
        if not eval406.supported() or abs(float(eval406.result()) - 0.0953101798) > 0.001:
            raise FormulaErrors.benchmarkFailed(
                f"Evaluate #406 (log return) không đạt: {eval406.result()}"
            )
        print(f"OK Formula evaluate engine #406 logReturn={eval406.result()}")

        eval456 = FormulaEvaluateEngine.evaluate(
            FormulaEvaluateRequest(
                456,
                {"debt": bd("400"), "equity": bd("600")},
                None,
                None,
                None,
            )
        )
        if not eval456.supported() or abs(float(eval456.result()) - 400.0 / 600.0) > 0.001:
            raise FormulaErrors.benchmarkFailed(
                f"Evaluate #456 (D/E) không đạt: {eval456.result()}"
            )
        print(f"OK Formula evaluate engine #456 debtToEquity={eval456.result()}")

        print("FormulaGoldenBenchmarks: ALL PASSED")

    @staticmethod
    def _check(name: str, expected: float, actual: float, tolerance: float) -> None:
        if abs(expected - actual) > tolerance:
            raise FormulaErrors.benchmarkMismatch(name, expected, actual)
        print(f"OK {name}")

    @staticmethod
    def _bd(v: str) -> Decimal:
        return Decimal(v)


if __name__ == "__main__":
    FormulaGoldenBenchmarks.main()
