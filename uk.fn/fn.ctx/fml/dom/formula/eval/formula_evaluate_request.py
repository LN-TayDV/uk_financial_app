"""FormulaEvaluateRequest — Java record port."""
from __future__ import annotations

from dataclasses import dataclass, field
from decimal import Decimal
from typing import Mapping, Optional, Sequence


@dataclass(frozen=True, slots=True)
class FormulaEvaluateRequest:
    formulaNumber: int
    params: Mapping[str, Decimal] = field(default_factory=dict)
    cashFlows: Optional[Sequence[Decimal]] = None
    cashFlows2: Optional[Sequence[Decimal]] = None
    cashFlows3: Optional[Sequence[Decimal]] = None

    def __post_init__(self) -> None:
        if self.params is None:
            object.__setattr__(self, "params", {})
