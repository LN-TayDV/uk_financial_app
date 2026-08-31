"""FormulaEvalFlowDefaults — Java port."""
from __future__ import annotations


class FormulaEvalFlowDefaults:
    NPV = "-100,30,40,50"
    PROBABILITIES = "0.25,0.25,0.25,0.25"
    RETURNS = "0.10,0.12,0.08,0.14"
    MARKET_RETURNS = "0.08,0.10,0.06,0.12"
    WEIGHTS_TWO = "0.6,0.4"
    BETAS_TWO = "1.2,0.8"
    RETURNS_TWO = "0.10,0.12"
    STDDEV_TWO = "0.18,0.12"
    WEIGHTS_THREE = "0.5,0.3,0.2"
    COUPONS_THREE = "0.05,0.06,0.04"
    MATURITIES_THREE = "2,5,7"
    REGRESSION_X = "1,2,3,4"
    REGRESSION_Y = "2.1,3.2,3.8,4.5"
    FACTOR_BETAS_TWO = "0.6,0.4"
    FACTOR_PREMIUMS_TWO = "0.04,0.02"
    SENSITIVITIES_TWO = "100000,50000"
    SHOCKS_TWO = "-0.02,0.01"
    POSITIVE_GROSS_RETURNS = "1.10,1.12,1.08,1.14"
    ZERO_COUPON_YIELDS = "0.05,0.06,0.07"
    EXPECTED_RETURNS_TWO = "0.08,0.12"
    DEBT_SWEEP_TWO = "400,600"
    EBIT_STRESS_THREE = "150,200,250"
    RETURN_SHOCKS_TWO = "-0.02,0.01"
    RETURN_SHOCKS_THREE = "-0.02,0.00,0.01"
    TARGET_RETURNS_TWO = "0.08,0.12"
    INCREMENTAL_WITH = "100,120"
    INCREMENTAL_WITHOUT = "80,90"

    @staticmethod
    def defaultCashFlows(
        requiresCashFlows: bool, requiresCashFlows2: bool, requiresCashFlows3: bool
    ) -> str:
        if not requiresCashFlows:
            return ""
        if requiresCashFlows2 or requiresCashFlows3:
            return FormulaEvalFlowDefaults.PROBABILITIES
        return FormulaEvalFlowDefaults.NPV

    @staticmethod
    def defaultCashFlows2(requiresCashFlows2: bool) -> str:
        return FormulaEvalFlowDefaults.RETURNS if requiresCashFlows2 else ""

    @staticmethod
    def defaultCashFlows3(requiresCashFlows3: bool) -> str:
        return FormulaEvalFlowDefaults.MARKET_RETURNS if requiresCashFlows3 else ""
