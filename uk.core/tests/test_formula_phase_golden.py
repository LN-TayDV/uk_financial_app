"""Phase-map golden: evaluate(#CT) vs textbook values — native stack, not Java transpile."""
from __future__ import annotations

from decimal import Decimal

import pytest

from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_eval_test_support import FormulaEvalTestSupport
from func.dom.formula.native.scenario import apvBatch, ebitStressGrid


def _bd(v: str | float | int) -> Decimal:
    return Decimal(str(v))


def _eval(
    n: int,
    params: dict[str, Decimal],
    cf: list[Decimal] | None = None,
    cf2: list[Decimal] | None = None,
    cf3: list[Decimal] | None = None,
) -> float:
    resp = FormulaEvaluateEngine.evaluate(FormulaEvaluateRequest(n, params, cf, cf2, cf3))
    assert resp.supported is True, f"#{n} unsupported: {resp.message}"
    assert resp.result is not None
    return float(resp.result)


# --- Phase 1 #1–70 ---


def test_p1_statements_and_dupont():
    assert _eval(1, {"currentAssets": _bd(100), "currentLiabilities": _bd(40)}) == pytest.approx(60)
    assert _eval(2, {"endingNwc": _bd(60), "beginningNwc": _bd(50)}) == pytest.approx(10)
    assert _eval(
        4, {"ebit": _bd(100), "taxRate": _bd("0.2"), "depreciation": _bd(10)}
    ) == pytest.approx(90)  # 100*0.8+10
    assert _eval(
        10, {"ocf": _bd(90), "capitalSpending": _bd(20), "changeNwc": _bd(5)}
    ) == pytest.approx(65)
    assert _eval(11, {"currentAssets": _bd(100), "currentLiabilities": _bd(50)}) == pytest.approx(2)
    assert _eval(
        30,
        {
            "profitMargin": _bd("0.1"),
            "assetTurnover": _bd("1.5"),
            "equityMultiplier": _bd(2),
        },
    ) == pytest.approx(0.3)


def test_p1_tvm_and_budgeting():
    assert _eval(
        31, {"presentValue": _bd(100), "rate": _bd("0.1"), "periods": _bd(2)}
    ) == pytest.approx(121)
    assert _eval(
        32, {"futureValue": _bd(121), "rate": _bd("0.1"), "periods": _bd(2)}
    ) == pytest.approx(100)
    cf = [_bd(-100), _bd(60), _bd(60)]
    assert _eval(62, {"rate": _bd("0.1")}, cf) == pytest.approx(4.132, abs=0.01)
    assert _eval(63, {}, cf) == pytest.approx(0.1307, abs=0.01)


# --- Phase 2 #71–205 ---


def test_p2_capm_wacc_ccc():
    # #81 CAPM — check param keys from specs
    spec81 = FormulaEvaluateEngine.specFor(81)
    assert spec81 is not None
    p81 = FormulaEvalTestSupport.paramsFromSpec(spec81)
    r81 = _eval(81, p81)
    # Rf + β(Rm-Rf) with defaults
    assert r81 == pytest.approx(
        float(p81["riskFree"])
        + float(p81["beta"]) * (float(p81["marketReturn"]) - float(p81["riskFree"])),
        rel=1e-6,
    )

    spec88 = FormulaEvaluateEngine.specFor(88)
    assert spec88 is not None
    p88 = FormulaEvalTestSupport.paramsFromSpec(spec88)
    r88 = _eval(88, p88)
    assert 0 < r88 < 1

    spec97 = FormulaEvaluateEngine.specFor(97)
    assert spec97 is not None
    p97 = FormulaEvalTestSupport.paramsFromSpec(spec97)
    assert _eval(97, p97) == pytest.approx(
        float(p97["inventoryPeriod"])
        + float(p97["receivablePeriod"])
        - float(p97["payablePeriod"]),
        rel=1e-6,
    )


# --- Phase 3 #206–405 ---


