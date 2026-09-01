"""CapitalStructureScenarioResult — Java record port."""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import Optional


@dataclass(frozen=True, slots=True)
class CapitalStructureScenarioResult:
    scenarioIndex: int
    label: str
    debt: Decimal
    equity: Decimal
    debtToEquity: Decimal
    debtWeight: Decimal
    interestExpense: Decimal
    interestCoverage: Decimal
    leveredBeta: Decimal
    costOfEquity: Decimal
    wacc: Decimal
    eps: Decimal
    dfl: Decimal
    returnOnEquity: Decimal
    debtToEbitda: Optional[Decimal]
    distressProbability: Optional[Decimal]
    leveredFirmValue: Optional[Decimal]
    apvFull: Optional[Decimal]
    pvTaxShield: Optional[Decimal]
    pvDistressCost: Optional[Decimal]
    netApvAfterIndirect: Optional[Decimal]
