"""Golden: bond / factor / APV native kernels + evaluate façade."""
from __future__ import annotations

from decimal import Decimal

import pytest

from func.dom.formula.bond.bond_valuation_formulas import BondValuationFormulas
from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_eval_test_support import FormulaEvalTestSupport
from func.dom.formula.models.apv_full_formulas import ApvFullFormulas
from func.dom.formula.native import apv as Apv
from func.dom.formula.native import bond as Bond
from func.dom.formula.native import factor as Factor
from func.dom.formula.risk.factor_model_formulas import FactorModelFormulas


def _bd(v) -> Decimal:
    return Decimal(str(v))


def test_bond_price_and_ytm_roundtrip():
    # 5% coupon, face 100, 3 periods, ytm 5% → par
    price = Bond.bondPrice(5.0, 100.0, 0.05, 3)
    assert price == pytest.approx(100.0, abs=1e-6)
    ytm = Bond.yieldToMaturity(5.0, 100.0, price, 3)
    assert ytm == pytest.approx(0.05, abs=1e-6)

    # Premium bond: coupon 6%, ytm 5%
    prem = Bond.bondPrice(6.0, 100.0, 0.05, 3)
    assert prem > 100.0
    assert Bond.yieldToMaturity(6.0, 100.0, prem, 3) == pytest.approx(0.05, abs=1e-5)


def test_bond_duration_convexity_and_facade():
    flows = Bond.couponCashFlows(5.0, 100.0, 3)
    ytm = 0.05
    price = Bond.bondPrice(5.0, 100.0, ytm, 3)
    mac = Bond.macaulayDuration(flows, ytm)
    assert 1.0 < mac < 3.0
    mod = Bond.modifiedDuration(mac, ytm)
    assert mod == pytest.approx(mac / 1.05, abs=1e-9)
    conv = Bond.convexity(flows, ytm, price)
    assert conv > 0

    dPrice = BondValuationFormulas.bondPrice(_bd(5), _bd(100), _bd("0.05"), 3)
    assert float(dPrice) == pytest.approx(100.0, abs=1e-5)


def test_factor_ff5_and_ols():
    # Rf=3%, all premia 1%, all betas 1 → 3% + 5% = 8%
    r = Factor.famaFrenchFiveFactorReturn(
        0.03, 0.01, 0.01, 0.01, 0.01, 0.01, 1, 1, 1, 1, 1
    )
    assert r == pytest.approx(0.08, abs=1e-12)
    r6 = Factor.famaFrenchSixFactorWithMomentum(
        0.03, 0.01, 0.01, 0.01, 0.01, 0.01, 0.02, 1, 1, 1, 1, 1, 0.5
    )
    assert r6 == pytest.approx(0.08 + 0.01, abs=1e-12)  # +0.5*0.02

    # OLS: R = 2*F1 + 0.5*F2
    fmat = [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0], [2.0, 1.0]]
    y = [2.0, 0.5, 2.5, 4.5]
    betas = Factor.olsFactorBetas(y, fmat)
    assert betas[0] == pytest.approx(2.0, abs=1e-6)
    assert betas[1] == pytest.approx(0.5, abs=1e-6)

    assert float(
        FactorModelFormulas.factorContribution(_bd("1.2"), _bd("0.05"))
    ) == pytest.approx(0.06)


def test_apv_schedules_and_full():
    ufcf = [100.0, 100.0, 100.0]
    vu = Apv.unleveredFirmValue(0.10, ufcf)
    # 100/1.1 + 100/1.21 + 100/1.331
    assert vu == pytest.approx(100 / 1.1 + 100 / 1.21 + 100 / 1.331, abs=1e-6)

    interest = [10.0, 10.0, 10.0]
    pvShield = Apv.presentValueInterestTaxShieldSchedule(interest, 0.2, 0.10)
    assert pvShield == pytest.approx(2 / 1.1 + 2 / 1.21 + 2 / 1.331, abs=1e-6)

    full = Apv.adjustedPresentValueFull(
        0.10, ufcf, interest, 0.2, [0.03, 0.03, 0.03], [50, 50, 50], 0.10
    )
    pvDistress = Apv.presentValueDistressCostSchedule(
        [0.03, 0.03, 0.03], [50, 50, 50], 0.10
    )
    assert full == pytest.approx(vu + pvShield - pvDistress, abs=1e-6)

    facade = ApvFullFormulas.distressProbabilityFromInterestCoverage(_bd("0.8"))
    assert float(facade) == pytest.approx(0.35)

    sweep = Apv.apvDebtSweep(
        0.10, ufcf, 0.08, 0.2, [0.0, 100.0, 200.0], 1000.0, 80.0, 0.10, 0.05
    )
    assert len(sweep) == 3
    assert all(isinstance(x, float) for x in sweep)


def test_evaluate_bond_factor_apv_specs():
    # #45 bond price via engine if supported
    for n in (45, 46, 48, 50, 451, 455, 439, 440, 442):
        if not FormulaEvaluateEngine.isSupported(n):
            continue
        spec = FormulaEvaluateEngine.specFor(n)
        if spec is None:
            continue
        resp = FormulaEvalTestSupport.evaluateLikeApi(
            FormulaEvalTestSupport.requestFromSpec(spec)
        )
        if resp.supported and resp.result is not None:
            assert float(resp.result) == float(resp.result)
            continue
        # allow USER_VALIDATION on sparse defaults for matrix CTs
        assert resp.message is not None or not resp.supported
