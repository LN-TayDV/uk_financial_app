"""FormulaPathDto — REST DTOs for FormulaPathEngine (recursive IN→OUT tree)."""
from __future__ import annotations

from collections import Counter
from dataclasses import dataclass
from typing import List, Optional, Sequence

from func.dom.formula.path.formula_data_source_kind import FormulaDataSourceKind
from func.dom.formula.path.formula_path_engine import FormulaPathEngine
from func.dom.formula.path.formula_path_recursive_node import FormulaPathRecursiveNode
from func.dom.formula.path.formula_path_registry import FormulaPathRegistry
from func.dom.formula.path.formula_path_summary import FormulaPathSummary


class FormulaPathDto:
    def __init__(self) -> None:
        raise TypeError("FormulaPathDto is a static utility class")

    @dataclass(frozen=True, slots=True)
    class TreeRequest:
        pathId: Optional[str] = None
        formulaNumber: Optional[int] = None

    @dataclass(frozen=True, slots=True)
    class KindMetaDto:
        id: str
        shortLabel: str
        label: str

        @staticmethod
        def from_(k: FormulaDataSourceKind) -> "FormulaPathDto.KindMetaDto":
            return FormulaPathDto.KindMetaDto(k.name.lower(), k.shortLabel(), k.label())

    @dataclass(frozen=True, slots=True)
    class ScenarioDto:
        id: str
        title: str
        when: str
        kinds: tuple

    @dataclass(frozen=True, slots=True)
    class PathSummaryDto:
        id: str
        name: str
        phase: int
        domain: str
        target: str
        targetFormulaNumber: int
        formulaNumbers: tuple

        @staticmethod
        def from_(s: FormulaPathSummary) -> "FormulaPathDto.PathSummaryDto":
            return FormulaPathDto.PathSummaryDto(
                s.id,
                s.name,
                s.phase,
                s.domain,
                s.target,
                s.targetFormulaNumber,
                tuple(s.formulaNumbers),
            )

    @dataclass(frozen=True, slots=True)
    class NodeDto:
        id: str
        label: str
        kind: str
        kindShort: str
        formulaNumber: Optional[int]
        paramKey: Optional[str]
        dataOrigin: str
        devAction: str
        leaf: bool
        depth: int
        children: tuple

        @staticmethod
        def from_(n: FormulaPathRecursiveNode) -> "FormulaPathDto.NodeDto":
            kids = tuple(FormulaPathDto.NodeDto.from_(c) for c in n.children)
            return FormulaPathDto.NodeDto(
                n.id,
                n.label,
                n.kind.name.lower(),
                n.kind.shortLabel(),
                n.formulaNumber,
                n.paramKey,
                n.dataOrigin,
                n.devAction,
                n.leaf,
                n.depth,
                kids,
            )

    @dataclass(frozen=True, slots=True)
    class LeafCountDto:
        kind: str
        kindShort: str
        count: int

    @dataclass(frozen=True, slots=True)
    class TreeResponse:
        pathSummary: Optional["FormulaPathDto.PathSummaryDto"]
        root: "FormulaPathDto.NodeDto"
        leafSummary: tuple

        @staticmethod
        def of(
            root: FormulaPathRecursiveNode, summary: Optional[FormulaPathSummary]
        ) -> "FormulaPathDto.TreeResponse":
            leaves = FormulaPathEngine.leafSummary(root)
            counts = Counter(leaf.kind for leaf in leaves)
            leaf_counts = tuple(
                FormulaPathDto.LeafCountDto(k.name.lower(), k.shortLabel(), c)
                for k, c in counts.items()
            )
            path_dto = FormulaPathDto.PathSummaryDto.from_(summary) if summary is not None else None
            return FormulaPathDto.TreeResponse(path_dto, FormulaPathDto.NodeDto.from_(root), leaf_counts)

    @staticmethod
    def listPaths() -> List["FormulaPathDto.PathSummaryDto"]:
        return [FormulaPathDto.PathSummaryDto.from_(s) for s in FormulaPathRegistry.all()]

    @staticmethod
    def taxonomy() -> List["FormulaPathDto.KindMetaDto"]:
        return [FormulaPathDto.KindMetaDto.from_(k) for k in FormulaDataSourceKind]

    @staticmethod
    def scenarios() -> List["FormulaPathDto.ScenarioDto"]:
        return [
            FormulaPathDto.ScenarioDto(
                "stmt-valuation",
                "Định giá từ BCTC",
                "DCF/APV: EBIT→FCFF (BCTC) + WACC (TT+TÍNH) + forecast (GD)",
                FormulaPathDto._kinds("bctc", "calculate", "market", "assumption"),
            ),
            FormulaPathDto.ScenarioDto(
                "capm-chain",
                "CAPM / chi phí vốn",
                "Pi,Ri,Rm (TK) → β (TÍNH) → Ke (TT+TÍNH) → WACC (BCTC weights)",
                FormulaPathDto._kinds("statistical", "market", "calculate", "bctc"),
            ),
            FormulaPathDto.ScenarioDto(
                "portfolio",
                "Danh mục Markowitz",
                "Wi[] (DÒNG) + Ri[] (TT/TK) + Σ (TK) → Sharpe (TÍNH)",
                FormulaPathDto._kinds("flow_array", "statistical", "market", "calculate"),
            ),
            FormulaPathDto.ScenarioDto(
                "tax-shield",
                "Thuế & lá chắn nợ",
                "Interest, T (BCTC/TÍNH) → shield (TÍNH) → APV/WACC",
                FormulaPathDto._kinds("bctc", "calculate", "reference"),
            ),
            FormulaPathDto.ScenarioDto(
                "scenario-p5",
                "Scenario tích hợp",
                "Bundle inputs (GD) + debt sweep (DÒNG) → #506",
                FormulaPathDto._kinds("assumption", "flow_array", "calculate", "chain"),
            ),
        ]

    @staticmethod
    def buildTree(request: "FormulaPathDto.TreeRequest") -> "FormulaPathDto.TreeResponse":
        if request.pathId is not None and str(request.pathId).strip():
            summary = FormulaPathRegistry.byId(request.pathId)
            if summary is None:
                raise ValueError(f"Unknown pathId: {request.pathId}")
            root = FormulaPathEngine.buildTreeByPathId(request.pathId)
            return FormulaPathDto.TreeResponse.of(root, summary)
        if request.formulaNumber is not None:
            n = int(request.formulaNumber)
            root = FormulaPathEngine.buildTreeByFormulaNumber(n)
            summary = FormulaPathRegistry.byTargetFormula(n)
            return FormulaPathDto.TreeResponse.of(root, summary)
        raise ValueError("Provide pathId or formulaNumber")

    @staticmethod
    def _kinds(*ids: str) -> tuple:
        return tuple(ids)
