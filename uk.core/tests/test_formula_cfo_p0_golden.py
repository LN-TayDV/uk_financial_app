"""W2 P0 golden: evaluate(#ID) matches native kernel (±epsilon)."""
from __future__ import annotations

from decimal import Decimal

import pytest

from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.native import budgeting as Bud
from func.dom.formula.native import capital
from func.dom.formula.native import ratios
from func.dom.formula.native import stock
from func.dom.formula.native import working_capital as Wc
from func.ws.cfo.cfo_web_service import analyticsNpv


def _bd(v: str | float | int) -> Decimal:
    return Decimal(str(v))


def _eval(
    n: int,
    params: dict[str, Decimal],
    cf: list[Decimal] | None = None,
    cf2: list[Decimal] | None = None,
) -> float:
    resp = FormulaEvaluateEngine.evaluate(FormulaEvaluateRequest(n, params, cf, cf2))
    assert resp.supported is True, f"#{n} unsupported: {resp.message}"
    assert resp.result is not None
    return float(resp.result)


def test_p0_dso_17_and_dpo_19_match_native():
    # #17 ≠ #99 (turnover vs AR/sales×365)
    assert _eval(17, {"receivableTurnover": _bd(10)}) == pytest.approx(
        ratios.daysSalesOutstanding(10.0)
    )
    # #19 ≠ #100
    assert _eval(19, {"payableTurnover": _bd(5)}) == pytest.approx(
        ratios.daysPayableOutstanding(5.0)
    )


def test_p0_roe_25_and_dupont_30_match_native():
    assert _eval(25, {"netIncome": _bd(50), "equity": _bd(400)}) == pytest.approx(
        ratios.returnOnEquity(50.0, 400.0)
    )
    pm, at, em = 0.1, 1.5, 2.0
    assert _eval(
        30,
        {
            "profitMargin": _bd(pm),
            "assetTurnover": _bd(at),
            "equityMultiplier": _bd(em),
        },
    ) == pytest.approx(ratios.returnOnEquityDuPont(pm, at, em))


def test_p0_npv_62_irr_63_mirr_64_match_native():
    cf_f = [-100.0, 60.0, 60.0]
    cf = [_bd(x) for x in cf_f]
    assert _eval(62, {"rate": _bd("0.1")}, cf) == pytest.approx(Bud.npv(0.1, cf_f), abs=1e-9)
    assert _eval(63, {}, cf) == pytest.approx(Bud.irr(cf_f), abs=1e-9)
    assert _eval(63, {}, cf) == pytest.approx(0.1307, abs=0.01)

    mirr_cf_f = [-100.0, 50.0, 60.0]
    mirr_cf = [_bd(x) for x in mirr_cf_f]
    params = {
        "financeRate": _bd("0.08"),
        "reinvestRate": _bd("0.10"),
        "periods": _bd(3),
    }
    assert _eval(64, params, mirr_cf) == pytest.approx(
        Bud.mirr(mirr_cf_f, 0.08, 0.10, 3), abs=1e-9
    )


def test_p0_capm_81_87_wacc_88_hamada_89_90_match_native():
    # #81 ≠ #87 (same CAPM kernel, different catalog IDs)
    capm_p = {
        "riskFree": _bd("0.03"),
        "beta": _bd("1.2"),
        "marketReturn": _bd("0.10"),
    }
    native_capm = capital.capmExpectedReturn(0.03, 1.2, 0.10)
    assert _eval(81, capm_p) == pytest.approx(native_capm)
    assert _eval(87, capm_p) == pytest.approx(native_capm)

    wacc_p = {
        "weightDebt": _bd("0.30"),
        "costDebt": _bd("0.06"),
        "taxRate": _bd("0.25"),
        "weightPreferred": _bd("0.10"),
        "costPreferred": _bd("0.08"),
        "weightEquity": _bd("0.60"),
        "costEquity": _bd("0.12"),
    }
    native_wacc = capital.wacc(0.30, 0.06, 0.25, 0.10, 0.08, 0.60, 0.12)
    assert _eval(88, wacc_p) == pytest.approx(native_wacc)
    # BA freeze 11.15% is insight/VM fixture, not spec-default #88.

    unlev = capital.unleveredBeta(1.4, 0.25, 0.5)
    assert _eval(
        89,
        {
            "leveredBeta": _bd("1.4"),
            "taxRate": _bd("0.25"),
            "debtToEquity": _bd("0.5"),
        },
    ) == pytest.approx(unlev)
    assert _eval(
        90,
        {
            "unleveredBeta": _bd("1.1"),
            "taxRate": _bd("0.25"),
            "debtToEquity": _bd("0.5"),
        },
    ) == pytest.approx(capital.leveredBeta(1.1, 0.25, 0.5))


def test_p0_ccc_97_and_gordon_53_match_native():
    assert _eval(
        97,
        {
            "inventoryPeriod": _bd(50),
            "receivablePeriod": _bd(40),
            "payablePeriod": _bd(30),
        },
    ) == pytest.approx(Wc.cashConversionCycle(50.0, 40.0, 30.0))
    assert _eval(
        53,
        {
            "dividend1": _bd(2),
            "requiredReturn": _bd("0.10"),
            "growth": _bd("0.04"),
        },
    ) == pytest.approx(stock.gordonGrowthPrice(2.0, 0.10, 0.04))


def test_w1_incremental_68_and_first_spot_417_no_eval_math():
    assert _eval(
        68,
        {},
        [_bd(100), _bd(120)],
        [_bd(80), _bd(90)],
    ) == pytest.approx(Bud.incrementalCashFlowTotal([100.0, 120.0], [80.0, 90.0]))
    zeros = [0.05, 0.06, 0.07]
    from func.dom.formula.native import academic as Acad

    assert _eval(417, {}, [_bd(x) for x in zeros]) == pytest.approx(
        Acad.firstBootstrapSpotRate(zeros)
    )


def test_analytics_npv_uses_evaluate_62():
    out = analyticsNpv(None, {"rate": 0.10, "cashFlows": [-100, 60, 60]})
    assert out["formulaNumber"] == 62
    assert "mockCashFlows" not in out
    assert abs(float(out["value"]) - Bud.npv(0.10, [-100.0, 60.0, 60.0])) < 1e-9
    mock = analyticsNpv(None, {})
    assert mock.get("mockCashFlows") is True
    assert mock["formulaNumber"] == 62
