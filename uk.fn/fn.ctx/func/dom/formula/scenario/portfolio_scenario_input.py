"""PortfolioScenarioInput — Java record port."""
from __future__ import annotations
from dataclasses import dataclass, field
from decimal import Decimal
from typing import Optional, Sequence
from func.dom.formula.formula_errors import FormulaErrors

@dataclass(frozen=True)
class PortfolioScenarioInput:
    currentWeights: Sequence[Decimal]
    expectedReturns: Sequence[Decimal]
    covarianceMatrix: Sequence[Sequence[Decimal]]
    assetStdDevs: Sequence[Decimal]
    assetBetas: Sequence[Decimal]
    riskFreeRate: Decimal
    portfolioValue: Decimal
    zScoreForVar: Decimal = field(default_factory=lambda: Decimal("1.645"))

    def __post_init__(self):
        if self.currentWeights is None or len(self.currentWeights) < 2:
            raise FormulaErrors.atLeastTwoAssets()
        if self.portfolioValue is None or self.portfolioValue <= 0:
            raise FormulaErrors.portfolioValueMustBePositive()
        if self.zScoreForVar is None:
            object.__setattr__(self, "zScoreForVar", Decimal("1.645"))
