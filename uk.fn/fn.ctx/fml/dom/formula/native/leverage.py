"""Capital structure / leverage kernels — numpy (#91–96, #394–405)."""
from __future__ import annotations


def degreeOfOperatingLeverage(
    percentChangeEbit: float, percentChangeSales: float
) -> float:
    return float(percentChangeEbit / percentChangeSales)


def degreeOfFinancialLeverage(
    percentChangeEps: float, percentChangeEbit: float
) -> float:
    return float(percentChangeEps / percentChangeEbit)


def degreeOfTotalLeverage(dol: float, dfl: float) -> float:
    return float(dol * dfl)


def earningsPerShare(
    netIncome: float, preferredDividends: float, sharesOutstanding: float
) -> float:
    return float((netIncome - preferredDividends) / sharesOutstanding)


def interestTaxShield(debt: float, taxRate: float) -> float:
    return float(debt * taxRate)


def presentValueTaxShield(taxRate: float, debt: float) -> float:
    return float(taxRate * debt)


def degreeOfOperatingLeverageAtPoint(
    contributionMarginTotal: float, ebit: float
) -> float:
    return float(contributionMarginTotal / ebit)


def degreeOfFinancialLeverageAtPoint(ebit: float, interest: float) -> float:
    return float(ebit / (ebit - interest))


def breakevenRevenue(fixedCost: float, variableCostRatio: float) -> float:
    return float(fixedCost / (1.0 - variableCostRatio))


def debtToEbitda(totalDebt: float, ebitda: float) -> float:
    return float(totalDebt / ebitda)


def netDebtToEbitda(netDebt: float, ebitda: float) -> float:
    return float(netDebt / ebitda)


def debtServiceCoverageRatio(
    ebitda: float, capex: float, interestPlusPrincipal: float
) -> float:
    return float((ebitda - capex) / interestPlusPrincipal)


def fixedChargeCoverageRatio(ebit: float, fixedCharges: float, interest: float) -> float:
    return float((ebit + fixedCharges) / (fixedCharges + interest))


def financialLeverage(totalAssets: float, equity: float) -> float:
    return float(totalAssets / equity)


def interestCoverageRatio(ebit: float, interest: float) -> float:
    return float(ebit / interest)


def combinedLeverageAtPoint(
    contributionMarginTotal: float, ebit: float, interest: float
) -> float:
    dol = degreeOfOperatingLeverageAtPoint(contributionMarginTotal, ebit)
    dfl = degreeOfFinancialLeverageAtPoint(ebit, interest)
    return degreeOfTotalLeverage(dol, dfl)


def epsWithDebt(ebit: float, interest: float, taxRate: float, shares: float) -> float:
    ni = (ebit - interest) * (1.0 - taxRate)
    return float(ni / shares)


def epsWithoutDebt(ebit: float, taxRate: float, shares: float) -> float:
    return float(ebit * (1.0 - taxRate) / shares)


# --- Synthetic Rating Lookup Tables -------------------------------------------

# Type 1: Large financial service firms (capstruo "Default Spreads", rows 15-29)
# Note: capstruo uses "type=1" for large financial. A+ at ICR=2.276, spread=0.0085.
_SYNTHETIC_RATING_LARGE_FIN = [
    (0.05,   "D",   0.12),
    (0.10,   "C",   0.105),
    (0.20,   "CC",  0.095),
    (0.30,   "CCC", 0.0875),
    (0.40,   "B-",  0.0725),
    (0.50,   "B",   0.065),
    (0.60,   "B+",  0.055),
    (0.75,   "BB",  0.04),
    (0.90,   "BB+", 0.03),
    (1.20,   "BBB", 0.02),
    (1.50,   "A-",  0.013),
    (2.00,   "A",   0.01),
    (2.50,   "A+",  0.0085),
    (3.00,   "AA",  0.007),
    (100000,  "AAA", 0.004),
]

# Type 2: Smaller and riskier financial service firms (capstruo "Default Spreads", rows 34-48)
_SYNTHETIC_RATING_SMALL_FIN = [
    (0.05,   "D",   0.12),
    (0.10,   "C",   0.105),
    (0.20,   "CC",  0.095),
    (0.30,   "CCC", 0.0875),
    (0.40,   "B-",  0.0725),
    (0.55,   "B",   0.065),
    (0.70,   "B+",  0.055),
    (1.00,   "BB",  0.04),
    (1.20,   "BB+", 0.03),
    (1.50,   "BBB", 0.02),
    (2.00,   "A-",  0.013),
    (2.50,   "A",   0.01),
    (3.00,   "A+",  0.0085),
    (3.50,   "AA",  0.007),
    (100000,  "AAA", 0.004),
]

