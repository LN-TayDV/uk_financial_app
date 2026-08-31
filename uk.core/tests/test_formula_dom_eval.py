"""Smoke + golden portability tests for formula eval/path DOM (Java parity)."""
from __future__ import annotations

from decimal import Decimal

import pathsetup

pathsetup.setup()

from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest
from func.dom.formula.eval.formula_eval_test_support import FormulaEvalTestSupport
from func.dom.formula.eval.formula_review_group_golden_cases import (
    FormulaReviewGroupGoldenCases,
)
from func.dom.formula.path.formula_data_source_kind import FormulaDataSourceKind
from func.dom.formula.path.formula_path_engine import FormulaPathEngine
from func.dom.formula.path.formula_path_param_hints import FormulaPathParamHints
from func.dom.formula.path.formula_path_registry import FormulaPathRegistry


def test_path_engine_wacc_tree_smoke():
    root = FormulaPathEngine.buildTreeByFormulaNumber(88)
    assert root.kind is FormulaDataSourceKind.OUTPUT
    assert root.formulaNumber == 88
    assert len(root.children) > 0
    leaves = FormulaPathEngine.leafSummary(root)
    assert len(leaves) > 0
    kinds = {n.kind for n in leaves}
    assert len(kinds) > 1


def test_path_registry_and_param_hints():
    assert len(FormulaPathRegistry.all()) >= 8
    assert FormulaPathRegistry.byId("capm-wacc") is not None
    hint = FormulaPathParamHints.match("beta")
    assert hint is not None
    assert hint.upstreamFormulas[0] == 80


def test_golden_case_data_portable_assertions():
    cases = {c.id: c for c in FormulaReviewGroupGoldenCases.all()}
    gordon = cases["RG-G3-53"]
    assert abs(gordon.expected - (2 / 0.06)) < 1e-4
    current = cases["RG-G1-11"]
    assert current.expected == 2.5


def test_evaluate_gordon_golden():
    req = FormulaEvaluateRequest(
        53,
        {
            "dividend1": Decimal("2"),
            "requiredReturn": Decimal("0.10"),
            "growth": Decimal("0.04"),
        },
    )
    r = FormulaEvaluateEngine.evaluate(req)
    assert r.supported is True
    assert r.result is not None
    FormulaEvalTestSupport.assertNear("gordon", 33.333333333333336, float(r.result), 1e-4)


def test_catalog_spec_count_smoke():
    FormulaEvalTestSupport.assertCatalogBounds()
    # Reserved slots stay unsupported
    for n in (151, 250):
        assert FormulaEvaluateEngine.isSupported(n) is False
