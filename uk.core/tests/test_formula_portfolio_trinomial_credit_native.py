"""Golden: portfolio / trinomial / Monte Carlo / credit native kernels + façades."""
from __future__ import annotations

from decimal import Decimal

import pytest

from func.dom.formula.credit.credit_risk_formulas import CreditRiskFormulas
from func.dom.formula.native import credit as Credit
from func.dom.formula.native import monte_carlo as Mc
from func.dom.formula.native import portfolio as Port
from func.dom.formula.native import trinomial as Tri
from func.dom.formula.options.trinomial_options_formulas import (
    TrinomialOptionsFormulas,
)
from func.dom.formula.portfolio.portfolio_management_formulas import (
    PortfolioManagementFormulas,
)
from func.dom.formula.simulation.monte_carlo_simulation_formulas import (
    MonteCarloSimulationFormulas,
)


def _bd(v) -> Decimal:
    return Decimal(str(v))


def test_portfolio_beta_hhi_var_and_facade():
    beta = Port.portfolioBeta([0.6, 0.4], [1.2, 0.8])
    assert beta == pytest.approx(1.04, abs=1e-12)
    assert Port.herfindahlIndex([0.5, 0.5]) == pytest.approx(0.5, abs=1e-12)
    assert Port.effectiveNumberOfBets(0.5) == pytest.approx(2.0, abs=1e-12)

    var = Port.portfolioValueAtRisk(1_000_000, 0.01, 0.02, 1.65)
    # quantile = 0.01 - 1.65*0.02 = -0.023 → loss = 23000
    assert var == pytest.approx(23000.0, abs=1e-6)

    assert float(
        PortfolioManagementFormulas.portfolioBeta([_bd("0.6"), _bd("0.4")], [_bd("1.2"), _bd("0.8")])
    ) == pytest.approx(1.04, abs=1e-9)


def test_trinomial_european_vs_american_and_dx():
    dx = Tri.trinomialDx(0.2, 0.25)
    assert dx == pytest.approx(0.2 * (3 * 0.25) ** 0.5, abs=1e-12)

    kwargs = dict(
        spot=100.0,
        strike=100.0,
        riskFreeRate=0.05,
        dividendYield=0.0,
        volatility=0.2,
        timeToMaturity=1.0,
        steps=20,
    )
    euroCall = Tri.trinomialEuropeanCall(**kwargs)
    amerCall = Tri.trinomialAmericanCall(**kwargs)
    euroPut = Tri.trinomialEuropeanPut(**kwargs)
    amerPut = Tri.trinomialAmericanPut(**kwargs)

    assert euroCall > 0
    assert amerCall >= euroCall - 1e-9
    assert amerPut >= euroPut - 1e-9
    assert Tri.earlyExercisePremium(amerPut, euroPut) >= -1e-9

    facade = TrinomialOptionsFormulas.trinomialEuropeanCall(
        _bd(100), _bd(100), _bd("0.05"), _bd(0), _bd("0.2"), _bd(1), 20
    )
    assert float(facade) == pytest.approx(euroCall, abs=1e-6)


def test_monte_carlo_var_es_and_gbm():
    gbm = Mc.geometricBrownianTerminalPrice(100.0, 0.05, 0.2, 1.0, 0.0)
    assert gbm == pytest.approx(100.0 * __import__("math").exp(0.05 - 0.5 * 0.04), abs=1e-9)

    var = Mc.monteCarloValueAtRisk(1_000_000, 0.0, 0.2, 1.0, 0.95, 5_000, 42)
    es = Mc.monteCarloExpectedShortfall(1_000_000, 0.0, 0.2, 1.0, 0.95, 5_000, 42)
    assert var > 0
    assert es >= var - 1e-6

    facade = MonteCarloSimulationFormulas.monteCarloValueAtRisk(
        _bd(1_000_000), _bd(0), _bd("0.2"), _bd(1), 0.95, 5_000, 42
    )
    assert float(facade) == pytest.approx(var, abs=1e-6)


def test_credit_altman_merton_el():
    z = Credit.altmanZScorePrivate(0.2, 0.1, 0.15, 1.5, 1.2)
    # 0.717*0.2 + 0.847*0.1 + 3.107*0.15 + 0.420*1.5 + 0.998*1.2
    expected = 0.717 * 0.2 + 0.847 * 0.1 + 3.107 * 0.15 + 0.420 * 1.5 + 0.998 * 1.2
    assert z == pytest.approx(expected, abs=1e-12)
    assert Credit.isDistressZone(1.5) is True
    assert Credit.isDistressZone(2.5) is False

    dd = Credit.mertonDistanceToDefault(120.0, 100.0, 0.25, 0.03, 1.0)
    assert dd > 0
    pd = Credit.mertonDefaultProbability(dd)
    assert 0.0 < pd < 0.5
    assert Credit.expectedLoss(0.02, 0.45, 1_000_000) == pytest.approx(9000.0, abs=1e-9)

    assert float(
        CreditRiskFormulas.expectedLoss(_bd("0.02"), _bd("0.45"), _bd(1_000_000))
    ) == pytest.approx(9000.0, abs=1e-6)