# Type 3: Large manufacturing / non-financial firms (wacccalc "Synthetic rating", rows 18-34)
_SYNTHETIC_RATING_LARGE_MFG = [
    (0.20,   "D2/D",    0.12),
    (0.65,   "Caa/CCC", 0.10),
    (0.80,   "Ca2/CC",  0.08),
    (1.25,   "C2/C",    0.07),
    (1.50,   "B3/B-",   0.06),
    (1.75,   "B2/B",    0.05),
    (2.00,   "B1/B+",   0.04),
    (2.25,   "Ba2/BB",  0.0325),
    (2.50,   "Ba1/BB+", 0.0275),
    (3.00,   "Baa2/BBB",0.0175),
    (4.25,   "A3/A-",   0.012),
    (5.50,   "A2/A",    0.01),
    (6.50,   "A1/A+",   0.009),
    (8.50,   "Aa2/AA",  0.007),
    (100000,  "Aaa/AAA", 0.004),
]

# Type 4: Smaller and riskier non-financial firms (wacccalc "Synthetic rating", rows 38-53)
_SYNTHETIC_RATING_SMALL_RISKY = [
    (0.50,   "D2/D",    0.12),
    (0.80,   "Caa/CCC", 0.10),
    (1.25,   "Ca2/CC",  0.08),
    (1.50,   "C2/C",    0.07),
    (2.00,   "B3/B-",   0.06),
    (2.50,   "B2/B",    0.05),
    (3.00,   "B1/B+",   0.04),
    (3.50,   "Ba2/BB",  0.0325),
    (4.00,   "Ba1/BB+", 0.0275),
    (4.50,   "Baa2/BBB",0.0175),
    (6.00,   "A3/A-",   0.012),
    (7.50,   "A2/A",    0.01),
    (9.50,   "A1/A+",   0.009),
    (12.50,  "Aa2/AA",  0.007),
    (100000,  "Aaa/AAA", 0.004),
]

_SYNTHETIC_RATING_TABLES = {
    1: _SYNTHETIC_RATING_LARGE_FIN,
    2: _SYNTHETIC_RATING_SMALL_FIN,
    3: _SYNTHETIC_RATING_LARGE_MFG,
    4: _SYNTHETIC_RATING_SMALL_RISKY,
}


def syntheticRatingLookup(icr: float, firmType: int) -> tuple[str, float]:
    """
    G-06 RESOLUTION — Synthetic rating from interest coverage ratio.

    Args:
        icr: Interest Coverage Ratio = EBIT / Interest Expense
        firmType: 1=large fin (capstruo), 2=small fin (capstruo),
                  3=large mfg (wacccalc), 4=small/risky mfg (wacccalc)

    Returns:
        (rating, defaultSpread) — e.g. ("Baa2/BBB", 0.0175)

    Source: Damodaran wacccalc.xlsx "Synthetic rating" + capstruo.xlsx "Default Spreads"

    Convention:
        - Band upper bound is inclusive (icr <= icr_lte)
        - For negative ICR (firm losing money): maps to lowest rating (D/D2)
        - Types 3-4 use Moody's/S&P hybrid notation (e.g. "Baa2/BBB")
        - Types 1-2 use primarily S&P notation (e.g. "BBB")
    """
    table = _SYNTHETIC_RATING_TABLES.get(firmType, _SYNTHETIC_RATING_LARGE_MFG)
    for icr_max, rating, spread in table:
        if icr <= icr_max:
            return rating, float(spread)
    # Fallback: best rating if ICR is extremely high
    return table[-1][1], float(table[-1][2])


def costOfDebtFromRating(
    icr: float, firmType: int, riskFreeRate: float
) -> float:
    """
    G-06 RESOLUTION — Cost of debt from synthetic rating.

    Kd = Rf + Default_Spread(icr, firmType)

    Args:
        icr: Interest Coverage Ratio = EBIT / Interest Expense
        firmType: 1-4 (see syntheticRatingLookup)
        riskFreeRate: Risk-free rate (Rf) in decimal, e.g. 0.04 for 4%

    Returns:
        Pre-tax cost of debt (Kd) in decimal

    Convention:
        - Default spread is ADDED to Rf (not multiplied)
        - Spread represents credit risk premium above risk-free
    """
    _, spread = syntheticRatingLookup(icr, firmType)
    return float(riskFreeRate + spread)
