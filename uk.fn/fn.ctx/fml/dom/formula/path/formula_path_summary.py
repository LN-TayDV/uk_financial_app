"""FormulaPathSummary — Java record port."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Sequence, Tuple


@dataclass(frozen=True)
class FormulaPathSummary:
    id: str
    name: str
    phase: int
    domain: str
    target: str
    targetFormulaNumber: int
    formulaNumbers: Tuple[int, ...]

    def __init__(
        self,
        id: str,
        name: str,
        phase: int,
        domain: str,
        target: str,
        targetFormulaNumber: int,
        formulaNumbers: Sequence[int],
    ) -> None:
        object.__setattr__(self, "id", id)
        object.__setattr__(self, "name", name)
        object.__setattr__(self, "phase", phase)
        object.__setattr__(self, "domain", domain)
        object.__setattr__(self, "target", target)
        object.__setattr__(self, "targetFormulaNumber", targetFormulaNumber)
        object.__setattr__(self, "formulaNumbers", tuple(formulaNumbers))
