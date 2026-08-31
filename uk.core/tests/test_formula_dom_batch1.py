"""Smoke tests for fn.ctx formula DOM batch-1 ports (Decimal / Java BigDecimal)."""
from __future__ import annotations

from decimal import Decimal

from func.dom.formula.cashflow import CashFlowManagementFormulas
from func.dom.formula.core import AdditionalCorporateFinanceFormulas
from func.dom.formula.finance_math import D, FinanceMath
from func.dom.formula.ratio import FinancialRatioFormulas
from func.dom.formula.tvm import TimeValueOfMoneyFormulas
from func.dom.formula.working import WorkingCapitalFormulas


def test_finance_math_add_div_compound():
    assert FinanceMath.add(D(1), D(2)) == D(3)
    assert FinanceMath.div(D(10), D(4)) == D("2.5000000000")
    assert FinanceMath.compoundFactor(D("0.10"), 1) == D("1.1")


def test_tvm_future_value_one_period():
    fv = TimeValueOfMoneyFormulas.futureValue(D(100), D("0.10"), 1)
    assert fv == D(110) or abs(float(fv) - 110.0) < 1e-9


def test_cashflow_miller_orr_and_defensive_interval():
    spread = CashFlowManagementFormulas.millerOrrSpread(D(100), D(400), D("0.10"))
    assert abs(float(spread) - 200.8298850246509) < 1e-4

    interval = CashFlowManagementFormulas.defensiveIntervalRatio(D(3650), D(10))
    assert interval == D(365) or abs(float(interval) - 365.0) < 1e-9


def test_fcff_via_additional_core():
    fcff = AdditionalCorporateFinanceFormulas.freeCashFlowToFirm(
        D(100), D("0.30"), D(20), D(5), D(15)
    )
    # NOPAT=70 + Dep20 - ΔNWC5 - Capex15 = 70
    assert abs(float(fcff) - 70.0) < 1e-9


def test_ratio_current_and_working_nwc():
    assert FinancialRatioFormulas.currentRatio(D(100), D(40)) == D("2.5000000000")
    nwc = WorkingCapitalFormulas.netWorkingCapital(D(80), D(30))
    assert nwc == D(50)
