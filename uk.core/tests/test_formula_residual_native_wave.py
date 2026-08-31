"""Golden: banking / intl / structured / stock / leverage / lease / tax / frontier."""
from __future__ import annotations

from decimal import Decimal

import pytest

from func.dom.formula.banking.banking_metrics_formulas import BankingMetricsFormulas
from func.dom.formula.international.international_finance_formulas import (
    InternationalFinanceFormulas,
)
from func.dom.formula.lease.ifrs16_lease_formulas import Ifrs16LeaseFormulas
from func.dom.formula.leverage.capital_structure_formulas import (
    CapitalStructureFormulas,
)
from func.dom.formula.native import banking as Bank
from func.dom.formula.native import frontier as Fron
from func.dom.formula.native import international as Intl
from func.dom.formula.native import lease as Lease
from func.dom.formula.native import leverage as Lev
from func.dom.formula.native import stock as Stock
from func.dom.formula.native import structured as Struct
from func.dom.formula.native import tax as Tax
from func.dom.formula.portfolio.efficient_frontier_formulas import (
    EfficientFrontierFormulas,
)
from func.dom.formula.stock.stock_valuation_formulas import StockValuationFormulas
from func.dom.formula.structured.structured_product_formulas import (
    StructuredProductFormulas,
)
from func.dom.formula.tax.corporate_tax_formulas import CorporateTaxFormulas


def _bd(v) -> Decimal:
    return Decimal(str(v))


def test_banking_lcr_basel_cap():
    # outflows 100, inflows 100 → capped to 75 → net = 25; HQLA 50 → LCR = 2
    assert Bank.netCashOutflows30Day(100, 100) == pytest.approx(25.0)
    assert Bank.liquidityCoverageRatioBasel(50, 100, 100) == pytest.approx(2.0)
    assert float(
        BankingMetricsFormulas.cet1Ratio(_bd(10), _bd(100))
    ) == pytest.approx(0.1)


def test_international_irp_and_taylor():
    f = Intl.interestRateParityForward(100, 0.05, 0.02)
    assert f == pytest.approx(100 * 1.05 / 1.02, abs=1e-12)
    tr = Intl.taylorRuleTargetRate(0.02, 0.03, 0.02, 0.01)
    assert tr == pytest.approx(0.02 + 0.03 + 0.5 * 0.01 + 0.5 * 0.01, abs=1e-12)
    assert float(
        InternationalFinanceFormulas.crossRate(_bd("1.1"), _bd("1.2"))
    ) == pytest.approx(1.32)


def test_structured_wac_and_cpr():
    wac = Struct.weightedAverageCoupon([100, 300], [0.04, 0.06])
    assert wac == pytest.approx((100 * 0.04 + 300 * 0.06) / 400, abs=1e-12)
    cpr = Struct.cprFromSingleMonthlyMortality(0.01)
    assert cpr == pytest.approx(1 - (0.99**12), abs=1e-12)
    assert float(
        StructuredProductFormulas.poolFactor(_bd(80), _bd(100))
    ) == pytest.approx(0.8)


def test_stock_gordon_and_residual():
    p = Stock.gordonGrowthPrice(2.0, 0.10, 0.04)
    assert p == pytest.approx(2 / 0.06, abs=1e-12)
    ri = Stock.residualIncomeEquityValue(100.0, 0.10, [10.0, 10.0])
    assert ri == pytest.approx(100 + 10 / 1.1 + 10 / 1.21, abs=1e-9)
    assert float(
        StockValuationFormulas.gordonGrowthPrice(_bd(2), _bd("0.10"), _bd("0.04"))
    ) == pytest.approx(p, abs=1e-9)


def test_leverage_and_tax():
    assert Lev.degreeOfTotalLeverage(2.0, 1.5) == pytest.approx(3.0)
    assert Lev.epsWithDebt(100, 20, 0.25, 10) == pytest.approx(6.0)
    assert Tax.nopat(1000, 0.25) == pytest.approx(750.0)
    assert Tax.afterTaxSalvageValue(120, 100, 0.2) == pytest.approx(116.0)
    assert float(CorporateTaxFormulas.nopat(_bd(1000), _bd("0.25"))) == pytest.approx(750)
    assert float(
        CapitalStructureFormulas.interestCoverageRatio(_bd(100), _bd(25))
    ) == pytest.approx(4.0)


def test_lease_schedule_and_pv():
    payments = [10.0, 10.0, 10.0]
    pv = Lease.leaseLiabilityPresentValue(0.05, payments)
    assert pv == pytest.approx(10 / 1.05 + 10 / 1.1025 + 10 / 1.157625, abs=1e-9)
    sched = Lease.buildAmortizationSchedule(pv, 100.0, 0.05, payments)
    assert len(sched) == 3
    assert sched[0].depreciationExpense == pytest.approx(100 / 3, abs=1e-12)
    interest = Lease.totalInterestExpense([p.interestExpense for p in sched])
    facade = Ifrs16LeaseFormulas.buildAmortizationSchedule(
        _bd(pv), _bd(100), _bd("0.05"), [_bd(10)] * 3
    )
    assert float(Ifrs16LeaseFormulas.totalInterestExpense(facade)) == pytest.approx(
        interest, abs=1e-6
    )


def test_frontier_gmvp_two_asset():
    # Equal variance uncorrelated → equal weights
    cov = [[0.04, 0.0], [0.0, 0.04]]
    w = Fron.globalMinimumVarianceWeights(cov)
    assert w[0] == pytest.approx(0.5, abs=1e-9)
    assert w[1] == pytest.approx(0.5, abs=1e-9)
    mu = [0.10, 0.12]
    var = Fron.portfolioVariance(w, cov)
    assert var == pytest.approx(0.02, abs=1e-9)

    closed = EfficientFrontierFormulas.globalMinimumVarianceWeights(
        [[_bd("0.04"), _bd(0)], [_bd(0), _bd("0.04")]]
    )
    assert float(closed[0]) == pytest.approx(0.5, abs=1e-8)
