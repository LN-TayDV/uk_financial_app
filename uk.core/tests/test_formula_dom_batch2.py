"""Smoke tests for formula DOM batch2 packages (options / risk / lease / tax)."""
from __future__ import annotations

from decimal import Decimal

import pathsetup

pathsetup.setup()

from func.dom.formula.finance_math import FinanceMath
from func.dom.formula.lease.ifrs16_lease_formulas import Ifrs16LeaseFormulas
from func.dom.formula.options.options_formulas import OptionsFormulas
from func.dom.formula.risk.value_at_risk_formulas import ValueAtRiskFormulas
from func.dom.formula.tax.corporate_tax_formulas import CorporateTaxFormulas


def test_options_bsm_call_smoke():
    assert hasattr(OptionsFormulas, "blackScholesCall")
    call = OptionsFormulas.blackScholesCall(
        FinanceMath.bd(100),
        FinanceMath.bd(100),
        FinanceMath.bd("0.05"),
        FinanceMath.bd(1),
        FinanceMath.bd("0.2"),
    )
    assert isinstance(call, Decimal)
    assert call > FinanceMath.bd(0)
    # ATM 1y 20% vol ~10.45
    assert abs(float(call) - 10.45) < 0.5


def test_value_at_risk_dollar_smoke():
    var = ValueAtRiskFormulas.dollarValueAtRisk(
        FinanceMath.bd(1_000_000),
        FinanceMath.bd("0.01"),
        FinanceMath.bd("0.02"),
        FinanceMath.bd("1.65"),
    )
    assert isinstance(var, Decimal)
    # quantile = 0.01 - 1.65*0.02 = -0.023 → loss = 23000
    assert abs(float(var) - 23000.0) < 1.0


def test_lease_liability_pv_smoke():
    pv = Ifrs16LeaseFormulas.leaseLiabilityPresentValue(
        FinanceMath.bd("0.05"),
        [FinanceMath.bd(100), FinanceMath.bd(100)],
    )
    assert isinstance(pv, Decimal)
    expected = 100 / 1.05 + 100 / (1.05**2)
    assert abs(float(pv) - expected) < 0.01


def test_tax_nopat_smoke():
    nopat = CorporateTaxFormulas.nopat(FinanceMath.bd(1000), FinanceMath.bd("0.25"))
    assert nopat == FinanceMath.bd(750)
