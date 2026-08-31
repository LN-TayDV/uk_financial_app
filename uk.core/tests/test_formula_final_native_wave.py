"""Golden: esg / cashflow / valuation / options / additional / academic / risk_return."""
from __future__ import annotations

from decimal import Decimal

import pytest

from func.dom.formula.academic.academic_finance_formulas import (
    AcademicFinanceFormulas,
)
from func.dom.formula.core.additional_corporate_finance_formulas import (
    AdditionalCorporateFinanceFormulas,
)
from func.dom.formula.esg.esg_carbon_formulas import EsgCarbonFormulas
from func.dom.formula.native import academic as Acad
from func.dom.formula.native import additional as Add
from func.dom.formula.native import cashflow_mgmt as Cf
from func.dom.formula.native import esg as Esg
from func.dom.formula.native import options as Opt
from func.dom.formula.native import risk_return as Rr
from func.dom.formula.native import valuation as Val
from func.dom.formula.options.options_formulas import OptionsFormulas
from func.dom.formula.risk.risk_return_formulas import RiskReturnFormulas


def _bd(v) -> Decimal:
    return Decimal(str(v))


def test_esg_and_cashflow_mgmt():
    assert Esg.carbonCost(10, 50) == pytest.approx(500.0)
    npv = Esg.shadowCarbonCostNpv(10, 50, 0.10, 2)
    assert npv == pytest.approx(500 / 1.1 + 500 / 1.21, abs=1e-9)
    assert float(EsgCarbonFormulas.carbonIntensity(_bd(100), _bd(1000))) == pytest.approx(0.1)

    assert Cf.millerOrrSpread(10, 100, 0.05) > 0
    assert Cf.freeCashFlowToFirm(100, 0.25, 20, 5, 30) == pytest.approx(60.0)


def test_valuation_and_additional():
    ev = Val.waccEnterpriseValue(0.10, [100.0, 100.0], 1000.0)
    assert ev == pytest.approx(100 / 1.1 + 100 / 1.21 + 1000 / 1.21, abs=1e-9)
    assert Val.altmanZScorePublic(0.2, 0.1, 0.15, 1.5, 1.2) == pytest.approx(
        1.2 * 0.2 + 1.4 * 0.1 + 3.3 * 0.15 + 0.6 * 1.5 + 1.0 * 1.2, abs=1e-12
    )
    assert Add.enterpriseValue(100, 40, 10) == pytest.approx(130.0)
    assert float(
        AdditionalCorporateFinanceFormulas.nopat(_bd(1000), _bd("0.25"))
    ) == pytest.approx(750.0)


def test_options_bs_and_greeks():
    call = Opt.blackScholesCall(100, 100, 0.05, 1.0, 0.2, 0.0)
    put = Opt.blackScholesPut(100, 100, 0.05, 1.0, 0.2, 0.0)
    assert call > 0 and put > 0
    # put-call parity continuous approx: C - P ≈ S - K e^{-rT}
    parity = call - put
    expected = 100 - 100 * __import__("math").exp(-0.05)
    assert parity == pytest.approx(expected, abs=1e-6)
    assert Opt.callDelta(100, 100, 0.05, 1.0, 0.2, 0.0) == pytest.approx(
        float(OptionsFormulas.callDelta(_bd(100), _bd(100), _bd("0.05"), _bd(1), _bd("0.2"))),
        abs=1e-9,
    )


def test_academic_crr_and_risk_return():
    crr = Acad.binomialEuropeanCallCrr(100, 100, 0.05, 0.2, 1.0, 50)
    assert crr > 0
    facade = AcademicFinanceFormulas.binomialEuropeanCallCrr(
        _bd(100), _bd(100), _bd("0.05"), _bd("0.2"), _bd(1), 50
    )
    assert float(facade) == pytest.approx(crr, abs=1e-6)

    assert Rr.holdingPeriodReturn(110, 100, 2) == pytest.approx(0.12)
    assert Rr.sharpeRatio(0.12, 0.02, 0.20) == pytest.approx(0.5)
    assert float(
        RiskReturnFormulas.beta(_bd("0.04"), _bd("0.05"))
    ) == pytest.approx(0.8)
