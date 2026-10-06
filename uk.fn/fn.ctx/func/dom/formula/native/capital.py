"""Cost of capital / CAPM / WACC — float (#81–90)."""
from __future__ import annotations


def capmExpectedReturn(riskFree: float, beta: float, marketReturn: float) -> float:
    """#81 / #87"""
    return float(riskFree + beta * (marketReturn - riskFree))


def costOfDebt(interest: float, marketValueDebt: float) -> float:
    return float(interest / marketValueDebt)


def afterTaxCostOfDebt(costDebt: float, taxRate: float) -> float:
    return float(costDebt * (1.0 - taxRate))


def costOfPreferred(preferredDividend: float, preferredPrice: float) -> float:
    return float(preferredDividend / preferredPrice)


def costOfEquityDdm(dividend1: float, price0: float, growth: float) -> float:
    return float(dividend1 / price0 + growth)


def wacc(
    weightDebt: float,
    costDebt: float,
    taxRate: float,
    weightPreferred: float,
    costPreferred: float,
    weightEquity: float,
    costEquity: float,
) -> float:
    """#88"""
    return float(
        weightDebt * costDebt * (1.0 - taxRate)
        + weightPreferred * costPreferred
        + weightEquity * costEquity
    )


def unleveredBeta(leveredBeta: float, taxRate: float, debtToEquity: float) -> float:
    factor = 1.0 + (1.0 - taxRate) * debtToEquity
    return float(leveredBeta / factor)


def leveredBeta(unlevered: float, taxRate: float, debtToEquity: float) -> float:
    factor = 1.0 + (1.0 - taxRate) * debtToEquity
    return float(unlevered * factor)


# --- G-07 RESOLUTION: IFRS16 Operating Lease → WACC bridge -------------------

def leaseAdjustedWacc(
    equityValue: float,
    marketValueDebt: float,
    leaseDebtPv: float,
    costEquity: float,
    costDebt: float,
    taxRate: float,
    costPreferred: float,
    weightPreferred: float,
) -> float:
    """
    G-07 RESOLUTION — WACC with operating lease debt included in total debt.

    Formula chain (standard textbook approach):
        totalDebt  = marketValueDebt + leaseDebtPv
        totalCap   = totalDebt + equityValue
        wE         = equityValue / totalCap
        wD_lease   = totalDebt / totalCap
        WACC       = wE * Ke + wD_lease * Kd * (1 - t)

    Note on wacccalc deviation:
        wacccalc uses MV_Debt/(MV_Debt+E) for equity weight even when lease
        is included (sums to ~1.012 instead of 1.0), which inflates WACC by
        ~0.001. This implementation uses standard weights (sum = 1.0).
        For wacccalc-exact: divide WACC by (1 - leaseWeight) or use
        wacccalc's approach explicitly.

    Convention:
        - Lease debt gets the SAME after-tax cost as financial debt (Kd * (1-t))
        - Ke is computed using unlevered beta from industry table
        - Total capital = equity + financial debt + lease debt

    Args:
        equityValue:      Market value of equity (E = shares × price)
        marketValueDebt: Market value of interest-bearing debt
        leaseDebtPv:     IFRS16 PV of lease payments (lease liability)
        costEquity:      Cost of equity (Ke) — pre-computed via CAPM
        costDebt:       Pre-tax cost of debt (Kd)
        taxRate:         Corporate tax rate (decimal, e.g. 0.35)
        costPreferred:   Cost of preferred stock
        weightPreferred: Weight of preferred in capital structure

    Returns:
        Lease-adjusted WACC in decimal (e.g. 0.1014 for 10.14%)

    Verification (wacccalc sample):
        equityValue=90334.71, marketValueDebt=2186.75, leaseDebt=1127.92
        totalDebt=3314.68, totalCap=93649.39
        wE=90334.71/93649.39=0.9646, wD=3314.68/93649.39=0.0354
        WACC=0.9646×0.10429+0.0354×0.035×(1-0.40)=0.10135
        [Note: wacccalc reports 0.10232 due to non-standard weights]
    """
    if equityValue <= 0:
        return 0.0

    total_debt = float(marketValueDebt) + float(leaseDebtPv)
    total_capital = total_debt + float(equityValue)
    if total_capital <= 0:
        return 0.0

    w_equity = float(equityValue) / total_capital
    w_debt_leased = total_debt / total_capital
    after_tax_kd = float(costDebt) * (1.0 - float(taxRate))

    wacc = (
        w_equity * float(costEquity)
        + w_debt_leased * after_tax_kd
        + float(weightPreferred) * float(costPreferred)
    )
    return float(wacc)


def leaseAdjustedCapitalWeights(
    equityValue: float,
    marketValueDebt: float,
    leaseDebtPv: float,
) -> dict[str, float]:
    """
    Returns lease-adjusted capital weights for WACC.

    Returns dict with keys:
        totalDebt, totalCapital, debtWeight, equityWeight,
        leaseWeight, debtWeightInclLease
    """
    total_debt = float(marketValueDebt) + float(leaseDebtPv)
    total_capital = total_debt + float(equityValue)
    if total_capital <= 0:
        return {
            "totalDebt": 0.0,
            "totalCapital": 0.0,
            "debtWeight": 0.0,
            "equityWeight": 0.0,
            "leaseWeight": 0.0,
            "debtWeightInclLease": 0.0,
        }

    return {
        "totalDebt": total_debt,
        "totalCapital": total_capital,
        "debtWeight": float(marketValueDebt) / total_capital,  # old: MV_Debt / (MV_Debt + E)
        "equityWeight": float(equityValue) / total_capital,
        "leaseWeight": float(leaseDebtPv) / total_capital,
        "debtWeightInclLease": total_debt / total_capital,
    }