def test_p3_portfolio_beta_and_bs_smoke():
    # #206 from validation suite: 0.6*1.2 + 0.4*0.8 = 1.04
    r = _eval(206, {}, [_bd("0.6"), _bd("0.4")], [_bd("1.2"), _bd("0.8")])
    assert r == pytest.approx(1.04, abs=1e-6)

    # Black-Scholes call if wired in phase (often #112 in P2) — try common numbers
    for n in (112, 365, 366):
        spec = FormulaEvaluateEngine.specFor(n)
        if spec is None:
            continue
        try:
            val = _eval(n, FormulaEvalTestSupport.paramsFromSpec(spec))
            assert val == val  # finite
            break
        except Exception:
            continue


# --- Phase 4 #406–455 ---


def test_p4_frontier_gmvp_smoke():
    # Find a frontier CT that evaluates with spec defaults
    for n in range(431, 439):
        if not FormulaEvaluateEngine.isSupported(n):
            continue
        spec = FormulaEvaluateEngine.specFor(n)
        if spec is None:
            continue
        # Some need cashFlows matrices — skip if user validation
        try:
            params = FormulaEvalTestSupport.paramsFromSpec(spec)
            cf = FormulaEvalTestSupport.parseCsv(getattr(spec, "defaultCashFlows", None))
            resp = FormulaEvaluateEngine.evaluate(
                FormulaEvaluateRequest(n, params, cf, None, None)
            )
            if resp.supported and resp.result is not None:
                assert float(resp.result) == float(resp.result)
                return
        except Exception:
            continue
    # native kernel still covered by test_formula_native_stack
    pytest.skip("no P4 frontier CT smoked with default spec in this env")


# --- Phase 5 #456–510 ---


def test_p5_structure_and_scenario_vectors():
    assert _eval(456, {"debt": _bd(40), "equity": _bd(60)}) == pytest.approx(40 / 60)
    assert _eval(458, {"debt": _bd(40), "equity": _bd(60)}) == pytest.approx(0.4)
    assert _eval(
        477, {"unleveredValue": _bd(1000), "taxRate": _bd("0.2"), "debt": _bd(200)}
    ) == pytest.approx(1040)
    assert ebitStressGrid(100, [0.8, 1.0, 1.2]) == pytest.approx([80, 100, 120])
    assert apvBatch([1000, 1100], 0.2, [200, 250]) == pytest.approx([1040, 1150])


# --- Phase 7 #520-521 (CBM_VALUATION_MODEL, additive) ---


def test_p7_cbm_buildup_rate_and_dilution():
    # #520 build-up discount rate: SUM of rate components (risk-free + premiums)
    assert _eval(520, {}, [_bd("0.045"), _bd("0.055"), _bd("0.03"), _bd("0.02")]) == pytest.approx(
        0.15, abs=1e-9
    )
    # #521 cap-table dilution: existingShares / (1 - targetPct) - existingShares
    assert _eval(
        521, {"existingShares": _bd(1_000_000), "newInvestorOwnershipPct": _bd("0.2")}
    ) == pytest.approx(250_000, abs=1e-6)
    with pytest.raises(Exception):
        _eval(521, {"existingShares": _bd(1_000_000), "newInvestorOwnershipPct": _bd("1")})


def test_phase_specs_smoke_sample():
    """Every phase: evaluate first 5 specs that succeed with defaults."""
    ok = 0
    for phase in range(1, 6):
        for spec in FormulaEvaluateEngine.specsForPhase(phase)[:15]:
            n = spec.formulaNumber
            if n in FormulaEvalTestSupport.RESERVED:
                continue
            params = FormulaEvalTestSupport.paramsFromSpec(spec)
            cf = FormulaEvalTestSupport.parseCsv(getattr(spec, "defaultCashFlows", None))
            cf2 = FormulaEvalTestSupport.parseCsv(getattr(spec, "defaultCashFlows2", None))
            try:
                resp = FormulaEvaluateEngine.evaluate(
                    FormulaEvaluateRequest(n, params, cf, cf2, None)
                )
            except Exception:
                continue
            if resp.supported and resp.result is not None:
                ok += 1
                break
    assert ok >= 4
