"""FormulaEvaluateEngineChecks — Java port (shell API)."""
from __future__ import annotations

from func.dom.formula.eval.formula_evaluate_catalog_checks import (
    FormulaEvaluateCatalogChecks,
)


class FormulaEvaluateEngineChecks:
    @staticmethod
    def main(args=None) -> None:
        FormulaEvaluateCatalogChecks.main(args or ["--report-only"])
