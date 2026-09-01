"""FormulaPathEngine — Java port."""
from __future__ import annotations

from typing import Callable, List, Optional, Set

from func.dom.formula.eval.formula_eval_spec import FormulaEvalSpec
from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
from func.dom.formula.formula_catalog import FormulaCatalog
from func.dom.formula.formula_module import FormulaModule
from func.dom.formula.path.formula_data_source_kind import FormulaDataSourceKind
from func.dom.formula.path.formula_path_param_hints import FormulaPathParamHints
from func.dom.formula.path.formula_path_recursive_node import FormulaPathRecursiveNode
from func.dom.formula.path.formula_path_registry import FormulaPathRegistry


class FormulaPathEngine:
    MAX_RECURSE_DEPTH = 5

    @staticmethod
    def buildTreeByFormulaNumber(formulaNumber: int) -> FormulaPathRecursiveNode:
        FormulaCatalog.validateNumber(formulaNumber)
        spec = FormulaEvaluateEngine.specFor(formulaNumber)
        label = f"#{formulaNumber}" if spec is not None else f"#{formulaNumber} (catalog)"
        if spec is not None:
            children = FormulaPathEngine._expandFormulaSpec(spec, 1, set())
        else:
            children = [
                FormulaPathEngine._leaf(
                    "leaf-unsupported",
                    label,
                    FormulaDataSourceKind.REFERENCE,
                    "Catalog",
                    "Formula chưa có evaluate spec",
                    1,
                    None,
                )
            ]
        return FormulaPathRecursiveNode(
            f"root-{formulaNumber}",
            label,
            FormulaDataSourceKind.OUTPUT,
            formulaNumber,
            None,
            f"Evaluate #{formulaNumber}",
            "Mục tiêu output dev cần",
            False,
            0,
            children,
        )

    @staticmethod
    def buildTreeByPathId(pathId: str) -> FormulaPathRecursiveNode:
        summary = FormulaPathRegistry.byId(pathId)
        if summary is None:
            raise ValueError(f"Unknown pathId: {pathId}")
        base = FormulaPathEngine.buildTreeByFormulaNumber(summary.targetFormulaNumber)
        return FormulaPathRecursiveNode(
            f"path-{pathId}",
            f"{summary.name} → #{summary.targetFormulaNumber}",
            FormulaDataSourceKind.OUTPUT,
            summary.targetFormulaNumber,
            None,
            summary.target,
            f"{summary.domain} — pathId={pathId}",
            False,
            0,
            base.children,
        )

    @staticmethod
    def leafSummary(root: FormulaPathRecursiveNode) -> List[FormulaPathRecursiveNode]:
        leaves: List[FormulaPathRecursiveNode] = []

        def collect(n: FormulaPathRecursiveNode) -> None:
            if n.leaf:
                leaves.append(n)

        FormulaPathEngine._walk(root, collect)
        return leaves

    @staticmethod
    def _expandFormulaSpec(spec: FormulaEvalSpec, depth: int, visited: Set[int]) -> List[FormulaPathRecursiveNode]:
        n = spec.formulaNumber
        if depth > FormulaPathEngine.MAX_RECURSE_DEPTH or n in visited:
            return []
        visited.add(n)
        children: List[FormulaPathRecursiveNode] = []
        for p in spec.params:
            children.append(FormulaPathEngine._expandParam(n, p.key, p.label, depth, visited))
        if spec.requiresCashFlows:
            children.append(
                FormulaPathEngine._leaf(
                    f"flow-cf-{n}",
                    "cashFlows[]",
                    FormulaDataSourceKind.FLOW_ARRAY,
                    "Vector dòng tiền — validate FLOW semantics theo phase",
                    "Nhập cashFlows[] theo spec phase",
                    depth,
                    "cashFlows",
                )
            )
        if spec.requiresCashFlows2:
            children.append(
                FormulaPathEngine._leaf(
                    f"flow-cf2-{n}",
                    "cashFlows2[]",
                    FormulaDataSourceKind.FLOW_ARRAY,
                    "Vector lợi suất / weights",
                    "Nhập cashFlows2[]",
                    depth,
                    "cashFlows2",
                )
            )
        if spec.requiresCashFlows3:
            children.append(
                FormulaPathEngine._leaf(
                    f"flow-cf3-{n}",
                    "cashFlows3[]",
                    FormulaDataSourceKind.FLOW_ARRAY,
                    "Vector bổ sung (debt sweep / scenario)",
                    "Nhập cashFlows3[]",
                    depth,
                    "cashFlows3",
                )
            )
        visited.discard(n)
        return children

    @staticmethod
    def _expandParam(
        parentFormulaNumber: int,
        paramKey: str,
        paramLabel: str,
        depth: int,
        visited: Set[int],
    ) -> FormulaPathRecursiveNode:
        hint = FormulaPathParamHints.match(paramKey)
        if (
            hint is not None
            and len(hint.upstreamFormulas) > 0
            and hint.kind in (FormulaDataSourceKind.CALCULATE, FormulaDataSourceKind.STATISTICAL)
        ):
            upstream = hint.upstreamFormulas[0]
            return FormulaPathEngine._expandFormulaByNumber(
                upstream, paramLabel, paramKey, depth, visited, hint
            )
        kind = (
            hint.kind
            if hint is not None
            else FormulaPathEngine._moduleDefaultKind(FormulaCatalog.moduleOf(parentFormulaNumber))
        )
        origin = hint.dataOrigin if hint is not None else paramLabel
        action = hint.devAction if hint is not None else f"Nhập {paramKey}"
        return FormulaPathEngine._leaf(
            f"leaf-{parentFormulaNumber}-{paramKey}",
            paramLabel,
            kind,
            origin,
            action,
            depth,
            paramKey,
        )

    @staticmethod
    def _expandFormulaByNumber(
        formulaNumber: int,
        label: str,
        paramKey: str,
        depth: int,
        visited: Set[int],
        hint: FormulaPathParamHints.HintMatch,
    ) -> FormulaPathRecursiveNode:
        if depth > FormulaPathEngine.MAX_RECURSE_DEPTH or formulaNumber in visited:
            return FormulaPathEngine._leaf(
                f"cycle-{formulaNumber}",
                f"#{formulaNumber}",
                FormulaDataSourceKind.CALCULATE,
                hint.dataOrigin,
                f"Dừng đệ quy #{formulaNumber}",
                depth,
                paramKey,
            )
        spec = FormulaEvaluateEngine.specFor(formulaNumber)
        if spec is None:
            return FormulaPathEngine._leaf(
                f"calc-{formulaNumber}",
                f"{label} → #{formulaNumber}",
                FormulaDataSourceKind.CALCULATE,
                hint.dataOrigin,
                hint.devAction,
                depth,
                paramKey,
            )
        children = FormulaPathEngine._expandFormulaSpec(spec, depth + 1, visited)
        return FormulaPathRecursiveNode(
            f"calc-{formulaNumber}-{paramKey}",
            f"{label} → #{formulaNumber}",
            FormulaDataSourceKind.CALCULATE,
            formulaNumber,
            paramKey,
            hint.dataOrigin,
            hint.devAction,
            len(children) == 0,
            depth,
            children,
        )

    @staticmethod
    def _leaf(
        id: str,
        label: str,
        kind: FormulaDataSourceKind,
        dataOrigin: str,
        devAction: str,
        depth: int,
        paramKey: Optional[str],
    ) -> FormulaPathRecursiveNode:
        return FormulaPathRecursiveNode(
            id, label, kind, None, paramKey, dataOrigin, devAction, True, depth, []
        )

    @staticmethod
    def _moduleDefaultKind(module: FormulaModule) -> FormulaDataSourceKind:
        if module in (FormulaModule.RISK_RETURN, FormulaModule.PORTFOLIO_MANAGEMENT):
            return FormulaDataSourceKind.STATISTICAL
        if module in (
                FormulaModule.COST_OF_CAPITAL,
                FormulaModule.BOND_VALUATION,
                FormulaModule.STOCK_VALUATION,
                FormulaModule.OPTIONS,
        ):
            return FormulaDataSourceKind.MARKET
        if module in (
                FormulaModule.FINANCIAL_STATEMENTS,
                FormulaModule.FINANCIAL_RATIOS,
                FormulaModule.WORKING_CAPITAL,
                FormulaModule.CASH_FLOW_MANAGEMENT,
                FormulaModule.CORPORATE_TAX,
        ):
            return FormulaDataSourceKind.BCTC
        if module in (FormulaModule.VALUATION_MODELS, FormulaModule.CAPITAL_BUDGETING):
            return FormulaDataSourceKind.ASSUMPTION
        return FormulaDataSourceKind.REFERENCE

    @staticmethod
    def _walk(node: FormulaPathRecursiveNode, fn: Callable[[FormulaPathRecursiveNode], None]) -> None:
        fn(node)
        for c in node.children:
            FormulaPathEngine._walk(c, fn)
