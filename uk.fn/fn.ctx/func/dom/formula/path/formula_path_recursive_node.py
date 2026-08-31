"""FormulaPathRecursiveNode — Java record port."""
from __future__ import annotations

from dataclasses import dataclass
from typing import List, Optional, Sequence

from func.dom.formula.path.formula_data_source_kind import FormulaDataSourceKind


@dataclass(frozen=True, slots=True)
class FormulaPathRecursiveNode:
    id: str
    label: str
    kind: FormulaDataSourceKind
    formulaNumber: Optional[int]
    paramKey: Optional[str]
    dataOrigin: str
    devAction: str
    leaf: bool
    depth: int
    children: tuple

    def __init__(
        self,
        id: str,
        label: str,
        kind: FormulaDataSourceKind,
        formulaNumber: Optional[int],
        paramKey: Optional[str],
        dataOrigin: str,
        devAction: str,
        leaf: bool,
        depth: int,
        children: Sequence["FormulaPathRecursiveNode"],
    ) -> None:
        object.__setattr__(self, "id", id)
        object.__setattr__(self, "label", label)
        object.__setattr__(self, "kind", kind)
        object.__setattr__(self, "formulaNumber", formulaNumber)
        object.__setattr__(self, "paramKey", paramKey)
        object.__setattr__(self, "dataOrigin", dataOrigin)
        object.__setattr__(self, "devAction", devAction)
        object.__setattr__(self, "leaf", leaf)
        object.__setattr__(self, "depth", depth)
        object.__setattr__(self, "children", tuple(children))
