"""FormulaEvalParamSpec — Java record port for evaluate UI param metadata."""
from __future__ import annotations

from dataclasses import dataclass, replace


@dataclass(frozen=True, slots=True)
class FormulaEvalParamSpec:
    """One editable parameter on the formula evaluate form (key / label / default)."""

    key: str
    label: str
    defaultValue: str

    @staticmethod
    def of(key: str, label: str, defaultValue: str) -> "FormulaEvalParamSpec":
        return FormulaEvalParamSpec(key, label, defaultValue)

    def withDefault(self, defaultValue: str) -> "FormulaEvalParamSpec":
        return replace(self, defaultValue=defaultValue)
