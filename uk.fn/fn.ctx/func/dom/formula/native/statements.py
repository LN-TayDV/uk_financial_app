"""Statement / cash-flow identities — numpy (#1–10) + period helpers."""
from __future__ import annotations

from typing import Any, Mapping, Sequence

import numpy as np
import pandas as pd


def statementFrame(
    periods: Sequence[str],
    columns: Mapping[str, Sequence[Any]],
) -> pd.DataFrame:
    data = {"period": list(periods)}
    n = len(periods)
    for key, values in columns.items():
        vals = list(values)
        if len(vals) != n:
            raise ValueError(f"column '{key}' length {len(vals)} != periods {n}")
        data[key] = vals
    return pd.DataFrame(data).set_index("period")


def nwc(currentAssets: float, currentLiabilities: float) -> float:
    """#1"""
    return float(currentAssets - currentLiabilities)


def deltaNwcScalar(endingNwc: float, beginningNwc: float) -> float:
    """#2"""
    return float(endingNwc - beginningNwc)


def ocfLegacy(ebit: float, depreciation: float, taxes: float) -> float:
    """#3"""
    return float(ebit + depreciation - taxes)


def ocfRoss(ebit: float, taxRate: float, depreciation: float) -> float:
    """#4 OCF = EBIT(1−T) + Dep"""
    return float(ebit * (1.0 - taxRate) + depreciation)


def cashFlowFromAssets(ocf: float, netCapitalSpending: float, changeNwc: float) -> float:
    """#5"""
    return float(ocf - netCapitalSpending - changeNwc)


def cashFlowToCreditors(interestPaid: float, netNewBorrowing: float) -> float:
    """#6"""
    return float(interestPaid - netNewBorrowing)


def cashFlowToStockholders(dividends: float, netNewEquityRaised: float) -> float:
    """#7"""
    return float(dividends - netNewEquityRaised)


def netCapitalSpending(endingNfa: float, beginningNfa: float, depreciation: float) -> float:
    """#8"""
    return float(endingNfa - beginningNfa + depreciation)


def taxShield(depreciation: float, taxRate: float) -> float:
    """#9"""
    return float(depreciation * taxRate)


def freeCashFlow(ocf: float, capitalSpending: float, changeNwc: float) -> float:
    """#10"""
    return float(ocf - capitalSpending - changeNwc)


def nwcSeries(
    currentAssets: Sequence[float],
    currentLiabilities: Sequence[float],
) -> np.ndarray:
    return np.asarray(currentAssets, dtype=np.float64) - np.asarray(
        currentLiabilities, dtype=np.float64
    )


def deltaNwc(nwcValues: Sequence[float]) -> np.ndarray:
    arr = np.asarray(nwcValues, dtype=np.float64)
    out = np.empty_like(arr)
    out[0] = np.nan
    out[1:] = np.diff(arr)
    return out


def ocfRossSeries(
    ebit: Sequence[float],
    taxRate: float,
    depreciation: Sequence[float],
    deltaNwcValues: Sequence[float],
) -> np.ndarray:
    e = np.asarray(ebit, dtype=np.float64)
    d = np.asarray(depreciation, dtype=np.float64)
    dn = np.asarray(deltaNwcValues, dtype=np.float64)
    return e * (1.0 - taxRate) + d - dn


def dupontRoe(
    profitMargin: float,
    assetTurnover: float,
    equityMultiplier: float,
) -> float:
    """#30"""
    return float(profitMargin * assetTurnover * equityMultiplier)


def ratioLast(frame: pd.DataFrame, numerator: str, denominator: str) -> float:
    num = frame[numerator].astype(float)
    den = frame[denominator].astype(float)
    ratio = num / den.replace(0.0, pd.NA)
    return float(ratio.dropna().iloc[-1])
