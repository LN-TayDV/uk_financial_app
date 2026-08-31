"""Credit risk kernels — numpy / scipy.norm (#256–265)."""
from __future__ import annotations

import numpy as np

from func.dom.formula.native.distributions import normCdf


def altmanZScorePrivate(
    workingCapitalToAssets: float,
    retainedEarningsToAssets: float,
    ebitToAssets: float,
    bookEquityToLiabilities: float,
    salesToAssets: float,
) -> float:
    """#256 Z''"""
    x = np.asarray(
        [
            workingCapitalToAssets,
            retainedEarningsToAssets,
            ebitToAssets,
            bookEquityToLiabilities,
            salesToAssets,
        ],
        dtype=np.float64,
    )
    c = np.asarray([0.717, 0.847, 3.107, 0.420, 0.998], dtype=np.float64)
    return float(c @ x)


def altmanZScoreEmerging(
    workingCapitalToAssets: float,
    retainedEarningsToAssets: float,
    ebitToAssets: float,
    bookEquityToLiabilities: float,
) -> float:
    """#257"""
    x = np.asarray(
        [
            workingCapitalToAssets,
            retainedEarningsToAssets,
            ebitToAssets,
            bookEquityToLiabilities,
        ],
        dtype=np.float64,
    )
    c = np.asarray([3.25, 0.66, 6.72, 1.05], dtype=np.float64)
    return float(c @ x)


def isDistressZone(zScore: float) -> bool:
    return zScore < 1.81


def mertonDistanceToDefault(
    assetValue: float,
    debtFaceValue: float,
    assetVolatility: float,
    riskFreeRate: float,
    timeHorizonYears: float,
) -> float:
    """#260"""
    lnVa = np.log(assetValue / debtFaceValue)
    drift = (riskFreeRate - 0.5 * assetVolatility * assetVolatility) * timeHorizonYears
    denom = assetVolatility * np.sqrt(timeHorizonYears)
    return float((lnVa + drift) / denom)


def mertonDefaultProbability(distanceToDefault: float) -> float:
    """#261 N(-DD)"""
    return float(1.0 - float(normCdf(distanceToDefault)))


def expectedLoss(pd: float, lgd: float, ead: float) -> float:
    return float(pd * lgd * ead)


def creditValueAtRiskParametric(
    expectedLossValue: float, exposureVolatility: float, zScore: float
) -> float:
    return float(expectedLossValue + zScore * exposureVolatility)


def impliedProbabilityOfDefault(creditSpread: float, recoveryRate: float) -> float:
    return float(creditSpread / (1.0 - recoveryRate))


def pitPdFromTtc(ttcPd: float, economicAdjustmentFactor: float) -> float:
    return float(ttcPd * economicAdjustmentFactor)
